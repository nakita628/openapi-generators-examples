import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(AssociateTeamMemberResultSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'TeamMemberAlreadyAssociatedException',
        content: {
          'application/json': { schema: resolver(TeamMemberAlreadyAssociatedExceptionSchema) },
        },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'InvalidServiceRoleException',
        content: { 'application/json': { schema: resolver(InvalidServiceRoleExceptionSchema) } },
      },
      '485': {
        description: 'ProjectConfigurationException',
        content: { 'application/json': { schema: resolver(ProjectConfigurationExceptionSchema) } },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeStar_20170419.AssociateTeamMember'),
    }),
  ),
  validator('json', AssociateTeamMemberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
