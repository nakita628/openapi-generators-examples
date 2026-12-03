import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CatalogIdStringSchema,
  NameStringSchema,
  RowFilterSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  VersionStringSchema,
} from '../components'

export const createDataCellsFilterHandler = new Hono().post(
  '/CreateDataCellsFilter',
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
      TableData: Type.Object(
        {
          TableCatalogId: Type.Optional(
            Type.Intersect([
              CatalogIdStringSchema,
              Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
            ]),
          ),
          DatabaseName: Type.Optional(
            Type.Intersect([
              NameStringSchema,
              Type.Any({ description: 'A database in the Glue Data Catalog.' }),
            ]),
          ),
          TableName: Type.Optional(
            Type.Intersect([
              NameStringSchema,
              Type.Any({ description: 'A table in the database.' }),
            ]),
          ),
          Name: Type.Optional(
            Type.Intersect([
              NameStringSchema,
              Type.Any({ description: 'The name given by the user to the data filter cell.' }),
            ]),
          ),
          RowFilter: Type.Optional(
            Type.Intersect([RowFilterSchema, Type.Any({ description: 'A PartiQL predicate.' })]),
          ),
          ColumnNames: Type.Optional(
            Type.Intersect([
              ColumnNamesSchema,
              Type.Any({ description: 'A list of column names.' }),
            ]),
          ),
          ColumnWildcard: Type.Optional(
            Type.Intersect([
              ColumnWildcardSchema,
              Type.Any({
                description:
                  '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
              }),
            ]),
          ),
          VersionId: Type.Optional(
            Type.Intersect([
              VersionStringSchema,
              Type.Any({ description: 'The ID of the data cells filter version.' }),
            ]),
          ),
        },
        { description: 'A structure that describes certain columns on certain rows.' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
