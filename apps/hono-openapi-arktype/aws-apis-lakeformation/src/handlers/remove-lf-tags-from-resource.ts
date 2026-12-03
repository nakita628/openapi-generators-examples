import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator(
    'json',
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      LFTags: type(type(LFTagPairSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The LF-tags to be removed from the resource.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
