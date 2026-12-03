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
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  DataLakePrincipalStringSchema,
  ListPermissionsResponseSchema,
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

export const listPermissionsHandler = new Hono().post(
  '/ListPermissions',
  describeRoute({
    operationId: 'ListPermissions',
    description:
      '<p>Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER.</p> <p>This operation returns only those permissions that have been explicitly granted.</p> <p>For information about permissions, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListPermissionsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        Principal: Type.Optional(
          Type.Object(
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
        ),
        ResourceType: Type.Optional(
          Type.Union(
            [
              Type.Literal('CATALOG'),
              Type.Literal('DATABASE'),
              Type.Literal('TABLE'),
              Type.Literal('DATA_LOCATION'),
              Type.Literal('LF_TAG'),
              Type.Literal('LF_TAG_POLICY'),
              Type.Literal('LF_TAG_POLICY_DATABASE'),
              Type.Literal('LF_TAG_POLICY_TABLE'),
            ],
            { description: 'Specifies a resource type to filter the permissions returned.' },
          ),
        ),
        Resource: Type.Optional(
          Type.Object(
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
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'The maximum number of results to return.',
          }),
        ),
        IncludeRelated: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 5,
            description: 'Indicates that related permissions should be included in the results.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
