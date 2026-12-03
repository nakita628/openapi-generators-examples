import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
} from '../components'

export const describeSourceServersHandler = new Hono().post(
  '/DescribeSourceServers',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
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
  sValidator(
    'json',
    type({
      'filters?': type({
        'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by application IDs.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Request to filter Source Servers list by archived.'),
        ),
        'lifeCycleStates?': type(LifeCycleStatesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
        ),
        'replicationTypes?': type(ReplicationTypesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by replication type.'),
        ),
        'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
        ),
      }).describe('Request to filter Source Servers list.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to filter Source Servers list by maximum results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to filter Source Servers list by next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
