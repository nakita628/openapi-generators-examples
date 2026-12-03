import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  RemoveTemplateActionResponseSchema,
} from '../components'

export const removeTemplateActionHandler = new Hono().post(
  '/RemoveTemplateAction',
  describeRoute({
    operationId: 'RemoveTemplateAction',
    description: 'Remove template post migration custom action.',
    responses: {
      '204': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveTemplateActionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UninitializedAccountExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        actionID: Schema.String.check(
          Schema.isPattern(/[0-9a-zA-Z]$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'Template post migration custom action ID to remove.' }),
        launchConfigurationTemplateID: Schema.String.check(
          Schema.isPattern(/^lct-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 21, {
            expected: 'a string of 21 characters',
          }),
        ).annotate({
          description:
            'Launch configuration template ID of the post migration custom action to remove.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
