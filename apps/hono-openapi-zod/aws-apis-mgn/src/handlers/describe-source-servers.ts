import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  DescribeSourceServersResponseSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
} from '../components'

export const describeSourceServersHandler = new Hono().post(
  '/DescribeSourceServers',
  describeRoute({
    operationId: 'DescribeSourceServers',
    description: 'Retrieves all SourceServers or multiple SourceServers by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSourceServersResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      filters: z
        .object({
          applicationIDs: z
            .intersection(
              DescribeSourceServersRequestApplicationIDsSchema,
              z
                .any()
                .meta({ description: 'Request to filter Source Servers list by application IDs.' }),
            )
            .exactOptional(),
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Request to filter Source Servers list by archived.' }),
            )
            .exactOptional(),
          lifeCycleStates: z
            .intersection(
              LifeCycleStatesSchema,
              z
                .any()
                .meta({
                  description: 'Request to filter Source Servers list by life cycle states.',
                }),
            )
            .exactOptional(),
          replicationTypes: z
            .intersection(
              ReplicationTypesSchema,
              z
                .any()
                .meta({
                  description: 'Request to filter Source Servers list by replication type.',
                }),
            )
            .exactOptional(),
          sourceServerIDs: z
            .intersection(
              DescribeSourceServersRequestFiltersIDsSchema,
              z
                .any()
                .meta({
                  description: 'Request to filter Source Servers list by Source Server ID.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Request to filter Source Servers list.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Request to filter Source Servers list by maximum results.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'Request to filter Source Servers list by next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
