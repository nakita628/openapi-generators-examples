import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      replicationConfigurationTemplateID: type('string')
        .and(/^rct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
