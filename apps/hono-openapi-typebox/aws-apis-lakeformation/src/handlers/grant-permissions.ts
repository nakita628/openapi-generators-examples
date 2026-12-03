import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CatalogResourceSchema,
  DatabaseResourceSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
  DataLocationResourceSchema,
  DataCellsFilterResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  PermissionSchema,
  GrantPermissionsResponseSchema,
  DataLakePrincipalStringSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const grantPermissionsHandler = new Hono().post(
  '/GrantPermissions',
  describeRoute({
    operationId: 'GrantPermissions',
    description:
      '<p>Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.</p> <p>For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GrantPermissionsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        CatalogId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
        ),
        Principal: Type.Object(
          {
            DataLakePrincipalIdentifier: Type.Optional(
              Type.Intersect([
                DataLakePrincipalStringSchema,
                Type.Any({ description: 'An identifier for the Lake Formation principal.' }),
              ]),
            ),
          },
          {
            description:
              'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
          },
        ),
        Resource: Type.Object(
          {
            Catalog: Type.Optional(
              Type.Intersect([
                CatalogResourceSchema,
                Type.Any({
                  description:
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                }),
              ]),
            ),
            Database: Type.Optional(
              Type.Intersect([
                DatabaseResourceSchema,
                Type.Any({
                  description:
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                }),
              ]),
            ),
            Table: Type.Optional(
              Type.Intersect([
                TableResourceSchema,
                Type.Any({
                  description:
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                }),
              ]),
            ),
            TableWithColumns: Type.Optional(
              Type.Intersect([
                TableWithColumnsResourceSchema,
                Type.Any({
                  description:
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                }),
              ]),
            ),
            DataLocation: Type.Optional(
              Type.Intersect([
                DataLocationResourceSchema,
                Type.Any({
                  description:
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                }),
              ]),
            ),
            DataCellsFilter: Type.Optional(
              Type.Intersect([
                DataCellsFilterResourceSchema,
                Type.Any({ description: 'A data cell filter.' }),
              ]),
            ),
            LFTag: Type.Optional(
              Type.Intersect([
                LFTagKeyResourceSchema,
                Type.Any({ description: 'The LF-tag key and values attached to a resource.' }),
              ]),
            ),
            LFTagPolicy: Type.Optional(
              Type.Intersect([
                LFTagPolicyResourceSchema,
                Type.Any({
                  description:
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                }),
              ]),
            ),
          },
          { description: 'A structure for the resource.' },
        ),
        Permissions: Type.Array(PermissionSchema, {
          description:
            'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        }),
        PermissionsWithGrantOption: Type.Optional(
          Type.Array(PermissionSchema, {
            description:
              'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
