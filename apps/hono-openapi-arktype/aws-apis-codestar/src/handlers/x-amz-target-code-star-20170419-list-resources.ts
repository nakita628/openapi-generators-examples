import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListResourcesResultSchema,
  ListResourcesRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListResourcesHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListResources',
  describeRoute({
    operationId: 'ListResources',
    description: 'Lists resources associated with a project in AWS CodeStar.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListResourcesResultSchema) } },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: { 'application/json': { schema: resolver(ProjectNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodeStar_20170419.ListResources'",
    }),
  ),
  validator('json', ListResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
