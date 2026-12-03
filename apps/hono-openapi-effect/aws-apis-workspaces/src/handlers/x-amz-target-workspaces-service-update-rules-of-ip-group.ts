import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  UpdateRulesOfIpGroupResultSchema,
  UpdateRulesOfIpGroupRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
  describeRoute({
    operationId: 'UpdateRulesOfIpGroup',
    description:
      'Replaces the current rules of the specified IP access control group with the specified rules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateRulesOfIpGroupResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValuesExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkspacesService.UpdateRulesOfIpGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateRulesOfIpGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
