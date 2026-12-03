import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              applicationIDs: v.intersect([
                DescribeSourceServersRequestApplicationIDsSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by application IDs.'),
                ),
              ]),
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by archived.'),
                ),
              ]),
              lifeCycleStates: v.intersect([
                LifeCycleStatesSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by life cycle states.'),
                ),
              ]),
              replicationTypes: v.intersect([
                ReplicationTypesSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by replication type.'),
                ),
              ]),
              sourceServerIDs: v.intersect([
                DescribeSourceServersRequestFiltersIDsSchema,
                v.pipe(
                  v.any(),
                  v.description('Request to filter Source Servers list by Source Server ID.'),
                ),
              ]),
            }),
          ),
          v.description('Request to filter Source Servers list.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Request to filter Source Servers list by maximum results.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('Request to filter Source Servers list by next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
