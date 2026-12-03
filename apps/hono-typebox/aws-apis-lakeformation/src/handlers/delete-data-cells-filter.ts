import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteDataCellsFilterHandler = new Hono().post(
  '/DeleteDataCellsFilter',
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
      TableCatalogId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The ID of the catalog to which the table belongs.',
        }),
      ),
      DatabaseName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'A database in the Glue Data Catalog.',
        }),
      ),
      TableName: Type.Optional(
        Type.String({ minLength: 1, maxLength: 255, description: 'A table in the database.' }),
      ),
      Name: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name given by the user to the data filter cell.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
