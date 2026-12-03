import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  ListArchivesResponseSchema,
  ListArchivesRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListArchivesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListArchives',
  describeRoute({
    operationId: 'ListArchives',
    description:
      'Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListArchivesResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.ListArchives'",
    }),
  ),
  validator('json', ListArchivesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
