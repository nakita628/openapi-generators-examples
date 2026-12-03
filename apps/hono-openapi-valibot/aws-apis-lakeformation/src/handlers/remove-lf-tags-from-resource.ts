import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'json',
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      Resource: v.pipe(
        v.partial(
          v.object({
            Catalog: v.intersect([
              CatalogResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                ),
              ),
            ]),
            Database: v.intersect([
              DatabaseResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                ),
              ),
            ]),
            Table: v.intersect([
              TableResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                ),
              ),
            ]),
            TableWithColumns: v.intersect([
              TableWithColumnsResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                ),
              ),
            ]),
            DataLocation: v.intersect([
              DataLocationResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The location of an Amazon S3 path where permissions are granted or revoked. ',
                ),
              ),
            ]),
            DataCellsFilter: v.intersect([
              DataCellsFilterResourceSchema,
              v.pipe(v.any(), v.description('A data cell filter.')),
            ]),
            LFTag: v.intersect([
              LFTagKeyResourceSchema,
              v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
            ]),
            LFTagPolicy: v.intersect([
              LFTagPolicyResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A list of LF-tag conditions that define a resource's LF-tag policy.",
                ),
              ),
            ]),
          }),
        ),
        v.description('A structure for the resource.'),
      ),
      LFTags: v.pipe(
        v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50)),
        v.description('The LF-tags to be removed from the resource.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
