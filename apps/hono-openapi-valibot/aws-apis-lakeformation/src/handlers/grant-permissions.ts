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
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  PermissionSchema,
  GrantPermissionsResponseSchema,
  DataLakePrincipalStringSchema,
} from '../components'

export const grantPermissionsHandler = new Hono().post(
  '/GrantPermissions',
  describeRoute({
    operationId: 'GrantPermissions',
    description:
      '<p>Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.</p> <p>For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GrantPermissionsResponseSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      Principal: v.pipe(
        v.partial(
          v.object({
            DataLakePrincipalIdentifier: v.intersect([
              DataLakePrincipalStringSchema,
              v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
            ]),
          }),
        ),
        v.description(
          'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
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
      Permissions: v.pipe(
        v.array(PermissionSchema),
        v.description(
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        ),
      ),
      PermissionsWithGrantOption: v.optional(
        v.pipe(
          v.array(PermissionSchema),
          v.description(
            'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
