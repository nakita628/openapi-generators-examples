import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CatalogIdStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CatalogIdString' }),
)

export type CatalogIdString = v.InferOutput<typeof CatalogIdStringSchema>

export const LFTagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'LFTagKey' }),
)

export type LFTagKey = v.InferOutput<typeof LFTagKeySchema>

export const LFTagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\*\/=+\-@%]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'LFTagValue' }),
)

export type LFTagValue = v.InferOutput<typeof LFTagValueSchema>

export const TagValueListSchema = v.pipe(
  v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagValueList' }),
)

export type TagValueList = v.InferOutput<typeof TagValueListSchema>

export const LFTagPairSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ]),
      ),
      TagKey: v.intersect([
        LFTagKeySchema,
        v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of possible values an attribute can take.')),
      ]),
    }),
    v.description('A structure containing an LF-tag key-value pair.'),
  ),
  v.metadata({ ref: 'LFTagPair' }),
)

export type LFTagPair = v.InferOutput<typeof LFTagPairSchema>

export const NameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'NameString' }),
)

export type NameString = v.InferOutput<typeof NameStringSchema>

export const DescriptionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DescriptionString' }),
)

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The code associated with this error.')),
        ]),
        ErrorMessage: v.intersect([
          DescriptionStringSchema,
          v.pipe(v.any(), v.description('A message describing the error.')),
        ]),
      }),
    ),
    v.description('Contains details about an error.'),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const LFTagErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LFTag: v.intersect([
          LFTagPairSchema,
          v.pipe(v.any(), v.description('The key-name of the LF-tag.')),
        ]),
        Error: v.intersect([
          ErrorDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error that occurred with the attachment or detachment of the LF-tag.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
    ),
  ),
  v.metadata({ ref: 'LFTagError' }),
)

export type LFTagError = v.InferOutput<typeof LFTagErrorSchema>

export const LFTagErrorsSchema = v.pipe(
  v.array(LFTagErrorSchema),
  v.metadata({ ref: 'LFTagErrors' }),
)

export type LFTagErrors = v.InferOutput<typeof LFTagErrorsSchema>

export const AddLFTagsToResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failures: v.intersect([
        LFTagErrorsSchema,
        v.pipe(v.any(), v.description('A list of failures to tag the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddLFTagsToResourceResponse' }),
)

export type AddLFTagsToResourceResponse = v.InferOutput<typeof AddLFTagsToResourceResponseSchema>

export const CatalogResourceSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A structure for the catalog object.')),
  v.metadata({ ref: 'CatalogResource' }),
)

export type CatalogResource = v.InferOutput<typeof CatalogResourceSchema>

export const DatabaseResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database resource. Unique to the Data Catalog.'),
        ),
      ]),
    }),
    v.description('A structure for the database object.'),
  ),
  v.metadata({ ref: 'DatabaseResource' }),
)

export type DatabaseResource = v.InferOutput<typeof DatabaseResourceSchema>

export const TableWildcardSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('A wildcard object representing every table under a database.'),
  ),
  v.metadata({ ref: 'TableWildcard' }),
)

export type TableWildcard = v.InferOutput<typeof TableWildcardSchema>

export const TableResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
            ),
          ),
        ]),
      ),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
          ),
        ),
      ]),
      Name: v.optional(
        v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The name of the table.'))]),
      ),
      TableWildcard: v.optional(
        v.intersect([
          TableWildcardSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
    ),
  ),
  v.metadata({ ref: 'TableResource' }),
)

export type TableResource = v.InferOutput<typeof TableResourceSchema>

export const ColumnNamesSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'ColumnNames' }),
)

export type ColumnNames = v.InferOutput<typeof ColumnNamesSchema>

export const ColumnWildcardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExcludedColumnNames: v.intersect([
          ColumnNamesSchema,
          v.pipe(
            v.any(),
            v.description('Excludes column names. Any column with this name will be excluded.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A wildcard object, consisting of an optional list of excluded column names or indexes.',
    ),
  ),
  v.metadata({ ref: 'ColumnWildcard' }),
)

export type ColumnWildcard = v.InferOutput<typeof ColumnWildcardSchema>

export const TableWithColumnsResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
            ),
          ),
        ]),
      ),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database for the table with columns resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
          ),
        ),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the table resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
      ]),
      ColumnNames: v.optional(
        v.intersect([
          ColumnNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of column names for the table. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
            ),
          ),
        ]),
      ),
      ColumnWildcard: v.optional(
        v.intersect([
          ColumnWildcardSchema,
          v.pipe(
            v.any(),
            v.description(
              'A wildcard specified by a <code>ColumnWildcard</code> object. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'TableWithColumnsResource' }),
)

export type TableWithColumnsResource = v.InferOutput<typeof TableWithColumnsResourceSchema>

export const ResourceArnStringSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceArnString' }))

export type ResourceArnString = v.InferOutput<typeof ResourceArnStringSchema>

export const DataLocationResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog where the location is registered with Lake Formation. By default, it is the account ID of the caller.',
            ),
          ),
        ]),
      ),
      ResourceArn: v.intersect([
        ResourceArnStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that uniquely identifies the data location resource.',
          ),
        ),
      ]),
    }),
    v.description(
      'A structure for a data location object where permissions are granted or revoked. ',
    ),
  ),
  v.metadata({ ref: 'DataLocationResource' }),
)

export type DataLocationResource = v.InferOutput<typeof DataLocationResourceSchema>

export const DataCellsFilterResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TableCatalogId: v.intersect([
          CatalogIdStringSchema,
          v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
        ]),
        TableName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the table.')),
        ]),
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the data cells filter. ')),
        ]),
      }),
    ),
    v.description('A structure for a data cells filter resource. '),
  ),
  v.metadata({ ref: 'DataCellsFilterResource' }),
)

export type DataCellsFilterResource = v.InferOutput<typeof DataCellsFilterResourceSchema>

export const LFTagKeyResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ]),
      ),
      TagKey: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of possible values an attribute can take.')),
      ]),
    }),
    v.description('A structure containing an LF-tag key and values for a resource.'),
  ),
  v.metadata({ ref: 'LFTagKeyResource' }),
)

export type LFTagKeyResource = v.InferOutput<typeof LFTagKeyResourceSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['DATABASE', 'TABLE']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const LFTagSchema = v.pipe(
  v.pipe(
    v.object({
      TagKey: v.intersect([
        LFTagKeySchema,
        v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of possible values an attribute can take.')),
      ]),
    }),
    v.description(
      "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
    ),
  ),
  v.metadata({ ref: 'LFTag' }),
)

export type LFTag = v.InferOutput<typeof LFTagSchema>

export const ExpressionSchema = v.pipe(v.array(LFTagSchema), v.metadata({ ref: 'Expression' }))

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const LFTagPolicyResourceSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ]),
      ),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type for which the LF-tag policy applies.')),
      ]),
      Expression: v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description("A list of LF-tag conditions that apply to the resource's LF-tag policy."),
        ),
      ]),
    }),
    v.description(
      "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
    ),
  ),
  v.metadata({ ref: 'LFTagPolicyResource' }),
)

export type LFTagPolicyResource = v.InferOutput<typeof LFTagPolicyResourceSchema>

export const EntityNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntityNotFoundException' }),
)

export type EntityNotFoundException = v.InferOutput<typeof EntityNotFoundExceptionSchema>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const OperationTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationTimeoutException' }),
)

export type OperationTimeoutException = v.InferOutput<typeof OperationTimeoutExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AccessKeyIdStringSchema = v.pipe(v.string(), v.metadata({ ref: 'AccessKeyIdString' }))

export type AccessKeyIdString = v.InferOutput<typeof AccessKeyIdStringSchema>

export const SecretAccessKeyStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SecretAccessKeyString' }),
)

export type SecretAccessKeyString = v.InferOutput<typeof SecretAccessKeyStringSchema>

export const SessionTokenStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SessionTokenString' }),
)

export type SessionTokenString = v.InferOutput<typeof SessionTokenStringSchema>

export const ExpirationTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExpirationTimestamp' }),
)

export type ExpirationTimestamp = v.InferOutput<typeof ExpirationTimestampSchema>

export const AssumeDecoratedRoleWithSAMLResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        AccessKeyIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access key ID for the temporary credentials. (The access key consists of an access key ID and a secret key).',
          ),
        ),
      ]),
      SecretAccessKey: v.intersect([
        SecretAccessKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The secret key for the temporary credentials. (The access key consists of an access key ID and a secret key).',
          ),
        ),
      ]),
      SessionToken: v.intersect([
        SessionTokenStringSchema,
        v.pipe(v.any(), v.description('The session token for the temporary credentials.')),
      ]),
      Expiration: v.intersect([
        ExpirationTimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the temporary credentials expire.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssumeDecoratedRoleWithSAMLResponse' }),
)

export type AssumeDecoratedRoleWithSAMLResponse = v.InferOutput<
  typeof AssumeDecoratedRoleWithSAMLResponseSchema
>

export const IdentifierSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const DataLakePrincipalStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'DataLakePrincipalString' }),
)

export type DataLakePrincipalString = v.InferOutput<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataLakePrincipalIdentifier: v.intersect([
          DataLakePrincipalStringSchema,
          v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
        ]),
      }),
    ),
    v.description('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
  ),
  v.metadata({ ref: 'DataLakePrincipal' }),
)

export type DataLakePrincipal = v.InferOutput<typeof DataLakePrincipalSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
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
            v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
          ),
        ]),
      }),
    ),
    v.description('A structure for the resource.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PermissionSchema = v.pipe(
  v.picklist([
    'ALL',
    'SELECT',
    'ALTER',
    'DROP',
    'DELETE',
    'INSERT',
    'DESCRIBE',
    'CREATE_DATABASE',
    'CREATE_TABLE',
    'DATA_LOCATION_ACCESS',
    'CREATE_TAG',
    'ASSOCIATE',
  ]),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.pipe(
  v.array(PermissionSchema),
  v.metadata({ ref: 'PermissionList' }),
)

export type PermissionList = v.InferOutput<typeof PermissionListSchema>

export const BatchPermissionsRequestEntrySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the batch permissions request entry.'),
        ),
      ]),
      Principal: v.optional(
        v.intersect([
          DataLakePrincipalSchema,
          v.pipe(v.any(), v.description('The principal to be granted a permission.')),
        ]),
      ),
      Resource: v.optional(
        v.intersect([
          ResourceSchema,
          v.pipe(
            v.any(),
            v.description('The resource to which the principal is to be granted a permission.'),
          ),
        ]),
      ),
      Permissions: v.optional(
        v.intersect([
          PermissionListSchema,
          v.pipe(v.any(), v.description('The permissions to be granted.')),
        ]),
      ),
      PermissionsWithGrantOption: v.optional(
        v.intersect([
          PermissionListSchema,
          v.pipe(v.any(), v.description('Indicates if the option to pass permissions is granted.')),
        ]),
      ),
    }),
    v.description('A permission to a resource granted by batch operation to the principal.'),
  ),
  v.metadata({ ref: 'BatchPermissionsRequestEntry' }),
)

export type BatchPermissionsRequestEntry = v.InferOutput<typeof BatchPermissionsRequestEntrySchema>

export const BatchPermissionsFailureEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequestEntry: v.intersect([
          BatchPermissionsRequestEntrySchema,
          v.pipe(v.any(), v.description('An identifier for an entry of the batch request.')),
        ]),
        Error: v.intersect([
          ErrorDetailSchema,
          v.pipe(
            v.any(),
            v.description('An error message that applies to the failure of the entry.'),
          ),
        ]),
      }),
    ),
    v.description('A list of failures when performing a batch grant or batch revoke operation.'),
  ),
  v.metadata({ ref: 'BatchPermissionsFailureEntry' }),
)

export type BatchPermissionsFailureEntry = v.InferOutput<typeof BatchPermissionsFailureEntrySchema>

export const BatchPermissionsFailureListSchema = v.pipe(
  v.array(BatchPermissionsFailureEntrySchema),
  v.metadata({ ref: 'BatchPermissionsFailureList' }),
)

export type BatchPermissionsFailureList = v.InferOutput<typeof BatchPermissionsFailureListSchema>

export const BatchGrantPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failures: v.intersect([
        BatchPermissionsFailureListSchema,
        v.pipe(v.any(), v.description('A list of failures to grant permissions to the resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGrantPermissionsResponse' }),
)

export type BatchGrantPermissionsResponse = v.InferOutput<
  typeof BatchGrantPermissionsResponseSchema
>

export const BatchRevokePermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failures: v.intersect([
        BatchPermissionsFailureListSchema,
        v.pipe(
          v.any(),
          v.description('A list of failures to revoke permissions to the resources.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchRevokePermissionsResponse' }),
)

export type BatchRevokePermissionsResponse = v.InferOutput<
  typeof BatchRevokePermissionsResponseSchema
>

export const CancelTransactionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelTransactionResponse' }),
)

export type CancelTransactionResponse = v.InferOutput<typeof CancelTransactionResponseSchema>

export const TransactionCommittedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionCommittedException' }),
)

export type TransactionCommittedException = v.InferOutput<
  typeof TransactionCommittedExceptionSchema
>

export const TransactionCommitInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionCommitInProgressException' }),
)

export type TransactionCommitInProgressException = v.InferOutput<
  typeof TransactionCommitInProgressExceptionSchema
>

export const TransactionStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'COMMITTED', 'ABORTED', 'COMMIT_IN_PROGRESS']),
  v.metadata({ ref: 'TransactionStatus' }),
)

export type TransactionStatus = v.InferOutput<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransactionStatus: v.intersect([
        TransactionStatusSchema,
        v.pipe(v.any(), v.description('The status of the transaction.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CommitTransactionResponse' }),
)

export type CommitTransactionResponse = v.InferOutput<typeof CommitTransactionResponseSchema>

export const TransactionCanceledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionCanceledException' }),
)

export type TransactionCanceledException = v.InferOutput<typeof TransactionCanceledExceptionSchema>

export const CreateDataCellsFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateDataCellsFilterResponse' }),
)

export type CreateDataCellsFilterResponse = v.InferOutput<
  typeof CreateDataCellsFilterResponseSchema
>

export const PredicateStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PredicateString' }),
)

export type PredicateString = v.InferOutput<typeof PredicateStringSchema>

export const AllRowsWildcardSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('A structure that you pass to indicate you want all rows in a filter. '),
  ),
  v.metadata({ ref: 'AllRowsWildcard' }),
)

export type AllRowsWildcard = v.InferOutput<typeof AllRowsWildcardSchema>

export const RowFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilterExpression: v.intersect([
          PredicateStringSchema,
          v.pipe(v.any(), v.description('A filter expression.')),
        ]),
        AllRowsWildcard: v.intersect([
          AllRowsWildcardSchema,
          v.pipe(v.any(), v.description('A wildcard for all rows.')),
        ]),
      }),
    ),
    v.description('A PartiQL predicate.'),
  ),
  v.metadata({ ref: 'RowFilter' }),
)

export type RowFilter = v.InferOutput<typeof RowFilterSchema>

export const VersionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'VersionString' }),
)

export type VersionString = v.InferOutput<typeof VersionStringSchema>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNumberLimitExceededException' }),
)

export type ResourceNumberLimitExceededException = v.InferOutput<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const CreateLFTagResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateLFTagResponse' }),
)

export type CreateLFTagResponse = v.InferOutput<typeof CreateLFTagResponseSchema>

export const DeleteDataCellsFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDataCellsFilterResponse' }),
)

export type DeleteDataCellsFilterResponse = v.InferOutput<
  typeof DeleteDataCellsFilterResponseSchema
>

export const DeleteLFTagResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLFTagResponse' }),
)

export type DeleteLFTagResponse = v.InferOutput<typeof DeleteLFTagResponseSchema>

export const DeleteObjectsOnCancelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteObjectsOnCancelResponse' }),
)

export type DeleteObjectsOnCancelResponse = v.InferOutput<
  typeof DeleteObjectsOnCancelResponseSchema
>

export const URISchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'URI' }),
)

export type URI = v.InferOutput<typeof URISchema>

export const ETagStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ETagString' }),
)

export type ETagString = v.InferOutput<typeof ETagStringSchema>

export const VirtualObjectSchema = v.pipe(
  v.pipe(
    v.object({
      Uri: v.intersect([
        URISchema,
        v.pipe(v.any(), v.description('The path to the Amazon S3 object. Must start with s3://')),
      ]),
      ETag: v.optional(
        v.intersect([
          ETagStringSchema,
          v.pipe(v.any(), v.description('The ETag of the Amazon S3 object.')),
        ]),
      ),
    }),
    v.description(
      'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
    ),
  ),
  v.metadata({ ref: 'VirtualObject' }),
)

export type VirtualObject = v.InferOutput<typeof VirtualObjectSchema>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const DeregisterResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterResourceResponse' }),
)

export type DeregisterResourceResponse = v.InferOutput<typeof DeregisterResourceResponseSchema>

export const IAMRoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
  v.metadata({ ref: 'IAMRoleArn' }),
)

export type IAMRoleArn = v.InferOutput<typeof IAMRoleArnSchema>

export const LastModifiedTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastModifiedTimestamp' }),
)

export type LastModifiedTimestamp = v.InferOutput<typeof LastModifiedTimestampSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const ResourceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceArn: v.intersect([
          ResourceArnStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
        ]),
        RoleArn: v.intersect([
          IAMRoleArnSchema,
          v.pipe(v.any(), v.description('The IAM role that registered a resource.')),
        ]),
        LastModified: v.intersect([
          LastModifiedTimestampSchema,
          v.pipe(v.any(), v.description('The date and time the resource was last modified.')),
        ]),
        WithFederation: v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description('Whether or not the resource is a federated resource.')),
        ]),
      }),
    ),
    v.description('A structure containing information about an Lake Formation resource.'),
  ),
  v.metadata({ ref: 'ResourceInfo' }),
)

export type ResourceInfo = v.InferOutput<typeof ResourceInfoSchema>

export const DescribeResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceInfo: v.intersect([
        ResourceInfoSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing information about an Lake Formation resource.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourceResponse' }),
)

export type DescribeResourceResponse = v.InferOutput<typeof DescribeResourceResponseSchema>

export const TransactionIdStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'TransactionIdString' }),
)

export type TransactionIdString = v.InferOutput<typeof TransactionIdStringSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TransactionDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransactionId: v.intersect([
          TransactionIdStringSchema,
          v.pipe(v.any(), v.description('The ID of the transaction.')),
        ]),
        TransactionStatus: v.intersect([
          TransactionStatusSchema,
          v.pipe(v.any(), v.description('A status of ACTIVE, COMMITTED, or ABORTED.')),
        ]),
        TransactionStartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the transaction started.')),
        ]),
        TransactionEndTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the transaction committed or aborted, if it is not currently active.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure that contains information about a transaction.'),
  ),
  v.metadata({ ref: 'TransactionDescription' }),
)

export type TransactionDescription = v.InferOutput<typeof TransactionDescriptionSchema>

export const DescribeTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransactionDescription: v.intersect([
        TransactionDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a <code>TransactionDescription</code> object containing information about the transaction.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTransactionResponse' }),
)

export type DescribeTransactionResponse = v.InferOutput<typeof DescribeTransactionResponseSchema>

export const ExtendTransactionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExtendTransactionResponse' }),
)

export type ExtendTransactionResponse = v.InferOutput<typeof ExtendTransactionResponseSchema>

export const DataCellsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      TableCatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
      ]),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A table in the database.')),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name given by the user to the data filter cell.')),
      ]),
      RowFilter: v.optional(
        v.intersect([RowFilterSchema, v.pipe(v.any(), v.description('A PartiQL predicate.'))]),
      ),
      ColumnNames: v.optional(
        v.intersect([ColumnNamesSchema, v.pipe(v.any(), v.description('A list of column names.'))]),
      ),
      ColumnWildcard: v.optional(
        v.intersect([
          ColumnWildcardSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
            ),
          ),
        ]),
      ),
      VersionId: v.optional(
        v.intersect([
          VersionStringSchema,
          v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
        ]),
      ),
    }),
    v.description('A structure that describes certain columns on certain rows.'),
  ),
  v.metadata({ ref: 'DataCellsFilter' }),
)

export type DataCellsFilter = v.InferOutput<typeof DataCellsFilterSchema>

export const GetDataCellsFilterResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataCellsFilter: v.intersect([
        DataCellsFilterSchema,
        v.pipe(
          v.any(),
          v.description('A structure that describes certain columns on certain rows.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataCellsFilterResponse' }),
)

export type GetDataCellsFilterResponse = v.InferOutput<typeof GetDataCellsFilterResponseSchema>

export const DataLakePrincipalListSchema = v.pipe(
  v.pipe(v.array(DataLakePrincipalSchema), v.minLength(0), v.maxLength(30)),
  v.metadata({ ref: 'DataLakePrincipalList' }),
)

export type DataLakePrincipalList = v.InferOutput<typeof DataLakePrincipalListSchema>

export const PrincipalPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Principal: v.intersect([
          DataLakePrincipalSchema,
          v.pipe(v.any(), v.description('The principal who is granted permissions.')),
        ]),
        Permissions: v.intersect([
          PermissionListSchema,
          v.pipe(v.any(), v.description('The permissions that are granted to the principal.')),
        ]),
      }),
    ),
    v.description('Permissions granted to a principal.'),
  ),
  v.metadata({ ref: 'PrincipalPermissions' }),
)

export type PrincipalPermissions = v.InferOutput<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = v.pipe(
  v.array(PrincipalPermissionsSchema),
  v.metadata({ ref: 'PrincipalPermissionsList' }),
)

export type PrincipalPermissionsList = v.InferOutput<typeof PrincipalPermissionsListSchema>

export const ParametersMapValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(512000)),
  v.metadata({ ref: 'ParametersMapValue' }),
)

export type ParametersMapValue = v.InferOutput<typeof ParametersMapValueSchema>

export const ParametersMapSchema = v.pipe(
  v.record(v.string(), ParametersMapValueSchema),
  v.metadata({ ref: 'ParametersMap' }),
)

export type ParametersMap = v.InferOutput<typeof ParametersMapSchema>

export const TrustedResourceOwnersSchema = v.pipe(
  v.array(CatalogIdStringSchema),
  v.metadata({ ref: 'TrustedResourceOwners' }),
)

export type TrustedResourceOwners = v.InferOutput<typeof TrustedResourceOwnersSchema>

export const AuthorizedSessionTagValueListSchema = v.pipe(
  v.array(NameStringSchema),
  v.metadata({ ref: 'AuthorizedSessionTagValueList' }),
)

export type AuthorizedSessionTagValueList = v.InferOutput<
  typeof AuthorizedSessionTagValueListSchema
>

export const DataLakeSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataLakeAdmins: v.intersect([
          DataLakePrincipalListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
            ),
          ),
        ]),
        CreateDatabaseDefaultPermissions: v.intersect([
          PrincipalPermissionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
            ),
          ),
        ]),
        CreateTableDefaultPermissions: v.intersect([
          PrincipalPermissionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
            ),
          ),
        ]),
        Parameters: v.intersect([
          ParametersMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
            ),
          ),
        ]),
        TrustedResourceOwners: v.intersect([
          TrustedResourceOwnersSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
            ),
          ),
        ]),
        AllowExternalDataFiltering: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
            ),
          ),
        ]),
        ExternalDataFilteringAllowList: v.intersect([
          DataLakePrincipalListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
            ),
          ),
        ]),
        AuthorizedSessionTagValueList: v.intersect([
          AuthorizedSessionTagValueListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
    ),
  ),
  v.metadata({ ref: 'DataLakeSettings' }),
)

export type DataLakeSettings = v.InferOutput<typeof DataLakeSettingsSchema>

export const GetDataLakeSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataLakeSettings: v.intersect([
        DataLakeSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure representing a list of Lake Formation principals designated as data lake administrators.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataLakeSettingsResponse' }),
)

export type GetDataLakeSettingsResponse = v.InferOutput<typeof GetDataLakeSettingsResponseSchema>

export const RAMResourceShareArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RAMResourceShareArn' }),
)

export type RAMResourceShareArn = v.InferOutput<typeof RAMResourceShareArnSchema>

export const ResourceShareListSchema = v.pipe(
  v.array(RAMResourceShareArnSchema),
  v.metadata({ ref: 'ResourceShareList' }),
)

export type ResourceShareList = v.InferOutput<typeof ResourceShareListSchema>

export const DetailsMapSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceShare: v.intersect([
          ResourceShareListSchema,
          v.pipe(
            v.any(),
            v.description('A resource share ARN for a catalog resource shared through RAM.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
    ),
  ),
  v.metadata({ ref: 'DetailsMap' }),
)

export type DetailsMap = v.InferOutput<typeof DetailsMapSchema>

export const PrincipalResourcePermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Principal: v.intersect([
          DataLakePrincipalSchema,
          v.pipe(
            v.any(),
            v.description('The Data Lake principal to be granted or revoked permissions.'),
          ),
        ]),
        Resource: v.intersect([
          ResourceSchema,
          v.pipe(
            v.any(),
            v.description('The resource where permissions are to be granted or revoked.'),
          ),
        ]),
        Permissions: v.intersect([
          PermissionListSchema,
          v.pipe(
            v.any(),
            v.description('The permissions to be granted or revoked on the resource.'),
          ),
        ]),
        PermissionsWithGrantOption: v.intersect([
          PermissionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether to grant the ability to grant permissions (as a subset of permissions granted).',
            ),
          ),
        ]),
        AdditionalDetails: v.intersect([
          DetailsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'This attribute can be used to return any additional details of <code>PrincipalResourcePermissions</code>. Currently returns only as a RAM resource share ARN.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The permissions granted or revoked on a resource.'),
  ),
  v.metadata({ ref: 'PrincipalResourcePermissions' }),
)

export type PrincipalResourcePermissions = v.InferOutput<typeof PrincipalResourcePermissionsSchema>

export const PrincipalResourcePermissionsListSchema = v.pipe(
  v.array(PrincipalResourcePermissionsSchema),
  v.metadata({ ref: 'PrincipalResourcePermissionsList' }),
)

export type PrincipalResourcePermissionsList = v.InferOutput<
  typeof PrincipalResourcePermissionsListSchema
>

export const TokenSchema = v.pipe(v.string(), v.metadata({ ref: 'Token' }))

export type Token = v.InferOutput<typeof TokenSchema>

export const GetEffectivePermissionsForPathResponseSchema = v.pipe(
  v.partial(
    v.object({
      Permissions: v.intersect([
        PrincipalResourcePermissionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the permissions for the specified table or database resource located at the path in Amazon S3.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEffectivePermissionsForPathResponse' }),
)

export type GetEffectivePermissionsForPathResponse = v.InferOutput<
  typeof GetEffectivePermissionsForPathResponseSchema
>

export const GetLFTagResponseSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
      TagKey: v.intersect([
        LFTagKeySchema,
        v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of possible values an attribute can take.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLFTagResponse' }),
)

export type GetLFTagResponse = v.InferOutput<typeof GetLFTagResponseSchema>

export const ErrorMessageStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ErrorMessageString' }),
)

export type ErrorMessageString = v.InferOutput<typeof ErrorMessageStringSchema>

export const QueryStateStringSchema = v.pipe(
  v.picklist(['PENDING', 'WORKUNITS_AVAILABLE', 'ERROR', 'FINISHED', 'EXPIRED']),
  v.metadata({ ref: 'QueryStateString' }),
)

export type QueryStateString = v.InferOutput<typeof QueryStateStringSchema>

export const GetQueryStateResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Error: v.optional(
        v.intersect([
          ErrorMessageStringSchema,
          v.pipe(v.any(), v.description('An error message when the operation fails.')),
        ]),
      ),
      State: v.intersect([
        QueryStateStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of a query previously submitted. The possible states are:</p> <ul> <li> <p>PENDING: the query is pending.</p> </li> <li> <p>WORKUNITS_AVAILABLE: some work units are ready for retrieval and execution.</p> </li> <li> <p>FINISHED: the query planning finished successfully, and all work units are ready for retrieval and execution.</p> </li> <li> <p>ERROR: an error occurred with the query, such as an invalid query ID or a backend error.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('A structure for the output.'),
  ),
  v.metadata({ ref: 'GetQueryStateResponse' }),
)

export type GetQueryStateResponse = v.InferOutput<typeof GetQueryStateResponseSchema>

export const NumberOfMillisecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfMilliseconds' }),
)

export type NumberOfMilliseconds = v.InferOutput<typeof NumberOfMillisecondsSchema>

export const NumberOfBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfBytes' }),
)

export type NumberOfBytes = v.InferOutput<typeof NumberOfBytesSchema>

export const NumberOfItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfItems' }),
)

export type NumberOfItems = v.InferOutput<typeof NumberOfItemsSchema>

export const ExecutionStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AverageExecutionTimeMillis: v.intersect([
          NumberOfMillisecondsSchema,
          v.pipe(v.any(), v.description('The average time the request took to be executed.')),
        ]),
        DataScannedBytes: v.intersect([
          NumberOfBytesSchema,
          v.pipe(v.any(), v.description('The amount of data that was scanned in bytes.')),
        ]),
        WorkUnitsExecutedCount: v.intersect([
          NumberOfItemsSchema,
          v.pipe(v.any(), v.description('The number of work units executed.')),
        ]),
      }),
    ),
    v.description('Statistics related to the processing of a query statement.'),
  ),
  v.metadata({ ref: 'ExecutionStatistics' }),
)

export type ExecutionStatistics = v.InferOutput<typeof ExecutionStatisticsSchema>

export const PlanningStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EstimatedDataToScanBytes: v.intersect([
          NumberOfBytesSchema,
          v.pipe(v.any(), v.description('An estimate of the data that was scanned in bytes.')),
        ]),
        PlanningTimeMillis: v.intersect([
          NumberOfMillisecondsSchema,
          v.pipe(v.any(), v.description('The time that it took to process the request.')),
        ]),
        QueueTimeMillis: v.intersect([
          NumberOfMillisecondsSchema,
          v.pipe(v.any(), v.description('The time the request was in queue to be processed.')),
        ]),
        WorkUnitsGeneratedCount: v.intersect([
          NumberOfItemsSchema,
          v.pipe(v.any(), v.description('The number of work units generated.')),
        ]),
      }),
    ),
    v.description('Statistics related to the processing of a query statement.'),
  ),
  v.metadata({ ref: 'PlanningStatistics' }),
)

export type PlanningStatistics = v.InferOutput<typeof PlanningStatisticsSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const GetQueryStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionStatistics: v.intersect([
        ExecutionStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>ExecutionStatistics</code> structure containing execution statistics.',
          ),
        ),
      ]),
      PlanningStatistics: v.intersect([
        PlanningStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>PlanningStatistics</code> structure containing query planning statistics.',
          ),
        ),
      ]),
      QuerySubmissionTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the query was submitted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetQueryStatisticsResponse' }),
)

export type GetQueryStatisticsResponse = v.InferOutput<typeof GetQueryStatisticsResponseSchema>

export const StatisticsNotReadyYetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StatisticsNotReadyYetException' }),
)

export type StatisticsNotReadyYetException = v.InferOutput<
  typeof StatisticsNotReadyYetExceptionSchema
>

export const ExpiredExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ExpiredException' }))

export type ExpiredException = v.InferOutput<typeof ExpiredExceptionSchema>

export const ThrottledExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottledException' }))

export type ThrottledException = v.InferOutput<typeof ThrottledExceptionSchema>

export const LFTagsListSchema = v.pipe(
  v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'LFTagsList' }),
)

export type LFTagsList = v.InferOutput<typeof LFTagsListSchema>

export const ColumnLFTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of a column resource.')),
        ]),
        LFTags: v.intersect([
          LFTagsListSchema,
          v.pipe(v.any(), v.description('The LF-tags attached to a column resource.')),
        ]),
      }),
    ),
    v.description(
      'A structure containing the name of a column resource and the LF-tags attached to it.',
    ),
  ),
  v.metadata({ ref: 'ColumnLFTag' }),
)

export type ColumnLFTag = v.InferOutput<typeof ColumnLFTagSchema>

export const ColumnLFTagsListSchema = v.pipe(
  v.array(ColumnLFTagSchema),
  v.metadata({ ref: 'ColumnLFTagsList' }),
)

export type ColumnLFTagsList = v.InferOutput<typeof ColumnLFTagsListSchema>

export const GetResourceLFTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LFTagOnDatabase: v.intersect([
        LFTagsListSchema,
        v.pipe(v.any(), v.description('A list of LF-tags applied to a database resource.')),
      ]),
      LFTagsOnTable: v.intersect([
        LFTagsListSchema,
        v.pipe(v.any(), v.description('A list of LF-tags applied to a table resource.')),
      ]),
      LFTagsOnColumns: v.intersect([
        ColumnLFTagsListSchema,
        v.pipe(v.any(), v.description('A list of LF-tags applied to a column resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceLFTagsResponse' }),
)

export type GetResourceLFTagsResponse = v.InferOutput<typeof GetResourceLFTagsResponseSchema>

export const GlueEncryptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GlueEncryptionException' }),
)

export type GlueEncryptionException = v.InferOutput<typeof GlueEncryptionExceptionSchema>

export const PartitionValueStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PartitionValueString' }),
)

export type PartitionValueString = v.InferOutput<typeof PartitionValueStringSchema>

export const PartitionValuesListSchema = v.pipe(
  v.pipe(v.array(PartitionValueStringSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'PartitionValuesList' }),
)

export type PartitionValuesList = v.InferOutput<typeof PartitionValuesListSchema>

export const ObjectSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ObjectSize' }),
)

export type ObjectSize = v.InferOutput<typeof ObjectSizeSchema>

export const TableObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Uri: v.intersect([
          URISchema,
          v.pipe(v.any(), v.description('The Amazon S3 location of the object.')),
        ]),
        ETag: v.intersect([
          ETagStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
            ),
          ),
        ]),
        Size: v.intersect([
          ObjectSizeSchema,
          v.pipe(v.any(), v.description('The size of the Amazon S3 object in bytes.')),
        ]),
      }),
    ),
    v.description('Specifies the details of a governed table.'),
  ),
  v.metadata({ ref: 'TableObject' }),
)

export type TableObject = v.InferOutput<typeof TableObjectSchema>

export const TableObjectListSchema = v.pipe(
  v.array(TableObjectSchema),
  v.metadata({ ref: 'TableObjectList' }),
)

export type TableObjectList = v.InferOutput<typeof TableObjectListSchema>

export const PartitionObjectsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PartitionValues: v.intersect([
          PartitionValuesListSchema,
          v.pipe(v.any(), v.description('A list of partition values.')),
        ]),
        Objects: v.intersect([
          TableObjectListSchema,
          v.pipe(v.any(), v.description('A list of table objects')),
        ]),
      }),
    ),
    v.description('A structure containing a list of partition values and table objects.'),
  ),
  v.metadata({ ref: 'PartitionObjects' }),
)

export type PartitionObjects = v.InferOutput<typeof PartitionObjectsSchema>

export const PartitionedTableObjectsListSchema = v.pipe(
  v.array(PartitionObjectsSchema),
  v.metadata({ ref: 'PartitionedTableObjectsList' }),
)

export type PartitionedTableObjectsList = v.InferOutput<typeof PartitionedTableObjectsListSchema>

export const TokenStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'TokenString' }),
)

export type TokenString = v.InferOutput<typeof TokenStringSchema>

export const GetTableObjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Objects: v.intersect([
        PartitionedTableObjectsListSchema,
        v.pipe(v.any(), v.description('A list of objects organized by partition keys.')),
      ]),
      NextToken: v.intersect([
        TokenStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token indicating whether additional data is available.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTableObjectsResponse' }),
)

export type GetTableObjectsResponse = v.InferOutput<typeof GetTableObjectsResponseSchema>

export const GetTemporaryGluePartitionCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        AccessKeyIdStringSchema,
        v.pipe(v.any(), v.description('The access key ID for the temporary credentials.')),
      ]),
      SecretAccessKey: v.intersect([
        SecretAccessKeyStringSchema,
        v.pipe(v.any(), v.description('The secret key for the temporary credentials.')),
      ]),
      SessionToken: v.intersect([
        SessionTokenStringSchema,
        v.pipe(v.any(), v.description('The session token for the temporary credentials.')),
      ]),
      Expiration: v.intersect([
        ExpirationTimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the temporary credentials expire.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTemporaryGluePartitionCredentialsResponse' }),
)

export type GetTemporaryGluePartitionCredentialsResponse = v.InferOutput<
  typeof GetTemporaryGluePartitionCredentialsResponseSchema
>

export const ValueStringSchema = v.pipe(v.string(), v.metadata({ ref: 'ValueString' }))

export type ValueString = v.InferOutput<typeof ValueStringSchema>

export const ValueStringListSchema = v.pipe(
  v.pipe(v.array(ValueStringSchema), v.minLength(1)),
  v.metadata({ ref: 'ValueStringList' }),
)

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const AuditContextStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AuditContextString' }),
)

export type AuditContextString = v.InferOutput<typeof AuditContextStringSchema>

export const PermissionTypeSchema = v.pipe(
  v.picklist(['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION']),
  v.metadata({ ref: 'PermissionType' }),
)

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const PermissionTypeMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PermissionTypeMismatchException' }),
)

export type PermissionTypeMismatchException = v.InferOutput<
  typeof PermissionTypeMismatchExceptionSchema
>

export const GetTemporaryGlueTableCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        AccessKeyIdStringSchema,
        v.pipe(v.any(), v.description('The access key ID for the temporary credentials.')),
      ]),
      SecretAccessKey: v.intersect([
        SecretAccessKeyStringSchema,
        v.pipe(v.any(), v.description('The secret key for the temporary credentials.')),
      ]),
      SessionToken: v.intersect([
        SessionTokenStringSchema,
        v.pipe(v.any(), v.description('The session token for the temporary credentials.')),
      ]),
      Expiration: v.intersect([
        ExpirationTimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the temporary credentials expire.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTemporaryGlueTableCredentialsResponse' }),
)

export type GetTemporaryGlueTableCredentialsResponse = v.InferOutput<
  typeof GetTemporaryGlueTableCredentialsResponseSchema
>

export const ResultStreamSchema = v.pipe(v.string(), v.metadata({ ref: 'ResultStream' }))

export type ResultStream = v.InferOutput<typeof ResultStreamSchema>

export const GetWorkUnitResultsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultStream: v.intersect([
          ResultStreamSchema,
          v.pipe(
            v.any(),
            v.description(
              'Rows returned from the <code>GetWorkUnitResults</code> operation as a stream of Apache Arrow v1.0 messages.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure for the output.'),
  ),
  v.metadata({ ref: 'GetWorkUnitResultsResponse' }),
)

export type GetWorkUnitResultsResponse = v.InferOutput<typeof GetWorkUnitResultsResponseSchema>

export const QueryIdStringSchema = v.pipe(v.string(), v.metadata({ ref: 'QueryIdString' }))

export type QueryIdString = v.InferOutput<typeof QueryIdStringSchema>

export const WorkUnitIdLongSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'WorkUnitIdLong' }),
)

export type WorkUnitIdLong = v.InferOutput<typeof WorkUnitIdLongSchema>

export const WorkUnitTokenStringSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WorkUnitTokenString' }),
)

export type WorkUnitTokenString = v.InferOutput<typeof WorkUnitTokenStringSchema>

export const WorkUnitRangeSchema = v.pipe(
  v.pipe(
    v.object({
      WorkUnitIdMax: v.intersect([
        WorkUnitIdLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the maximum work unit ID in the range. The maximum value is inclusive.',
          ),
        ),
      ]),
      WorkUnitIdMin: v.intersect([
        WorkUnitIdLongSchema,
        v.pipe(v.any(), v.description('Defines the minimum work unit ID in the range.')),
      ]),
      WorkUnitToken: v.intersect([
        WorkUnitTokenStringSchema,
        v.pipe(v.any(), v.description('A work token used to query the execution service.')),
      ]),
    }),
    v.description('Defines the valid range of work unit IDs for querying the execution service.'),
  ),
  v.metadata({ ref: 'WorkUnitRange' }),
)

export type WorkUnitRange = v.InferOutput<typeof WorkUnitRangeSchema>

export const WorkUnitRangeListSchema = v.pipe(
  v.array(WorkUnitRangeSchema),
  v.metadata({ ref: 'WorkUnitRangeList' }),
)

export type WorkUnitRangeList = v.InferOutput<typeof WorkUnitRangeListSchema>

export const GetWorkUnitsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      NextToken: v.optional(
        v.intersect([
          TokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
            ),
          ),
        ]),
      ),
      QueryId: v.intersect([
        QueryIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the plan query operation.')),
      ]),
      WorkUnitRanges: v.intersect([
        WorkUnitRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>WorkUnitRangeList</code> object that specifies the valid range of work unit IDs for querying the execution service.',
          ),
        ),
      ]),
    }),
    v.description('A structure for the output.'),
  ),
  v.metadata({ ref: 'GetWorkUnitsResponse' }),
)

export type GetWorkUnitsResponse = v.InferOutput<typeof GetWorkUnitsResponseSchema>

export const WorkUnitsNotReadyYetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WorkUnitsNotReadyYetException' }),
)

export type WorkUnitsNotReadyYetException = v.InferOutput<
  typeof WorkUnitsNotReadyYetExceptionSchema
>

export const GrantPermissionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GrantPermissionsResponse' }),
)

export type GrantPermissionsResponse = v.InferOutput<typeof GrantPermissionsResponseSchema>

export const DataCellsFilterListSchema = v.pipe(
  v.array(DataCellsFilterSchema),
  v.metadata({ ref: 'DataCellsFilterList' }),
)

export type DataCellsFilterList = v.InferOutput<typeof DataCellsFilterListSchema>

export const ListDataCellsFilterResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataCellsFilters: v.intersect([
        DataCellsFilterListSchema,
        v.pipe(v.any(), v.description('A list of <code>DataCellFilter</code> structures.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if not all requested data cell filters have been returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataCellsFilterResponse' }),
)

export type ListDataCellsFilterResponse = v.InferOutput<typeof ListDataCellsFilterResponseSchema>

export const ListLFTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LFTags: v.intersect([
        LFTagsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of LF-tags that the requested has permission to view.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLFTagsResponse' }),
)

export type ListLFTagsResponse = v.InferOutput<typeof ListLFTagsResponseSchema>

export const ListPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PrincipalResourcePermissions: v.intersect([
        PrincipalResourcePermissionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of principals and their permissions on the resource for the specified principal and resource types.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPermissionsResponse' }),
)

export type ListPermissionsResponse = v.InferOutput<typeof ListPermissionsResponseSchema>

export const ResourceInfoListSchema = v.pipe(
  v.array(ResourceInfoSchema),
  v.metadata({ ref: 'ResourceInfoList' }),
)

export type ResourceInfoList = v.InferOutput<typeof ResourceInfoListSchema>

export const ListResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceInfoList: v.intersect([
        ResourceInfoListSchema,
        v.pipe(v.any(), v.description('A summary of the data lake resources.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve these resources.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourcesResponse' }),
)

export type ListResourcesResponse = v.InferOutput<typeof ListResourcesResponseSchema>

export const FieldNameStringSchema = v.pipe(
  v.picklist(['RESOURCE_ARN', 'ROLE_ARN', 'LAST_MODIFIED']),
  v.metadata({ ref: 'FieldNameString' }),
)

export type FieldNameString = v.InferOutput<typeof FieldNameStringSchema>

export const ComparisonOperatorSchema = v.pipe(
  v.picklist([
    'EQ',
    'NE',
    'LE',
    'LT',
    'GE',
    'GT',
    'CONTAINS',
    'NOT_CONTAINS',
    'BEGINS_WITH',
    'IN',
    'BETWEEN',
  ]),
  v.metadata({ ref: 'ComparisonOperator' }),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const StringValueSchema = v.pipe(v.string(), v.metadata({ ref: 'StringValue' }))

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const StringValueListSchema = v.pipe(
  v.array(StringValueSchema),
  v.metadata({ ref: 'StringValueList' }),
)

export type StringValueList = v.InferOutput<typeof StringValueListSchema>

export const FilterConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Field: v.intersect([
          FieldNameStringSchema,
          v.pipe(v.any(), v.description('The field to filter in the filter condition.')),
        ]),
        ComparisonOperator: v.intersect([
          ComparisonOperatorSchema,
          v.pipe(v.any(), v.description('The comparison operator used in the filter condition.')),
        ]),
        StringValueList: v.intersect([
          StringValueListSchema,
          v.pipe(
            v.any(),
            v.description('A string with values used in evaluating the filter condition.'),
          ),
        ]),
      }),
    ),
    v.description(
      'This structure describes the filtering of columns in a table based on a filter condition.',
    ),
  ),
  v.metadata({ ref: 'FilterCondition' }),
)

export type FilterCondition = v.InferOutput<typeof FilterConditionSchema>

export const OptimizerTypeSchema = v.pipe(
  v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']),
  v.metadata({ ref: 'OptimizerType' }),
)

export type OptimizerType = v.InferOutput<typeof OptimizerTypeSchema>

export const StorageOptimizerConfigValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'StorageOptimizerConfigValue' }),
)

export type StorageOptimizerConfigValue = v.InferOutput<typeof StorageOptimizerConfigValueSchema>

export const StorageOptimizerConfigSchema = v.pipe(
  v.record(v.string(), StorageOptimizerConfigValueSchema),
  v.metadata({ ref: 'StorageOptimizerConfig' }),
)

export type StorageOptimizerConfig = v.InferOutput<typeof StorageOptimizerConfigSchema>

export const MessageStringSchema = v.pipe(v.string(), v.metadata({ ref: 'MessageString' }))

export type MessageString = v.InferOutput<typeof MessageStringSchema>

export const StorageOptimizerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StorageOptimizerType: v.intersect([
          OptimizerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The specific type of storage optimizer. The supported value is <code>compaction</code>.',
            ),
          ),
        ]),
        Config: v.intersect([
          StorageOptimizerConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A map of the storage optimizer configuration. Currently contains only one key-value pair: <code>is_enabled</code> indicates true or false for acceleration.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          MessageStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A message that contains information about any error (if present).</p> <p>When an acceleration result has an enabled status, the error message is empty.</p> <p>When an acceleration result has a disabled status, the message describes an error or simply indicates "disabled by the user".</p>',
            ),
          ),
        ]),
        Warnings: v.intersect([
          MessageStringSchema,
          v.pipe(
            v.any(),
            v.description('A message that contains information about any warnings (if present).'),
          ),
        ]),
        LastRunDetails: v.intersect([
          MessageStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'When an acceleration result has an enabled status, contains the details of the last job run.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure describing the configuration and details of a storage optimizer.'),
  ),
  v.metadata({ ref: 'StorageOptimizer' }),
)

export type StorageOptimizer = v.InferOutput<typeof StorageOptimizerSchema>

export const StorageOptimizerListSchema = v.pipe(
  v.array(StorageOptimizerSchema),
  v.metadata({ ref: 'StorageOptimizerList' }),
)

export type StorageOptimizerList = v.InferOutput<typeof StorageOptimizerListSchema>

export const ListTableStorageOptimizersResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageOptimizerList: v.intersect([
        StorageOptimizerListSchema,
        v.pipe(v.any(), v.description('A list of the storage optimizers associated with a table.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTableStorageOptimizersResponse' }),
)

export type ListTableStorageOptimizersResponse = v.InferOutput<
  typeof ListTableStorageOptimizersResponseSchema
>

export const TransactionDescriptionListSchema = v.pipe(
  v.array(TransactionDescriptionSchema),
  v.metadata({ ref: 'TransactionDescriptionList' }),
)

export type TransactionDescriptionList = v.InferOutput<typeof TransactionDescriptionListSchema>

export const ListTransactionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Transactions: v.intersect([
        TransactionDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of transactions. The record for each transaction is a <code>TransactionDescription</code> object.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenStringSchema,
        v.pipe(
          v.any(),
          v.description('A continuation token indicating whether additional data is available.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTransactionsResponse' }),
)

export type ListTransactionsResponse = v.InferOutput<typeof ListTransactionsResponseSchema>

export const PutDataLakeSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutDataLakeSettingsResponse' }),
)

export type PutDataLakeSettingsResponse = v.InferOutput<typeof PutDataLakeSettingsResponseSchema>

export const RegisterResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RegisterResourceResponse' }),
)

export type RegisterResourceResponse = v.InferOutput<typeof RegisterResourceResponseSchema>

export const RemoveLFTagsFromResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failures: v.intersect([
        LFTagErrorsSchema,
        v.pipe(v.any(), v.description('A list of failures to untag a resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveLFTagsFromResourceResponse' }),
)

export type RemoveLFTagsFromResourceResponse = v.InferOutput<
  typeof RemoveLFTagsFromResourceResponseSchema
>

export const RevokePermissionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RevokePermissionsResponse' }),
)

export type RevokePermissionsResponse = v.InferOutput<typeof RevokePermissionsResponseSchema>

export const TaggedDatabaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Database: v.intersect([
          DatabaseResourceSchema,
          v.pipe(v.any(), v.description('A database that has LF-tags attached to it.')),
        ]),
        LFTags: v.intersect([
          LFTagsListSchema,
          v.pipe(v.any(), v.description('A list of LF-tags attached to the database.')),
        ]),
      }),
    ),
    v.description('A structure describing a database resource with LF-tags.'),
  ),
  v.metadata({ ref: 'TaggedDatabase' }),
)

export type TaggedDatabase = v.InferOutput<typeof TaggedDatabaseSchema>

export const DatabaseLFTagsListSchema = v.pipe(
  v.array(TaggedDatabaseSchema),
  v.metadata({ ref: 'DatabaseLFTagsList' }),
)

export type DatabaseLFTagsList = v.InferOutput<typeof DatabaseLFTagsListSchema>

export const SearchDatabasesByLFTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
      DatabaseList: v.intersect([
        DatabaseLFTagsListSchema,
        v.pipe(v.any(), v.description('A list of databases that meet the LF-tag conditions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchDatabasesByLFTagsResponse' }),
)

export type SearchDatabasesByLFTagsResponse = v.InferOutput<
  typeof SearchDatabasesByLFTagsResponseSchema
>

export const TaggedTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Table: v.intersect([
          TableResourceSchema,
          v.pipe(v.any(), v.description('A table that has LF-tags attached to it.')),
        ]),
        LFTagOnDatabase: v.intersect([
          LFTagsListSchema,
          v.pipe(
            v.any(),
            v.description('A list of LF-tags attached to the database where the table resides.'),
          ),
        ]),
        LFTagsOnTable: v.intersect([
          LFTagsListSchema,
          v.pipe(v.any(), v.description('A list of LF-tags attached to the table.')),
        ]),
        LFTagsOnColumns: v.intersect([
          ColumnLFTagsListSchema,
          v.pipe(v.any(), v.description('A list of LF-tags attached to columns in the table.')),
        ]),
      }),
    ),
    v.description('A structure describing a table resource with LF-tags.'),
  ),
  v.metadata({ ref: 'TaggedTable' }),
)

export type TaggedTable = v.InferOutput<typeof TaggedTableSchema>

export const TableLFTagsListSchema = v.pipe(
  v.array(TaggedTableSchema),
  v.metadata({ ref: 'TableLFTagsList' }),
)

export type TableLFTagsList = v.InferOutput<typeof TableLFTagsListSchema>

export const SearchTablesByLFTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, present if the current list segment is not the last.',
          ),
        ),
      ]),
      TableList: v.intersect([
        TableLFTagsListSchema,
        v.pipe(v.any(), v.description('A list of tables that meet the LF-tag conditions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchTablesByLFTagsResponse' }),
)

export type SearchTablesByLFTagsResponse = v.InferOutput<typeof SearchTablesByLFTagsResponseSchema>

export const StartQueryPlanningResponseSchema = v.pipe(
  v.pipe(
    v.object({
      QueryId: v.intersect([
        QueryIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the plan query operation can be used to fetch the actual work unit descriptors that are produced as the result of the operation. The ID is also used to get the query state and as an input to the <code>Execute</code> operation.',
          ),
        ),
      ]),
    }),
    v.description('A structure for the output.'),
  ),
  v.metadata({ ref: 'StartQueryPlanningResponse' }),
)

export type StartQueryPlanningResponse = v.InferOutput<typeof StartQueryPlanningResponseSchema>

export const QueryPlanningContextDatabaseNameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'QueryPlanningContextDatabaseNameString' }),
)

export type QueryPlanningContextDatabaseNameString = v.InferOutput<
  typeof QueryPlanningContextDatabaseNameStringSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const QueryParameterMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'QueryParameterMap' }),
)

export type QueryParameterMap = v.InferOutput<typeof QueryParameterMapSchema>

export const StartTransactionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('An opaque identifier for the transaction.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTransactionResponse' }),
)

export type StartTransactionResponse = v.InferOutput<typeof StartTransactionResponseSchema>

export const UpdateDataCellsFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDataCellsFilterResponse' }),
)

export type UpdateDataCellsFilterResponse = v.InferOutput<
  typeof UpdateDataCellsFilterResponseSchema
>

export const UpdateLFTagResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateLFTagResponse' }),
)

export type UpdateLFTagResponse = v.InferOutput<typeof UpdateLFTagResponseSchema>

export const UpdateResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourceResponse' }),
)

export type UpdateResourceResponse = v.InferOutput<typeof UpdateResourceResponseSchema>

export const UpdateTableObjectsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateTableObjectsResponse' }),
)

export type UpdateTableObjectsResponse = v.InferOutput<typeof UpdateTableObjectsResponseSchema>

export const AddObjectInputSchema = v.pipe(
  v.pipe(
    v.object({
      Uri: v.intersect([
        URISchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of the object.')),
      ]),
      ETag: v.intersect([
        ETagStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
          ),
        ),
      ]),
      Size: v.intersect([
        ObjectSizeSchema,
        v.pipe(v.any(), v.description('The size of the Amazon S3 object in bytes.')),
      ]),
      PartitionValues: v.optional(
        v.intersect([
          PartitionValuesListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of partition values for the object. A value must be specified for each partition key associated with the table.</p> <p>The supported data types are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('A new object to add to the governed table.'),
  ),
  v.metadata({ ref: 'AddObjectInput' }),
)

export type AddObjectInput = v.InferOutput<typeof AddObjectInputSchema>

export const DeleteObjectInputSchema = v.pipe(
  v.pipe(
    v.object({
      Uri: v.intersect([
        URISchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of the object to delete.')),
      ]),
      ETag: v.optional(
        v.intersect([
          ETagStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
            ),
          ),
        ]),
      ),
      PartitionValues: v.optional(
        v.intersect([
          PartitionValuesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of partition values for the object. A value must be specified for each partition key associated with the governed table.',
            ),
          ),
        ]),
      ),
    }),
    v.description('An object to delete from the governed table.'),
  ),
  v.metadata({ ref: 'DeleteObjectInput' }),
)

export type DeleteObjectInput = v.InferOutput<typeof DeleteObjectInputSchema>

export const WriteOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddObject: v.intersect([
          AddObjectInputSchema,
          v.pipe(v.any(), v.description('A new object to add to the governed table.')),
        ]),
        DeleteObject: v.intersect([
          DeleteObjectInputSchema,
          v.pipe(v.any(), v.description('An object to delete from the governed table.')),
        ]),
      }),
    ),
    v.description('Defines an object to add to or delete from a governed table.'),
  ),
  v.metadata({ ref: 'WriteOperation' }),
)

export type WriteOperation = v.InferOutput<typeof WriteOperationSchema>

export const ResultSchema = v.pipe(v.string(), v.metadata({ ref: 'Result' }))

export type Result = v.InferOutput<typeof ResultSchema>

export const UpdateTableStorageOptimizerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Result: v.intersect([
        ResultSchema,
        v.pipe(
          v.any(),
          v.description('A response indicating the success of failure of the operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTableStorageOptimizerResponse' }),
)

export type UpdateTableStorageOptimizerResponse = v.InferOutput<
  typeof UpdateTableStorageOptimizerResponseSchema
>

export const AddLFTagsToResourceRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Resource: v.intersect([
      ResourceSchema,
      v.pipe(
        v.any(),
        v.description('The database, table, or column resource to which to attach an LF-tag.'),
      ),
    ]),
    LFTags: v.intersect([
      LFTagsListSchema,
      v.pipe(v.any(), v.description('The LF-tags to attach to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'AddLFTagsToResourceRequest' }),
)

export type AddLFTagsToResourceRequest = v.InferOutput<typeof AddLFTagsToResourceRequestSchema>

export const SAMLAssertionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
  v.metadata({ ref: 'SAMLAssertionString' }),
)

export type SAMLAssertionString = v.InferOutput<typeof SAMLAssertionStringSchema>

export const IAMSAMLProviderArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)),
  v.metadata({ ref: 'IAMSAMLProviderArn' }),
)

export type IAMSAMLProviderArn = v.InferOutput<typeof IAMSAMLProviderArnSchema>

export const CredentialTimeoutDurationSecondIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
  v.metadata({ ref: 'CredentialTimeoutDurationSecondInteger' }),
)

export type CredentialTimeoutDurationSecondInteger = v.InferOutput<
  typeof CredentialTimeoutDurationSecondIntegerSchema
>

export const AssumeDecoratedRoleWithSAMLRequestSchema = v.pipe(
  v.object({
    SAMLAssertion: v.intersect([
      SAMLAssertionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IAMRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
        ),
      ),
    ]),
    PrincipalArn: v.intersect([
      IAMSAMLProviderArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
        ),
      ),
    ]),
    DurationSeconds: v.optional(
      v.intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssumeDecoratedRoleWithSAMLRequest' }),
)

export type AssumeDecoratedRoleWithSAMLRequest = v.InferOutput<
  typeof AssumeDecoratedRoleWithSAMLRequestSchema
>

export const AuditContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalAuditContext: v.intersect([
          AuditContextStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure used to include auditing information on the privileged API. '),
  ),
  v.metadata({ ref: 'AuditContext' }),
)

export type AuditContext = v.InferOutput<typeof AuditContextSchema>

export const BatchPermissionsRequestEntryListSchema = v.pipe(
  v.array(BatchPermissionsRequestEntrySchema),
  v.metadata({ ref: 'BatchPermissionsRequestEntryList' }),
)

export type BatchPermissionsRequestEntryList = v.InferOutput<
  typeof BatchPermissionsRequestEntryListSchema
>

export const BatchGrantPermissionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Entries: v.intersect([
      BatchPermissionsRequestEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGrantPermissionsRequest' }),
)

export type BatchGrantPermissionsRequest = v.InferOutput<typeof BatchGrantPermissionsRequestSchema>

export const BatchRevokePermissionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Entries: v.intersect([
      BatchPermissionsRequestEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchRevokePermissionsRequest' }),
)

export type BatchRevokePermissionsRequest = v.InferOutput<
  typeof BatchRevokePermissionsRequestSchema
>

export const BooleanNullableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanNullable' }))

export type BooleanNullable = v.InferOutput<typeof BooleanNullableSchema>

export const CancelTransactionRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('The transaction to cancel.')),
    ]),
  }),
  v.metadata({ ref: 'CancelTransactionRequest' }),
)

export type CancelTransactionRequest = v.InferOutput<typeof CancelTransactionRequestSchema>

export const CommitTransactionRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('The transaction to commit.')),
    ]),
  }),
  v.metadata({ ref: 'CommitTransactionRequest' }),
)

export type CommitTransactionRequest = v.InferOutput<typeof CommitTransactionRequestSchema>

export const CreateDataCellsFilterRequestSchema = v.pipe(
  v.object({
    TableData: v.intersect([
      DataCellsFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateDataCellsFilterRequest' }),
)

export type CreateDataCellsFilterRequest = v.InferOutput<typeof CreateDataCellsFilterRequestSchema>

export const CreateLFTagRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    TagKey: v.intersect([
      LFTagKeySchema,
      v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
    ]),
    TagValues: v.intersect([
      TagValueListSchema,
      v.pipe(v.any(), v.description('A list of possible values an attribute can take.')),
    ]),
  }),
  v.metadata({ ref: 'CreateLFTagRequest' }),
)

export type CreateLFTagRequest = v.InferOutput<typeof CreateLFTagRequestSchema>

export const DataLakeResourceTypeSchema = v.pipe(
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
  v.metadata({ ref: 'DataLakeResourceType' }),
)

export type DataLakeResourceType = v.InferOutput<typeof DataLakeResourceTypeSchema>

export const DeleteDataCellsFilterRequestSchema = v.pipe(
  v.partial(
    v.object({
      TableCatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
      ]),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('A table in the database.')),
      ]),
      Name: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name given by the user to the data filter cell.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteDataCellsFilterRequest' }),
)

export type DeleteDataCellsFilterRequest = v.InferOutput<typeof DeleteDataCellsFilterRequestSchema>

export const DeleteLFTagRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    TagKey: v.intersect([
      LFTagKeySchema,
      v.pipe(v.any(), v.description('The key-name for the LF-tag to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLFTagRequest' }),
)

export type DeleteLFTagRequest = v.InferOutput<typeof DeleteLFTagRequestSchema>

export const VirtualObjectListSchema = v.pipe(
  v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'VirtualObjectList' }),
)

export type VirtualObjectList = v.InferOutput<typeof VirtualObjectListSchema>

export const DeleteObjectsOnCancelRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The database that contains the governed table.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the governed table.')),
    ]),
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('ID of the transaction that the writes occur in.')),
    ]),
    Objects: v.intersect([
      VirtualObjectListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteObjectsOnCancelRequest' }),
)

export type DeleteObjectsOnCancelRequest = v.InferOutput<typeof DeleteObjectsOnCancelRequestSchema>

export const DeregisterResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterResourceRequest' }),
)

export type DeregisterResourceRequest = v.InferOutput<typeof DeregisterResourceRequestSchema>

export const DescribeResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(v.any(), v.description('The resource ARN.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeResourceRequest' }),
)

export type DescribeResourceRequest = v.InferOutput<typeof DescribeResourceRequestSchema>

export const DescribeTransactionRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('The transaction for which to return status.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeTransactionRequest' }),
)

export type DescribeTransactionRequest = v.InferOutput<typeof DescribeTransactionRequestSchema>

export const ExtendTransactionRequestSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction to extend.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExtendTransactionRequest' }),
)

export type ExtendTransactionRequest = v.InferOutput<typeof ExtendTransactionRequestSchema>

export const FilterConditionListSchema = v.pipe(
  v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'FilterConditionList' }),
)

export type FilterConditionList = v.InferOutput<typeof FilterConditionListSchema>

export const GetDataCellsFilterRequestSchema = v.pipe(
  v.object({
    TableCatalogId: v.intersect([
      CatalogIdStringSchema,
      v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
    ]),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('A table in the database.')),
    ]),
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name given by the user to the data filter cell.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataCellsFilterRequest' }),
)

export type GetDataCellsFilterRequest = v.InferOutput<typeof GetDataCellsFilterRequestSchema>

export const GetDataLakeSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataLakeSettingsRequest' }),
)

export type GetDataLakeSettingsRequest = v.InferOutput<typeof GetDataLakeSettingsRequestSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const GetEffectivePermissionsForPathRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetEffectivePermissionsForPathRequest' }),
)

export type GetEffectivePermissionsForPathRequest = v.InferOutput<
  typeof GetEffectivePermissionsForPathRequestSchema
>

export const GetLFTagRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    TagKey: v.intersect([
      LFTagKeySchema,
      v.pipe(v.any(), v.description('The key-name for the LF-tag.')),
    ]),
  }),
  v.metadata({ ref: 'GetLFTagRequest' }),
)

export type GetLFTagRequest = v.InferOutput<typeof GetLFTagRequestSchema>

export const GetQueryStateRequestQueryIdStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'GetQueryStateRequestQueryIdString' }),
)

export type GetQueryStateRequestQueryIdString = v.InferOutput<
  typeof GetQueryStateRequestQueryIdStringSchema
>

export const GetQueryStateRequestSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      GetQueryStateRequestQueryIdStringSchema,
      v.pipe(v.any(), v.description('The ID of the plan query operation.')),
    ]),
  }),
  v.metadata({ ref: 'GetQueryStateRequest' }),
)

export type GetQueryStateRequest = v.InferOutput<typeof GetQueryStateRequestSchema>

export const GetQueryStatisticsRequestQueryIdStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'GetQueryStatisticsRequestQueryIdString' }),
)

export type GetQueryStatisticsRequestQueryIdString = v.InferOutput<
  typeof GetQueryStatisticsRequestQueryIdStringSchema
>

export const GetQueryStatisticsRequestSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      GetQueryStatisticsRequestQueryIdStringSchema,
      v.pipe(v.any(), v.description('The ID of the plan query operation.')),
    ]),
  }),
  v.metadata({ ref: 'GetQueryStatisticsRequest' }),
)

export type GetQueryStatisticsRequest = v.InferOutput<typeof GetQueryStatisticsRequestSchema>

export const GetResourceLFTagsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Resource: v.intersect([
      ResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database, table, or column resource for which you want to return LF-tags.',
        ),
      ),
    ]),
    ShowAssignedLFTags: v.optional(
      v.intersect([
        BooleanNullableSchema,
        v.pipe(v.any(), v.description('Indicates whether to show the assigned LF-tags.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetResourceLFTagsRequest' }),
)

export type GetResourceLFTagsRequest = v.InferOutput<typeof GetResourceLFTagsRequestSchema>

export const GetTableObjectsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The catalog containing the governed table. Defaults to the caller’s account.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The database containing the governed table.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The governed table for which to retrieve objects.')),
    ]),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          ),
        ),
      ]),
    ),
    QueryAsOfTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
      ]),
    ),
    PartitionPredicate: v.optional(
      v.intersect([
        PredicateStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('Specifies how many values to return in a page.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token if this is not the first call to retrieve these objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTableObjectsRequest' }),
)

export type GetTableObjectsRequest = v.InferOutput<typeof GetTableObjectsRequestSchema>

export const PartitionValueListSchema = v.pipe(
  v.pipe(
    v.object({
      Values: v.intersect([
        ValueStringListSchema,
        v.pipe(v.any(), v.description('The list of partition values.')),
      ]),
    }),
    v.description('Contains a list of values defining partitions.'),
  ),
  v.metadata({ ref: 'PartitionValueList' }),
)

export type PartitionValueList = v.InferOutput<typeof PartitionValueListSchema>

export const PermissionTypeListSchema = v.pipe(
  v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
  v.metadata({ ref: 'PermissionTypeList' }),
)

export type PermissionTypeList = v.InferOutput<typeof PermissionTypeListSchema>

export const GetTemporaryGluePartitionCredentialsRequestSchema = v.pipe(
  v.object({
    TableArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(v.any(), v.description("The ARN of the partitions' table.")),
    ]),
    Partition: v.intersect([
      PartitionValueListSchema,
      v.pipe(v.any(), v.description('A list of partition values identifying a single partition.')),
    ]),
    Permissions: v.optional(
      v.intersect([
        PermissionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          ),
        ),
      ]),
    ),
    DurationSeconds: v.optional(
      v.intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ]),
    ),
    AuditContext: v.optional(
      v.intersect([
        AuditContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure representing context to access a resource (column names, query ID, etc).',
          ),
        ),
      ]),
    ),
    SupportedPermissionTypes: v.intersect([
      PermissionTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetTemporaryGluePartitionCredentialsRequest' }),
)

export type GetTemporaryGluePartitionCredentialsRequest = v.InferOutput<
  typeof GetTemporaryGluePartitionCredentialsRequestSchema
>

export const GetTemporaryGlueTableCredentialsRequestSchema = v.pipe(
  v.object({
    TableArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
        ),
      ),
    ]),
    Permissions: v.optional(
      v.intersect([
        PermissionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          ),
        ),
      ]),
    ),
    DurationSeconds: v.optional(
      v.intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ]),
    ),
    AuditContext: v.optional(
      v.intersect([
        AuditContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure representing context to access a resource (column names, query ID, etc).',
          ),
        ),
      ]),
    ),
    SupportedPermissionTypes: v.intersect([
      PermissionTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetTemporaryGlueTableCredentialsRequest' }),
)

export type GetTemporaryGlueTableCredentialsRequest = v.InferOutput<
  typeof GetTemporaryGlueTableCredentialsRequestSchema
>

export const GetWorkUnitResultsRequestQueryIdStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'GetWorkUnitResultsRequestQueryIdString' }),
)

export type GetWorkUnitResultsRequestQueryIdString = v.InferOutput<
  typeof GetWorkUnitResultsRequestQueryIdStringSchema
>

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'GetWorkUnitResultsRequestWorkUnitIdLong' }),
)

export type GetWorkUnitResultsRequestWorkUnitIdLong = v.InferOutput<
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema
>

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'SyntheticGetWorkUnitResultsRequestWorkUnitTokenString' }),
)

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenString = v.InferOutput<
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema
>

export const GetWorkUnitResultsRequestSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      GetWorkUnitResultsRequestQueryIdStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the plan query operation for which to get results.'),
      ),
    ]),
    WorkUnitId: v.intersect([
      GetWorkUnitResultsRequestWorkUnitIdLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
        ),
      ),
    ]),
    WorkUnitToken: v.intersect([
      SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetWorkUnitResultsRequest' }),
)

export type GetWorkUnitResultsRequest = v.InferOutput<typeof GetWorkUnitResultsRequestSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const GetWorkUnitsRequestQueryIdStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(36)),
  v.metadata({ ref: 'GetWorkUnitsRequestQueryIdString' }),
)

export type GetWorkUnitsRequestQueryIdString = v.InferOutput<
  typeof GetWorkUnitsRequestQueryIdStringSchema
>

export const GetWorkUnitsRequestSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
          ),
        ),
      ]),
    ),
    QueryId: v.intersect([
      GetWorkUnitsRequestQueryIdStringSchema,
      v.pipe(v.any(), v.description('The ID of the plan query operation.')),
    ]),
  }),
  v.metadata({ ref: 'GetWorkUnitsRequest' }),
)

export type GetWorkUnitsRequest = v.InferOutput<typeof GetWorkUnitsRequestSchema>

export const GrantPermissionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Principal: v.intersect([
      DataLakePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The principal to be granted the permissions on the resource. Supported principals are IAM users or IAM roles, and they are defined by their principal type and their ARN.</p> <p>Note that if you define a resource with a particular ARN, then later delete, and recreate a resource with that same ARN, the resource maintains the permissions already granted. </p>',
        ),
      ),
    ]),
    Resource: v.intersect([
      ResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource to which permissions are to be granted. Resources in Lake Formation are the Data Catalog, databases, and tables.',
        ),
      ),
    ]),
    Permissions: v.intersect([
      PermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        ),
      ),
    ]),
    PermissionsWithGrantOption: v.optional(
      v.intersect([
        PermissionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GrantPermissionsRequest' }),
)

export type GrantPermissionsRequest = v.InferOutput<typeof GrantPermissionsRequestSchema>

export const KeyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'KeyString' }),
)

export type KeyString = v.InferOutput<typeof KeyStringSchema>

export const ListDataCellsFilterRequestSchema = v.pipe(
  v.partial(
    v.object({
      Table: v.intersect([
        TableResourceSchema,
        v.pipe(v.any(), v.description('A table in the Glue Data Catalog.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataCellsFilterRequest' }),
)

export type ListDataCellsFilterRequest = v.InferOutput<typeof ListDataCellsFilterRequestSchema>

export const ResourceShareTypeSchema = v.pipe(
  v.picklist(['FOREIGN', 'ALL']),
  v.metadata({ ref: 'ResourceShareType' }),
)

export type ResourceShareType = v.InferOutput<typeof ResourceShareTypeSchema>

export const ListLFTagsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
      ResourceShareType: v.intersect([
        ResourceShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLFTagsRequest' }),
)

export type ListLFTagsRequest = v.InferOutput<typeof ListLFTagsRequestSchema>

export const TrueFalseStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
  v.metadata({ ref: 'TrueFalseString' }),
)

export type TrueFalseString = v.InferOutput<typeof TrueFalseStringSchema>

export const ListPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
      Principal: v.intersect([
        DataLakePrincipalSchema,
        v.pipe(v.any(), v.description('Specifies a principal to filter the permissions returned.')),
      ]),
      ResourceType: v.intersect([
        DataLakeResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies a resource type to filter the permissions returned.'),
        ),
      ]),
      Resource: v.intersect([
        ResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A resource where you will get a list of the principal permissions.</p> <p>This operation does not support getting privileges on a table with columns. Instead, call this operation on the table, and the operation returns the table and the table w columns.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
      IncludeRelated: v.intersect([
        TrueFalseStringSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that related permissions should be included in the results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPermissionsRequest' }),
)

export type ListPermissionsRequest = v.InferOutput<typeof ListPermissionsRequestSchema>

export const ListResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      FilterConditionList: v.intersect([
        FilterConditionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of resource results.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve these resources.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourcesRequest' }),
)

export type ListResourcesRequest = v.InferOutput<typeof ListResourcesRequestSchema>

export const ListTableStorageOptimizersRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The Catalog ID of the table.')),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the database where the table is present.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the table.')),
    ]),
    StorageOptimizerType: v.optional(
      v.intersect([
        OptimizerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The number of storage optimizers to return on each call.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(v.any(), v.description('A continuation token, if this is a continuation call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTableStorageOptimizersRequest' }),
)

export type ListTableStorageOptimizersRequest = v.InferOutput<
  typeof ListTableStorageOptimizersRequestSchema
>

export const TransactionStatusFilterSchema = v.pipe(
  v.picklist(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']),
  v.metadata({ ref: 'TransactionStatusFilter' }),
)

export type TransactionStatusFilter = v.InferOutput<typeof TransactionStatusFilterSchema>

export const ListTransactionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
          ),
        ),
      ]),
      StatusFilter: v.intersect([
        TransactionStatusFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of transactions to return in a single call.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token if this is not the first call to retrieve transactions.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTransactionsRequest' }),
)

export type ListTransactionsRequest = v.InferOutput<typeof ListTransactionsRequestSchema>

export const PutDataLakeSettingsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    DataLakeSettings: v.intersect([
      DataLakeSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure representing a list of Lake Formation principals designated as data lake administrators.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutDataLakeSettingsRequest' }),
)

export type PutDataLakeSettingsRequest = v.InferOutput<typeof PutDataLakeSettingsRequestSchema>

export const QueryPlanningContextSchema = v.pipe(
  v.pipe(
    v.object({
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
        ]),
      ),
      DatabaseName: v.intersect([
        QueryPlanningContextDatabaseNameStringSchema,
        v.pipe(v.any(), v.description('The database containing the table.')),
      ]),
      QueryAsOfTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
            ),
          ),
        ]),
      ),
      QueryParameters: v.optional(
        v.intersect([
          QueryParameterMapSchema,
          v.pipe(v.any(), v.description('A map consisting of key-value pairs.')),
        ]),
      ),
      TransactionId: v.optional(
        v.intersect([
          TransactionIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A structure containing information about the query plan.'),
  ),
  v.metadata({ ref: 'QueryPlanningContext' }),
)

export type QueryPlanningContext = v.InferOutput<typeof QueryPlanningContextSchema>

export const RegisterResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource that you want to register.'),
      ),
    ]),
    UseServiceLinkedRole: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
          ),
        ),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        IAMRoleArnSchema,
        v.pipe(v.any(), v.description('The identifier for the role that registers the resource.')),
      ]),
    ),
    WithFederation: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the resource is a federated resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterResourceRequest' }),
)

export type RegisterResourceRequest = v.InferOutput<typeof RegisterResourceRequestSchema>

export const RemoveLFTagsFromResourceRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Resource: v.intersect([
      ResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The database, table, or column resource where you want to remove an LF-tag.',
        ),
      ),
    ]),
    LFTags: v.intersect([
      LFTagsListSchema,
      v.pipe(v.any(), v.description('The LF-tags to be removed from the resource.')),
    ]),
  }),
  v.metadata({ ref: 'RemoveLFTagsFromResourceRequest' }),
)

export type RemoveLFTagsFromResourceRequest = v.InferOutput<
  typeof RemoveLFTagsFromResourceRequestSchema
>

export const RevokePermissionsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Principal: v.intersect([
      DataLakePrincipalSchema,
      v.pipe(v.any(), v.description('The principal to be revoked permissions on the resource.')),
    ]),
    Resource: v.intersect([
      ResourceSchema,
      v.pipe(v.any(), v.description('The resource to which permissions are to be revoked.')),
    ]),
    Permissions: v.intersect([
      PermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
        ),
      ),
    ]),
    PermissionsWithGrantOption: v.optional(
      v.intersect([
        PermissionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RevokePermissionsRequest' }),
)

export type RevokePermissionsRequest = v.InferOutput<typeof RevokePermissionsRequestSchema>

export const SearchPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchPageSize' }),
)

export type SearchPageSize = v.InferOutput<typeof SearchPageSizeSchema>

export const SearchDatabasesByLFTagsRequestSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        SearchPageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    ),
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SearchDatabasesByLFTagsRequest' }),
)

export type SearchDatabasesByLFTagsRequest = v.InferOutput<
  typeof SearchDatabasesByLFTagsRequestSchema
>

export const SearchTablesByLFTagsRequestSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A continuation token, if this is not the first call to retrieve this list.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        SearchPageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    ),
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SearchTablesByLFTagsRequest' }),
)

export type SearchTablesByLFTagsRequest = v.InferOutput<typeof SearchTablesByLFTagsRequestSchema>

export const SyntheticStartQueryPlanningRequestQueryStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'SyntheticStartQueryPlanningRequestQueryString' }),
)

export type SyntheticStartQueryPlanningRequestQueryString = v.InferOutput<
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema
>

export const StartQueryPlanningRequestSchema = v.pipe(
  v.object({
    QueryPlanningContext: v.intersect([
      QueryPlanningContextSchema,
      v.pipe(v.any(), v.description('A structure containing information about the query plan.')),
    ]),
    QueryString: v.intersect([
      SyntheticStartQueryPlanningRequestQueryStringSchema,
      v.pipe(
        v.any(),
        v.description('A PartiQL query statement used as an input to the planner service.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartQueryPlanningRequest' }),
)

export type StartQueryPlanningRequest = v.InferOutput<typeof StartQueryPlanningRequestSchema>

export const TransactionTypeSchema = v.pipe(
  v.picklist(['READ_AND_WRITE', 'READ_ONLY']),
  v.metadata({ ref: 'TransactionType' }),
)

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const StartTransactionRequestSchema = v.pipe(
  v.partial(
    v.object({
      TransactionType: v.intersect([
        TransactionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTransactionRequest' }),
)

export type StartTransactionRequest = v.InferOutput<typeof StartTransactionRequestSchema>

export const StorageOptimizerConfigKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'StorageOptimizerConfigKey' }),
)

export type StorageOptimizerConfigKey = v.InferOutput<typeof StorageOptimizerConfigKeySchema>

export const StorageOptimizerConfigMapSchema = v.pipe(
  v.record(v.string(), StorageOptimizerConfigSchema),
  v.metadata({ ref: 'StorageOptimizerConfigMap' }),
)

export type StorageOptimizerConfigMap = v.InferOutput<typeof StorageOptimizerConfigMapSchema>

export const UpdateDataCellsFilterRequestSchema = v.pipe(
  v.object({
    TableData: v.intersect([
      DataCellsFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateDataCellsFilterRequest' }),
)

export type UpdateDataCellsFilterRequest = v.InferOutput<typeof UpdateDataCellsFilterRequestSchema>

export const UpdateLFTagRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ]),
    ),
    TagKey: v.intersect([
      LFTagKeySchema,
      v.pipe(
        v.any(),
        v.description('The key-name for the LF-tag for which to add or delete values.'),
      ),
    ]),
    TagValuesToDelete: v.optional(
      v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of LF-tag values to delete from the LF-tag.')),
      ]),
    ),
    TagValuesToAdd: v.optional(
      v.intersect([
        TagValueListSchema,
        v.pipe(v.any(), v.description('A list of LF-tag values to add from the LF-tag.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateLFTagRequest' }),
)

export type UpdateLFTagRequest = v.InferOutput<typeof UpdateLFTagRequestSchema>

export const UpdateResourceRequestSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      IAMRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The new role to use for the given resource registered in Lake Formation.'),
      ),
    ]),
    ResourceArn: v.intersect([
      ResourceArnStringSchema,
      v.pipe(v.any(), v.description('The resource ARN.')),
    ]),
    WithFederation: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the resource is a federated resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateResourceRequest' }),
)

export type UpdateResourceRequest = v.InferOutput<typeof UpdateResourceRequestSchema>

export const WriteOperationListSchema = v.pipe(
  v.pipe(v.array(WriteOperationSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'WriteOperationList' }),
)

export type WriteOperationList = v.InferOutput<typeof WriteOperationListSchema>

export const UpdateTableObjectsRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The database containing the governed table to update.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The governed table to update.')),
    ]),
    TransactionId: v.optional(
      v.intersect([
        TransactionIdStringSchema,
        v.pipe(v.any(), v.description('The transaction at which to do the write.')),
      ]),
    ),
    WriteOperations: v.intersect([
      WriteOperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateTableObjectsRequest' }),
)

export type UpdateTableObjectsRequest = v.InferOutput<typeof UpdateTableObjectsRequestSchema>

export const UpdateTableStorageOptimizerRequestSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdStringSchema,
        v.pipe(v.any(), v.description('The Catalog ID of the table.')),
      ]),
    ),
    DatabaseName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('Name of the database where the table is present.')),
    ]),
    TableName: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description('Name of the table for which to enable the storage optimizer.'),
      ),
    ]),
    StorageOptimizerConfig: v.intersect([
      StorageOptimizerConfigMapSchema,
      v.pipe(
        v.any(),
        v.description('Name of the table for which to enable the storage optimizer.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateTableStorageOptimizerRequest' }),
)

export type UpdateTableStorageOptimizerRequest = v.InferOutput<
  typeof UpdateTableStorageOptimizerRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
