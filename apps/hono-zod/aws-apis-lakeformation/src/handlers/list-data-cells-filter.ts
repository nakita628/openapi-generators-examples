import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CatalogIdStringSchema, NameStringSchema, TableWildcardSchema } from '../components'

export const listDataCellsFilterHandler = new Hono().post(
  '/ListDataCellsFilter',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      Table: z
        .object({
          CatalogId: z
            .intersection(
              CatalogIdStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                }),
            )
            .exactOptional(),
          DatabaseName: z
            .intersection(
              NameStringSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                }),
            )
            .exactOptional(),
          Name: z
            .intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' }))
            .exactOptional(),
          TableWildcard: z
            .intersection(
              TableWildcardSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .meta({ description: 'A continuation token, if this is a continuation call.' })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The maximum size of the response.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
