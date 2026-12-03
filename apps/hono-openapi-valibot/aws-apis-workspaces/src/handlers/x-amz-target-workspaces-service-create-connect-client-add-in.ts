import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateConnectClientAddInResultSchema,
  CreateConnectClientAddInRequestSchema,
  ResourceCreationFailedExceptionSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceCreateConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
  describeRoute({
    operationId: 'CreateConnectClientAddIn',
    description:
      '<p>Creates a client-add-in for Amazon Connect within a directory. You can create only one Amazon Connect client add-in within a directory.</p> <p>This client add-in allows WorkSpaces users to seamlessly connect to Amazon Connect.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateConnectClientAddInResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceCreationFailedException',
        content: {
          'application/json': { schema: resolver(ResourceCreationFailedExceptionSchema) },
        },
      },
      '483': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.CreateConnectClientAddIn'),
    }),
  ),
  validator('json', CreateConnectClientAddInRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
