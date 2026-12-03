import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DeleteConnectClientAddInResultSchema,
  DeleteConnectClientAddInRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
  describeRoute({
    operationId: 'DeleteConnectClientAddIn',
    description:
      'Deletes a client-add-in for Amazon Connect that is configured within a directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConnectClientAddInResultSchema) } },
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
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.DeleteConnectClientAddIn'",
    }),
  ),
  validator('json', DeleteConnectClientAddInRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
