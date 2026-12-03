import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.RevokeIpRules'),
    }),
  ),
  validator('json', RevokeIpRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
