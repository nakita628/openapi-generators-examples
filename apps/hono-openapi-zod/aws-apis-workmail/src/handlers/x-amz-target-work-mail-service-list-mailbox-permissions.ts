import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListMailboxPermissionsResponseSchema,
  ListMailboxPermissionsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
  describeRoute({
    operationId: 'ListMailboxPermissions',
    description:
      'Lists the mailbox permissions associated with a user, group, or resource mailbox.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListMailboxPermissionsResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('WorkMailService.ListMailboxPermissions'),
    }),
  ),
  validator('json', ListMailboxPermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
