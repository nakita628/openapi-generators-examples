import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateTeamMemberResultSchema,
  UpdateTeamMemberRequestSchema,
  TeamMemberNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419UpdateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
  describeRoute({
    operationId: 'UpdateTeamMember',
    description:
      "Updates a team member's attributes in an AWS CodeStar project. For example, you can change a team member's role in the project, or change whether they have remote access to project resources.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTeamMemberResultSchema) } },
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
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'InvalidServiceRoleException',
        content: { 'application/json': { schema: resolver(InvalidServiceRoleExceptionSchema) } },
      },
      '484': {
        description: 'ProjectConfigurationException',
        content: { 'application/json': { schema: resolver(ProjectConfigurationExceptionSchema) } },
      },
      '485': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '486': {
        description: 'TeamMemberNotFoundException',
        content: { 'application/json': { schema: resolver(TeamMemberNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeStar_20170419.UpdateTeamMember'),
    }),
  ),
  validator('json', UpdateTeamMemberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
