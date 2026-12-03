import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
} from '../components'

export const describeSourceServersHandler = new Hono().post(
  '/DescribeSourceServers',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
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
  sValidator(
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
