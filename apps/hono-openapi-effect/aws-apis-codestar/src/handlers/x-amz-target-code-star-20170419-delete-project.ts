import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteProjectResultSchema,
  DeleteProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
  describeRoute({
    operationId: 'DeleteProject',
    description:
      'Deletes a project, including project resources. Does not delete users associated with the project, but does delete the IAM roles that allowed access to the project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteProjectResultSchema)),
          },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        description: 'InvalidServiceRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidServiceRoleExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeStar_20170419.DeleteProject'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteProjectRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
