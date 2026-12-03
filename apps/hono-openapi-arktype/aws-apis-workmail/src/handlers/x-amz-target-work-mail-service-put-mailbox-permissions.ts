import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutMailboxPermissionsResponseSchema,
  PutMailboxPermissionsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServicePutMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
  describeRoute({
    operationId: 'PutMailboxPermissions',
    description:
      'Sets permissions for a user, group, or resource. This replaces any pre-existing permissions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutMailboxPermissionsResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutMailboxPermissions'",
    }),
  ),
  validator('json', PutMailboxPermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
