import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeStar_20170419.UpdateTeamMember'),
    }),
  ),
  validator('json', UpdateTeamMemberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
