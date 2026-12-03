import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateTeamMemberResultSchema,
  DisassociateTeamMemberRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419DisassociateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
  describeRoute({
    operationId: 'DisassociateTeamMember',
    description:
      "Removes a user from a project. Removing a user from a project also removes the IAM policies from that user that allowed access to the project and its resources. Disassociating a team member does not remove that user's profile from AWS CodeStar. It does not remove the user from IAM.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateTeamMemberResultSchema)),
          },
        },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectNotFoundExceptionSchema)),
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
      '483': {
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
        'x-amz-target': Schema.Literal('CodeStar_20170419.DisassociateTeamMember'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisassociateTeamMemberRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
