import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  DescribeParameterGroupsResponseSchema,
  DescribeParameterGroupsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DescribeParameterGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
  describeRoute({
    operationId: 'DescribeParameterGroups',
    description:
      'Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeParameterGroupsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ParameterGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterGroupNotFoundFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.DescribeParameterGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeParameterGroupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
