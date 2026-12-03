import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  PutStoredQueryResponseSchema,
  PutStoredQueryRequestSchema,
  TooManyTagsExceptionSchema,
  ResourceConcurrentModificationExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutStoredQuery',
  describeRoute({
    operationId: 'PutStoredQuery',
    description:
      '<p>Saves a new query or updates an existing saved query. The <code>QueryName</code> must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region.</p> <note> <p> <code>PutStoredQuery</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different <code>tags</code> values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutStoredQueryResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ResourceConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('StarlingDoveService.PutStoredQuery'),
    }),
  ),
  validator('json', PutStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
