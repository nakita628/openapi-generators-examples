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
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  DataLakePrincipalStringSchema,
  ListPermissionsResponseSchema,
} from '../components'

export const listPermissionsHandler = new Hono().post(
  '/ListPermissions',
  describeRoute({
    operationId: 'ListPermissions',
    description:
      '<p>Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER.</p> <p>This operation returns only those permissions that have been explicitly granted.</p> <p>For information about permissions, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPermissionsResponseSchema) } },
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
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    v.partial(
      v.object({
        CatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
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
        ResourceType: v.pipe(
          v.picklist([
            'CATALOG',
            'DATABASE',
            'TABLE',
            'DATA_LOCATION',
            'LF_TAG',
            'LF_TAG_POLICY',
            'LF_TAG_POLICY_DATABASE',
            'LF_TAG_POLICY_TABLE',
          ]),
          v.description('Specifies a resource type to filter the permissions returned.'),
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
        NextToken: v.pipe(
          v.string(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('The maximum number of results to return.'),
        ),
        IncludeRelated: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description('Indicates that related permissions should be included in the results.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
