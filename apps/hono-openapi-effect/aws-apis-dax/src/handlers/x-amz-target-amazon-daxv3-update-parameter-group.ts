import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterGroupStateFaultSchema,
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  UpdateParameterGroupResponseSchema,
  UpdateParameterGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3UpdateParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
  describeRoute({
    operationId: 'UpdateParameterGroup',
    description:
      'Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateParameterGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterGroupStateFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ParameterGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterGroupNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.UpdateParameterGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateParameterGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
