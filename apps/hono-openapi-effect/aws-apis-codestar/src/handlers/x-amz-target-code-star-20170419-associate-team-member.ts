import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssociateTeamMemberResultSchema,
  AssociateTeamMemberRequestSchema,
  LimitExceededExceptionSchema,
  ProjectNotFoundExceptionSchema,
  TeamMemberAlreadyAssociatedExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419AssociateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
  describeRoute({
    operationId: 'AssociateTeamMember',
    description: 'Adds an IAM user to the team for an AWS CodeStar project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateTeamMemberResultSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ProjectNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TeamMemberAlreadyAssociatedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TeamMemberAlreadyAssociatedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeStar_20170419.AssociateTeamMember'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateTeamMemberRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
