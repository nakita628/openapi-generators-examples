import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ActionTypeNotFoundExceptionSchema,
  UpdateActionTypeInputSchema,
  RequestFailedExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709UpdateActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
  describeRoute({
    operationId: 'UpdateActionType',
    description:
      'Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and <code>UpdateActionType</code> to provide the full structure.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'RequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestFailedExceptionSchema)),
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
      '482': {
        description: 'ActionTypeNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActionTypeNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.UpdateActionType'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateActionTypeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
