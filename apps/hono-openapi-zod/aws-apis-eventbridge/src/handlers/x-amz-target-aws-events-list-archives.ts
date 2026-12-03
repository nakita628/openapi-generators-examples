import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.ListArchives'),
    }),
  ),
  validator('json', ListArchivesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
