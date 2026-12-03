import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  NameStringSchema,
  ListDataCellsFilterResponseSchema,
  TableWildcardSchema,
} from '../components'

export const listDataCellsFilterHandler = new Hono().post(
  '/ListDataCellsFilter',
  describeRoute({
    operationId: 'ListDataCellsFilter',
    description: 'Lists all the data cell filters on a table.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDataCellsFilterResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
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
  validator(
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
