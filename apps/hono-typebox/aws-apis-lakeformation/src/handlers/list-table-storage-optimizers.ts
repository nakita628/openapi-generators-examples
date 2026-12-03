import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listTableStorageOptimizersHandler = new Hono().post(
  '/ListTableStorageOptimizers',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      CatalogId: Type.Optional(
        Type.String({ minLength: 1, maxLength: 255, description: 'The Catalog ID of the table.' }),
      ),
      DatabaseName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Name of the database where the table is present.',
      }),
      TableName: Type.String({ minLength: 1, maxLength: 255, description: 'Name of the table.' }),
      StorageOptimizerType: Type.Optional(
        Type.Union(
          [Type.Literal('COMPACTION'), Type.Literal('GARBAGE_COLLECTION'), Type.Literal('ALL')],
          {
            description:
              'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          },
        ),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'The number of storage optimizers to return on each call.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({ description: 'A continuation token, if this is a continuation call.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
