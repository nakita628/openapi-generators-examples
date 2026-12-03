import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteDataCellsFilterHandler = new Hono().post(
  '/DeleteDataCellsFilter',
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
      TableCatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The ID of the catalog to which the table belongs.' })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A database in the Glue Data Catalog.' })
        .exactOptional(),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A table in the database.' })
        .exactOptional(),
      Name: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name given by the user to the data filter cell.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
