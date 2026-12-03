import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StorageOptimizerConfigSchema } from '../components'

export const updateTableStorageOptimizerHandler = new Hono().post(
  '/UpdateTableStorageOptimizer',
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
      TableName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Name of the table for which to enable the storage optimizer.',
      }),
      StorageOptimizerConfig: Type.Record(Type.String(), StorageOptimizerConfigSchema, {
        description: 'Name of the table for which to enable the storage optimizer.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
