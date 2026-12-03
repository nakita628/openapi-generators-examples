import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
  ModifyWorkspaceCreationPropertiesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
  describeRoute({
    operationId: 'ModifyWorkspaceCreationProperties',
    description: 'Modify the default properties used to create WorkSpaces.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyWorkspaceCreationPropertiesResultSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.ModifyWorkspaceCreationProperties'),
    }),
  ),
  validator('json', ModifyWorkspaceCreationPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
