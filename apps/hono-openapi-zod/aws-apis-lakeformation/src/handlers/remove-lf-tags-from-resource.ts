import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CatalogResourceSchema,
  DatabaseResourceSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
  DataLocationResourceSchema,
  DataCellsFilterResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  LFTagPairSchema,
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  GlueEncryptionExceptionSchema,
  RemoveLFTagsFromResourceResponseSchema,
} from '../components'

export const removeLfTagsFromResourceHandler = new Hono().post(
  '/RemoveLFTagsFromResource',
  describeRoute({
    operationId: 'RemoveLFTagsFromResource',
    description:
      'Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in <code>tableWithColumns</code> to specify column input.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RemoveLFTagsFromResourceResponseSchema) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
    },
  }),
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
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      Resource: z
        .object({
          Catalog: z
            .intersection(
              CatalogResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                }),
            )
            .exactOptional(),
          Database: z
            .intersection(
              DatabaseResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                }),
            )
            .exactOptional(),
          Table: z
            .intersection(
              TableResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                }),
            )
            .exactOptional(),
          TableWithColumns: z
            .intersection(
              TableWithColumnsResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                }),
            )
            .exactOptional(),
          DataLocation: z
            .intersection(
              DataLocationResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                }),
            )
            .exactOptional(),
          DataCellsFilter: z
            .intersection(
              DataCellsFilterResourceSchema,
              z.any().meta({ description: 'A data cell filter.' }),
            )
            .exactOptional(),
          LFTag: z
            .intersection(
              LFTagKeyResourceSchema,
              z.any().meta({ description: 'The LF-tag key and values attached to a resource.' }),
            )
            .exactOptional(),
          LFTagPolicy: z
            .intersection(
              LFTagPolicyResourceSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A structure for the resource.' }),
      LFTags: z
        .array(LFTagPairSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The LF-tags to be removed from the resource.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
