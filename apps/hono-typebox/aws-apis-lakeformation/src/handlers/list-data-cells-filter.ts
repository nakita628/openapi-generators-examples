import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CatalogIdStringSchema, NameStringSchema, TableWildcardSchema } from '../components'

export const listDataCellsFilterHandler = new Hono().post(
  '/ListDataCellsFilter',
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
      Table: Type.Optional(
        Type.Object(
          {
            CatalogId: Type.Optional(
              Type.Intersect([
                CatalogIdStringSchema,
                Type.Any({
                  description:
                    'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                }),
              ]),
            ),
            DatabaseName: Type.Optional(
              Type.Intersect([
                NameStringSchema,
                Type.Any({
                  description:
                    'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                }),
              ]),
            ),
            Name: Type.Optional(
              Type.Intersect([
                NameStringSchema,
                Type.Any({ description: 'The name of the table.' }),
              ]),
            ),
            TableWildcard: Type.Optional(
              Type.Intersect([
                TableWildcardSchema,
                Type.Any({
                  description:
                    '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                }),
              ]),
            ),
          },
          {
            description:
              'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          },
        ),
      ),
      NextToken: Type.Optional(
        Type.String({ description: 'A continuation token, if this is a continuation call.' }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'The maximum size of the response.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
