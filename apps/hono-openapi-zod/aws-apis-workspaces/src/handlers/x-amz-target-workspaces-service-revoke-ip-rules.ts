import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  RevokeIpRulesResultSchema,
  RevokeIpRulesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceRevokeIpRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
  describeRoute({
    operationId: 'RevokeIpRules',
    description: 'Removes one or more rules from the specified IP access control group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RevokeIpRulesResultSchema) } },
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
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.RevokeIpRules'),
    }),
  ),
  validator('json', RevokeIpRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
