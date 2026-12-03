import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'InspectorService.ListRulesPackages'",
    }),
  ),
  validator('json', ListRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
