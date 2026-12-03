import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreateProjectResultSchema,
  CreateProjectRequestSchema,
  ProjectAlreadyExistsExceptionSchema,
  ProjectCreationFailedExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateProject',
  describeRoute({
    operationId: 'CreateProject',
    description:
      'Creates a project, including project resources. This action creates a project based on a submitted project request. A set of source code files and a toolchain template file can be included with the project request. If these are not provided, an empty project is created.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateProjectResultSchema)),
          },
        },
      },
      '480': {
        description: 'ProjectAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
      '483': {
        description: 'ProjectCreationFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectCreationFailedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidServiceRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidServiceRoleExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ProjectConfigurationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectConfigurationExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeStar_20170419.CreateProject'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateProjectRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
