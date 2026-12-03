import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ListProjectsResultSchema,
  ListProjectsRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListProjects',
  describeRoute({
    operationId: 'ListProjects',
    description: 'Lists all projects in AWS CodeStar associated with your AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProjectsResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'CodeStar_20170419.ListProjects'",
    }),
  ),
  validator('json', ListProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
