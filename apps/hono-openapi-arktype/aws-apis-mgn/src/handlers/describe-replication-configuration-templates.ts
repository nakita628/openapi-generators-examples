import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  describeRoute({
    operationId: 'DescribeReplicationConfigurationTemplates',
    description: 'Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeReplicationConfigurationTemplatesResponseSchema),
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
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe Replication Configuration template by max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe Replication Configuration template by next token.'),
      'replicationConfigurationTemplateIDs?': type(
        type(ReplicationConfigurationTemplateIDSchema).array(),
      )
        .and(type('0 <= unknown[] <= 200'))
        .describe('Request to describe Replication Configuration template by template IDs.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
