import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      TableData: z
        .object({
          TableCatalogId: z
            .intersection(
              CatalogIdStringSchema,
              z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
            )
            .exactOptional(),
          DatabaseName: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
            )
            .exactOptional(),
          TableName: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'A table in the database.' }),
            )
            .exactOptional(),
          Name: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
            )
            .exactOptional(),
          RowFilter: z
            .intersection(RowFilterSchema, z.any().meta({ description: 'A PartiQL predicate.' }))
            .exactOptional(),
          ColumnNames: z
            .intersection(
              ColumnNamesSchema,
              z.any().meta({ description: 'A list of column names.' }),
            )
            .exactOptional(),
          ColumnWildcard: z
            .intersection(
              ColumnWildcardSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                }),
            )
            .exactOptional(),
          VersionId: z
            .intersection(
              VersionStringSchema,
              z.any().meta({ description: 'The ID of the data cells filter version.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A structure that describes certain columns on certain rows.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
