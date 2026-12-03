import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CatalogIdStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type CatalogIdString = v.InferOutput<typeof CatalogIdStringSchema>

export const LFTagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type LFTagKey = v.InferOutput<typeof LFTagKeySchema>

export const LFTagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\*\/=+\-@%]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type LFTagValue = v.InferOutput<typeof LFTagValueSchema>

export const TagValueListSchema = v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50))

export type TagValueList = v.InferOutput<typeof TagValueListSchema>

export const LFTagPairSchema = v.pipe(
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
)

export type LFTagPair = v.InferOutput<typeof LFTagPairSchema>

export const NameStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type NameString = v.InferOutput<typeof NameStringSchema>

export const DescriptionStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const ErrorDetailSchema = v.pipe(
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
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const LFTagErrorSchema = v.pipe(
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
          v.description('An error that occurred with the attachment or detachment of the LF-tag.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
  ),
)

export type LFTagError = v.InferOutput<typeof LFTagErrorSchema>

export const LFTagErrorsSchema = v.array(LFTagErrorSchema)

export type LFTagErrors = v.InferOutput<typeof LFTagErrorsSchema>

export const AddLFTagsToResourceResponseSchema = v.partial(
  v.object({
    Failures: v.intersect([
      LFTagErrorsSchema,
      v.pipe(v.any(), v.description('A list of failures to tag the resource.')),
    ]),
  }),
)

export type AddLFTagsToResourceResponse = v.InferOutput<typeof AddLFTagsToResourceResponseSchema>

export const CatalogResourceSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A structure for the catalog object.'),
)

export type CatalogResource = v.InferOutput<typeof CatalogResourceSchema>

export const DatabaseResourceSchema = v.pipe(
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
)

export type DatabaseResource = v.InferOutput<typeof DatabaseResourceSchema>

export const TableWildcardSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A wildcard object representing every table under a database.'),
)

export type TableWildcard = v.InferOutput<typeof TableWildcardSchema>

export const TableResourceSchema = v.pipe(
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
)

export type TableResource = v.InferOutput<typeof TableResourceSchema>

export const ColumnNamesSchema = v.array(NameStringSchema)

export type ColumnNames = v.InferOutput<typeof ColumnNamesSchema>

export const ColumnWildcardSchema = v.pipe(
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
)

export type ColumnWildcard = v.InferOutput<typeof ColumnWildcardSchema>

export const TableWithColumnsResourceSchema = v.pipe(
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
)

export type TableWithColumnsResource = v.InferOutput<typeof TableWithColumnsResourceSchema>

export const ResourceArnStringSchema = v.string()

export type ResourceArnString = v.InferOutput<typeof ResourceArnStringSchema>

export const DataLocationResourceSchema = v.pipe(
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
)

export type DataLocationResource = v.InferOutput<typeof DataLocationResourceSchema>

export const DataCellsFilterResourceSchema = v.pipe(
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
)

export type DataCellsFilterResource = v.InferOutput<typeof DataCellsFilterResourceSchema>

export const LFTagKeyResourceSchema = v.pipe(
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
)

export type LFTagKeyResource = v.InferOutput<typeof LFTagKeyResourceSchema>

export const ResourceTypeSchema = v.picklist(['DATABASE', 'TABLE'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const LFTagSchema = v.pipe(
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
)

export type LFTag = v.InferOutput<typeof LFTagSchema>

export const ExpressionSchema = v.array(LFTagSchema)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const LFTagPolicyResourceSchema = v.pipe(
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
)

export type LFTagPolicyResource = v.InferOutput<typeof LFTagPolicyResourceSchema>

export const EntityNotFoundExceptionSchema = v.any()

export type EntityNotFoundException = v.InferOutput<typeof EntityNotFoundExceptionSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const OperationTimeoutExceptionSchema = v.any()

export type OperationTimeoutException = v.InferOutput<typeof OperationTimeoutExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AccessKeyIdStringSchema = v.string()

export type AccessKeyIdString = v.InferOutput<typeof AccessKeyIdStringSchema>

export const SecretAccessKeyStringSchema = v.string()

export type SecretAccessKeyString = v.InferOutput<typeof SecretAccessKeyStringSchema>

export const SessionTokenStringSchema = v.string()

export type SessionTokenString = v.InferOutput<typeof SessionTokenStringSchema>

export const ExpirationTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExpirationTimestamp = v.InferOutput<typeof ExpirationTimestampSchema>

export const AssumeDecoratedRoleWithSAMLResponseSchema = v.partial(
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
)

export type AssumeDecoratedRoleWithSAMLResponse = v.InferOutput<
  typeof AssumeDecoratedRoleWithSAMLResponseSchema
>

export const IdentifierSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const DataLakePrincipalStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DataLakePrincipalString = v.InferOutput<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = v.pipe(
  v.partial(
    v.object({
      DataLakePrincipalIdentifier: v.intersect([
        DataLakePrincipalStringSchema,
        v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
      ]),
    }),
  ),
  v.description('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
)

export type DataLakePrincipal = v.InferOutput<typeof DataLakePrincipalSchema>

export const ResourceSchema = v.pipe(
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
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PermissionSchema = v.picklist([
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
])

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.array(PermissionSchema)

export type PermissionList = v.InferOutput<typeof PermissionListSchema>

export const BatchPermissionsRequestEntrySchema = v.pipe(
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
)

export type BatchPermissionsRequestEntry = v.InferOutput<typeof BatchPermissionsRequestEntrySchema>

export const BatchPermissionsFailureEntrySchema = v.pipe(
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
)

export type BatchPermissionsFailureEntry = v.InferOutput<typeof BatchPermissionsFailureEntrySchema>

export const BatchPermissionsFailureListSchema = v.array(BatchPermissionsFailureEntrySchema)

export type BatchPermissionsFailureList = v.InferOutput<typeof BatchPermissionsFailureListSchema>

export const BatchGrantPermissionsResponseSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchPermissionsFailureListSchema,
      v.pipe(v.any(), v.description('A list of failures to grant permissions to the resources.')),
    ]),
  }),
)

export type BatchGrantPermissionsResponse = v.InferOutput<
  typeof BatchGrantPermissionsResponseSchema
>

export const BatchRevokePermissionsResponseSchema = v.partial(
  v.object({
    Failures: v.intersect([
      BatchPermissionsFailureListSchema,
      v.pipe(v.any(), v.description('A list of failures to revoke permissions to the resources.')),
    ]),
  }),
)

export type BatchRevokePermissionsResponse = v.InferOutput<
  typeof BatchRevokePermissionsResponseSchema
>

export const CancelTransactionResponseSchema = v.partial(v.object({}))

export type CancelTransactionResponse = v.InferOutput<typeof CancelTransactionResponseSchema>

export const TransactionCommittedExceptionSchema = v.any()

export type TransactionCommittedException = v.InferOutput<
  typeof TransactionCommittedExceptionSchema
>

export const TransactionCommitInProgressExceptionSchema = v.any()

export type TransactionCommitInProgressException = v.InferOutput<
  typeof TransactionCommitInProgressExceptionSchema
>

export const TransactionStatusSchema = v.picklist([
  'ACTIVE',
  'COMMITTED',
  'ABORTED',
  'COMMIT_IN_PROGRESS',
])

export type TransactionStatus = v.InferOutput<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = v.partial(
  v.object({
    TransactionStatus: v.intersect([
      TransactionStatusSchema,
      v.pipe(v.any(), v.description('The status of the transaction.')),
    ]),
  }),
)

export type CommitTransactionResponse = v.InferOutput<typeof CommitTransactionResponseSchema>

export const TransactionCanceledExceptionSchema = v.any()

export type TransactionCanceledException = v.InferOutput<typeof TransactionCanceledExceptionSchema>

export const CreateDataCellsFilterResponseSchema = v.partial(v.object({}))

export type CreateDataCellsFilterResponse = v.InferOutput<
  typeof CreateDataCellsFilterResponseSchema
>

export const PredicateStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type PredicateString = v.InferOutput<typeof PredicateStringSchema>

export const AllRowsWildcardSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A structure that you pass to indicate you want all rows in a filter. '),
)

export type AllRowsWildcard = v.InferOutput<typeof AllRowsWildcardSchema>

export const RowFilterSchema = v.pipe(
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
)

export type RowFilter = v.InferOutput<typeof RowFilterSchema>

export const VersionStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type VersionString = v.InferOutput<typeof VersionStringSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = v.any()

export type ResourceNumberLimitExceededException = v.InferOutput<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const CreateLFTagResponseSchema = v.partial(v.object({}))

export type CreateLFTagResponse = v.InferOutput<typeof CreateLFTagResponseSchema>

export const DeleteDataCellsFilterResponseSchema = v.partial(v.object({}))

export type DeleteDataCellsFilterResponse = v.InferOutput<
  typeof DeleteDataCellsFilterResponseSchema
>

export const DeleteLFTagResponseSchema = v.partial(v.object({}))

export type DeleteLFTagResponse = v.InferOutput<typeof DeleteLFTagResponseSchema>

export const DeleteObjectsOnCancelResponseSchema = v.partial(v.object({}))

export type DeleteObjectsOnCancelResponse = v.InferOutput<
  typeof DeleteObjectsOnCancelResponseSchema
>

export const URISchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type URI = v.InferOutput<typeof URISchema>

export const ETagStringSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{N}\p{P}]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ETagString = v.InferOutput<typeof ETagStringSchema>

export const VirtualObjectSchema = v.pipe(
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
)

export type VirtualObject = v.InferOutput<typeof VirtualObjectSchema>

export const ResourceNotReadyExceptionSchema = v.any()

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const DeregisterResourceResponseSchema = v.partial(v.object({}))

export type DeregisterResourceResponse = v.InferOutput<typeof DeregisterResourceResponseSchema>

export const IAMRoleArnSchema = v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/))

export type IAMRoleArn = v.InferOutput<typeof IAMRoleArnSchema>

export const LastModifiedTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModifiedTimestamp = v.InferOutput<typeof LastModifiedTimestampSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const ResourceInfoSchema = v.pipe(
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
)

export type ResourceInfo = v.InferOutput<typeof ResourceInfoSchema>

export const DescribeResourceResponseSchema = v.partial(
  v.object({
    ResourceInfo: v.intersect([
      ResourceInfoSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing information about an Lake Formation resource.'),
      ),
    ]),
  }),
)

export type DescribeResourceResponse = v.InferOutput<typeof DescribeResourceResponseSchema>

export const TransactionIdStringSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{N}\p{P}]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type TransactionIdString = v.InferOutput<typeof TransactionIdStringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TransactionDescriptionSchema = v.pipe(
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
)

export type TransactionDescription = v.InferOutput<typeof TransactionDescriptionSchema>

export const DescribeTransactionResponseSchema = v.partial(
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
)

export type DescribeTransactionResponse = v.InferOutput<typeof DescribeTransactionResponseSchema>

export const ExtendTransactionResponseSchema = v.partial(v.object({}))

export type ExtendTransactionResponse = v.InferOutput<typeof ExtendTransactionResponseSchema>

export const DataCellsFilterSchema = v.pipe(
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
)

export type DataCellsFilter = v.InferOutput<typeof DataCellsFilterSchema>

export const GetDataCellsFilterResponseSchema = v.partial(
  v.object({
    DataCellsFilter: v.intersect([
      DataCellsFilterSchema,
      v.pipe(v.any(), v.description('A structure that describes certain columns on certain rows.')),
    ]),
  }),
)

export type GetDataCellsFilterResponse = v.InferOutput<typeof GetDataCellsFilterResponseSchema>

export const DataLakePrincipalListSchema = v.pipe(
  v.array(DataLakePrincipalSchema),
  v.minLength(0),
  v.maxLength(30),
)

export type DataLakePrincipalList = v.InferOutput<typeof DataLakePrincipalListSchema>

export const PrincipalPermissionsSchema = v.pipe(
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
)

export type PrincipalPermissions = v.InferOutput<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = v.array(PrincipalPermissionsSchema)

export type PrincipalPermissionsList = v.InferOutput<typeof PrincipalPermissionsListSchema>

export const ParametersMapValueSchema = v.pipe(v.string(), v.maxCodePoints(512000))

export type ParametersMapValue = v.InferOutput<typeof ParametersMapValueSchema>

export const ParametersMapSchema = v.record(v.string(), ParametersMapValueSchema)

export type ParametersMap = v.InferOutput<typeof ParametersMapSchema>

export const TrustedResourceOwnersSchema = v.array(CatalogIdStringSchema)

export type TrustedResourceOwners = v.InferOutput<typeof TrustedResourceOwnersSchema>

export const AuthorizedSessionTagValueListSchema = v.array(NameStringSchema)

export type AuthorizedSessionTagValueList = v.InferOutput<
  typeof AuthorizedSessionTagValueListSchema
>

export const DataLakeSettingsSchema = v.pipe(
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
)

export type DataLakeSettings = v.InferOutput<typeof DataLakeSettingsSchema>

export const GetDataLakeSettingsResponseSchema = v.partial(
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
)

export type GetDataLakeSettingsResponse = v.InferOutput<typeof GetDataLakeSettingsResponseSchema>

export const RAMResourceShareArnSchema = v.string()

export type RAMResourceShareArn = v.InferOutput<typeof RAMResourceShareArnSchema>

export const ResourceShareListSchema = v.array(RAMResourceShareArnSchema)

export type ResourceShareList = v.InferOutput<typeof ResourceShareListSchema>

export const DetailsMapSchema = v.pipe(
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
)

export type DetailsMap = v.InferOutput<typeof DetailsMapSchema>

export const PrincipalResourcePermissionsSchema = v.pipe(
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
        v.pipe(v.any(), v.description('The permissions to be granted or revoked on the resource.')),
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
)

export type PrincipalResourcePermissions = v.InferOutput<typeof PrincipalResourcePermissionsSchema>

export const PrincipalResourcePermissionsListSchema = v.array(PrincipalResourcePermissionsSchema)

export type PrincipalResourcePermissionsList = v.InferOutput<
  typeof PrincipalResourcePermissionsListSchema
>

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const GetEffectivePermissionsForPathResponseSchema = v.partial(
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ]),
  }),
)

export type GetEffectivePermissionsForPathResponse = v.InferOutput<
  typeof GetEffectivePermissionsForPathResponseSchema
>

export const GetLFTagResponseSchema = v.partial(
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
)

export type GetLFTagResponse = v.InferOutput<typeof GetLFTagResponseSchema>

export const ErrorMessageStringSchema = v.string()

export type ErrorMessageString = v.InferOutput<typeof ErrorMessageStringSchema>

export const QueryStateStringSchema = v.picklist([
  'PENDING',
  'WORKUNITS_AVAILABLE',
  'ERROR',
  'FINISHED',
  'EXPIRED',
])

export type QueryStateString = v.InferOutput<typeof QueryStateStringSchema>

export const GetQueryStateResponseSchema = v.pipe(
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
)

export type GetQueryStateResponse = v.InferOutput<typeof GetQueryStateResponseSchema>

export const NumberOfMillisecondsSchema = v.pipe(v.number(), v.integer())

export type NumberOfMilliseconds = v.InferOutput<typeof NumberOfMillisecondsSchema>

export const NumberOfBytesSchema = v.pipe(v.number(), v.integer())

export type NumberOfBytes = v.InferOutput<typeof NumberOfBytesSchema>

export const NumberOfItemsSchema = v.pipe(v.number(), v.integer())

export type NumberOfItems = v.InferOutput<typeof NumberOfItemsSchema>

export const ExecutionStatisticsSchema = v.pipe(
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
)

export type ExecutionStatistics = v.InferOutput<typeof ExecutionStatisticsSchema>

export const PlanningStatisticsSchema = v.pipe(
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
)

export type PlanningStatistics = v.InferOutput<typeof PlanningStatisticsSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const GetQueryStatisticsResponseSchema = v.partial(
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
)

export type GetQueryStatisticsResponse = v.InferOutput<typeof GetQueryStatisticsResponseSchema>

export const StatisticsNotReadyYetExceptionSchema = v.any()

export type StatisticsNotReadyYetException = v.InferOutput<
  typeof StatisticsNotReadyYetExceptionSchema
>

export const ExpiredExceptionSchema = v.any()

export type ExpiredException = v.InferOutput<typeof ExpiredExceptionSchema>

export const ThrottledExceptionSchema = v.any()

export type ThrottledException = v.InferOutput<typeof ThrottledExceptionSchema>

export const LFTagsListSchema = v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50))

export type LFTagsList = v.InferOutput<typeof LFTagsListSchema>

export const ColumnLFTagSchema = v.pipe(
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
)

export type ColumnLFTag = v.InferOutput<typeof ColumnLFTagSchema>

export const ColumnLFTagsListSchema = v.array(ColumnLFTagSchema)

export type ColumnLFTagsList = v.InferOutput<typeof ColumnLFTagsListSchema>

export const GetResourceLFTagsResponseSchema = v.partial(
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
)

export type GetResourceLFTagsResponse = v.InferOutput<typeof GetResourceLFTagsResponseSchema>

export const GlueEncryptionExceptionSchema = v.any()

export type GlueEncryptionException = v.InferOutput<typeof GlueEncryptionExceptionSchema>

export const PartitionValueStringSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type PartitionValueString = v.InferOutput<typeof PartitionValueStringSchema>

export const PartitionValuesListSchema = v.pipe(
  v.array(PartitionValueStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type PartitionValuesList = v.InferOutput<typeof PartitionValuesListSchema>

export const ObjectSizeSchema = v.pipe(v.number(), v.integer())

export type ObjectSize = v.InferOutput<typeof ObjectSizeSchema>

export const TableObjectSchema = v.pipe(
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
)

export type TableObject = v.InferOutput<typeof TableObjectSchema>

export const TableObjectListSchema = v.array(TableObjectSchema)

export type TableObjectList = v.InferOutput<typeof TableObjectListSchema>

export const PartitionObjectsSchema = v.pipe(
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
)

export type PartitionObjects = v.InferOutput<typeof PartitionObjectsSchema>

export const PartitionedTableObjectsListSchema = v.array(PartitionObjectsSchema)

export type PartitionedTableObjectsList = v.InferOutput<typeof PartitionedTableObjectsListSchema>

export const TokenStringSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type TokenString = v.InferOutput<typeof TokenStringSchema>

export const GetTableObjectsResponseSchema = v.partial(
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
)

export type GetTableObjectsResponse = v.InferOutput<typeof GetTableObjectsResponseSchema>

export const GetTemporaryGluePartitionCredentialsResponseSchema = v.partial(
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
)

export type GetTemporaryGluePartitionCredentialsResponse = v.InferOutput<
  typeof GetTemporaryGluePartitionCredentialsResponseSchema
>

export const ValueStringSchema = v.string()

export type ValueString = v.InferOutput<typeof ValueStringSchema>

export const ValueStringListSchema = v.pipe(v.array(ValueStringSchema), v.minLength(1))

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const AuditContextStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type AuditContextString = v.InferOutput<typeof AuditContextStringSchema>

export const PermissionTypeSchema = v.picklist(['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION'])

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const PermissionTypeMismatchExceptionSchema = v.any()

export type PermissionTypeMismatchException = v.InferOutput<
  typeof PermissionTypeMismatchExceptionSchema
>

export const GetTemporaryGlueTableCredentialsResponseSchema = v.partial(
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
)

export type GetTemporaryGlueTableCredentialsResponse = v.InferOutput<
  typeof GetTemporaryGlueTableCredentialsResponseSchema
>

export const ResultStreamSchema = v.string()

export type ResultStream = v.InferOutput<typeof ResultStreamSchema>

export const GetWorkUnitResultsResponseSchema = v.pipe(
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
)

export type GetWorkUnitResultsResponse = v.InferOutput<typeof GetWorkUnitResultsResponseSchema>

export const QueryIdStringSchema = v.string()

export type QueryIdString = v.InferOutput<typeof QueryIdStringSchema>

export const WorkUnitIdLongSchema = v.pipe(v.number(), v.integer())

export type WorkUnitIdLong = v.InferOutput<typeof WorkUnitIdLongSchema>

export const WorkUnitTokenStringSchema = v.string()

export type WorkUnitTokenString = v.InferOutput<typeof WorkUnitTokenStringSchema>

export const WorkUnitRangeSchema = v.pipe(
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
)

export type WorkUnitRange = v.InferOutput<typeof WorkUnitRangeSchema>

export const WorkUnitRangeListSchema = v.array(WorkUnitRangeSchema)

export type WorkUnitRangeList = v.InferOutput<typeof WorkUnitRangeListSchema>

export const GetWorkUnitsResponseSchema = v.pipe(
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
)

export type GetWorkUnitsResponse = v.InferOutput<typeof GetWorkUnitsResponseSchema>

export const WorkUnitsNotReadyYetExceptionSchema = v.any()

export type WorkUnitsNotReadyYetException = v.InferOutput<
  typeof WorkUnitsNotReadyYetExceptionSchema
>

export const GrantPermissionsResponseSchema = v.partial(v.object({}))

export type GrantPermissionsResponse = v.InferOutput<typeof GrantPermissionsResponseSchema>

export const DataCellsFilterListSchema = v.array(DataCellsFilterSchema)

export type DataCellsFilterList = v.InferOutput<typeof DataCellsFilterListSchema>

export const ListDataCellsFilterResponseSchema = v.partial(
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
)

export type ListDataCellsFilterResponse = v.InferOutput<typeof ListDataCellsFilterResponseSchema>

export const ListLFTagsResponseSchema = v.partial(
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
        v.description('A continuation token, present if the current list segment is not the last.'),
      ),
    ]),
  }),
)

export type ListLFTagsResponse = v.InferOutput<typeof ListLFTagsResponseSchema>

export const ListPermissionsResponseSchema = v.partial(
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ]),
  }),
)

export type ListPermissionsResponse = v.InferOutput<typeof ListPermissionsResponseSchema>

export const ResourceInfoListSchema = v.array(ResourceInfoSchema)

export type ResourceInfoList = v.InferOutput<typeof ResourceInfoListSchema>

export const ListResourcesResponseSchema = v.partial(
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
)

export type ListResourcesResponse = v.InferOutput<typeof ListResourcesResponseSchema>

export const FieldNameStringSchema = v.picklist(['RESOURCE_ARN', 'ROLE_ARN', 'LAST_MODIFIED'])

export type FieldNameString = v.InferOutput<typeof FieldNameStringSchema>

export const ComparisonOperatorSchema = v.picklist([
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
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const StringValueSchema = v.string()

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const StringValueListSchema = v.array(StringValueSchema)

export type StringValueList = v.InferOutput<typeof StringValueListSchema>

export const FilterConditionSchema = v.pipe(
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
)

export type FilterCondition = v.InferOutput<typeof FilterConditionSchema>

export const OptimizerTypeSchema = v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'])

export type OptimizerType = v.InferOutput<typeof OptimizerTypeSchema>

export const StorageOptimizerConfigValueSchema = v.string()

export type StorageOptimizerConfigValue = v.InferOutput<typeof StorageOptimizerConfigValueSchema>

export const StorageOptimizerConfigSchema = v.record(v.string(), StorageOptimizerConfigValueSchema)

export type StorageOptimizerConfig = v.InferOutput<typeof StorageOptimizerConfigSchema>

export const MessageStringSchema = v.string()

export type MessageString = v.InferOutput<typeof MessageStringSchema>

export const StorageOptimizerSchema = v.pipe(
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
)

export type StorageOptimizer = v.InferOutput<typeof StorageOptimizerSchema>

export const StorageOptimizerListSchema = v.array(StorageOptimizerSchema)

export type StorageOptimizerList = v.InferOutput<typeof StorageOptimizerListSchema>

export const ListTableStorageOptimizersResponseSchema = v.partial(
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
)

export type ListTableStorageOptimizersResponse = v.InferOutput<
  typeof ListTableStorageOptimizersResponseSchema
>

export const TransactionDescriptionListSchema = v.array(TransactionDescriptionSchema)

export type TransactionDescriptionList = v.InferOutput<typeof TransactionDescriptionListSchema>

export const ListTransactionsResponseSchema = v.partial(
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
)

export type ListTransactionsResponse = v.InferOutput<typeof ListTransactionsResponseSchema>

export const PutDataLakeSettingsResponseSchema = v.partial(v.object({}))

export type PutDataLakeSettingsResponse = v.InferOutput<typeof PutDataLakeSettingsResponseSchema>

export const RegisterResourceResponseSchema = v.partial(v.object({}))

export type RegisterResourceResponse = v.InferOutput<typeof RegisterResourceResponseSchema>

export const RemoveLFTagsFromResourceResponseSchema = v.partial(
  v.object({
    Failures: v.intersect([
      LFTagErrorsSchema,
      v.pipe(v.any(), v.description('A list of failures to untag a resource.')),
    ]),
  }),
)

export type RemoveLFTagsFromResourceResponse = v.InferOutput<
  typeof RemoveLFTagsFromResourceResponseSchema
>

export const RevokePermissionsResponseSchema = v.partial(v.object({}))

export type RevokePermissionsResponse = v.InferOutput<typeof RevokePermissionsResponseSchema>

export const TaggedDatabaseSchema = v.pipe(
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
)

export type TaggedDatabase = v.InferOutput<typeof TaggedDatabaseSchema>

export const DatabaseLFTagsListSchema = v.array(TaggedDatabaseSchema)

export type DatabaseLFTagsList = v.InferOutput<typeof DatabaseLFTagsListSchema>

export const SearchDatabasesByLFTagsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A continuation token, present if the current list segment is not the last.'),
      ),
    ]),
    DatabaseList: v.intersect([
      DatabaseLFTagsListSchema,
      v.pipe(v.any(), v.description('A list of databases that meet the LF-tag conditions.')),
    ]),
  }),
)

export type SearchDatabasesByLFTagsResponse = v.InferOutput<
  typeof SearchDatabasesByLFTagsResponseSchema
>

export const TaggedTableSchema = v.pipe(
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
)

export type TaggedTable = v.InferOutput<typeof TaggedTableSchema>

export const TableLFTagsListSchema = v.array(TaggedTableSchema)

export type TableLFTagsList = v.InferOutput<typeof TableLFTagsListSchema>

export const SearchTablesByLFTagsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A continuation token, present if the current list segment is not the last.'),
      ),
    ]),
    TableList: v.intersect([
      TableLFTagsListSchema,
      v.pipe(v.any(), v.description('A list of tables that meet the LF-tag conditions.')),
    ]),
  }),
)

export type SearchTablesByLFTagsResponse = v.InferOutput<typeof SearchTablesByLFTagsResponseSchema>

export const StartQueryPlanningResponseSchema = v.pipe(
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
)

export type StartQueryPlanningResponse = v.InferOutput<typeof StartQueryPlanningResponseSchema>

export const QueryPlanningContextDatabaseNameStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type QueryPlanningContextDatabaseNameString = v.InferOutput<
  typeof QueryPlanningContextDatabaseNameStringSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const QueryParameterMapSchema = v.record(v.string(), StringSchema)

export type QueryParameterMap = v.InferOutput<typeof QueryParameterMapSchema>

export const StartTransactionResponseSchema = v.partial(
  v.object({
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('An opaque identifier for the transaction.')),
    ]),
  }),
)

export type StartTransactionResponse = v.InferOutput<typeof StartTransactionResponseSchema>

export const UpdateDataCellsFilterResponseSchema = v.partial(v.object({}))

export type UpdateDataCellsFilterResponse = v.InferOutput<
  typeof UpdateDataCellsFilterResponseSchema
>

export const UpdateLFTagResponseSchema = v.partial(v.object({}))

export type UpdateLFTagResponse = v.InferOutput<typeof UpdateLFTagResponseSchema>

export const UpdateResourceResponseSchema = v.partial(v.object({}))

export type UpdateResourceResponse = v.InferOutput<typeof UpdateResourceResponseSchema>

export const UpdateTableObjectsResponseSchema = v.partial(v.object({}))

export type UpdateTableObjectsResponse = v.InferOutput<typeof UpdateTableObjectsResponseSchema>

export const AddObjectInputSchema = v.pipe(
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
)

export type AddObjectInput = v.InferOutput<typeof AddObjectInputSchema>

export const DeleteObjectInputSchema = v.pipe(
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
)

export type DeleteObjectInput = v.InferOutput<typeof DeleteObjectInputSchema>

export const WriteOperationSchema = v.pipe(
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
)

export type WriteOperation = v.InferOutput<typeof WriteOperationSchema>

export const ResultSchema = v.string()

export type Result = v.InferOutput<typeof ResultSchema>

export const UpdateTableStorageOptimizerResponseSchema = v.partial(
  v.object({
    Result: v.intersect([
      ResultSchema,
      v.pipe(
        v.any(),
        v.description('A response indicating the success of failure of the operation.'),
      ),
    ]),
  }),
)

export type UpdateTableStorageOptimizerResponse = v.InferOutput<
  typeof UpdateTableStorageOptimizerResponseSchema
>

export const AddLFTagsToResourceRequestSchema = v.object({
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
})

export type AddLFTagsToResourceRequest = v.InferOutput<typeof AddLFTagsToResourceRequestSchema>

export const SAMLAssertionStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(4),
  v.maxCodePoints(100000),
)

export type SAMLAssertionString = v.InferOutput<typeof SAMLAssertionStringSchema>

export const IAMSAMLProviderArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/),
)

export type IAMSAMLProviderArn = v.InferOutput<typeof IAMSAMLProviderArnSchema>

export const CredentialTimeoutDurationSecondIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(900),
  v.maxValue(43200),
)

export type CredentialTimeoutDurationSecondInteger = v.InferOutput<
  typeof CredentialTimeoutDurationSecondIntegerSchema
>

export const AssumeDecoratedRoleWithSAMLRequestSchema = v.object({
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
})

export type AssumeDecoratedRoleWithSAMLRequest = v.InferOutput<
  typeof AssumeDecoratedRoleWithSAMLRequestSchema
>

export const AuditContextSchema = v.pipe(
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
)

export type AuditContext = v.InferOutput<typeof AuditContextSchema>

export const BatchPermissionsRequestEntryListSchema = v.array(BatchPermissionsRequestEntrySchema)

export type BatchPermissionsRequestEntryList = v.InferOutput<
  typeof BatchPermissionsRequestEntryListSchema
>

export const BatchGrantPermissionsRequestSchema = v.object({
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
})

export type BatchGrantPermissionsRequest = v.InferOutput<typeof BatchGrantPermissionsRequestSchema>

export const BatchRevokePermissionsRequestSchema = v.object({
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
})

export type BatchRevokePermissionsRequest = v.InferOutput<
  typeof BatchRevokePermissionsRequestSchema
>

export const BooleanNullableSchema = v.boolean()

export type BooleanNullable = v.InferOutput<typeof BooleanNullableSchema>

export const CancelTransactionRequestSchema = v.object({
  TransactionId: v.intersect([
    TransactionIdStringSchema,
    v.pipe(v.any(), v.description('The transaction to cancel.')),
  ]),
})

export type CancelTransactionRequest = v.InferOutput<typeof CancelTransactionRequestSchema>

export const CommitTransactionRequestSchema = v.object({
  TransactionId: v.intersect([
    TransactionIdStringSchema,
    v.pipe(v.any(), v.description('The transaction to commit.')),
  ]),
})

export type CommitTransactionRequest = v.InferOutput<typeof CommitTransactionRequestSchema>

export const CreateDataCellsFilterRequestSchema = v.object({
  TableData: v.intersect([
    DataCellsFilterSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      ),
    ),
  ]),
})

export type CreateDataCellsFilterRequest = v.InferOutput<typeof CreateDataCellsFilterRequestSchema>

export const CreateLFTagRequestSchema = v.object({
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
})

export type CreateLFTagRequest = v.InferOutput<typeof CreateLFTagRequestSchema>

export const DataLakeResourceTypeSchema = v.picklist([
  'CATALOG',
  'DATABASE',
  'TABLE',
  'DATA_LOCATION',
  'LF_TAG',
  'LF_TAG_POLICY',
  'LF_TAG_POLICY_DATABASE',
  'LF_TAG_POLICY_TABLE',
])

export type DataLakeResourceType = v.InferOutput<typeof DataLakeResourceTypeSchema>

export const DeleteDataCellsFilterRequestSchema = v.partial(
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
)

export type DeleteDataCellsFilterRequest = v.InferOutput<typeof DeleteDataCellsFilterRequestSchema>

export const DeleteLFTagRequestSchema = v.object({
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
})

export type DeleteLFTagRequest = v.InferOutput<typeof DeleteLFTagRequestSchema>

export const VirtualObjectListSchema = v.pipe(
  v.array(VirtualObjectSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type VirtualObjectList = v.InferOutput<typeof VirtualObjectListSchema>

export const DeleteObjectsOnCancelRequestSchema = v.object({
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
})

export type DeleteObjectsOnCancelRequest = v.InferOutput<typeof DeleteObjectsOnCancelRequestSchema>

export const DeregisterResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource that you want to deregister.'),
    ),
  ]),
})

export type DeregisterResourceRequest = v.InferOutput<typeof DeregisterResourceRequestSchema>

export const DescribeResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnStringSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
})

export type DescribeResourceRequest = v.InferOutput<typeof DescribeResourceRequestSchema>

export const DescribeTransactionRequestSchema = v.object({
  TransactionId: v.intersect([
    TransactionIdStringSchema,
    v.pipe(v.any(), v.description('The transaction for which to return status.')),
  ]),
})

export type DescribeTransactionRequest = v.InferOutput<typeof DescribeTransactionRequestSchema>

export const ExtendTransactionRequestSchema = v.partial(
  v.object({
    TransactionId: v.intersect([
      TransactionIdStringSchema,
      v.pipe(v.any(), v.description('The transaction to extend.')),
    ]),
  }),
)

export type ExtendTransactionRequest = v.InferOutput<typeof ExtendTransactionRequestSchema>

export const FilterConditionListSchema = v.pipe(
  v.array(FilterConditionSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type FilterConditionList = v.InferOutput<typeof FilterConditionListSchema>

export const GetDataCellsFilterRequestSchema = v.object({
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
})

export type GetDataCellsFilterRequest = v.InferOutput<typeof GetDataCellsFilterRequestSchema>

export const GetDataLakeSettingsRequestSchema = v.partial(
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
)

export type GetDataLakeSettingsRequest = v.InferOutput<typeof GetDataLakeSettingsRequestSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const GetEffectivePermissionsForPathRequestSchema = v.object({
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
})

export type GetEffectivePermissionsForPathRequest = v.InferOutput<
  typeof GetEffectivePermissionsForPathRequestSchema
>

export const GetLFTagRequestSchema = v.object({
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
})

export type GetLFTagRequest = v.InferOutput<typeof GetLFTagRequestSchema>

export const GetQueryStateRequestQueryIdStringSchema = v.pipe(v.string(), v.codePoints(36))

export type GetQueryStateRequestQueryIdString = v.InferOutput<
  typeof GetQueryStateRequestQueryIdStringSchema
>

export const GetQueryStateRequestSchema = v.object({
  QueryId: v.intersect([
    GetQueryStateRequestQueryIdStringSchema,
    v.pipe(v.any(), v.description('The ID of the plan query operation.')),
  ]),
})

export type GetQueryStateRequest = v.InferOutput<typeof GetQueryStateRequestSchema>

export const GetQueryStatisticsRequestQueryIdStringSchema = v.pipe(v.string(), v.codePoints(36))

export type GetQueryStatisticsRequestQueryIdString = v.InferOutput<
  typeof GetQueryStatisticsRequestQueryIdStringSchema
>

export const GetQueryStatisticsRequestSchema = v.object({
  QueryId: v.intersect([
    GetQueryStatisticsRequestQueryIdStringSchema,
    v.pipe(v.any(), v.description('The ID of the plan query operation.')),
  ]),
})

export type GetQueryStatisticsRequest = v.InferOutput<typeof GetQueryStatisticsRequestSchema>

export const GetResourceLFTagsRequestSchema = v.object({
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
})

export type GetResourceLFTagsRequest = v.InferOutput<typeof GetResourceLFTagsRequestSchema>

export const GetTableObjectsRequestSchema = v.object({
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
})

export type GetTableObjectsRequest = v.InferOutput<typeof GetTableObjectsRequestSchema>

export const PartitionValueListSchema = v.pipe(
  v.object({
    Values: v.intersect([
      ValueStringListSchema,
      v.pipe(v.any(), v.description('The list of partition values.')),
    ]),
  }),
  v.description('Contains a list of values defining partitions.'),
)

export type PartitionValueList = v.InferOutput<typeof PartitionValueListSchema>

export const PermissionTypeListSchema = v.pipe(
  v.array(PermissionTypeSchema),
  v.minLength(1),
  v.maxLength(255),
)

export type PermissionTypeList = v.InferOutput<typeof PermissionTypeListSchema>

export const GetTemporaryGluePartitionCredentialsRequestSchema = v.object({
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
})

export type GetTemporaryGluePartitionCredentialsRequest = v.InferOutput<
  typeof GetTemporaryGluePartitionCredentialsRequestSchema
>

export const GetTemporaryGlueTableCredentialsRequestSchema = v.object({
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
})

export type GetTemporaryGlueTableCredentialsRequest = v.InferOutput<
  typeof GetTemporaryGlueTableCredentialsRequestSchema
>

export const GetWorkUnitResultsRequestQueryIdStringSchema = v.pipe(v.string(), v.codePoints(36))

export type GetWorkUnitResultsRequestQueryIdString = v.InferOutput<
  typeof GetWorkUnitResultsRequestQueryIdStringSchema
>

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
)

export type GetWorkUnitResultsRequestWorkUnitIdLong = v.InferOutput<
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema
>

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
)

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenString = v.InferOutput<
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema
>

export const GetWorkUnitResultsRequestSchema = v.object({
  QueryId: v.intersect([
    GetWorkUnitResultsRequestQueryIdStringSchema,
    v.pipe(v.any(), v.description('The ID of the plan query operation for which to get results.')),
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
})

export type GetWorkUnitResultsRequest = v.InferOutput<typeof GetWorkUnitResultsRequestSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const GetWorkUnitsRequestQueryIdStringSchema = v.pipe(v.string(), v.codePoints(36))

export type GetWorkUnitsRequestQueryIdString = v.InferOutput<
  typeof GetWorkUnitsRequestQueryIdStringSchema
>

export const GetWorkUnitsRequestSchema = v.object({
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
})

export type GetWorkUnitsRequest = v.InferOutput<typeof GetWorkUnitsRequestSchema>

export const GrantPermissionsRequestSchema = v.object({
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
})

export type GrantPermissionsRequest = v.InferOutput<typeof GrantPermissionsRequestSchema>

export const KeyStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type KeyString = v.InferOutput<typeof KeyStringSchema>

export const ListDataCellsFilterRequestSchema = v.partial(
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
)

export type ListDataCellsFilterRequest = v.InferOutput<typeof ListDataCellsFilterRequestSchema>

export const ResourceShareTypeSchema = v.picklist(['FOREIGN', 'ALL'])

export type ResourceShareType = v.InferOutput<typeof ResourceShareTypeSchema>

export const ListLFTagsRequestSchema = v.partial(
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ]),
  }),
)

export type ListLFTagsRequest = v.InferOutput<typeof ListLFTagsRequestSchema>

export const TrueFalseStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5))

export type TrueFalseString = v.InferOutput<typeof TrueFalseStringSchema>

export const ListPermissionsRequestSchema = v.partial(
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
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
)

export type ListPermissionsRequest = v.InferOutput<typeof ListPermissionsRequestSchema>

export const ListResourcesRequestSchema = v.partial(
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
)

export type ListResourcesRequest = v.InferOutput<typeof ListResourcesRequestSchema>

export const ListTableStorageOptimizersRequestSchema = v.object({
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
  TableName: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('Name of the table.'))]),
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
})

export type ListTableStorageOptimizersRequest = v.InferOutput<
  typeof ListTableStorageOptimizersRequestSchema
>

export const TransactionStatusFilterSchema = v.picklist([
  'ALL',
  'COMPLETED',
  'ACTIVE',
  'COMMITTED',
  'ABORTED',
])

export type TransactionStatusFilter = v.InferOutput<typeof TransactionStatusFilterSchema>

export const ListTransactionsRequestSchema = v.partial(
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
)

export type ListTransactionsRequest = v.InferOutput<typeof ListTransactionsRequestSchema>

export const PutDataLakeSettingsRequestSchema = v.object({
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
})

export type PutDataLakeSettingsRequest = v.InferOutput<typeof PutDataLakeSettingsRequestSchema>

export const QueryPlanningContextSchema = v.pipe(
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
)

export type QueryPlanningContext = v.InferOutput<typeof QueryPlanningContextSchema>

export const RegisterResourceRequestSchema = v.object({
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
})

export type RegisterResourceRequest = v.InferOutput<typeof RegisterResourceRequestSchema>

export const RemoveLFTagsFromResourceRequestSchema = v.object({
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
      v.description('The database, table, or column resource where you want to remove an LF-tag.'),
    ),
  ]),
  LFTags: v.intersect([
    LFTagsListSchema,
    v.pipe(v.any(), v.description('The LF-tags to be removed from the resource.')),
  ]),
})

export type RemoveLFTagsFromResourceRequest = v.InferOutput<
  typeof RemoveLFTagsFromResourceRequestSchema
>

export const RevokePermissionsRequestSchema = v.object({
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
})

export type RevokePermissionsRequest = v.InferOutput<typeof RevokePermissionsRequestSchema>

export const SearchPageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type SearchPageSize = v.InferOutput<typeof SearchPageSizeSchema>

export const SearchDatabasesByLFTagsRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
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
})

export type SearchDatabasesByLFTagsRequest = v.InferOutput<
  typeof SearchDatabasesByLFTagsRequestSchema
>

export const SearchTablesByLFTagsRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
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
})

export type SearchTablesByLFTagsRequest = v.InferOutput<typeof SearchTablesByLFTagsRequestSchema>

export const SyntheticStartQueryPlanningRequestQueryStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
)

export type SyntheticStartQueryPlanningRequestQueryString = v.InferOutput<
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema
>

export const StartQueryPlanningRequestSchema = v.object({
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
})

export type StartQueryPlanningRequest = v.InferOutput<typeof StartQueryPlanningRequestSchema>

export const TransactionTypeSchema = v.picklist(['READ_AND_WRITE', 'READ_ONLY'])

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const StartTransactionRequestSchema = v.partial(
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
)

export type StartTransactionRequest = v.InferOutput<typeof StartTransactionRequestSchema>

export const StorageOptimizerConfigKeySchema = v.string()

export type StorageOptimizerConfigKey = v.InferOutput<typeof StorageOptimizerConfigKeySchema>

export const StorageOptimizerConfigMapSchema = v.record(v.string(), StorageOptimizerConfigSchema)

export type StorageOptimizerConfigMap = v.InferOutput<typeof StorageOptimizerConfigMapSchema>

export const UpdateDataCellsFilterRequestSchema = v.object({
  TableData: v.intersect([
    DataCellsFilterSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      ),
    ),
  ]),
})

export type UpdateDataCellsFilterRequest = v.InferOutput<typeof UpdateDataCellsFilterRequestSchema>

export const UpdateLFTagRequestSchema = v.object({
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
})

export type UpdateLFTagRequest = v.InferOutput<typeof UpdateLFTagRequestSchema>

export const UpdateResourceRequestSchema = v.object({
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
})

export type UpdateResourceRequest = v.InferOutput<typeof UpdateResourceRequestSchema>

export const WriteOperationListSchema = v.pipe(
  v.array(WriteOperationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type WriteOperationList = v.InferOutput<typeof WriteOperationListSchema>

export const UpdateTableObjectsRequestSchema = v.object({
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
})

export type UpdateTableObjectsRequest = v.InferOutput<typeof UpdateTableObjectsRequestSchema>

export const UpdateTableStorageOptimizerRequestSchema = v.object({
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
    v.pipe(v.any(), v.description('Name of the table for which to enable the storage optimizer.')),
  ]),
  StorageOptimizerConfig: v.intersect([
    StorageOptimizerConfigMapSchema,
    v.pipe(v.any(), v.description('Name of the table for which to enable the storage optimizer.')),
  ]),
})

export type UpdateTableStorageOptimizerRequest = v.InferOutput<
  typeof UpdateTableStorageOptimizerRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAddLFTagsToResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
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
              v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
            ),
          ]),
        }),
      ),
      v.description('A structure for the resource.'),
    ),
    LFTags: v.pipe(
      v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50)),
      v.description('The LF-tags to attach to the resource.'),
    ),
  }),
  response: AddLFTagsToResourceResponseSchema,
})

export const postAssumeDecoratedRoleWithSAMLHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    SAMLAssertion: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
      v.description(
        'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
      v.description(
        'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
      ),
    ),
    PrincipalArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)),
      v.description(
        'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
      ),
    ),
    DurationSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
        v.description(
          'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
        ),
      ),
    ),
  }),
  response: AssumeDecoratedRoleWithSAMLResponseSchema,
})

export const postBatchGrantPermissionsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    Entries: v.pipe(
      v.array(BatchPermissionsRequestEntrySchema),
      v.description(
        'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
      ),
    ),
  }),
  response: BatchGrantPermissionsResponseSchema,
})

export const postBatchRevokePermissionsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    Entries: v.pipe(
      v.array(BatchPermissionsRequestEntrySchema),
      v.description(
        'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
      ),
    ),
  }),
  response: BatchRevokePermissionsResponseSchema,
})

export const postCancelTransactionHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TransactionId: v.pipe(
      v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The transaction to cancel.'),
    ),
  }),
  response: CancelTransactionResponseSchema,
})

export const postCommitTransactionHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TransactionId: v.pipe(
      v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The transaction to commit.'),
    ),
  }),
  response: CommitTransactionResponseSchema,
})

export const postCreateDataCellsFilterHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TableData: v.pipe(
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
          RowFilter: v.intersect([
            RowFilterSchema,
            v.pipe(v.any(), v.description('A PartiQL predicate.')),
          ]),
          ColumnNames: v.intersect([
            ColumnNamesSchema,
            v.pipe(v.any(), v.description('A list of column names.')),
          ]),
          ColumnWildcard: v.intersect([
            ColumnWildcardSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
              ),
            ),
          ]),
          VersionId: v.intersect([
            VersionStringSchema,
            v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
          ]),
        }),
      ),
      v.description('A structure that describes certain columns on certain rows.'),
    ),
  }),
  response: CreateDataCellsFilterResponseSchema,
})

export const postCreateLFTagHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    TagKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The key-name for the LF-tag.'),
    ),
    TagValues: v.pipe(
      v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
      v.description('A list of possible values an attribute can take.'),
    ),
  }),
  response: CreateLFTagResponseSchema,
})

export const postDeleteDataCellsFilterHandler = defineHandler({
  header: v.partial(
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
  json: v.partial(
    v.object({
      TableCatalogId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The ID of the catalog to which the table belongs.'),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('A database in the Glue Data Catalog.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('A table in the database.'),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name given by the user to the data filter cell.'),
      ),
    }),
  ),
  response: DeleteDataCellsFilterResponseSchema,
})

export const postDeleteLFTagHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    TagKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The key-name for the LF-tag to delete.'),
    ),
  }),
  response: DeleteLFTagResponseSchema,
})

export const postDeleteObjectsOnCancelHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        ),
      ),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The database that contains the governed table.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the governed table.'),
    ),
    TransactionId: v.pipe(
      v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('ID of the transaction that the writes occur in.'),
    ),
    Objects: v.pipe(
      v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
      ),
    ),
  }),
  response: DeleteObjectsOnCancelResponseSchema,
})

export const postDeregisterResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description('The Amazon Resource Name (ARN) of the resource that you want to deregister.'),
    ),
  }),
  response: DeregisterResourceResponseSchema,
})

export const postDescribeResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({ ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')) }),
  response: DescribeResourceResponseSchema,
})

export const postDescribeTransactionHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TransactionId: v.pipe(
      v.pipe(v.string(), v.regex(/[\p{L}\p{N}\p{P}]*/u), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The transaction for which to return status.'),
    ),
  }),
  response: DescribeTransactionResponseSchema,
})

export const postExtendTransactionHandler = defineHandler({
  header: v.partial(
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
  json: v.partial(
    v.object({
      TransactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The transaction to extend.'),
      ),
    }),
  ),
  response: ExtendTransactionResponseSchema,
})

export const postGetDataCellsFilterHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TableCatalogId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The ID of the catalog to which the table belongs.'),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('A database in the Glue Data Catalog.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('A table in the database.'),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name given by the user to the data filter cell.'),
    ),
  }),
  response: GetDataCellsFilterResponseSchema,
})

export const postGetDataLakeSettingsHandler = defineHandler({
  header: v.partial(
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
  json: v.partial(
    v.object({
      CatalogId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    }),
  ),
  response: GetDataLakeSettingsResponseSchema,
})

export const postGetEffectivePermissionsForPathHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    ResourceArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The maximum number of results to return.'),
      ),
    ),
  }),
  response: GetEffectivePermissionsForPathResponseSchema,
})

export const postGetLFTagHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    TagKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The key-name for the LF-tag.'),
    ),
  }),
  response: GetLFTagResponseSchema,
})

export const postGetQueryStateHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    QueryId: v.pipe(
      v.pipe(v.string(), v.codePoints(36)),
      v.description('The ID of the plan query operation.'),
    ),
  }),
  response: GetQueryStateResponseSchema,
})

export const postGetQueryStatisticsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    QueryId: v.pipe(
      v.pipe(v.string(), v.codePoints(36)),
      v.description('The ID of the plan query operation.'),
    ),
  }),
  response: GetQueryStatisticsResponseSchema,
})

export const postGetResourceLFTagsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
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
              v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
            ),
          ]),
        }),
      ),
      v.description('A structure for the resource.'),
    ),
    ShowAssignedLFTags: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether to show the assigned LF-tags.')),
    ),
  }),
  response: GetResourceLFTagsResponseSchema,
})

export const postGetTableObjectsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The catalog containing the governed table. Defaults to the caller’s account.',
        ),
      ),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The database containing the governed table.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The governed table for which to retrieve objects.'),
    ),
    TransactionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        ),
      ),
    ),
    QueryAsOfTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
        ),
      ),
    ),
    PartitionPredicate: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('Specifies how many values to return in a page.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description(
          'A continuation token if this is not the first call to retrieve these objects.',
        ),
      ),
    ),
  }),
  response: GetTableObjectsResponseSchema,
})

export const postGetTemporaryGluePartitionCredentialsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TableArn: v.pipe(v.string(), v.description("The ARN of the partitions' table.")),
    Partition: v.pipe(
      v.partial(
        v.object({
          Values: v.intersect([
            ValueStringListSchema,
            v.pipe(v.any(), v.description('The list of partition values.')),
          ]),
        }),
      ),
      v.description('Contains a list of values defining partitions.'),
    ),
    Permissions: v.optional(
      v.pipe(
        v.array(PermissionSchema),
        v.description(
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        ),
      ),
    ),
    DurationSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
        v.description(
          'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        ),
      ),
    ),
    AuditContext: v.optional(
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
    ),
    SupportedPermissionTypes: v.pipe(
      v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
      v.description(
        'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      ),
    ),
  }),
  response: GetTemporaryGluePartitionCredentialsResponseSchema,
})

export const postGetTemporaryGlueTableCredentialsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TableArn: v.pipe(
      v.string(),
      v.description(
        'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
      ),
    ),
    Permissions: v.optional(
      v.pipe(
        v.array(PermissionSchema),
        v.description(
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        ),
      ),
    ),
    DurationSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
        v.description(
          'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        ),
      ),
    ),
    AuditContext: v.optional(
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
    ),
    SupportedPermissionTypes: v.pipe(
      v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
      v.description(
        'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      ),
    ),
  }),
  response: GetTemporaryGlueTableCredentialsResponseSchema,
})

export const postGetWorkUnitResultsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    QueryId: v.pipe(
      v.pipe(v.string(), v.codePoints(36)),
      v.description('The ID of the plan query operation for which to get results.'),
    ),
    WorkUnitId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
      ),
    ),
    WorkUnitToken: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
      ),
    ),
  }),
  response: GetWorkUnitResultsResponseSchema,
})

export const postGetWorkUnitsHandler = defineHandler({
  query: v.partial(v.object({ PageSize: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    NextToken: v.optional(
      v.pipe(v.string(), v.description('A continuation token, if this is a continuation call.')),
    ),
    PageSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
        ),
      ),
    ),
    QueryId: v.pipe(
      v.pipe(v.string(), v.codePoints(36)),
      v.description('The ID of the plan query operation.'),
    ),
  }),
  response: GetWorkUnitsResponseSchema,
})

export const postGrantPermissionsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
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
              v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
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
  response: GrantPermissionsResponseSchema,
})

export const postListDataCellsFilterHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.partial(
    v.object({
      Table: v.pipe(
        v.partial(
          v.object({
            CatalogId: v.intersect([
              CatalogIdStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                ),
              ),
            ]),
            DatabaseName: v.intersect([
              NameStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                ),
              ),
            ]),
            Name: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('The name of the table.')),
            ]),
            TableWildcard: v.intersect([
              TableWildcardSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        ),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description('A continuation token, if this is a continuation call.'),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The maximum size of the response.'),
      ),
    }),
  ),
  response: ListDataCellsFilterResponseSchema,
})

export const postListLFTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.partial(
    v.object({
      CatalogId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
      ResourceShareType: v.pipe(
        v.picklist(['FOREIGN', 'ALL']),
        v.description(
          'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The maximum number of results to return.'),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    }),
  ),
  response: ListLFTagsResponseSchema,
})

export const postListPermissionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.partial(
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
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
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
  response: ListPermissionsResponseSchema,
})

export const postListResourcesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.partial(
    v.object({
      FilterConditionList: v.pipe(
        v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
        v.description(
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The maximum number of resource results.'),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          'A continuation token, if this is not the first call to retrieve these resources.',
        ),
      ),
    }),
  ),
  response: ListResourcesResponseSchema,
})

export const postListTableStorageOptimizersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The Catalog ID of the table.'),
      ),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the database where the table is present.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the table.'),
    ),
    StorageOptimizerType: v.optional(
      v.pipe(
        v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']),
        v.description(
          'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The number of storage optimizers to return on each call.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(v.string(), v.description('A continuation token, if this is a continuation call.')),
    ),
  }),
  response: ListTableStorageOptimizersResponseSchema,
})

export const postListTransactionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.partial(
    v.object({
      CatalogId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        ),
      ),
      StatusFilter: v.pipe(
        v.picklist(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']),
        v.description(
          ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description('The maximum number of transactions to return in a single call.'),
      ),
      NextToken: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description(
          'A continuation token if this is not the first call to retrieve transactions.',
        ),
      ),
    }),
  ),
  response: ListTransactionsResponseSchema,
})

export const postPutDataLakeSettingsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    DataLakeSettings: v.pipe(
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
  }),
  response: PutDataLakeSettingsResponseSchema,
})

export const postRegisterResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.description('The Amazon Resource Name (ARN) of the resource that you want to register.'),
    ),
    UseServiceLinkedRole: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
        ),
      ),
    ),
    RoleArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
        v.description('The identifier for the role that registers the resource.'),
      ),
    ),
    WithFederation: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not the resource is a federated resource.')),
    ),
  }),
  response: RegisterResourceResponseSchema,
})

export const postRemoveLFTagsFromResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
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
              v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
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
  response: RemoveLFTagsFromResourceResponseSchema,
})

export const postRevokePermissionsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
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
              v.description("A list of LF-tag conditions that define a resource's LF-tag policy."),
            ),
          ]),
        }),
      ),
      v.description('A structure for the resource.'),
    ),
    Permissions: v.pipe(
      v.array(PermissionSchema),
      v.description(
        'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
      ),
    ),
    PermissionsWithGrantOption: v.optional(
      v.pipe(
        v.array(PermissionSchema),
        v.description(
          'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
        ),
      ),
    ),
  }),
  response: RevokePermissionsResponseSchema,
})

export const postSearchDatabasesByLFTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    Expression: v.pipe(
      v.array(LFTagSchema),
      v.description(
        'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
      ),
    ),
  }),
  response: SearchDatabasesByLFTagsResponseSchema,
})

export const postSearchTablesByLFTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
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
  json: v.object({
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description('A continuation token, if this is not the first call to retrieve this list.'),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to return.'),
      ),
    ),
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    Expression: v.pipe(
      v.array(LFTagSchema),
      v.description(
        'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
      ),
    ),
  }),
  response: SearchTablesByLFTagsResponseSchema,
})

export const postStartQueryPlanningHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    QueryPlanningContext: v.pipe(
      v.partial(
        v.object({
          CatalogId: v.intersect([
            CatalogIdStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
              ),
            ),
          ]),
          DatabaseName: v.intersect([
            QueryPlanningContextDatabaseNameStringSchema,
            v.pipe(v.any(), v.description('The database containing the table.')),
          ]),
          QueryAsOfTime: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
              ),
            ),
          ]),
          QueryParameters: v.intersect([
            QueryParameterMapSchema,
            v.pipe(v.any(), v.description('A map consisting of key-value pairs.')),
          ]),
          TransactionId: v.intersect([
            TransactionIdStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
              ),
            ),
          ]),
        }),
      ),
      v.description('A structure containing information about the query plan.'),
    ),
    QueryString: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('A PartiQL query statement used as an input to the planner service.'),
    ),
  }),
  response: StartQueryPlanningResponseSchema,
})

export const postStartTransactionHandler = defineHandler({
  header: v.partial(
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
  json: v.partial(
    v.object({
      TransactionType: v.pipe(
        v.picklist(['READ_AND_WRITE', 'READ_ONLY']),
        v.description(
          'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        ),
      ),
    }),
  ),
  response: StartTransactionResponseSchema,
})

export const postUpdateDataCellsFilterHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    TableData: v.pipe(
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
          RowFilter: v.intersect([
            RowFilterSchema,
            v.pipe(v.any(), v.description('A PartiQL predicate.')),
          ]),
          ColumnNames: v.intersect([
            ColumnNamesSchema,
            v.pipe(v.any(), v.description('A list of column names.')),
          ]),
          ColumnWildcard: v.intersect([
            ColumnWildcardSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
              ),
            ),
          ]),
          VersionId: v.intersect([
            VersionStringSchema,
            v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
          ]),
        }),
      ),
      v.description('A structure that describes certain columns on certain rows.'),
    ),
  }),
  response: UpdateDataCellsFilterResponseSchema,
})

export const postUpdateLFTagHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ),
    ),
    TagKey: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The key-name for the LF-tag for which to add or delete values.'),
    ),
    TagValuesToDelete: v.optional(
      v.pipe(
        v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of LF-tag values to delete from the LF-tag.'),
      ),
    ),
    TagValuesToAdd: v.optional(
      v.pipe(
        v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of LF-tag values to add from the LF-tag.'),
      ),
    ),
  }),
  response: UpdateLFTagResponseSchema,
})

export const postUpdateResourceHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    RoleArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
      v.description('The new role to use for the given resource registered in Lake Formation.'),
    ),
    ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')),
    WithFederation: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not the resource is a federated resource.')),
    ),
  }),
  response: UpdateResourceResponseSchema,
})

export const postUpdateTableObjectsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        ),
      ),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The database containing the governed table to update.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The governed table to update.'),
    ),
    TransactionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The transaction at which to do the write.'),
      ),
    ),
    WriteOperations: v.pipe(
      v.pipe(v.array(WriteOperationSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
      ),
    ),
  }),
  response: UpdateTableObjectsResponseSchema,
})

export const postUpdateTableStorageOptimizerHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    CatalogId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The Catalog ID of the table.'),
      ),
    ),
    DatabaseName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the database where the table is present.'),
    ),
    TableName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the table for which to enable the storage optimizer.'),
    ),
    StorageOptimizerConfig: v.pipe(
      v.record(v.string(), StorageOptimizerConfigSchema),
      v.description('Name of the table for which to enable the storage optimizer.'),
    ),
  }),
  response: UpdateTableStorageOptimizerResponseSchema,
})
