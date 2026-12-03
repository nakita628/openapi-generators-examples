import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      replicationConfigurationTemplateID: z
        .string()
        .regex(/^rct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({
          description:
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
