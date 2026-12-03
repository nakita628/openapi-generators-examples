import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  AuthorizeIpRulesResultSchema,
  AuthorizeIpRulesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceAuthorizeIpRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
  describeRoute({
    operationId: 'AuthorizeIpRules',
    description:
      '<p>Adds one or more rules to the specified IP access control group.</p> <p>This action gives users permission to access their WorkSpaces from the CIDR address ranges specified in the rules.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AuthorizeIpRulesResultSchema) } },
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
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': z.literal('WorkspacesService.AuthorizeIpRules'),
    }),
  ),
  validator('json', AuthorizeIpRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
