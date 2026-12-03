import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListNotebookSessionsResponseSchema,
  ListNotebookSessionsRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListNotebookSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
  describeRoute({
    operationId: 'ListNotebookSessions',
    description:
      'Lists, in descending order, the sessions that have been created in a notebook that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code> or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNotebookSessionsResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.ListNotebookSessions'",
    }),
  ),
  validator('json', ListNotebookSessionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
