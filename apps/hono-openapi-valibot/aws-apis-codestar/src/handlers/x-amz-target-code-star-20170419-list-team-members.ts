import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListTeamMembersResultSchema,
  ListTeamMembersRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListTeamMembersHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
  describeRoute({
    operationId: 'ListTeamMembers',
    description: 'Lists all team members associated with a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTeamMembersResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeStar_20170419.ListTeamMembers'),
    }),
  ),
  validator('json', ListTeamMembersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
