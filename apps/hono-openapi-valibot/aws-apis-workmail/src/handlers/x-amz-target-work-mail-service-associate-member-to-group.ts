import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  AssociateMemberToGroupResponseSchema,
  AssociateMemberToGroupRequestSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceAssociateMemberToGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssociateMemberToGroup',
  describeRoute({
    operationId: 'AssociateMemberToGroup',
    description: "Adds a member (user or group) to the group's set.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateMemberToGroupResponseSchema) } },
      },
      '480': {
        description: 'DirectoryServiceAuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(DirectoryServiceAuthenticationFailedExceptionSchema),
          },
        },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '485': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '487': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.AssociateMemberToGroup'),
    }),
  ),
  validator('json', AssociateMemberToGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
