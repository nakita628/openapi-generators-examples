import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  DeleteReplicationConfigurationTemplateResponseSchema,
} from '../components'

export const deleteReplicationConfigurationTemplateHandler = new Hono().post(
  '/DeleteReplicationConfigurationTemplate',
  describeRoute({
    operationId: 'DeleteReplicationConfigurationTemplate',
    description: 'Deletes a single Replication Configuration Template by ID',
    responses: {
      '204': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DeleteReplicationConfigurationTemplateResponseSchema),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      replicationConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
