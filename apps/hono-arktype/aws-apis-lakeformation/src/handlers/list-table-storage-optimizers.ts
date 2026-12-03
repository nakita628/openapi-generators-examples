import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listTableStorageOptimizersHandler = new Hono().post(
  '/ListTableStorageOptimizers',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The Catalog ID of the table.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the database where the table is present.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the table.'),
      'StorageOptimizerType?': type("'COMPACTION' | 'GARBAGE_COLLECTION' | 'ALL'").describe(
        'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The number of storage optimizers to return on each call.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
