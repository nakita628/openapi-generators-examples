import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  UpdateImpersonationRoleResponseSchema,
  UpdateImpersonationRoleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
  describeRoute({
    operationId: 'UpdateImpersonationRole',
    description: 'Updates an impersonation role for the given WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateImpersonationRoleResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
      },
      '486': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.UpdateImpersonationRole'),
    }),
  ),
  validator('json', UpdateImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
