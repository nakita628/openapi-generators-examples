import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  GetActionTypeOutputSchema,
  GetActionTypeInputSchema,
  ActionTypeNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709GetActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
  describeRoute({
    operationId: 'GetActionType',
    description:
      'Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetActionTypeOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ActionTypeNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActionTypeNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.GetActionType'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetActionTypeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
