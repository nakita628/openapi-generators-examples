import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      TableData: type({
        'TableCatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe('The ID of the catalog to which the table belongs.'),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe('A database in the Glue Data Catalog.'),
        ),
        'TableName?': type(NameStringSchema).and(
          type('unknown').describe('A table in the database.'),
        ),
        'Name?': type(NameStringSchema).and(
          type('unknown').describe('The name given by the user to the data filter cell.'),
        ),
        'RowFilter?': type(RowFilterSchema).and(type('unknown').describe('A PartiQL predicate.')),
        'ColumnNames?': type(ColumnNamesSchema).and(
          type('unknown').describe('A list of column names.'),
        ),
        'ColumnWildcard?': type(ColumnWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          ),
        ),
        'VersionId?': type(VersionStringSchema).and(
          type('unknown').describe('The ID of the data cells filter version.'),
        ),
      }).describe('A structure that describes certain columns on certain rows.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
