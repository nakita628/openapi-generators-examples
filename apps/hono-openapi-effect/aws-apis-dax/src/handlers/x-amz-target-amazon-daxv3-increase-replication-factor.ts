import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(IncreaseReplicationFactorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)),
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
        description: 'InvalidVPCNetworkStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)),
          },
        },
      },
      '484': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForClusterExceededFaultSchema)),
          },
        },
      },
      '485': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.IncreaseReplicationFactor'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(IncreaseReplicationFactorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
