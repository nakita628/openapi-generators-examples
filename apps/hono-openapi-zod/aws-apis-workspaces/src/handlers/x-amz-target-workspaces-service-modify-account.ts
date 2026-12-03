import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ResourceUnavailableExceptionSchema,
  ModifyAccountResultSchema,
  ModifyAccountRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceModifyAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyAccount',
  describeRoute({
    operationId: 'ModifyAccount',
    description:
      'Modifies the configuration of Bring Your Own License (BYOL) for the specified account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ModifyAccountResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '483': {
        description: 'ResourceUnavailableException',
        content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.ModifyAccount'),
    }),
  ),
  validator('json', ModifyAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
