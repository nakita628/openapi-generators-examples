import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeStar_20170419.ListProjects'),
    }),
  ),
  validator('json', ListProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
