import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  ListRulesPackagesResponseSchema,
  ListRulesPackagesRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceListRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListRulesPackages',
  describeRoute({
    operationId: 'ListRulesPackages',
    description: 'Lists all available Amazon Inspector rules packages.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRulesPackagesResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('InspectorService.ListRulesPackages'),
    }),
  ),
  validator('json', ListRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
