import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteDataCellsFilterHandler = new Hono().post(
  '/DeleteDataCellsFilter',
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
        TableCatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the catalog to which the table belongs.'),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A database in the Glue Data Catalog.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A table in the database.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name given by the user to the data filter cell.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
