import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const EntityIdSchema = type('string')
  .and(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 47 || ctx.mustBe('at most 47 characters'))

export type EntityId = typeof EntityIdSchema.infer

export const ErrorMessageSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const FailedEntitySchema = type({
  'EntityId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The identifier of the user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The reason the user or group in your IAM Identity Center identity source failed to properly configure with your Amazon Kendra experience.',
    ),
  ),
}).describe(
  'Information on the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
)

export type FailedEntity = typeof FailedEntitySchema.infer

export const AssociateEntitiesToExperienceFailedEntityListSchema = type(
  type(FailedEntitySchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type AssociateEntitiesToExperienceFailedEntityList =
  typeof AssociateEntitiesToExperienceFailedEntityListSchema.infer

export const AssociateEntitiesToExperienceResponseSchema = type({
  'FailedEntityList?': type(AssociateEntitiesToExperienceFailedEntityListSchema).and(
    type('unknown').describe(
      'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
    ),
  ),
})

export type AssociateEntitiesToExperienceResponse =
  typeof AssociateEntitiesToExperienceResponseSchema.infer

export const ExperienceIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type ExperienceId = typeof ExperienceIdSchema.infer

export const IndexIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type IndexId = typeof IndexIdSchema.infer

export const EntityTypeSchema = type("'USER' | 'GROUP'")

export type EntityType = typeof EntityTypeSchema.infer

export const EntityConfigurationSchema = type({
  EntityId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
    ),
  ),
  EntityType: type(EntityTypeSchema).and(
    type('unknown').describe(
      'Specifies whether you are configuring a <code>User</code> or a <code>Group</code>.',
    ),
  ),
}).describe(
  'Provides the configuration information for users or groups in your IAM Identity Center identity source to grant access your Amazon Kendra experience.',
)

export type EntityConfiguration = typeof EntityConfigurationSchema.infer

export const AssociateEntityListSchema = type(type(EntityConfigurationSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type AssociateEntityList = typeof AssociateEntityListSchema.infer

export const AssociateEntitiesToExperienceRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  EntityList: type(AssociateEntityListSchema).and(
    type('unknown').describe('Lists users or groups in your IAM Identity Center identity source.'),
  ),
})

export type AssociateEntitiesToExperienceRequest =
  typeof AssociateEntitiesToExperienceRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceAlreadyExistExceptionSchema = type('unknown')

export type ResourceAlreadyExistException = typeof ResourceAlreadyExistExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const FailedEntityListSchema = type(type(FailedEntitySchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type FailedEntityList = typeof FailedEntityListSchema.infer

export const AssociatePersonasToEntitiesResponseSchema = type({
  'FailedEntityList?': type(FailedEntityListSchema).and(
    type('unknown').describe(
      'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
    ),
  ),
})

export type AssociatePersonasToEntitiesResponse =
  typeof AssociatePersonasToEntitiesResponseSchema.infer

export const PersonaSchema = type("'OWNER' | 'VIEWER'")

export type Persona = typeof PersonaSchema.infer

export const EntityPersonaConfigurationSchema = type({
  EntityId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
    ),
  ),
  Persona: type(PersonaSchema).and(
    type('unknown').describe(
      'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
    ),
  ),
}).describe(
  'Provides the configuration information for users or groups in your IAM Identity Center identity source for access to your Amazon Kendra experience. Specific permissions are defined for each user or group once they are granted access to your Amazon Kendra experience.',
)

export type EntityPersonaConfiguration = typeof EntityPersonaConfigurationSchema.infer

export const EntityPersonaConfigurationListSchema = type(
  type(EntityPersonaConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type EntityPersonaConfigurationList = typeof EntityPersonaConfigurationListSchema.infer

export const AssociatePersonasToEntitiesRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  Personas: type(EntityPersonaConfigurationListSchema).and(
    type('unknown').describe(
      'The personas that define the specific permissions of users or groups in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
    ),
  ),
})

export type AssociatePersonasToEntitiesRequest =
  typeof AssociatePersonasToEntitiesRequestSchema.infer

export const DocumentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DocumentId = typeof DocumentIdSchema.infer

export const ErrorCodeSchema = type("'InternalError' | 'InvalidRequest'")

export type ErrorCode = typeof ErrorCodeSchema.infer

export const BatchDeleteDocumentResponseFailedDocumentSchema = type({
  'Id?': type(DocumentIdSchema).and(
    type('unknown').describe(
      "The identifier of the document that couldn't be removed from the index.",
    ),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for why the document couldn't be removed from the index.",
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      "An explanation for why the document couldn't be removed from the index.",
    ),
  ),
}).describe(
  'Provides information about documents that could not be removed from an index by the <code>BatchDeleteDocument</code> API.',
)

export type BatchDeleteDocumentResponseFailedDocument =
  typeof BatchDeleteDocumentResponseFailedDocumentSchema.infer

export const BatchDeleteDocumentResponseFailedDocumentsSchema = type(
  BatchDeleteDocumentResponseFailedDocumentSchema,
).array()

export type BatchDeleteDocumentResponseFailedDocuments =
  typeof BatchDeleteDocumentResponseFailedDocumentsSchema.infer

export const BatchDeleteDocumentResponseSchema = type({
  'FailedDocuments?': type(BatchDeleteDocumentResponseFailedDocumentsSchema).and(
    type('unknown').describe(
      "A list of documents that could not be removed from the index. Each entry contains an error message that indicates why the document couldn't be removed from the index.",
    ),
  ),
})

export type BatchDeleteDocumentResponse = typeof BatchDeleteDocumentResponseSchema.infer

export const DocumentIdListSchema = type(type(DocumentIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DocumentIdList = typeof DocumentIdListSchema.infer

export const DataSourceIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DataSourceId = typeof DataSourceIdSchema.infer

export const DataSourceSyncJobIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DataSourceSyncJobId = typeof DataSourceSyncJobIdSchema.infer

export const DataSourceSyncJobMetricTargetSchema = type({
  DataSourceId: type(DataSourceIdSchema).and(
    type('unknown').describe('The ID of the data source that is running the sync job.'),
  ),
  'DataSourceSyncJobId?': type(DataSourceSyncJobIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the sync job that is running on the data source.</p> <p>If the ID of a sync job is not provided and there is a sync job running, then the ID of this sync job is used and metrics are generated for this sync job.</p> <p>If the ID of a sync job is not provided and there is no sync job running, then no metrics are generated and documents are indexed/deleted at the index level without sync job metrics included.</p>',
    ),
  ),
}).describe('Maps a particular data source sync job to a particular data source.')

export type DataSourceSyncJobMetricTarget = typeof DataSourceSyncJobMetricTargetSchema.infer

export const BatchDeleteDocumentRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index that contains the documents to delete.'),
  ),
  DocumentIdList: type(DocumentIdListSchema).and(
    type('unknown').describe('One or more identifiers for documents to delete from the index.'),
  ),
  'DataSourceSyncJobMetricTarget?': DataSourceSyncJobMetricTargetSchema,
})

export type BatchDeleteDocumentRequest = typeof BatchDeleteDocumentRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const FeaturedResultsSetIdSchema = type('string')
  .and(/^[a-zA-Z-0-9]*/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type FeaturedResultsSetId = typeof FeaturedResultsSetIdSchema.infer

export const BatchDeleteFeaturedResultsSetErrorSchema = type({
  Id: type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe(
      "The identifier of the set of featured results that couldn't be removed from the index.",
    ),
  ),
  ErrorCode: type(ErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for why the set of featured results couldn't be removed from the index.",
    ),
  ),
  ErrorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe(
      "An explanation for why the set of featured results couldn't be removed from the index.",
    ),
  ),
}).describe(
  'Provides information about a set of featured results that couldn\'t be removed from an index by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteFeaturedResultsSet.html">BatchDeleteFeaturedResultsSet</a> API.',
)

export type BatchDeleteFeaturedResultsSetError =
  typeof BatchDeleteFeaturedResultsSetErrorSchema.infer

export const BatchDeleteFeaturedResultsSetErrorsSchema = type(
  BatchDeleteFeaturedResultsSetErrorSchema,
).array()

export type BatchDeleteFeaturedResultsSetErrors =
  typeof BatchDeleteFeaturedResultsSetErrorsSchema.infer

export const BatchDeleteFeaturedResultsSetResponseSchema = type({
  Errors: type(BatchDeleteFeaturedResultsSetErrorsSchema).and(
    type('unknown').describe(
      "The list of errors for the featured results set IDs, explaining why they couldn't be removed from the index.",
    ),
  ),
})

export type BatchDeleteFeaturedResultsSetResponse =
  typeof BatchDeleteFeaturedResultsSetResponseSchema.infer

export const FeaturedResultsSetIdListSchema = type(type(FeaturedResultsSetIdSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type FeaturedResultsSetIdList = typeof FeaturedResultsSetIdListSchema.infer

export const BatchDeleteFeaturedResultsSetRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used for featuring results.'),
  ),
  FeaturedResultsSetIds: type(FeaturedResultsSetIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the featured results sets that you want to delete.',
    ),
  ),
})

export type BatchDeleteFeaturedResultsSetRequest =
  typeof BatchDeleteFeaturedResultsSetRequestSchema.infer

export const BatchGetDocumentStatusResponseErrorSchema = type({
  'DocumentId?': type(DocumentIdSchema).and(
    type('unknown').describe('The identifier of the document whose status could not be retrieved.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('Indicates the source of the error.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'States that the API could not get the status of a document. This could be because the request is not valid or there is a system error.',
    ),
  ),
}).describe('Provides a response when the status of a document could not be retrieved.')

export type BatchGetDocumentStatusResponseError =
  typeof BatchGetDocumentStatusResponseErrorSchema.infer

export const BatchGetDocumentStatusResponseErrorsSchema = type(
  BatchGetDocumentStatusResponseErrorSchema,
).array()

export type BatchGetDocumentStatusResponseErrors =
  typeof BatchGetDocumentStatusResponseErrorsSchema.infer

export const DocumentStatusSchema = type(
  "'NOT_FOUND' | 'PROCESSING' | 'INDEXED' | 'UPDATED' | 'FAILED' | 'UPDATE_FAILED'",
)

export type DocumentStatus = typeof DocumentStatusSchema.infer

export const StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type String = typeof StringSchema.infer

export const StatusSchema = type({
  'DocumentId?': type(DocumentIdSchema).and(
    type('unknown').describe('The identifier of the document.'),
  ),
  'DocumentStatus?': type(DocumentStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of a document.</p> <p>If the document was submitted for deletion, the status is <code>NOT_FOUND</code> after the document is deleted.</p>',
    ),
  ),
  'FailureCode?': type(StringSchema).and(
    type('unknown').describe('Indicates the source of the error.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe(
      "Provides detailed information about why the document couldn't be indexed. Use this information to correct the error before you resubmit the document for indexing.",
    ),
  ),
}).describe('Provides information about the status of documents submitted for indexing.')

export type Status = typeof StatusSchema.infer

export const DocumentStatusListSchema = type(StatusSchema).array()

export type DocumentStatusList = typeof DocumentStatusListSchema.infer

export const BatchGetDocumentStatusResponseSchema = type({
  'Errors?': type(BatchGetDocumentStatusResponseErrorsSchema).and(
    type('unknown').describe(
      "A list of documents that Amazon Kendra couldn't get the status for. The list includes the ID of the document and the reason that the status couldn't be found.",
    ),
  ),
  'DocumentStatusList?': type(DocumentStatusListSchema).and(
    type('unknown').describe(
      'The status of documents. The status indicates if the document is waiting to be indexed, is in the process of indexing, has completed indexing, or failed indexing. If a document failed indexing, the status provides the reason why.',
    ),
  ),
})

export type BatchGetDocumentStatusResponse = typeof BatchGetDocumentStatusResponseSchema.infer

export const DocumentAttributeKeySchema = type('string')
  .and(/[a-zA-Z0-9_][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type DocumentAttributeKey = typeof DocumentAttributeKeySchema.infer

export const DocumentAttributeStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DocumentAttributeStringValue = typeof DocumentAttributeStringValueSchema.infer

export const DocumentAttributeStringListValueSchema = type(StringSchema).array()

export type DocumentAttributeStringListValue = typeof DocumentAttributeStringListValueSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const DocumentAttributeValueSchema = type({
  'StringValue?': type(DocumentAttributeStringValueSchema).and(
    type('unknown').describe('A string, such as "department".'),
  ),
  'StringListValue?': type(DocumentAttributeStringListValueSchema).and(
    type('unknown').describe(
      'A list of strings. The default maximum length or number of strings is 10.',
    ),
  ),
  'LongValue?': type(LongSchema).and(type('unknown').describe('A long integer value.')),
  'DateValue?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>A date expressed as an ISO 8601 string.</p> <p>It is important for the time zone to be included in the ISO 8601 date-time format. For example, 2012-03-25T12:30:10+01:00 is the ISO 8601 date-time format for March 25th 2012 at 12:30PM (plus 10 seconds) in Central European Time.</p>',
    ),
  ),
}).describe(
  'The value of a document attribute. You can only provide one value for a document attribute.',
)

export type DocumentAttributeValue = typeof DocumentAttributeValueSchema.infer

export const DocumentAttributeSchema = type({
  Key: type(DocumentAttributeKeySchema).and(
    type('unknown').describe('The identifier for the attribute.'),
  ),
  Value: type(DocumentAttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe(
  'A document attribute or metadata field. To create custom document attributes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-attributes.html">Custom attributes</a>.',
)

export type DocumentAttribute = typeof DocumentAttributeSchema.infer

export const DocumentAttributeListSchema = type(DocumentAttributeSchema).array()

export type DocumentAttributeList = typeof DocumentAttributeListSchema.infer

export const DocumentInfoSchema = type({
  DocumentId: type(DocumentIdSchema).and(
    type('unknown').describe('The identifier of the document.'),
  ),
  'Attributes?': type(DocumentAttributeListSchema).and(
    type('unknown').describe(
      '<p>Attributes that identify a specific version of a document to check.</p> <p>The only valid attributes are:</p> <ul> <li> <p>version</p> </li> <li> <p>datasourceId</p> </li> <li> <p>jobExecutionId</p> </li> </ul> <p>The attributes follow these rules:</p> <ul> <li> <p> <code>dataSourceId</code> and <code>jobExecutionId</code> must be used together.</p> </li> <li> <p> <code>version</code> is ignored if <code>dataSourceId</code> and <code>jobExecutionId</code> are not provided.</p> </li> <li> <p>If <code>dataSourceId</code> and <code>jobExecutionId</code> are provided, but <code>version</code> is not, the version defaults to "0".</p> </li> </ul>',
    ),
  ),
}).describe('Identifies a document for which to retrieve status information')

export type DocumentInfo = typeof DocumentInfoSchema.infer

export const DocumentInfoListSchema = type(type(DocumentInfoSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DocumentInfoList = typeof DocumentInfoListSchema.infer

export const BatchGetDocumentStatusRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index to add documents to. The index ID is returned by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CreateIndex.html">CreateIndex </a> API.',
    ),
  ),
  DocumentInfoList: type(DocumentInfoListSchema).and(
    type('unknown').describe(
      'A list of <code>DocumentInfo</code> objects that identify the documents for which to get the status. You identify the documents by their document ID and optional attributes.',
    ),
  ),
})

export type BatchGetDocumentStatusRequest = typeof BatchGetDocumentStatusRequestSchema.infer

export const BatchPutDocumentResponseFailedDocumentSchema = type({
  'Id?': type(DocumentIdSchema).and(type('unknown').describe('The identifier of the document.')),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The type of error that caused the document to fail to be indexed.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A description of the reason why the document could not be indexed.'),
  ),
}).describe('Provides information about a document that could not be indexed.')

export type BatchPutDocumentResponseFailedDocument =
  typeof BatchPutDocumentResponseFailedDocumentSchema.infer

export const BatchPutDocumentResponseFailedDocumentsSchema = type(
  BatchPutDocumentResponseFailedDocumentSchema,
).array()

export type BatchPutDocumentResponseFailedDocuments =
  typeof BatchPutDocumentResponseFailedDocumentsSchema.infer

export const BatchPutDocumentResponseSchema = type({
  'FailedDocuments?': type(BatchPutDocumentResponseFailedDocumentsSchema).and(
    type('unknown').describe(
      '<p>A list of documents that were not added to the index because the document failed a validation check. Each document contains an error message that indicates why the document couldn\'t be added to the index.</p> <p>If there was an error adding a document to an index the error is reported in your Amazon Web Services CloudWatch log. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/cloudwatch-logs.html">Monitoring Amazon Kendra with Amazon CloudWatch Logs</a> </p>',
    ),
  ),
})

export type BatchPutDocumentResponse = typeof BatchPutDocumentResponseSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1284 || ctx.mustBe('at most 1284 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const TitleSchema = type('string')

export type Title = typeof TitleSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const S3PathSchema = type({
  Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket that contains the file.'),
  ),
  Key: type(S3ObjectKeySchema).and(type('unknown').describe('The name of the file.')),
}).describe('Information required to find a specific file in an Amazon S3 bucket.')

export type S3Path = typeof S3PathSchema.infer

export const PrincipalNameSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type PrincipalName = typeof PrincipalNameSchema.infer

export const PrincipalTypeSchema = type("'USER' | 'GROUP'")

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const ReadAccessTypeSchema = type("'ALLOW' | 'DENY'")

export type ReadAccessType = typeof ReadAccessTypeSchema.infer

export const PrincipalSchema = type({
  Name: type(PrincipalNameSchema).and(type('unknown').describe('The name of the user or group.')),
  Type: type(PrincipalTypeSchema).and(type('unknown').describe('The type of principal.')),
  Access: type(ReadAccessTypeSchema).and(
    type('unknown').describe('Whether to allow or deny document access to the principal.'),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      'The identifier of the data source the principal should access documents from.',
    ),
  ),
}).describe(
  'Provides user and group information for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a>.',
)

export type Principal = typeof PrincipalSchema.infer

export const PrincipalListSchema = type(PrincipalSchema).array()

export type PrincipalList = typeof PrincipalListSchema.infer

export const HierarchicalPrincipalSchema = type({
  PrincipalList: type(PrincipalListSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
    ),
  ),
}).describe(
  ' Information to define the hierarchy for which documents users should have access to. ',
)

export type HierarchicalPrincipal = typeof HierarchicalPrincipalSchema.infer

export const HierarchicalPrincipalListSchema = type(type(HierarchicalPrincipalSchema).array())
  .and(type('1 <= unknown[] <= 30'))
  .describe(
    'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
  )

export type HierarchicalPrincipalList = typeof HierarchicalPrincipalListSchema.infer

export const ContentTypeSchema = type(
  "'PDF' | 'HTML' | 'MS_WORD' | 'PLAIN_TEXT' | 'PPT' | 'RTF' | 'XML' | 'XSLT' | 'MS_EXCEL' | 'CSV' | 'JSON' | 'MD'",
)

export type ContentType = typeof ContentTypeSchema.infer

export const AccessControlConfigurationIdSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type AccessControlConfigurationId = typeof AccessControlConfigurationIdSchema.infer

export const DocumentSchema = type({
  Id: type(DocumentIdSchema).and(
    type('unknown').describe(
      '<p>A identifier of the document in the index.</p> <p>Note, each document ID must be unique per index. You cannot create a data source to index your documents with their unique IDs and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa. You can delete a data source and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa.</p>',
    ),
  ),
  'Title?': type(TitleSchema).and(type('unknown').describe('The title of the document.')),
  'Blob?': type(BlobSchema).and(
    type('unknown').describe(
      "<p>The contents of the document. </p> <p>Documents passed to the <code>Blob</code> parameter must be base64 encoded. Your code might not need to encode the document file bytes if you're using an Amazon Web Services SDK to call Amazon Kendra APIs. If you are calling the Amazon Kendra endpoint directly using REST, you must base64 encode the contents before sending.</p>",
    ),
  ),
  'S3Path?': S3PathSchema,
  'Attributes?': type(DocumentAttributeListSchema).and(
    type('unknown').describe(
      "<p>Custom attributes to apply to the document. Use the custom attributes to provide additional information for searching, to provide facets for refining searches, and to provide additional information in the query response.</p> <p>For example, 'DataSourceId' and 'DataSourceSyncJobId' are custom attributes that provide information on the synchronization of documents running on a data source. Note, 'DataSourceSyncJobId' could be an optional custom attribute as Amazon Kendra will use the ID of a running sync job.</p>",
    ),
  ),
  'AccessControlList?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    ),
  ),
  'HierarchicalAccessControlList?': type(HierarchicalPrincipalListSchema).and(
    type('unknown').describe(
      'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
    ),
  ),
  'ContentType?': type(ContentTypeSchema).and(
    type('unknown').describe('The file type of the document in the <code>Blob</code> field.'),
  ),
  'AccessControlConfigurationId?': type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe(
      'The identifier of the access control configuration that you want to apply to the document.',
    ),
  ),
}).describe('A document in an index.')

export type Document = typeof DocumentSchema.infer

export const DocumentListSchema = type(type(DocumentSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DocumentList = typeof DocumentListSchema.infer

export const ConditionOperatorSchema = type(
  "'GreaterThan' | 'GreaterThanOrEquals' | 'LessThan' | 'LessThanOrEquals' | 'Equals' | 'NotEquals' | 'Contains' | 'NotContains' | 'Exists' | 'NotExists' | 'BeginsWith'",
)

export type ConditionOperator = typeof ConditionOperatorSchema.infer

export const DocumentAttributeConditionSchema = type({
  ConditionDocumentAttributeKey: type(DocumentAttributeKeySchema).and(
    type('unknown').describe(
      "<p>The identifier of the document attribute used for the condition.</p> <p>For example, 'Source_URI' could be an identifier for the attribute or metadata field that contains source URIs associated with the documents.</p> <p>Amazon Kendra currently does not support <code>_document_body</code> as an attribute key used for the condition.</p>",
    ),
  ),
  Operator: type(ConditionOperatorSchema).and(
    type('unknown').describe(
      "<p>The condition operator.</p> <p>For example, you can use 'Contains' to partially match a string.</p>",
    ),
  ),
  'ConditionOnValue?': type(DocumentAttributeValueSchema).and(
    type('unknown').describe(
      "<p>The value used by the operator.</p> <p>For example, you can specify the value 'financial' for strings in the 'Source_URI' field that partially match or contain this value.</p>",
    ),
  ),
}).describe(
  "<p>The condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra. You use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeTarget.html\">DocumentAttributeTarget to apply the condition</a>.</p> <p>For example, you can create the 'Department' target field and have it prefill department names associated with the documents based on information in the 'Source_URI' field. Set the condition that if the 'Source_URI' field contains 'financial' in its URI value, then prefill the target field 'Department' with the target value 'Finance' for the document.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p>",
)

export type DocumentAttributeCondition = typeof DocumentAttributeConditionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DocumentAttributeTargetSchema = type({
  'TargetDocumentAttributeKey?': type(DocumentAttributeKeySchema).and(
    type('unknown').describe(
      "<p>The identifier of the target document attribute or metadata field.</p> <p>For example, 'Department' could be an identifier for the target attribute or metadata field that includes the department names associated with the documents.</p>",
    ),
  ),
  'TargetDocumentAttributeValueDeletion?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to delete the existing target value for your specified target attribute key. You cannot create a target value and set this to <code>TRUE</code>. To create a target value (<code>TargetDocumentAttributeValue</code>), set this to <code>FALSE</code>.',
    ),
  ),
  'TargetDocumentAttributeValue?': type(DocumentAttributeValueSchema).and(
    type('unknown').describe(
      "<p>The target value you want to create for the target attribute.</p> <p>For example, 'Finance' could be the target value for the target attribute key 'Department'.</p>",
    ),
  ),
}).describe(
  "<p>The target document attribute or metadata field you want to alter when ingesting documents into Amazon Kendra.</p> <p>For example, you can delete customer identification numbers associated with the documents, stored in the document metadata field called 'Customer_ID'. You set the target key as 'Customer_ID' and the deletion flag to <code>TRUE</code>. This removes all customer ID values in the field 'Customer_ID'. This would scrub personally identifiable information from each document's metadata.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p> <p>You can also use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeCondition.html\">DocumentAttributeCondition</a>.</p>",
)

export type DocumentAttributeTarget = typeof DocumentAttributeTargetSchema.infer

export const InlineCustomDocumentEnrichmentConfigurationSchema = type({
  'Condition?': type(DocumentAttributeConditionSchema).and(
    type('unknown').describe(
      'Configuration of the condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra.',
    ),
  ),
  'Target?': type(DocumentAttributeTargetSchema).and(
    type('unknown').describe(
      'Configuration of the target document attribute or metadata field when ingesting documents into Amazon Kendra. You can also include a value.',
    ),
  ),
  'DocumentContentDeletion?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to delete content if the condition used for the target attribute is met.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information for applying basic logic to alter document metadata and content when ingesting documents into Amazon Kendra. To apply advanced logic, to go beyond what you can do with basic logic, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_HookConfiguration.html">HookConfiguration</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
)

export type InlineCustomDocumentEnrichmentConfiguration =
  typeof InlineCustomDocumentEnrichmentConfigurationSchema.infer

export const InlineCustomDocumentEnrichmentConfigurationListSchema = type(
  type(InlineCustomDocumentEnrichmentConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type InlineCustomDocumentEnrichmentConfigurationList =
  typeof InlineCustomDocumentEnrichmentConfigurationListSchema.infer

export const LambdaArnSchema = type('string')
  .and(
    /\/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?\//,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LambdaArn = typeof LambdaArnSchema.infer

export const HookConfigurationSchema = type({
  'InvocationCondition?': type(DocumentAttributeConditionSchema).and(
    type('unknown').describe(
      '<p>The condition used for when a Lambda function should be invoked.</p> <p>For example, you can specify a condition that if there are empty date-time values, then Amazon Kendra should invoke a function that inserts the current date-time.</p>',
    ),
  ),
  LambdaArn: type(LambdaArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a role with permission to run a Lambda function during ingestion. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
    ),
  ),
  S3Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'Stores the original, raw documents or the structured, parsed documents before and after altering them. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#cde-data-contracts-lambda">Data contracts for Lambda functions</a>.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information for invoking a Lambda function in Lambda to alter document metadata and content when ingesting documents into Amazon Kendra. You can configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PreExtractionHookConfiguration</a> if you want to apply advanced alterations on the original or raw documents. If you want to apply advanced alterations on the Amazon Kendra structured documents, you must configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PostExtractionHookConfiguration</a>. You can only invoke one Lambda function. However, this function can invoke other functions it requires.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
)

export type HookConfiguration = typeof HookConfigurationSchema.infer

export const CustomDocumentEnrichmentConfigurationSchema = type({
  'InlineConfigurations?': type(InlineCustomDocumentEnrichmentConfigurationListSchema).and(
    type('unknown').describe(
      'Configuration information to alter document attributes or metadata fields and content when ingesting documents into Amazon Kendra.',
    ),
  ),
  'PreExtractionHookConfiguration?': type(HookConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for invoking a Lambda function in Lambda on the original or raw documents before extracting their metadata and text. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
    ),
  ),
  'PostExtractionHookConfiguration?': type(HookConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for invoking a Lambda function in Lambda on the structured documents with their metadata and text extracted. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a role with permission to run <code>PreExtractionHookConfiguration</code> and <code>PostExtractionHookConfiguration</code> for altering document metadata and content during the document ingestion process. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
)

export type CustomDocumentEnrichmentConfiguration =
  typeof CustomDocumentEnrichmentConfigurationSchema.infer

export const BatchPutDocumentRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index to add the documents to. You need to create the index first using the <code>CreateIndex</code> API.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  Documents: type(DocumentListSchema).and(
    type('unknown').describe(
      '<p>One or more documents to add to the index.</p> <p>Documents have the following file size limits.</p> <ul> <li> <p>50 MB total size for any file</p> </li> <li> <p>5 MB extracted text for any file</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
    ),
  ),
  'CustomDocumentEnrichmentConfiguration?': type(CustomDocumentEnrichmentConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information for altering your document metadata and content during the document ingestion process when you use the <code>BatchPutDocument</code> API.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
})

export type BatchPutDocumentRequest = typeof BatchPutDocumentRequestSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ClearQuerySuggestionsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index you want to clear query suggestions from.',
    ),
  ),
})

export type ClearQuerySuggestionsRequest = typeof ClearQuerySuggestionsRequestSchema.infer

export const CreateAccessControlConfigurationResponseSchema = type({
  Id: type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe(
      'The identifier of the access control configuration for your documents in an index.',
    ),
  ),
})

export type CreateAccessControlConfigurationResponse =
  typeof CreateAccessControlConfigurationResponseSchema.infer

export const AccessControlConfigurationNameSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type AccessControlConfigurationName = typeof AccessControlConfigurationNameSchema.infer

export const DescriptionSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Description = typeof DescriptionSchema.infer

export const ClientTokenNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClientTokenName = typeof ClientTokenNameSchema.infer

export const CreateAccessControlConfigurationRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index to create an access control configuration for your documents.',
    ),
  ),
  Name: type(AccessControlConfigurationNameSchema).and(
    type('unknown').describe('A name for the access control configuration.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the access control configuration.'),
  ),
  'AccessControlList?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    ),
  ),
  'HierarchicalAccessControlList?': type(HierarchicalPrincipalListSchema).and(
    type('unknown').describe(
      'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
    ),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create an access control configuration. Multiple calls to the <code>CreateAccessControlConfiguration</code> API with the same client token will create only one access control configuration.',
    ),
  ),
})

export type CreateAccessControlConfigurationRequest =
  typeof CreateAccessControlConfigurationRequestSchema.infer

export const CreateDataSourceResponseSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector.'),
  ),
})

export type CreateDataSourceResponse = typeof CreateDataSourceResponseSchema.infer

export const DataSourceNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DataSourceName = typeof DataSourceNameSchema.infer

export const DataSourceTypeSchema = type.enumerated(
  'S3',
  'SHAREPOINT',
  'DATABASE',
  'SALESFORCE',
  'ONEDRIVE',
  'SERVICENOW',
  'CUSTOM',
  'CONFLUENCE',
  'GOOGLEDRIVE',
  'WEBCRAWLER',
  'WORKDOCS',
  'FSX',
  'SLACK',
  'BOX',
  'QUIP',
  'JIRA',
  'GITHUB',
  'ALFRESCO',
  'TEMPLATE',
)

export type DataSourceType = typeof DataSourceTypeSchema.infer

export const DataSourceInclusionsExclusionsStringsMemberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type DataSourceInclusionsExclusionsStringsMember =
  typeof DataSourceInclusionsExclusionsStringsMemberSchema.infer

export const DataSourceInclusionsExclusionsStringsSchema = type(
  type(DataSourceInclusionsExclusionsStringsMemberSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type DataSourceInclusionsExclusionsStrings =
  typeof DataSourceInclusionsExclusionsStringsSchema.infer

export const DocumentsMetadataConfigurationSchema = type({
  'S3Prefix?': type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'A prefix used to filter metadata configuration files in the Amazon Web Services S3 bucket. The S3 bucket might contain multiple metadata files. Use <code>S3Prefix</code> to include only the desired metadata files.',
    ),
  ),
}).describe(
  'Document metadata files that contain information such as the document access control information, source URI, document author, and custom attributes. Each metadata file contains metadata about a single document.',
)

export type DocumentsMetadataConfiguration = typeof DocumentsMetadataConfigurationSchema.infer

export const AccessControlListConfigurationSchema = type({
  'KeyPath?': type(S3ObjectKeySchema).and(
    type('unknown').describe('Path to the Amazon S3 bucket that contains the ACL files.'),
  ),
}).describe(
  'Access Control List files for the documents in a data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
)

export type AccessControlListConfiguration = typeof AccessControlListConfigurationSchema.infer

export const S3DataSourceConfigurationSchema = type({
  BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the bucket that contains the documents.'),
  ),
  'InclusionPrefixes?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      'A list of S3 prefixes for the documents that should be included in the index.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of glob patterns for documents that should be indexed. If a document that matches an inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.txt</i> will include all text files in a directory (files with the extension .txt).</p> </li> <li> <p> <i>**/*.txt</i> will include all text files in a directory and its subdirectories.</p> </li> <li> <p> <i>*tax*</i> will include all files in a directory that contain 'tax' in the file name, such as 'tax', 'taxes', 'income_tax'.</p> </li> </ul>",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of glob patterns for documents that should not be indexed. If a document that matches an inclusion prefix or inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.png , *.jpg</i> will exclude all PNG and JPEG image files in a directory (files with the extensions .png and .jpg).</p> </li> <li> <p> <i>*internal*</i> will exclude all files in a directory that contain 'internal' in the file name, such as 'internal', 'internal_only', 'company_internal'.</p> </li> <li> <p> <i>**/*internal*</i> will exclude all internal-related files in a directory and its subdirectories.</p> </li> </ul>",
    ),
  ),
  'DocumentsMetadataConfiguration?': DocumentsMetadataConfigurationSchema,
  'AccessControlListConfiguration?': type(AccessControlListConfigurationSchema).and(
    type('unknown').describe(
      'Provides the path to the S3 bucket that contains the user context filtering files for the data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
    ),
  ),
}).describe('Provides the configuration information to connect to an Amazon S3 bucket.')

export type S3DataSourceConfiguration = typeof S3DataSourceConfigurationSchema.infer

export const SharePointVersionSchema = type(
  "'SHAREPOINT_2013' | 'SHAREPOINT_2016' | 'SHAREPOINT_ONLINE' | 'SHAREPOINT_2019'",
)

export type SharePointVersion = typeof SharePointVersionSchema.infer

export const UrlSchema = type('string')
  .and(/^(https?|ftp|file):\/\/([^\s]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Url = typeof UrlSchema.infer

export const SharePointUrlListSchema = type(type(UrlSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type SharePointUrlList = typeof SharePointUrlListSchema.infer

export const SecretArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1284 || ctx.mustBe('at most 1284 characters'))

export type SecretArn = typeof SecretArnSchema.infer

export const SubnetIdSchema = type('string')
  .and(/[\-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdListSchema = type(type(SubnetIdSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const VpcSecurityGroupIdSchema = type('string')
  .and(/[-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type VpcSecurityGroupId = typeof VpcSecurityGroupIdSchema.infer

export const SecurityGroupIdListSchema = type(type(VpcSecurityGroupIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SecurityGroupIdList = typeof SecurityGroupIdListSchema.infer

export const DataSourceVpcConfigurationSchema = type({
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe(
      'A list of identifiers for subnets within your Amazon VPC. The subnets should be able to connect to each other in the VPC, and they should have outgoing access to the Internet through a NAT device.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of identifiers of security groups within your Amazon VPC. The security groups should enable Amazon Kendra to connect to the data source.',
    ),
  ),
}).describe('Provides the configuration information to connect to an Amazon VPC.')

export type DataSourceVpcConfiguration = typeof DataSourceVpcConfigurationSchema.infer

export const DataSourceFieldNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_.]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DataSourceFieldName = typeof DataSourceFieldNameSchema.infer

export const DataSourceDateFieldFormatSchema = type('string')
  .and(/^(?!\s).*(?<!\s)$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type DataSourceDateFieldFormat = typeof DataSourceDateFieldFormatSchema.infer

export const IndexFieldNameSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type IndexFieldName = typeof IndexFieldNameSchema.infer

export const DataSourceToIndexFieldMappingSchema = type({
  DataSourceFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe('The name of the column or attribute in the data source.'),
  ),
  'DateFieldFormat?': type(DataSourceDateFieldFormatSchema).and(
    type('unknown').describe('The type of data stored in the column or attribute.'),
  ),
  IndexFieldName: type(IndexFieldNameSchema).and(
    type('unknown').describe('The name of the field in the index.'),
  ),
}).describe(
  'Maps a column or attribute in the data source to an index field. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
)

export type DataSourceToIndexFieldMapping = typeof DataSourceToIndexFieldMappingSchema.infer

export const DataSourceToIndexFieldMappingListSchema = type(
  type(DataSourceToIndexFieldMappingSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type DataSourceToIndexFieldMappingList = typeof DataSourceToIndexFieldMappingListSchema.infer

export const SharePointOnlineAuthenticationTypeSchema = type("'HTTP_BASIC' | 'OAUTH2'")

export type SharePointOnlineAuthenticationType =
  typeof SharePointOnlineAuthenticationTypeSchema.infer

export const HostSchema = type('string')
  .and(/([^\s]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type Host = typeof HostSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const ProxyConfigurationSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe(
      '<p>The name of the website host you want to connect to via a web proxy server.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
    ),
  ),
  Port: type(PortSchema).and(
    type('unknown').describe(
      '<p>The port number of the website host you want to connect to via a web proxy server. </p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
    ),
  ),
  'Credentials?': type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>The credentials are optional. You use a secret if web proxy credentials are required to connect to a website host. Amazon Kendra currently support basic authentication to connect to a web proxy server. The secret stores your credentials.</p>',
    ),
  ),
}).describe('Provides the configuration information for a web proxy to connect to website hosts.')

export type ProxyConfiguration = typeof ProxyConfigurationSchema.infer

export const SharePointConfigurationSchema = type({
  SharePointVersion: type(SharePointVersionSchema).and(
    type('unknown').describe('The version of Microsoft SharePoint that you use.'),
  ),
  Urls: type(SharePointUrlListSchema).and(
    type('unknown').describe(
      'The Microsoft SharePoint site URLs for the documents you want to index.',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the SharePoint instance. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-sharepoint.html">Microsoft SharePoint</a>.',
    ),
  ),
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index document attachments.'),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the SharePoint change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in SharePoint.",
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to include certain documents in your SharePoint. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to exclude certain documents in your SharePoint. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Microsoft SharePoint. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map SharePoint data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to SharePoint fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The SharePoint data source field names must exist in your SharePoint custom metadata.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The Microsoft SharePoint attribute field that contains the title of the document.',
    ),
  ),
  'DisableLocalGroups?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to disable local groups information.'),
  ),
  'SslCertificateS3Path?': type(S3PathSchema).and(
    type('unknown').describe(
      '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to SharePoint Server if you require a secure SSL connection.</p> <p>You can generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
    ),
  ),
  'AuthenticationType?': type(SharePointOnlineAuthenticationTypeSchema).and(
    type('unknown').describe(
      'Whether you want to connect to SharePoint Online using basic authentication of user name and password, or OAuth authentication of user name, password, client ID, and client secret, or AD App-only authentication of client secret.',
    ),
  ),
  'ProxyConfiguration?': type(ProxyConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information to connect to your Microsoft SharePoint site URLs via instance via a web proxy. You can use this option for SharePoint Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
    ),
  ),
}).describe(
  'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
)

export type SharePointConfiguration = typeof SharePointConfigurationSchema.infer

export const DatabaseEngineTypeSchema = type(
  "'RDS_AURORA_MYSQL' | 'RDS_AURORA_POSTGRESQL' | 'RDS_MYSQL' | 'RDS_POSTGRESQL'",
)

export type DatabaseEngineType = typeof DatabaseEngineTypeSchema.infer

export const DatabaseHostSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DatabaseHost = typeof DatabaseHostSchema.infer

export const DatabasePortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type DatabasePort = typeof DatabasePortSchema.infer

export const DatabaseNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DatabaseName = typeof DatabaseNameSchema.infer

export const TableNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TableName = typeof TableNameSchema.infer

export const ConnectionConfigurationSchema = type({
  DatabaseHost: type(DatabaseHostSchema).and(
    type('unknown').describe(
      'The name of the host for the database. Can be either a string (host.subdomain.domain.tld) or an IPv4 or IPv6 address.',
    ),
  ),
  DatabasePort: type(DatabasePortSchema).and(
    type('unknown').describe('The port that the database uses for connections.'),
  ),
  DatabaseName: type(DatabaseNameSchema).and(
    type('unknown').describe('The name of the database containing the document data.'),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of the table that contains the document data.'),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of credentials stored in Secrets Manager. The credentials should be a user/password pair. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-database.html">Using a Database Data Source</a>. For more information about Secrets Manager, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"> What Is Secrets Manager</a> in the <i> Secrets Manager </i> user guide.',
    ),
  ),
}).describe("Provides the configuration information that's required to connect to a database.")

export type ConnectionConfiguration = typeof ConnectionConfigurationSchema.infer

export const ColumnNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ColumnName = typeof ColumnNameSchema.infer

export const ChangeDetectingColumnsSchema = type(type(ColumnNameSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ChangeDetectingColumns = typeof ChangeDetectingColumnsSchema.infer

export const ColumnConfigurationSchema = type({
  DocumentIdColumnName: type(ColumnNameSchema).and(
    type('unknown').describe("The column that provides the document's identifier."),
  ),
  DocumentDataColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The column that contains the contents of the document.'),
  ),
  'DocumentTitleColumnName?': type(ColumnNameSchema).and(
    type('unknown').describe('The column that contains the title of the document.'),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'An array of objects that map database column names to the corresponding fields in an index. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
    ),
  ),
  ChangeDetectingColumns: type(ChangeDetectingColumnsSchema).and(
    type('unknown').describe(
      'One to five columns that indicate when a document in the database has changed.',
    ),
  ),
}).describe(
  'Provides information about how Amazon Kendra should use the columns of a database in an index.',
)

export type ColumnConfiguration = typeof ColumnConfigurationSchema.infer

export const AclConfigurationSchema = type({
  AllowedGroupsColumnName: type(ColumnNameSchema).and(
    type('unknown').describe(
      'A list of groups, separated by semi-colons, that filters a query response based on user context. The document is only returned to users that are in one of the groups specified in the <code>UserContext</code> field of the <code>Query</code> API.',
    ),
  ),
}).describe(
  'Provides information about the column that should be used for filtering the query response by groups.',
)

export type AclConfiguration = typeof AclConfigurationSchema.infer

export const QueryIdentifiersEnclosingOptionSchema = type("'DOUBLE_QUOTES' | 'NONE'")

export type QueryIdentifiersEnclosingOption = typeof QueryIdentifiersEnclosingOptionSchema.infer

export const SqlConfigurationSchema = type({
  'QueryIdentifiersEnclosingOption?': type(QueryIdentifiersEnclosingOptionSchema).and(
    type('unknown').describe(
      '<p>Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double quotes (") when making a database query.</p> <p>By default, Amazon Kendra passes SQL identifiers the way that they are entered into the data source configuration. It does not change the case of identifiers or enclose them in quotes.</p> <p>PostgreSQL internally converts uppercase characters to lower case characters in identifiers unless they are quoted. Choosing this option encloses identifiers in quotes so that PostgreSQL does not convert the character\'s case.</p> <p>For MySQL databases, you must enable the <code>ansi_quotes</code> option when you set this field to <code>DOUBLE_QUOTES</code>.</p>',
    ),
  ),
}).describe('Provides the configuration information to use a SQL database.')

export type SqlConfiguration = typeof SqlConfigurationSchema.infer

export const DatabaseConfigurationSchema = type({
  DatabaseEngineType: type(DatabaseEngineTypeSchema).and(
    type('unknown').describe('The type of database engine that runs the database.'),
  ),
  ConnectionConfiguration: type(ConnectionConfigurationSchema).and(
    type('unknown').describe("Configuration information that's required to connect to a database."),
  ),
  'VpcConfiguration?': DataSourceVpcConfigurationSchema,
  ColumnConfiguration: type(ColumnConfigurationSchema).and(
    type('unknown').describe(
      'Information about where the index should get the document information from the database.',
    ),
  ),
  'AclConfiguration?': type(AclConfigurationSchema).and(
    type('unknown').describe(
      'Information about the database column that provides information for user context filtering.',
    ),
  ),
  'SqlConfiguration?': type(SqlConfigurationSchema).and(
    type('unknown').describe(
      'Provides information about how Amazon Kendra uses quote marks around SQL identifiers when querying a database data source.',
    ),
  ),
}).describe('Provides the configuration information to connect to a index. ')

export type DatabaseConfiguration = typeof DatabaseConfigurationSchema.infer

export const SalesforceStandardObjectNameSchema = type.enumerated(
  'ACCOUNT',
  'CAMPAIGN',
  'CASE',
  'CONTACT',
  'CONTRACT',
  'DOCUMENT',
  'GROUP',
  'IDEA',
  'LEAD',
  'OPPORTUNITY',
  'PARTNER',
  'PRICEBOOK',
  'PRODUCT',
  'PROFILE',
  'SOLUTION',
  'TASK',
  'USER',
)

export type SalesforceStandardObjectName = typeof SalesforceStandardObjectNameSchema.infer

export const SalesforceStandardObjectConfigurationSchema = type({
  Name: type(SalesforceStandardObjectNameSchema).and(
    type('unknown').describe('The name of the standard object.'),
  ),
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the field in the standard object table that contains the document contents.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the field in the standard object table that contains the document title.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps attributes or field names of the standard object to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
    ),
  ),
}).describe('Provides the configuration information for indexing a single standard object.')

export type SalesforceStandardObjectConfiguration =
  typeof SalesforceStandardObjectConfigurationSchema.infer

export const SalesforceStandardObjectConfigurationListSchema = type(
  type(SalesforceStandardObjectConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 17'))

export type SalesforceStandardObjectConfigurationList =
  typeof SalesforceStandardObjectConfigurationListSchema.infer

export const SalesforceKnowledgeArticleStateSchema = type("'DRAFT' | 'PUBLISHED' | 'ARCHIVED'")

export type SalesforceKnowledgeArticleState = typeof SalesforceKnowledgeArticleStateSchema.infer

export const SalesforceKnowledgeArticleStateListSchema = type(
  type(SalesforceKnowledgeArticleStateSchema).array(),
).and(type('1 <= unknown[] <= 3'))

export type SalesforceKnowledgeArticleStateList =
  typeof SalesforceKnowledgeArticleStateListSchema.infer

export const SalesforceStandardKnowledgeArticleTypeConfigurationSchema = type({
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe('The name of the field that contains the document data to index.'),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe('The name of the field that contains the document title.'),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps attributes or field names of the knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
    ),
  ),
}).describe('Provides the configuration information for standard Salesforce knowledge articles.')

export type SalesforceStandardKnowledgeArticleTypeConfiguration =
  typeof SalesforceStandardKnowledgeArticleTypeConfigurationSchema.infer

export const SalesforceCustomKnowledgeArticleTypeNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SalesforceCustomKnowledgeArticleTypeName =
  typeof SalesforceCustomKnowledgeArticleTypeNameSchema.infer

export const SalesforceCustomKnowledgeArticleTypeConfigurationSchema = type({
  Name: type(SalesforceCustomKnowledgeArticleTypeNameSchema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the field in the custom knowledge article that contains the document data to index.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the field in the custom knowledge article that contains the document title.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps attributes or field names of the custom knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
    ),
  ),
}).describe('Provides the configuration information for indexing Salesforce custom articles.')

export type SalesforceCustomKnowledgeArticleTypeConfiguration =
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationSchema.infer

export const SalesforceCustomKnowledgeArticleTypeConfigurationListSchema = type(
  type(SalesforceCustomKnowledgeArticleTypeConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type SalesforceCustomKnowledgeArticleTypeConfigurationList =
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationListSchema.infer

export const SalesforceKnowledgeArticleConfigurationSchema = type({
  IncludedStates: type(SalesforceKnowledgeArticleStateListSchema).and(
    type('unknown').describe(
      'Specifies the document states that should be included when Amazon Kendra indexes knowledge articles. You must specify at least one state.',
    ),
  ),
  'StandardKnowledgeArticleTypeConfiguration?': type(
    SalesforceStandardKnowledgeArticleTypeConfigurationSchema,
  ).and(
    type('unknown').describe(
      'Configuration information for standard Salesforce knowledge articles.',
    ),
  ),
  'CustomKnowledgeArticleTypeConfigurations?': type(
    SalesforceCustomKnowledgeArticleTypeConfigurationListSchema,
  ).and(
    type('unknown').describe('Configuration information for custom Salesforce knowledge articles.'),
  ),
}).describe(
  'Provides the configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both ',
)

export type SalesforceKnowledgeArticleConfiguration =
  typeof SalesforceKnowledgeArticleConfigurationSchema.infer

export const SalesforceChatterFeedIncludeFilterTypeSchema = type("'ACTIVE_USER' | 'STANDARD_USER'")

export type SalesforceChatterFeedIncludeFilterType =
  typeof SalesforceChatterFeedIncludeFilterTypeSchema.infer

export const SalesforceChatterFeedIncludeFilterTypesSchema = type(
  type(SalesforceChatterFeedIncludeFilterTypeSchema).array(),
).and(type('1 <= unknown[] <= 2'))

export type SalesforceChatterFeedIncludeFilterTypes =
  typeof SalesforceChatterFeedIncludeFilterTypesSchema.infer

export const SalesforceChatterFeedConfigurationSchema = type({
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the column in the Salesforce FeedItem table that contains the content to index. Typically this is the <code>Body</code> column.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the column in the Salesforce FeedItem table that contains the title of the document. This is typically the <code>Title</code> column.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps fields from a Salesforce chatter feed into Amazon Kendra index fields.',
    ),
  ),
  'IncludeFilterTypes?': type(SalesforceChatterFeedIncludeFilterTypesSchema).and(
    type('unknown').describe(
      'Filters the documents in the feed based on status of the user. When you specify <code>ACTIVE_USERS</code> only documents from users who have an active account are indexed. When you specify <code>STANDARD_USER</code> only documents for Salesforce standard users are documented. You can specify both.',
    ),
  ),
}).describe(
  'The configuration information for syncing a Salesforce chatter feed. The contents of the object comes from the Salesforce FeedItem table.',
)

export type SalesforceChatterFeedConfiguration =
  typeof SalesforceChatterFeedConfigurationSchema.infer

export const SalesforceStandardObjectAttachmentConfigurationSchema = type({
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe('The name of the field used for the document title.'),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'One or more objects that map fields in attachments to Amazon Kendra index fields.',
    ),
  ),
}).describe(
  'Provides the configuration information for processing attachments to Salesforce standard objects.',
)

export type SalesforceStandardObjectAttachmentConfiguration =
  typeof SalesforceStandardObjectAttachmentConfigurationSchema.infer

export const SalesforceConfigurationSchema = type({
  ServerUrl: type(UrlSchema).and(
    type('unknown').describe('The instance URL for the Salesforce site that you want to index.'),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the key/value pairs required to connect to your Salesforce instance. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>authenticationUrl - The OAUTH endpoint that Amazon Kendra connects to get an OAUTH token. </p> </li> <li> <p>consumerKey - The application public key generated when you created your Salesforce application.</p> </li> <li> <p>consumerSecret - The application private key generated when you created your Salesforce application.</p> </li> <li> <p>password - The password associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>securityToken - The token associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>username - The user name of the user logging in to the Salesforce instance.</p> </li> </ul>',
    ),
  ),
  'StandardObjectConfigurations?': type(SalesforceStandardObjectConfigurationListSchema).and(
    type('unknown').describe(
      'Configuration of the Salesforce standard objects that Amazon Kendra indexes.',
    ),
  ),
  'KnowledgeArticleConfiguration?': type(SalesforceKnowledgeArticleConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both.',
    ),
  ),
  'ChatterFeedConfiguration?': type(SalesforceChatterFeedConfigurationSchema).and(
    type('unknown').describe('Configuration information for Salesforce chatter feeds.'),
  ),
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon Kendra should index attachments to Salesforce objects.',
    ),
  ),
  'StandardObjectAttachmentConfiguration?': type(
    SalesforceStandardObjectAttachmentConfigurationSchema,
  ).and(
    type('unknown').describe(
      'Configuration information for processing attachments to Salesforce standard objects. ',
    ),
  ),
  'IncludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to include certain documents in your Salesforce. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
    ),
  ),
  'ExcludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to exclude certain documents in your Salesforce. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
    ),
  ),
}).describe('Provides the configuration information to connect to Salesforce as your data source.')

export type SalesforceConfiguration = typeof SalesforceConfigurationSchema.infer

export const TenantDomainSchema = type('string')
  .and(/^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\.)+[a-z]{2,}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TenantDomain = typeof TenantDomainSchema.infer

export const OneDriveUserSchema = type('string')
  .and(/^(?!\s).+@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type OneDriveUser = typeof OneDriveUserSchema.infer

export const OneDriveUserListSchema = type(type(OneDriveUserSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type OneDriveUserList = typeof OneDriveUserListSchema.infer

export const OneDriveUsersSchema = type({
  'OneDriveUserList?': type(OneDriveUserListSchema).and(
    type('unknown').describe(
      'A list of users whose documents should be indexed. Specify the user names in email format, for example, <code>username@tenantdomain</code>. If you need to index the documents of more than 100 users, use the <code>OneDriveUserS3Path</code> field to specify the location of a file containing a list of users.',
    ),
  ),
  'OneDriveUserS3Path?': type(S3PathSchema).and(
    type('unknown').describe(
      'The S3 bucket location of a file containing a list of users whose documents should be indexed.',
    ),
  ),
}).describe('User accounts whose documents should be indexed.')

export type OneDriveUsers = typeof OneDriveUsersSchema.infer

export const OneDriveConfigurationSchema = type({
  TenantDomain: type(TenantDomainSchema).and(
    type('unknown').describe('The Azure Active Directory domain of the organization. '),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the user name and password to connect to OneDrive. The user name should be the application ID for the OneDrive application, and the password is the application key for the OneDrive application.',
    ),
  ),
  OneDriveUsers: type(OneDriveUsersSchema).and(
    type('unknown').describe('A list of user accounts whose documents should be indexed.'),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to include certain documents in your OneDrive. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to exclude certain documents in your OneDrive. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map OneDrive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to OneDrive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The OneDrive data source field names must exist in your OneDrive custom metadata.',
    ),
  ),
  'DisableLocalGroups?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to disable local groups information.'),
  ),
}).describe('Provides the configuration information to connect to OneDrive as your data source.')

export type OneDriveConfiguration = typeof OneDriveConfigurationSchema.infer

export const ServiceNowHostUrlSchema = type('string')
  .and(/^(?!(^(https?|ftp|file):\/\/))[a-z0-9-]+(\.service-now\.com)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ServiceNowHostUrl = typeof ServiceNowHostUrlSchema.infer

export const ServiceNowBuildVersionTypeSchema = type("'LONDON' | 'OTHERS'")

export type ServiceNowBuildVersionType = typeof ServiceNowBuildVersionTypeSchema.infer

export const ServiceNowKnowledgeArticleFilterQuerySchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ServiceNowKnowledgeArticleFilterQuery =
  typeof ServiceNowKnowledgeArticleFilterQuerySchema.infer

export const ServiceNowKnowledgeArticleConfigurationSchema = type({
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index attachments to knowledge articles.'),
  ),
  'IncludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to include certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
    ),
  ),
  'ExcludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to exclude certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
    ),
  ),
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the ServiceNow field that is mapped to the index document title field.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps attributes or field names of knoweldge articles to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
    ),
  ),
  'FilterQuery?': type(ServiceNowKnowledgeArticleFilterQuerySchema).and(
    type('unknown').describe(
      '<p>A query that selects the knowledge articles to index. The query can return articles from multiple knowledge bases, and the knowledge bases can be public or private.</p> <p>The query string must be one generated by the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/servicenow-query.html">Specifying documents to index with a query</a>. </p>',
    ),
  ),
}).describe(
  'Provides the configuration information for crawling knowledge articles in the ServiceNow site.',
)

export type ServiceNowKnowledgeArticleConfiguration =
  typeof ServiceNowKnowledgeArticleConfigurationSchema.infer

export const ServiceNowServiceCatalogConfigurationSchema = type({
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index attachments to service catalog items.'),
  ),
  'IncludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to include certain attachments of catalogs in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
    ),
  ),
  'ExcludeAttachmentFilePatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "<p>A list of regular expression patterns to exclude certain attachments of catalogs in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
    ),
  ),
  DocumentDataFieldName: type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
    ),
  ),
  'DocumentTitleFieldName?': type(DataSourceFieldNameSchema).and(
    type('unknown').describe(
      'The name of the ServiceNow field that is mapped to the index document title field.',
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps attributes or field names of catalogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
    ),
  ),
}).describe(
  'Provides the configuration information for crawling service catalog items in the ServiceNow site',
)

export type ServiceNowServiceCatalogConfiguration =
  typeof ServiceNowServiceCatalogConfigurationSchema.infer

export const ServiceNowAuthenticationTypeSchema = type("'HTTP_BASIC' | 'OAUTH2'")

export type ServiceNowAuthenticationType = typeof ServiceNowAuthenticationTypeSchema.infer

export const ServiceNowConfigurationSchema = type({
  HostUrl: type(ServiceNowHostUrlSchema).and(
    type('unknown').describe(
      'The ServiceNow instance that the data source connects to. The host endpoint should look like the following: <i>{instance}.service-now.com.</i> ',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Secrets Manager secret that contains the user name and password required to connect to the ServiceNow instance. You can also provide OAuth authentication credentials of user name, password, client ID, and client secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.',
    ),
  ),
  ServiceNowBuildVersion: type(ServiceNowBuildVersionTypeSchema).and(
    type('unknown').describe(
      'The identifier of the release that the ServiceNow host is running. If the host is not running the <code>LONDON</code> release, use <code>OTHERS</code>.',
    ),
  ),
  'KnowledgeArticleConfiguration?': type(ServiceNowKnowledgeArticleConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for crawling knowledge articles in the ServiceNow site.',
    ),
  ),
  'ServiceCatalogConfiguration?': type(ServiceNowServiceCatalogConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for crawling service catalogs in the ServiceNow site.',
    ),
  ),
  'AuthenticationType?': type(ServiceNowAuthenticationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of authentication used to connect to the ServiceNow instance. If you choose <code>HTTP_BASIC</code>, Amazon Kendra is authenticated using the user name and password provided in the Secrets Manager secret in the <code>SecretArn</code> field. If you choose <code>OAUTH2</code>, Amazon Kendra is authenticated using the credentials of client ID, client secret, user name and password.</p> <p>When you use <code>OAUTH2</code> authentication, you must generate a token and a client secret using the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.</p>',
    ),
  ),
}).describe('Provides the configuration information to connect to ServiceNow as your data source.')

export type ServiceNowConfiguration = typeof ServiceNowConfigurationSchema.infer

export const ConfluenceVersionSchema = type("'CLOUD' | 'SERVER'")

export type ConfluenceVersion = typeof ConfluenceVersionSchema.infer

export const ConfluenceSpaceIdentifierSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ConfluenceSpaceIdentifier = typeof ConfluenceSpaceIdentifierSchema.infer

export const ConfluenceSpaceListSchema = type(type(ConfluenceSpaceIdentifierSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ConfluenceSpaceList = typeof ConfluenceSpaceListSchema.infer

export const ConfluenceSpaceFieldNameSchema = type(
  "'DISPLAY_URL' | 'ITEM_TYPE' | 'SPACE_KEY' | 'URL'",
)

export type ConfluenceSpaceFieldName = typeof ConfluenceSpaceFieldNameSchema.infer

export const ConfluenceSpaceToIndexFieldMappingSchema = type({
  'DataSourceFieldName?': type(ConfluenceSpaceFieldNameSchema).and(
    type('unknown').describe('The name of the field in the data source. '),
  ),
  'DateFieldFormat?': type(DataSourceDateFieldFormatSchema).and(
    type('unknown').describe(
      'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
    ),
  ),
  'IndexFieldName?': type(IndexFieldNameSchema).and(
    type('unknown').describe(
      'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
    ),
  ),
}).describe(
  'Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
)

export type ConfluenceSpaceToIndexFieldMapping =
  typeof ConfluenceSpaceToIndexFieldMappingSchema.infer

export const ConfluenceSpaceFieldMappingsListSchema = type(
  type(ConfluenceSpaceToIndexFieldMappingSchema).array(),
).and(type('1 <= unknown[] <= 4'))

export type ConfluenceSpaceFieldMappingsList = typeof ConfluenceSpaceFieldMappingsListSchema.infer

export const ConfluenceSpaceConfigurationSchema = type({
  'CrawlPersonalSpaces?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to index personal spaces. You can add restrictions to items in personal spaces. If personal spaces are indexed, queries without user context information may return restricted items from a personal space in their results. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">Filtering on user context</a>.',
    ),
  ),
  'CrawlArchivedSpaces?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index archived spaces.'),
  ),
  'IncludeSpaces?': type(ConfluenceSpaceListSchema).and(
    type('unknown').describe(
      "A list of space keys for Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are indexed. Spaces that aren't in the list aren't indexed. A space in the list must exist. Otherwise, Amazon Kendra logs an error when the data source is synchronized. If a space is in both the <code>IncludeSpaces</code> and the <code>ExcludeSpaces</code> list, the space is excluded.",
    ),
  ),
  'ExcludeSpaces?': type(ConfluenceSpaceListSchema).and(
    type('unknown').describe(
      'A list of space keys of Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are not indexed. If a space is in both the <code>ExcludeSpaces</code> and the <code>IncludeSpaces</code> list, the space is excluded.',
    ),
  ),
  'SpaceFieldMappings?': type(ConfluenceSpaceFieldMappingsListSchema).and(
    type('unknown').describe(
      '<p>Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>SpaceFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
    ),
  ),
}).describe('Configuration information for indexing Confluence spaces.')

export type ConfluenceSpaceConfiguration = typeof ConfluenceSpaceConfigurationSchema.infer

export const ConfluencePageFieldNameSchema = type(
  "'AUTHOR' | 'CONTENT_STATUS' | 'CREATED_DATE' | 'DISPLAY_URL' | 'ITEM_TYPE' | 'LABELS' | 'MODIFIED_DATE' | 'PARENT_ID' | 'SPACE_KEY' | 'SPACE_NAME' | 'URL' | 'VERSION'",
)

export type ConfluencePageFieldName = typeof ConfluencePageFieldNameSchema.infer

export const ConfluencePageToIndexFieldMappingSchema = type({
  'DataSourceFieldName?': type(ConfluencePageFieldNameSchema).and(
    type('unknown').describe('The name of the field in the data source.'),
  ),
  'DateFieldFormat?': type(DataSourceDateFieldFormatSchema).and(
    type('unknown').describe(
      'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
    ),
  ),
  'IndexFieldName?': type(IndexFieldNameSchema).and(
    type('unknown').describe(
      'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
    ),
  ),
}).describe(
  'Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
)

export type ConfluencePageToIndexFieldMapping = typeof ConfluencePageToIndexFieldMappingSchema.infer

export const ConfluencePageFieldMappingsListSchema = type(
  type(ConfluencePageToIndexFieldMappingSchema).array(),
).and(type('1 <= unknown[] <= 12'))

export type ConfluencePageFieldMappingsList = typeof ConfluencePageFieldMappingsListSchema.infer

export const ConfluencePageConfigurationSchema = type({
  'PageFieldMappings?': type(ConfluencePageFieldMappingsListSchema).and(
    type('unknown').describe(
      '<p>Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>PageFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
    ),
  ),
}).describe('Configuration of the page settings for the Confluence data source.')

export type ConfluencePageConfiguration = typeof ConfluencePageConfigurationSchema.infer

export const ConfluenceBlogFieldNameSchema = type(
  "'AUTHOR' | 'DISPLAY_URL' | 'ITEM_TYPE' | 'LABELS' | 'PUBLISH_DATE' | 'SPACE_KEY' | 'SPACE_NAME' | 'URL' | 'VERSION'",
)

export type ConfluenceBlogFieldName = typeof ConfluenceBlogFieldNameSchema.infer

export const ConfluenceBlogToIndexFieldMappingSchema = type({
  'DataSourceFieldName?': type(ConfluenceBlogFieldNameSchema).and(
    type('unknown').describe('The name of the field in the data source. '),
  ),
  'DateFieldFormat?': type(DataSourceDateFieldFormatSchema).and(
    type('unknown').describe(
      'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
    ),
  ),
  'IndexFieldName?': type(IndexFieldNameSchema).and(
    type('unknown').describe(
      'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
    ),
  ),
}).describe(
  'Maps attributes or field names of Confluence blog to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
)

export type ConfluenceBlogToIndexFieldMapping = typeof ConfluenceBlogToIndexFieldMappingSchema.infer

export const ConfluenceBlogFieldMappingsListSchema = type(
  type(ConfluenceBlogToIndexFieldMappingSchema).array(),
).and(type('1 <= unknown[] <= 9'))

export type ConfluenceBlogFieldMappingsList = typeof ConfluenceBlogFieldMappingsListSchema.infer

export const ConfluenceBlogConfigurationSchema = type({
  'BlogFieldMappings?': type(ConfluenceBlogFieldMappingsListSchema).and(
    type('unknown').describe(
      '<p>Maps attributes or field names of Confluence blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>BlogFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
    ),
  ),
}).describe(
  'Configuration of blog settings for the Confluence data source. Blogs are always indexed unless filtered from the index by the <code>ExclusionPatterns</code> or <code>InclusionPatterns</code> fields in the <code>ConfluenceConfiguration</code> object.',
)

export type ConfluenceBlogConfiguration = typeof ConfluenceBlogConfigurationSchema.infer

export const ConfluenceAttachmentFieldNameSchema = type(
  "'AUTHOR' | 'CONTENT_TYPE' | 'CREATED_DATE' | 'DISPLAY_URL' | 'FILE_SIZE' | 'ITEM_TYPE' | 'PARENT_ID' | 'SPACE_KEY' | 'SPACE_NAME' | 'URL' | 'VERSION'",
)

export type ConfluenceAttachmentFieldName = typeof ConfluenceAttachmentFieldNameSchema.infer

export const ConfluenceAttachmentToIndexFieldMappingSchema = type({
  'DataSourceFieldName?': type(ConfluenceAttachmentFieldNameSchema).and(
    type('unknown').describe(
      '<p>The name of the field in the data source. </p> <p>You must first create the index field using the <code>UpdateIndex</code> API. </p>',
    ),
  ),
  'DateFieldFormat?': type(DataSourceDateFieldFormatSchema).and(
    type('unknown').describe(
      'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
    ),
  ),
  'IndexFieldName?': type(IndexFieldNameSchema).and(
    type('unknown').describe(
      'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
    ),
  ),
}).describe(
  'Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confuence data source field names must exist in your Confluence custom metadata.',
)

export type ConfluenceAttachmentToIndexFieldMapping =
  typeof ConfluenceAttachmentToIndexFieldMappingSchema.infer

export const ConfluenceAttachmentFieldMappingsListSchema = type(
  type(ConfluenceAttachmentToIndexFieldMappingSchema).array(),
).and(type('1 <= unknown[] <= 11'))

export type ConfluenceAttachmentFieldMappingsList =
  typeof ConfluenceAttachmentFieldMappingsListSchema.infer

export const ConfluenceAttachmentConfigurationSchema = type({
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to index attachments of pages and blogs in Confluence.',
    ),
  ),
  'AttachmentFieldMappings?': type(ConfluenceAttachmentFieldMappingsListSchema).and(
    type('unknown').describe(
      '<p>Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>AttachentFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
    ),
  ),
}).describe(
  "Configuration of attachment settings for the Confluence data source. Attachment settings are optional, if you don't specify settings attachments, Amazon Kendra won't index them.",
)

export type ConfluenceAttachmentConfiguration = typeof ConfluenceAttachmentConfigurationSchema.infer

export const ConfluenceAuthenticationTypeSchema = type("'HTTP_BASIC' | 'PAT'")

export type ConfluenceAuthenticationType = typeof ConfluenceAuthenticationTypeSchema.infer

export const ConfluenceConfigurationSchema = type({
  ServerUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL of your Confluence instance. Use the full URL of the server. For example, <i>https://server.example.com:port/</i>. You can also use an IP address, for example, <i>https://192.168.1.113/</i>.',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the Confluence instance. If you use Confluence Cloud, you use a generated API token as the password.</p> <p>You can also provide authentication credentials in the form of a personal access token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-confluence.html">Using a Confluence data source</a>.</p>',
    ),
  ),
  Version: type(ConfluenceVersionSchema).and(
    type('unknown').describe('The version or the type of Confluence installation to connect to.'),
  ),
  'SpaceConfiguration?': type(ConfluenceSpaceConfigurationSchema).and(
    type('unknown').describe('Configuration information for indexing Confluence spaces.'),
  ),
  'PageConfiguration?': type(ConfluencePageConfigurationSchema).and(
    type('unknown').describe('Configuration information for indexing Confluence pages.'),
  ),
  'BlogConfiguration?': type(ConfluenceBlogConfigurationSchema).and(
    type('unknown').describe('Configuration information for indexing Confluence blogs.'),
  ),
  'AttachmentConfiguration?': type(ConfluenceAttachmentConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for indexing attachments to Confluence blogs and pages.',
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Confluence. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are included in the index. Content that doesn't match the patterns is excluded from the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are excluded from the index. Content that doesn't match the patterns is included in the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
    ),
  ),
  'ProxyConfiguration?': type(ProxyConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information to connect to your Confluence URL instance via a web proxy. You can use this option for Confluence Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
    ),
  ),
  'AuthenticationType?': type(ConfluenceAuthenticationTypeSchema).and(
    type('unknown').describe(
      'Whether you want to connect to Confluence using basic authentication of user name and password, or a personal access token. You can use a personal access token for Confluence Server.',
    ),
  ),
}).describe('Provides the configuration information to connect to Confluence as your data source.')

export type ConfluenceConfiguration = typeof ConfluenceConfigurationSchema.infer

export const MimeTypeSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MimeType = typeof MimeTypeSchema.infer

export const ExcludeMimeTypesListSchema = type(type(MimeTypeSchema).array()).and(
  type('0 <= unknown[] <= 30'),
)

export type ExcludeMimeTypesList = typeof ExcludeMimeTypesListSchema.infer

export const UserAccountSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UserAccount = typeof UserAccountSchema.infer

export const ExcludeUserAccountsListSchema = type(type(UserAccountSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ExcludeUserAccountsList = typeof ExcludeUserAccountsListSchema.infer

export const SharedDriveIdSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SharedDriveId = typeof SharedDriveIdSchema.infer

export const ExcludeSharedDrivesListSchema = type(type(SharedDriveIdSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ExcludeSharedDrivesList = typeof ExcludeSharedDrivesListSchema.infer

export const GoogleDriveConfigurationSchema = type({
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a Secrets Managersecret that contains the credentials required to connect to Google Drive. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'Maps Google Drive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Google Drive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Google Drive data source field names must exist in your Google Drive custom metadata.',
    ),
  ),
  'ExcludeMimeTypes?': type(ExcludeMimeTypesListSchema).and(
    type('unknown').describe(
      '<p>A list of MIME types to exclude from the index. All documents matching the specified MIME type are excluded. </p> <p>For a list of MIME types, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.</p>',
    ),
  ),
  'ExcludeUserAccounts?': type(ExcludeUserAccountsListSchema).and(
    type('unknown').describe(
      'A list of email addresses of the users. Documents owned by these users are excluded from the index. Documents shared with excluded users are indexed unless they are excluded in another way.',
    ),
  ),
  'ExcludeSharedDrives?': type(ExcludeSharedDrivesListSchema).and(
    type('unknown').describe(
      'A list of identifiers or shared drives to exclude from the index. All files and folders stored on the shared drive are excluded.',
    ),
  ),
}).describe(
  'Provides the configuration information to connect to Google Drive as your data source.',
)

export type GoogleDriveConfiguration = typeof GoogleDriveConfigurationSchema.infer

export const SeedUrlSchema = type('string')
  .and(/^(https?):\/\/([^\s]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SeedUrl = typeof SeedUrlSchema.infer

export const SeedUrlListSchema = type(type(SeedUrlSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type SeedUrlList = typeof SeedUrlListSchema.infer

export const WebCrawlerModeSchema = type("'HOST_ONLY' | 'SUBDOMAINS' | 'EVERYTHING'")

export type WebCrawlerMode = typeof WebCrawlerModeSchema.infer

export const SeedUrlConfigurationSchema = type({
  SeedUrls: type(SeedUrlListSchema).and(
    type('unknown').describe(
      '<p>The list of seed or starting point URLs of the websites you want to crawl.</p> <p>The list can include a maximum of 100 seed URLs.</p>',
    ),
  ),
  'WebCrawlerMode?': type(WebCrawlerModeSchema).and(
    type('unknown').describe(
      '<p>You can choose one of the following modes:</p> <ul> <li> <p> <code>HOST_ONLY</code> – crawl only the website host names. For example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com" are crawled.</p> </li> <li> <p> <code>SUBDOMAINS</code> – crawl the website host names with subdomains. For example, if the seed URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.</p> </li> <li> <p> <code>EVERYTHING</code> – crawl the website host names with subdomains and other domains that the web pages link to.</p> </li> </ul> <p>The default mode is set to <code>HOST_ONLY</code>.</p>',
    ),
  ),
}).describe(
  '<p>Provides the configuration information for the seed or starting point URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
)

export type SeedUrlConfiguration = typeof SeedUrlConfigurationSchema.infer

export const SiteMapSchema = type('string')
  .and(/^(https?):\/\/([^\s]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SiteMap = typeof SiteMapSchema.infer

export const SiteMapsListSchema = type(type(SiteMapSchema).array()).and(type('0 <= unknown[] <= 3'))

export type SiteMapsList = typeof SiteMapsListSchema.infer

export const SiteMapsConfigurationSchema = type({
  SiteMaps: type(SiteMapsListSchema).and(
    type('unknown').describe(
      '<p>The list of sitemap URLs of the websites you want to crawl.</p> <p>The list can include a maximum of three sitemap URLs.</p>',
    ),
  ),
}).describe(
  '<p>Provides the configuration information for the sitemap URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
)

export type SiteMapsConfiguration = typeof SiteMapsConfigurationSchema.infer

export const UrlsSchema = type({
  'SeedUrlConfiguration?': type(SeedUrlConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration of the seed or starting point URLs of the websites you want to crawl.</p> <p>You can choose to crawl only the website host names, or the website host names with subdomains, or the website host names with subdomains and other domains that the web pages link to.</p> <p>You can list up to 100 seed URLs.</p>',
    ),
  ),
  'SiteMapsConfiguration?': type(SiteMapsConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration of the sitemap URLs of the websites you want to crawl.</p> <p>Only URLs belonging to the same website host names are crawled. You can list up to three sitemap URLs.</p>',
    ),
  ),
}).describe(
  '<p>Provides the configuration information of the URLs to crawl.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
)

export type Urls = typeof UrlsSchema.infer

export const CrawlDepthSchema = type('number.integer >= 0 & number.integer <= 10')

export type CrawlDepth = typeof CrawlDepthSchema.infer

export const MaxLinksPerPageSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxLinksPerPage = typeof MaxLinksPerPageSchema.infer

export const MaxContentSizePerPageInMegaBytesSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0.000001)
  .atMost(50)

export type MaxContentSizePerPageInMegaBytes = typeof MaxContentSizePerPageInMegaBytesSchema.infer

export const MaxUrlsPerMinuteCrawlRateSchema = type('number.integer >= 1 & number.integer <= 300')

export type MaxUrlsPerMinuteCrawlRate = typeof MaxUrlsPerMinuteCrawlRateSchema.infer

export const BasicAuthenticationConfigurationSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe(
      '<p>The name of the website host you want to connect to using authentication credentials.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
    ),
  ),
  Port: type(PortSchema).and(
    type('unknown').describe(
      '<p>The port number of the website host you want to connect to using authentication credentials.</p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
    ),
  ),
  Credentials: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>You use a secret if basic authentication credentials are required to connect to a website. The secret stores your credentials of user name and password.</p>',
    ),
  ),
}).describe(
  'Provides the configuration information to connect to websites that require basic user authentication.',
)

export type BasicAuthenticationConfiguration = typeof BasicAuthenticationConfigurationSchema.infer

export const BasicAuthenticationConfigurationListSchema = type(
  type(BasicAuthenticationConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type BasicAuthenticationConfigurationList =
  typeof BasicAuthenticationConfigurationListSchema.infer

export const AuthenticationConfigurationSchema = type({
  'BasicAuthentication?': type(BasicAuthenticationConfigurationListSchema).and(
    type('unknown').describe(
      "<p>The list of configuration information that's required to connect to and crawl a website host using basic authentication credentials.</p> <p>The list includes the name and port number of the website host.</p>",
    ),
  ),
}).describe(
  'Provides the configuration information to connect to websites that require user authentication.',
)

export type AuthenticationConfiguration = typeof AuthenticationConfigurationSchema.infer

export const WebCrawlerConfigurationSchema = type({
  Urls: type(UrlsSchema).and(
    type('unknown').describe(
      '<p>Specifies the seed or starting point URLs of the websites or the sitemap URLs of the websites you want to crawl.</p> <p>You can include website subdomains. You can list up to 100 seed URLs and up to three sitemap URLs.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
    ),
  ),
  'CrawlDepth?': type(CrawlDepthSchema).and(
    type('unknown').describe(
      '<p>Specifies the number of levels in a website that you want to crawl.</p> <p>The first level begins from the website seed or starting point URL. For example, if a website has three levels—index level (the seed in this example), sections level, and subsections level—and you are only interested in crawling information up to the sections level (levels 0-1), you can set your depth to 1.</p> <p>The default crawl depth is set to 2.</p>',
    ),
  ),
  'MaxLinksPerPage?': type(MaxLinksPerPageSchema).and(
    type('unknown').describe(
      '<p>The maximum number of URLs on a web page to include when crawling a website. This number is per web page.</p> <p>As a website’s web pages are crawled, any URLs the web pages link to are also crawled. URLs on a web page are crawled in order of appearance.</p> <p>The default maximum links per page is 100.</p>',
    ),
  ),
  'MaxContentSizePerPageInMegaBytes?': type(MaxContentSizePerPageInMegaBytesSchema).and(
    type('unknown').describe(
      '<p>The maximum size (in MB) of a web page or attachment to crawl.</p> <p>Files larger than this size (in MB) are skipped/not crawled.</p> <p>The default maximum size of a web page or attachment is set to 50 MB.</p>',
    ),
  ),
  'MaxUrlsPerMinuteCrawlRate?': type(MaxUrlsPerMinuteCrawlRateSchema).and(
    type('unknown').describe(
      '<p>The maximum number of URLs crawled per website host per minute.</p> <p>A minimum of one URL is required.</p> <p>The default maximum number of URLs crawled per website host per minute is 300.</p>',
    ),
  ),
  'UrlInclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain URLs to crawl. URLs that match the patterns are included in the index. URLs that don't match the patterns are excluded from the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
    ),
  ),
  'UrlExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain URLs to crawl. URLs that match the patterns are excluded from the index. URLs that don't match the patterns are included in the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
    ),
  ),
  'ProxyConfiguration?': type(ProxyConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information required to connect to your internal websites via a web proxy.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication. To store web proxy credentials, you use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a>.</p>',
    ),
  ),
  'AuthenticationConfiguration?': type(AuthenticationConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information required to connect to websites using authentication.</p> <p>You can connect to websites using basic authentication of user name and password. You use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> to store your authentication credentials.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p>',
    ),
  ),
}).describe('Provides the configuration information required for Amazon Kendra Web Crawler.')

export type WebCrawlerConfiguration = typeof WebCrawlerConfigurationSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/d-[0-9a-fA-F]{10}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type OrganizationId = typeof OrganizationIdSchema.infer

export const WorkDocsConfigurationSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the directory corresponding to your Amazon WorkDocs site repository.</p> <p>You can find the organization ID in the <a href="https://console.aws.amazon.com/directoryservicev2/">Directory Service</a> by going to <b>Active Directory</b>, then <b>Directories</b>. Your Amazon WorkDocs site directory has an ID, which is the organization ID. You can also set up a new Amazon WorkDocs directory in the Directory Service console and enable a Amazon WorkDocs site for the directory in the Amazon WorkDocs console.</p>',
    ),
  ),
  'CrawlComments?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> <code>TRUE</code> to include comments on documents in your index. Including comments in your index means each comment is a document that can be searched on.</p> <p>The default is set to <code>FALSE</code>.</p>',
    ),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the Amazon WorkDocs change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Amazon WorkDocs.",
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain files in your Amazon WorkDocs site repository. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain files in your Amazon WorkDocs site repository. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon WorkDocs data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon WorkDocs fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon WorkDocs data source field names must exist in your Amazon WorkDocs custom metadata.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information to connect to Amazon WorkDocs as your data source.</p> <p>Amazon WorkDocs connector is available in Oregon, North Virginia, Sydney, Singapore and Ireland regions.</p>',
)

export type WorkDocsConfiguration = typeof WorkDocsConfigurationSchema.infer

export const FileSystemIdSchema = type('string')
  .and(/^(fs-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type FileSystemId = typeof FileSystemIdSchema.infer

export const FsxFileSystemTypeSchema = type("'WINDOWS'")

export type FsxFileSystemType = typeof FsxFileSystemTypeSchema.infer

export const FsxConfigurationSchema = type({
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the Amazon FSx file system.</p> <p>You can find your file system ID on the file system dashboard in the Amazon FSx console. For information on how to create a file system in Amazon FSx console, using Windows File Server as an example, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html">Amazon FSx Getting started guide</a>.</p>',
    ),
  ),
  FileSystemType: type(FsxFileSystemTypeSchema).and(
    type('unknown').describe(
      'The Amazon FSx file system type. Windows is currently the only supported type.',
    ),
  ),
  VpcConfiguration: type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Amazon FSx. Your Amazon FSx instance must reside inside your VPC.',
    ),
  ),
  'SecretArn?': type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Amazon FSx file system. Windows is currently the only supported type. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The Active Directory user name, along with the Domain Name System (DNS) domain name. For example, <i>user@corp.example.com</i>. The Active Directory user account must have read and mounting access to the Amazon FSx file system for Windows.</p> </li> <li> <p>password—The password of the Active Directory user account with read and mounting access to the Amazon FSx Windows file system.</p> </li> </ul>',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain files in your Amazon FSx file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain files in your Amazon FSx file system. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon FSx data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon FSx fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon FSx data source field names must exist in your Amazon FSx custom metadata.',
    ),
  ),
}).describe('Provides the configuration information to connect to Amazon FSx as your data source.')

export type FsxConfiguration = typeof FsxConfigurationSchema.infer

export const TeamIdSchema = type('string')
  .and(/[A-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type TeamId = typeof TeamIdSchema.infer

export const SlackEntitySchema = type(
  "'PUBLIC_CHANNEL' | 'PRIVATE_CHANNEL' | 'GROUP_MESSAGE' | 'DIRECT_MESSAGE'",
)

export type SlackEntity = typeof SlackEntitySchema.infer

export const SlackEntityListSchema = type(type(SlackEntitySchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type SlackEntityList = typeof SlackEntityListSchema.infer

export const SinceCrawlDateSchema = type('string')
  .and(/(20\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\d|2\d|3[01])/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type SinceCrawlDate = typeof SinceCrawlDateSchema.infer

export const LookBackPeriodSchema = type('number.integer >= 0 & number.integer <= 168')

export type LookBackPeriod = typeof LookBackPeriodSchema.infer

export const PrivateChannelFilterSchema = type(StringSchema).array()

export type PrivateChannelFilter = typeof PrivateChannelFilterSchema.infer

export const PublicChannelFilterSchema = type(StringSchema).array()

export type PublicChannelFilter = typeof PublicChannelFilterSchema.infer

export const SlackConfigurationSchema = type({
  TeamId: type(TeamIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the team in the Slack workspace. For example, <i>T0123456789</i>.</p> <p>You can find your team ID in the URL of the main page of your Slack workspace. When you log in to Slack via a browser, you are directed to the URL of the main page. For example, <i>https://app.slack.com/client/<b>T0123456789</b>/...</i>.</p>',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Slack workspace team. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>slackToken—The user or bot token created in Slack. For more information on creating a token in Slack, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html#slack-authentication">Authentication for a Slack data source</a>.</p> </li> </ul>',
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Slack. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  SlackEntityList: type(SlackEntityListSchema).and(
    type('unknown').describe(
      'Specify whether to index public channels, private channels, group messages, and direct messages. You can specify one or more of these options.',
    ),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the Slack change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Slack.",
    ),
  ),
  'CrawlBotMessage?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to index bot messages from your Slack workspace team.',
    ),
  ),
  'ExcludeArchived?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to exclude archived messages to index from your Slack workspace team.',
    ),
  ),
  SinceCrawlDate: type(SinceCrawlDateSchema).and(
    type('unknown').describe(
      'The date to start crawling your data from your Slack workspace team. The date must follow this format: <code>yyyy-mm-dd</code>.',
    ),
  ),
  'LookBackPeriod?': type(LookBackPeriodSchema).and(
    type('unknown').describe(
      '<p>The number of hours for change log to look back from when you last synchronized your data. You can look back up to 7 days or 168 hours.</p> <p>Change log updates your index only if new content was added since you last synced your data. Updated or deleted content from before you last synced does not get updated in your index. To capture updated or deleted content before you last synced, set the <code>LookBackPeriod</code> to the number of hours you want change log to look back.</p>',
    ),
  ),
  'PrivateChannelFilter?': type(PrivateChannelFilterSchema).and(
    type('unknown').describe(
      'The list of private channel names from your Slack workspace team. You use this if you want to index specific private channels, not all private channels. You can also use regular expression patterns to filter private channels.',
    ),
  ),
  'PublicChannelFilter?': type(PublicChannelFilterSchema).and(
    type('unknown').describe(
      'The list of public channel names to index from your Slack workspace team. You use this if you want to index specific public channels, not all public channels. You can also use regular expression patterns to filter public channels.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain attached files in your Slack workspace team. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain attached files in your Slack workspace team. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'FieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Slack data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Slack fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Slack data source field names must exist in your Slack custom metadata.',
    ),
  ),
}).describe('Provides the configuration information to connect to Slack as your data source.')

export type SlackConfiguration = typeof SlackConfigurationSchema.infer

export const EnterpriseIdSchema = type('string')
  .and(/^[A-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EnterpriseId = typeof EnterpriseIdSchema.infer

export const BoxConfigurationSchema = type({
  EnterpriseId: type(EnterpriseIdSchema).and(
    type('unknown').describe(
      'The identifier of the Box Enterprise platform. You can find the enterprise ID in the Box Developer Console settings or when you create an app in Box and download your authentication credentials. For example, <i>801234567</i>.',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Box platform. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>clientID—The identifier of the client OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>clientSecret—A set of characters known only to the OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>publicKeyId—The identifier of the public key contained within an identity certificate.</p> </li> <li> <p>privateKey—A set of characters that make up an encryption key.</p> </li> <li> <p>passphrase—A set of characters that act like a password.</p> </li> </ul> <p>You create an application in Box to generate the keys or credentials required for the secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-box.html">Using a Box data source</a>.</p>',
    ),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the data source change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents.",
    ),
  ),
  'CrawlComments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index comments.'),
  ),
  'CrawlTasks?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index the contents of tasks.'),
  ),
  'CrawlWebLinks?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index web links.'),
  ),
  'FileFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box files to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
    ),
  ),
  'TaskFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box tasks to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
    ),
  ),
  'CommentFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
    ),
  ),
  'WebLinkFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box web links to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain files and folders in your Box platform. Files and folders that match the patterns are included in the index. Files and folders that don't match the patterns are excluded from the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain files and folders from your Box platform. Files and folders that match the patterns are excluded from the index.Files and folders that don't match the patterns are included in the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon VPC to connect to your Box. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
}).describe('Provides the configuration information to connect to Box as your data source.')

export type BoxConfiguration = typeof BoxConfigurationSchema.infer

export const DomainSchema = type('string')
  .and(/^(?!-)[A-Za-z0-9-].*(?<!-)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Domain = typeof DomainSchema.infer

export const FolderIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type FolderId = typeof FolderIdSchema.infer

export const FolderIdListSchema = type(FolderIdSchema).array()

export type FolderIdList = typeof FolderIdListSchema.infer

export const QuipConfigurationSchema = type({
  Domain: type(DomainSchema).and(
    type('unknown').describe(
      'The Quip site domain. For example, <i>https://quip-company.quipdomain.com/browse</i>. The domain in this example is "quipdomain".',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs that are required to connect to your Quip. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>accessToken—The token created in Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html">Using a Quip data source</a>.</p> </li> </ul>',
    ),
  ),
  'CrawlFileComments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index file comments.'),
  ),
  'CrawlChatRooms?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index the contents of chat rooms.'),
  ),
  'CrawlAttachments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index attachments.'),
  ),
  'FolderIds?': type(FolderIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the Quip folders you want to index. You can find the folder ID in your browser URL when you access your folder in Quip. For example, <i>https://quip-company.quipdomain.com/zlLuOVNSarTL/folder-name</i>. The folder ID in this example is "zlLuOVNSarTL".',
    ),
  ),
  'ThreadFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip threads to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
    ),
  ),
  'MessageFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip messages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
    ),
  ),
  'AttachmentFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain files in your Quip file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain files in your Quip file system. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud (VPC) to connect to your Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
}).describe('Provides the configuration information to connect to Quip as your data source.')

export type QuipConfiguration = typeof QuipConfigurationSchema.infer

export const JiraAccountUrlSchema = type('string')
  .and(/^https:\/\/[a-zA-Z0-9_\-\.]+(\.atlassian\.net\/)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type JiraAccountUrl = typeof JiraAccountUrlSchema.infer

export const ProjectSchema = type(StringSchema).array()

export type Project = typeof ProjectSchema.infer

export const IssueTypeSchema = type(StringSchema).array()

export type IssueType = typeof IssueTypeSchema.infer

export const JiraStatusSchema = type(StringSchema).array()

export type JiraStatus = typeof JiraStatusSchema.infer

export const IssueSubEntitySchema = type("'COMMENTS' | 'ATTACHMENTS' | 'WORKLOGS'")

export type IssueSubEntity = typeof IssueSubEntitySchema.infer

export const IssueSubEntityFilterSchema = type(type(IssueSubEntitySchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type IssueSubEntityFilter = typeof IssueSubEntityFilterSchema.infer

export const JiraConfigurationSchema = type({
  JiraAccountUrl: type(JiraAccountUrlSchema).and(
    type('unknown').describe(
      'The URL of the Jira account. For example, <i>company.atlassian.net</i>.',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of a secret in Secrets Manager contains the key-value pairs required to connect to your Jira data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>jiraId—The Jira user name or email.</p> </li> <li> <p>jiraCredentials—The Jira API token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-jira.html">Using a Jira data source</a>.</p> </li> </ul>',
    ),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the Jira change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Jira.",
    ),
  ),
  'Project?': type(ProjectSchema).and(
    type('unknown').describe(
      'Specify which projects to crawl in your Jira data source. You can specify one or more Jira project IDs.',
    ),
  ),
  'IssueType?': type(IssueTypeSchema).and(
    type('unknown').describe(
      'Specify which issue types to crawl in your Jira data source. You can specify one or more of these options to crawl.',
    ),
  ),
  'Status?': type(JiraStatusSchema).and(
    type('unknown').describe(
      'Specify which statuses to crawl in your Jira data source. You can specify one or more of these options to crawl.',
    ),
  ),
  'IssueSubEntityFilter?': type(IssueSubEntityFilterSchema).and(
    type('unknown').describe(
      'Specify whether to crawl comments, attachments, and work logs. You can specify one or more of these options.',
    ),
  ),
  'AttachmentFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
    ),
  ),
  'CommentFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
    ),
  ),
  'IssueFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
    ),
  ),
  'ProjectFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira projects to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
    ),
  ),
  'WorkLogFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira work logs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain file paths, file names, and file types in your Jira data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain file paths, file names, and file types in your Jira data source. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Jira. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
}).describe('Provides the configuration information to connect to Jira as your data source.')

export type JiraConfiguration = typeof JiraConfigurationSchema.infer

export const OrganizationNameSchema = type('string')
  .and(/^[A-Za-z0-9_.-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type OrganizationName = typeof OrganizationNameSchema.infer

export const SaaSConfigurationSchema = type({
  OrganizationName: type(OrganizationNameSchema).and(
    type('unknown').describe(
      'The name of the organization of the GitHub Enterprise Cloud (SaaS) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
    ),
  ),
  HostUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The GitHub host URL or API endpoint URL. For example, <i>https://api.github.com</i>.',
    ),
  ),
}).describe('Provides the configuration information to connect to GitHub Enterprise Cloud (SaaS).')

export type SaaSConfiguration = typeof SaaSConfigurationSchema.infer

export const OnPremiseConfigurationSchema = type({
  HostUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The GitHub host URL or API endpoint URL. For example, <i>https://on-prem-host-url/api/v3/</i> ',
    ),
  ),
  OrganizationName: type(OrganizationNameSchema).and(
    type('unknown').describe(
      'The name of the organization of the GitHub Enterprise Server (in-premise) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
    ),
  ),
  SslCertificateS3Path: type(S3PathSchema).and(
    type('unknown').describe(
      '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to GitHub if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
    ),
  ),
}).describe(
  'Provides the configuration information to connect to GitHub Enterprise Server (on premises).',
)

export type OnPremiseConfiguration = typeof OnPremiseConfigurationSchema.infer

export const TypeSchema = type("'SAAS' | 'ON_PREMISE'")

export type Type = typeof TypeSchema.infer

export const GitHubDocumentCrawlPropertiesSchema = type({
  'CrawlRepositoryDocuments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index all files with a repository.'),
  ),
  'CrawlIssue?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index all issues within a repository.'),
  ),
  'CrawlIssueComment?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index all comments on issues.'),
  ),
  'CrawlIssueCommentAttachment?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to include all comment attachments for issues.'),
  ),
  'CrawlPullRequest?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index all pull requests within a repository.'),
  ),
  'CrawlPullRequestComment?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index all comments on pull requests.'),
  ),
  'CrawlPullRequestCommentAttachment?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to include all comment attachments for pull requests.',
    ),
  ),
}).describe(
  'Provides the configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
)

export type GitHubDocumentCrawlProperties = typeof GitHubDocumentCrawlPropertiesSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/^[A-Za-z0-9_.-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RepositoryName = typeof RepositoryNameSchema.infer

export const RepositoryNamesSchema = type(RepositoryNameSchema).array()

export type RepositoryNames = typeof RepositoryNamesSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const GitHubConfigurationSchema = type({
  'SaaSConfiguration?': type(SaaSConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information to connect to GitHub Enterprise Cloud (SaaS).',
    ),
  ),
  'OnPremiseConfiguration?': type(OnPremiseConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information to connect to GitHub Enterprise Server (on premises).',
    ),
  ),
  'Type?': type(TypeSchema).and(
    type('unknown').describe(
      'The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub Enterprise Server (on premises).',
    ),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your GitHub. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>personalToken—The access token created in GitHub. For more information on creating a token in GitHub, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-github.html">Using a GitHub data source</a>.</p> </li> </ul>',
    ),
  ),
  'UseChangeLog?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>TRUE</code> to use the GitHub change log to determine which documents require updating in the index. Depending on the GitHub change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in GitHub.",
    ),
  ),
  'GitHubDocumentCrawlProperties?': type(GitHubDocumentCrawlPropertiesSchema).and(
    type('unknown').describe(
      'Configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
    ),
  ),
  'RepositoryFilter?': type(RepositoryNamesSchema).and(
    type('unknown').describe('A list of names of the specific repositories you want to index.'),
  ),
  'InclusionFolderNamePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain folder names in your GitHub repository or repositories. Folder names that match the patterns are included in the index. Folder names that don't match the patterns are excluded from the index. If a folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
    ),
  ),
  'InclusionFileTypePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain file types in your GitHub repository or repositories. File types that match the patterns are included in the index. File types that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'InclusionFileNamePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain file names in your GitHub repository or repositories. File names that match the patterns are included in the index. File names that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionFolderNamePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain folder names in your GitHub repository or repositories. Folder names that match the patterns are excluded from the index. Folder names that don't match the patterns are included in the index. If a folder matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
    ),
  ),
  'ExclusionFileTypePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain file types in your GitHub repository or repositories. File types that match the patterns are excluded from the index. File types that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionFileNamePatterns?': type(StringListSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain file names in your GitHub repository or repositories. File names that match the patterns are excluded from the index. File names that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information of an Amazon Virtual Private Cloud to connect to your GitHub. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'GitHubRepositoryConfigurationFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map GitHub repository attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubCommitConfigurationFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub commits to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubIssueDocumentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubIssueCommentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubIssueAttachmentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubPullRequestCommentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubPullRequestDocumentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull requests to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
  'GitHubPullRequestDocumentAttachmentConfigurationFieldMappings?': type(
    DataSourceToIndexFieldMappingListSchema,
  ).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
    ),
  ),
}).describe('Provides the configuration information to connect to GitHub as your data source.')

export type GitHubConfiguration = typeof GitHubConfigurationSchema.infer

export const SiteUrlSchema = type('string')
  .and(/^https:\/\/[a-zA-Z0-9_\-\.]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SiteUrl = typeof SiteUrlSchema.infer

export const SiteIdSchema = type('string')
  .and(/^[A-Za-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SiteId = typeof SiteIdSchema.infer

export const AlfrescoEntitySchema = type("'wiki' | 'blog' | 'documentLibrary'")

export type AlfrescoEntity = typeof AlfrescoEntitySchema.infer

export const EntityFilterSchema = type(type(AlfrescoEntitySchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type EntityFilter = typeof EntityFilterSchema.infer

export const AlfrescoConfigurationSchema = type({
  SiteUrl: type(SiteUrlSchema).and(
    type('unknown').describe(
      'The URL of the Alfresco site. For example, <i>https://hostname:8080</i>.',
    ),
  ),
  SiteId: type(SiteIdSchema).and(
    type('unknown').describe('The identifier of the Alfresco site. For example, <i>my-site</i>.'),
  ),
  SecretArn: type(SecretArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Alfresco data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The user name of the Alfresco account.</p> </li> <li> <p>password—The password of the Alfresco account.</p> </li> </ul>',
    ),
  ),
  SslCertificateS3Path: type(S3PathSchema).and(
    type('unknown').describe(
      '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to Alfresco if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
    ),
  ),
  'CrawlSystemFolders?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index shared files.'),
  ),
  'CrawlComments?': type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to index comments of blogs and other content.'),
  ),
  'EntityFilter?': type(EntityFilterSchema).and(
    type('unknown').describe(
      'Specify whether to index document libraries, wikis, or blogs. You can specify one or more of these options.',
    ),
  ),
  'DocumentLibraryFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco document libraries to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
    ),
  ),
  'BlogFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
    ),
  ),
  'WikiFieldMappings?': type(DataSourceToIndexFieldMappingListSchema).and(
    type('unknown').describe(
      'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco wikis to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
    ),
  ),
  'InclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to include certain files in your Alfresco data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'ExclusionPatterns?': type(DataSourceInclusionsExclusionsStringsSchema).and(
    type('unknown').describe(
      "A list of regular expression patterns to exclude certain files in your Alfresco data source. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your Alfresco. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information to connect to Alfresco as your data source.</p> <note> <p>Alfresco data source connector is currently in preview mode. Basic authentication is currently supported. If you would like to use Alfresco connector in production, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> </note>',
)

export type AlfrescoConfiguration = typeof AlfrescoConfigurationSchema.infer

export const TemplateSchema = type({}).describe(
  '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
)

export type Template = typeof TemplateSchema.infer

export const TemplateConfigurationSchema = type({
  'Template?': type(TemplateSchema).and(
    type('unknown').describe(
      '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
    ),
  ),
}).describe('Provides a template for the configuration information to connect to your data source.')

export type TemplateConfiguration = typeof TemplateConfigurationSchema.infer

export const DataSourceConfigurationSchema = type({
  'S3Configuration?': type(S3DataSourceConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to an Amazon S3 bucket as your data source.',
    ),
  ),
  'SharePointConfiguration?': type(SharePointConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
    ),
  ),
  'DatabaseConfiguration?': type(DatabaseConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to a database as your data source.',
    ),
  ),
  'SalesforceConfiguration?': type(SalesforceConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Salesforce as your data source.',
    ),
  ),
  'OneDriveConfiguration?': type(OneDriveConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Microsoft OneDrive as your data source.',
    ),
  ),
  'ServiceNowConfiguration?': type(ServiceNowConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to ServiceNow as your data source.',
    ),
  ),
  'ConfluenceConfiguration?': type(ConfluenceConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Confluence as your data source.',
    ),
  ),
  'GoogleDriveConfiguration?': type(GoogleDriveConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Google Drive as your data source.',
    ),
  ),
  'WebCrawlerConfiguration?': WebCrawlerConfigurationSchema,
  'WorkDocsConfiguration?': type(WorkDocsConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Amazon WorkDocs as your data source.',
    ),
  ),
  'FsxConfiguration?': type(FsxConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Amazon FSx as your data source.',
    ),
  ),
  'SlackConfiguration?': type(SlackConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Slack as your data source.',
    ),
  ),
  'BoxConfiguration?': type(BoxConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Box as your data source.',
    ),
  ),
  'QuipConfiguration?': type(QuipConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Quip as your data source.',
    ),
  ),
  'JiraConfiguration?': type(JiraConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Jira as your data source.',
    ),
  ),
  'GitHubConfiguration?': type(GitHubConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to GitHub as your data source.',
    ),
  ),
  'AlfrescoConfiguration?': type(AlfrescoConfigurationSchema).and(
    type('unknown').describe(
      'Provides the configuration information to connect to Alfresco as your data source.',
    ),
  ),
  'TemplateConfiguration?': type(TemplateConfigurationSchema).and(
    type('unknown').describe(
      'Provides a template for the configuration information to connect to your data source.',
    ),
  ),
}).describe('Provides the configuration information for an Amazon Kendra data source.')

export type DataSourceConfiguration = typeof DataSourceConfigurationSchema.infer

export const ScanScheduleSchema = type('string')

export type ScanSchedule = typeof ScanScheduleSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key for the tag. Keys are not case sensitive and must be unique for the index, FAQ, or data source.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The value associated with the tag. The value may be an empty string but it can't be null.",
    ),
  ),
}).describe(
  'A list of key/value pairs that identify an index, FAQ, or data source. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const LanguageCodeSchema = type('string')
  .and(/[a-zA-Z-]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The code for a language. The default language is English. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
  )

export type LanguageCode = typeof LanguageCodeSchema.infer

export const CreateDataSourceRequestSchema = type({
  Name: type(DataSourceNameSchema).and(
    type('unknown').describe('A name for the data source connector.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index you want to use with the data source connector.',
    ),
  ),
  Type: type(DataSourceTypeSchema).and(
    type('unknown').describe(
      'The type of data source repository. For example, <code>SHAREPOINT</code>.',
    ),
  ),
  'Configuration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe(
      "<p>Configuration information to connect to your data source repository.</p> <p>You can't specify the <code>Configuration</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>Configuration</code> parameter is required for all other data sources.</p>",
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the data source connector.'),
  ),
  'Schedule?': type(ScanScheduleSchema).and(
    type('unknown').describe(
      "<p>Sets the frequency for Amazon Kendra to check the documents in your data source repository and update the index. If you don't set a schedule Amazon Kendra will not periodically update the index. You can call the <code>StartDataSourceSyncJob</code> API to update the index.</p> <p>Specify a <code>cron-</code> format schedule string or an empty string to indicate that the index is updated on demand.</p> <p>You can't specify the <code>Schedule</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p>",
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra.</a>.</p> <p>You can\'t specify the <code>RoleArn</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>RoleArn</code> parameter is required for all other data sources.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify or categorize the data source connector. You can also use tags to help control access to the data source connector. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
    ),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create a data source connector. Multiple calls to the <code>CreateDataSource</code> API with the same client token will create only one data source connector.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This allows you to support a language for all documents when creating the data source connector. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
  'CustomDocumentEnrichmentConfiguration?': type(CustomDocumentEnrichmentConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
})

export type CreateDataSourceRequest = typeof CreateDataSourceRequestSchema.infer

export const CreateExperienceResponseSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
})

export type CreateExperienceResponse = typeof CreateExperienceResponseSchema.infer

export const ExperienceNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ExperienceName = typeof ExperienceNameSchema.infer

export const DataSourceIdListSchema = type(type(DataSourceIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type DataSourceIdList = typeof DataSourceIdListSchema.infer

export const FaqIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FaqId = typeof FaqIdSchema.infer

export const FaqIdsListSchema = type(type(FaqIdSchema).array()).and(type('1 <= unknown[] <= 100'))

export type FaqIdsList = typeof FaqIdsListSchema.infer

export const ContentSourceConfigurationSchema = type({
  'DataSourceIds?': type(DataSourceIdListSchema).and(
    type('unknown').describe(
      'The identifier of the data sources you want to use for your Amazon Kendra experience.',
    ),
  ),
  'FaqIds?': type(FaqIdsListSchema).and(
    type('unknown').describe(
      'The identifier of the FAQs that you want to use for your Amazon Kendra experience.',
    ),
  ),
  'DirectPutContent?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to use documents you indexed directly using the <code>BatchPutDocument</code> API.',
    ),
  ),
}).describe(
  'Provides the configuration information for your content sources, such as data sources, FAQs, and content indexed directly via <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html">BatchPutDocument</a>.',
)

export type ContentSourceConfiguration = typeof ContentSourceConfigurationSchema.infer

export const IdentityAttributeNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type IdentityAttributeName = typeof IdentityAttributeNameSchema.infer

export const UserIdentityConfigurationSchema = type({
  'IdentityAttributeName?': type(IdentityAttributeNameSchema).and(
    type('unknown').describe(
      'The IAM Identity Center field name that contains the identifiers of your users, such as their emails. This is used for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a> and for granting access to your Amazon Kendra experience. You must set up IAM Identity Center with Amazon Kendra. You must include your users and groups in your Access Control List when you ingest documents into your index. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>.',
    ),
  ),
}).describe('Provides the configuration information for the identifiers of your users.')

export type UserIdentityConfiguration = typeof UserIdentityConfigurationSchema.infer

export const ExperienceConfigurationSchema = type({
  'ContentSourceConfiguration?': type(ContentSourceConfigurationSchema).and(
    type('unknown').describe(
      'The identifiers of your data sources and FAQs. Or, you can specify that you want to use documents indexed via the <code>BatchPutDocument</code> API. This is the content you want to use for your Amazon Kendra experience.',
    ),
  ),
  'UserIdentityConfiguration?': type(UserIdentityConfigurationSchema).and(
    type('unknown').describe(
      'The IAM Identity Center field name that contains the identifiers of your users, such as their emails.',
    ),
  ),
}).describe(
  'Provides the configuration information for your Amazon Kendra experience. This includes the data source IDs and/or FAQ IDs, and user or group information to grant access to your Amazon Kendra experience.',
)

export type ExperienceConfiguration = typeof ExperienceConfigurationSchema.infer

export const CreateExperienceRequestSchema = type({
  Name: type(ExperienceNameSchema).and(
    type('unknown').describe('A name for your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access <code>Query</code> API, <code>GetQuerySuggestions</code> API, and other required APIs. The role also must include permission to access IAM Identity Center (successor to Single Sign-On) that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  'Configuration?': type(ExperienceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for your Amazon Kendra experience.'),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create your Amazon Kendra experience. Multiple calls to the <code>CreateExperience</code> API with the same client token creates only one Amazon Kendra experience.',
    ),
  ),
})

export type CreateExperienceRequest = typeof CreateExperienceRequestSchema.infer

export const CreateFaqResponseSchema = type({
  'Id?': type(FaqIdSchema).and(type('unknown').describe('The identifier of the FAQ.')),
})

export type CreateFaqResponse = typeof CreateFaqResponseSchema.infer

export const FaqNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FaqName = typeof FaqNameSchema.infer

export const FaqFileFormatSchema = type("'CSV' | 'CSV_WITH_HEADER' | 'JSON'")

export type FaqFileFormat = typeof FaqFileFormatSchema.infer

export const CreateFaqRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the FAQ.'),
  ),
  Name: type(FaqNameSchema).and(type('unknown').describe('A name for the FAQ.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the FAQ.'),
  ),
  S3Path: type(S3PathSchema).and(type('unknown').describe('The path to the FAQ file in S3.')),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access the S3 bucket that contains the FAQs. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify the FAQ. You can use the tags to identify and organize your resources and to control access to resources.',
    ),
  ),
  'FileFormat?': type(FaqFileFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that includes customs attributes in a header, and a JSON format that includes custom attributes.</p> <p>The format must match the format of the file stored in the S3 bucket identified in the <code>S3Path</code> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-creating-faq.html">Adding questions and answers</a>.</p>',
    ),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create a FAQ. Multiple calls to the <code>CreateFaqRequest</code> API with the same client token will create only one FAQ. ',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This allows you to support a language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
})

export type CreateFaqRequest = typeof CreateFaqRequestSchema.infer

export const FeaturedResultsSetNameSchema = type('string')
  .and(/[a-zA-Z0-9][ a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type FeaturedResultsSetName = typeof FeaturedResultsSetNameSchema.infer

export const FeaturedResultsSetDescriptionSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type FeaturedResultsSetDescription = typeof FeaturedResultsSetDescriptionSchema.infer

export const FeaturedResultsSetStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type FeaturedResultsSetStatus = typeof FeaturedResultsSetStatusSchema.infer

export const QueryTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type QueryText = typeof QueryTextSchema.infer

export const QueryTextListSchema = type(type(QueryTextSchema).array()).and(
  type('0 <= unknown[] <= 49'),
)

export type QueryTextList = typeof QueryTextListSchema.infer

export const FeaturedDocumentSchema = type({
  'Id?': type(DocumentIdSchema).and(
    type('unknown').describe(
      'The identifier of the document to feature in the search results. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
    ),
  ),
}).describe(
  "A featured document. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
)

export type FeaturedDocument = typeof FeaturedDocumentSchema.infer

export const FeaturedDocumentListSchema = type(FeaturedDocumentSchema).array()

export type FeaturedDocumentList = typeof FeaturedDocumentListSchema.infer

export const FeaturedResultsSetSchema = type({
  'FeaturedResultsSetId?': type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe('The identifier of the set of featured results.'),
  ),
  'FeaturedResultsSetName?': type(FeaturedResultsSetNameSchema).and(
    type('unknown').describe('The name for the set of featured results.'),
  ),
  'Description?': type(FeaturedResultsSetDescriptionSchema).and(
    type('unknown').describe('The description for the set of featured results.'),
  ),
  'Status?': type(FeaturedResultsSetStatusSchema).and(
    type('unknown').describe(
      'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'QueryTexts?': type(QueryTextListSchema).and(
    type('unknown').describe(
      "<p>The list of queries for featuring results.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify 'Kendra', queries such as 'How does kendra semantically rank results?' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>",
    ),
  ),
  'FeaturedDocuments?': type(FeaturedDocumentListSchema).and(
    type('unknown').describe(
      '<p>The list of document IDs for the documents you want to feature at the top of the search results page. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.</p> <p>You can add up to four featured documents. You can request to increase this limit by contacting <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify \'Kendra\', queries such as \'How does kendra semantically rank results?\' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>',
    ),
  ),
  'LastUpdatedTimestamp?': type(LongSchema).and(
    type('unknown').describe(
      'The Unix timestamp when the set of featured results was last updated.',
    ),
  ),
  'CreationTimestamp?': type(LongSchema).and(
    type('unknown').describe('The Unix timestamp when the set of featured results was created.'),
  ),
}).describe(
  "A set of featured results that are displayed at the top of your search results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
)

export type FeaturedResultsSet = typeof FeaturedResultsSetSchema.infer

export const CreateFeaturedResultsSetResponseSchema = type({
  'FeaturedResultsSet?': type(FeaturedResultsSetSchema).and(
    type('unknown').describe(
      'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was created, and more.',
    ),
  ),
})

export type CreateFeaturedResultsSetResponse = typeof CreateFeaturedResultsSetResponseSchema.infer

export const CreateFeaturedResultsSetRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index that you want to use for featuring results.',
    ),
  ),
  FeaturedResultsSetName: type(FeaturedResultsSetNameSchema).and(
    type('unknown').describe('A name for the set of featured results.'),
  ),
  'Description?': type(FeaturedResultsSetDescriptionSchema).and(
    type('unknown').describe('A description for the set of featured results.'),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create a set of featured results. Multiple calls to the <code>CreateFeaturedResultsSet</code> API with the same client token will create only one featured results set.',
    ),
  ),
  'Status?': type(FeaturedResultsSetStatusSchema).and(
    type('unknown').describe(
      'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'QueryTexts?': type(QueryTextListSchema).and(
    type('unknown').describe(
      'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
  'FeaturedDocuments?': type(FeaturedDocumentListSchema).and(
    type('unknown').describe(
      'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify or categorize the featured results set. You can also use tags to help control access to the featured results set. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols:_ . : / = + - @.',
    ),
  ),
})

export type CreateFeaturedResultsSetRequest = typeof CreateFeaturedResultsSetRequestSchema.infer

export const FeaturedResultsConflictExceptionSchema = type('unknown')

export type FeaturedResultsConflictException = typeof FeaturedResultsConflictExceptionSchema.infer

export const CreateIndexResponseSchema = type({
  'Id?': type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index. Use this identifier when you query an index, set up a data source, or index a document.',
    ),
  ),
})

export type CreateIndexResponse = typeof CreateIndexResponseSchema.infer

export const IndexNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type IndexName = typeof IndexNameSchema.infer

export const IndexEditionSchema = type("'DEVELOPER_EDITION' | 'ENTERPRISE_EDITION'")

export type IndexEdition = typeof IndexEditionSchema.infer

export const KmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const ServerSideEncryptionConfigurationSchema = type({
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "The identifier of the KMS key. Amazon Kendra doesn't support asymmetric keys.",
    ),
  ),
}).describe(
  "Provides the identifier of the KMS key used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric keys.",
)

export type ServerSideEncryptionConfiguration = typeof ServerSideEncryptionConfigurationSchema.infer

export const KeyLocationSchema = type("'URL' | 'SECRET_MANAGER'")

export type KeyLocation = typeof KeyLocationSchema.infer

export const UserNameAttributeFieldSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UserNameAttributeField = typeof UserNameAttributeFieldSchema.infer

export const GroupAttributeFieldSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type GroupAttributeField = typeof GroupAttributeFieldSchema.infer

export const IssuerSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65 || ctx.mustBe('at most 65 characters'))

export type Issuer = typeof IssuerSchema.infer

export const ClaimRegexSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClaimRegex = typeof ClaimRegexSchema.infer

export const JwtTokenTypeConfigurationSchema = type({
  KeyLocation: type(KeyLocationSchema).and(type('unknown').describe('The location of the key.')),
  'URL?': type(UrlSchema).and(type('unknown').describe('The signing key URL.')),
  'SecretManagerArn?': type(RoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the secret.'),
  ),
  'UserNameAttributeField?': type(UserNameAttributeFieldSchema).and(
    type('unknown').describe('The user name attribute field.'),
  ),
  'GroupAttributeField?': type(GroupAttributeFieldSchema).and(
    type('unknown').describe('The group attribute field.'),
  ),
  'Issuer?': type(IssuerSchema).and(type('unknown').describe('The issuer of the token.')),
  'ClaimRegex?': type(ClaimRegexSchema).and(
    type('unknown').describe('The regular expression that identifies the claim.'),
  ),
}).describe('Provides the configuration information for the JWT token type.')

export type JwtTokenTypeConfiguration = typeof JwtTokenTypeConfigurationSchema.infer

export const JsonTokenTypeConfigurationSchema = type({
  UserNameAttributeField: type(StringSchema).and(
    type('unknown').describe('The user name attribute field.'),
  ),
  GroupAttributeField: type(StringSchema).and(
    type('unknown').describe('The group attribute field.'),
  ),
}).describe('Provides the configuration information for the JSON token type.')

export type JsonTokenTypeConfiguration = typeof JsonTokenTypeConfigurationSchema.infer

export const UserTokenConfigurationSchema = type({
  'JwtTokenTypeConfiguration?': type(JwtTokenTypeConfigurationSchema).and(
    type('unknown').describe('Information about the JWT token type configuration.'),
  ),
  'JsonTokenTypeConfiguration?': type(JsonTokenTypeConfigurationSchema).and(
    type('unknown').describe('Information about the JSON token type configuration.'),
  ),
}).describe('Provides the configuration information for a token.')

export type UserTokenConfiguration = typeof UserTokenConfigurationSchema.infer

export const UserTokenConfigurationListSchema = type(
  type(UserTokenConfigurationSchema).array(),
).and(type('unknown[] <= 1'))

export type UserTokenConfigurationList = typeof UserTokenConfigurationListSchema.infer

export const UserContextPolicySchema = type("'ATTRIBUTE_FILTER' | 'USER_TOKEN'")

export type UserContextPolicy = typeof UserContextPolicySchema.infer

export const UserGroupResolutionModeSchema = type("'AWS_SSO' | 'NONE'")

export type UserGroupResolutionMode = typeof UserGroupResolutionModeSchema.infer

export const UserGroupResolutionConfigurationSchema = type({
  UserGroupResolutionMode: type(UserGroupResolutionModeSchema).and(
    type('unknown').describe(
      'The identity store provider (mode) you want to use to get users and groups. IAM Identity Center (successor to Single Sign-On) is currently the only available mode. Your users and groups must exist in an IAM Identity Center identity source in order to use this mode.',
    ),
  ),
}).describe(
  '<p>Provides the configuration information to get users and groups from an IAM Identity Center (successor to Single Sign-On) identity source. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can also use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_PutPrincipalMapping.html">PutPrincipalMapping</a> API to map users to their groups so that you only need to provide the user ID when you issue the query.</p> <p>To set up an IAM Identity Center identity source in the console to use with Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>. You must also grant the required permissions to use IAM Identity Center with Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-aws-sso">IAM roles for IAM Identity Center</a>.</p> <p>Amazon Kendra currently does not support using <code>UserGroupResolutionConfiguration</code> with an Amazon Web Services organization member account for your IAM Identity Center identify source. You must create your index in the management account for the organization in order to use <code>UserGroupResolutionConfiguration</code>.</p>',
)

export type UserGroupResolutionConfiguration = typeof UserGroupResolutionConfigurationSchema.infer

export const CreateIndexRequestSchema = type({
  Name: type(IndexNameSchema).and(type('unknown').describe('A name for the index.')),
  'Edition?': type(IndexEditionSchema).and(
    type('unknown').describe(
      '<p>The Amazon Kendra edition to use for the index. Choose <code>DEVELOPER_EDITION</code> for indexes intended for development, testing, or proof of concept. Use <code>ENTERPRISE_EDITION</code> for production. Once you set the edition for an index, it can\'t be changed.</p> <p>The <code>Edition</code> parameter is optional. If you don\'t supply a value, the default is <code>ENTERPRISE_EDITION</code>.</p> <p>For more information on quota limits for Enterprise and Developer editions, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access your Amazon CloudWatch logs and metrics. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  'ServerSideEncryptionConfiguration?': type(ServerSideEncryptionConfigurationSchema).and(
    type('unknown').describe(
      "The identifier of the KMS customer managed key (CMK) that's used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric CMKs.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the index.'),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create an index. Multiple calls to the <code>CreateIndex</code> API with the same client token will create only one index.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify or categorize the index. You can also use tags to help control access to the index. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
    ),
  ),
  'UserTokenConfigurations?': type(UserTokenConfigurationListSchema).and(
    type('unknown').describe('The user token configuration.'),
  ),
  'UserContextPolicy?': type(UserContextPolicySchema).and(
    type('unknown').describe(
      '<p>The user context policy.</p> <dl> <dt>ATTRIBUTE_FILTER</dt> <dd> <p>All indexed content is searchable and displayable for all users. If you want to filter search results on user context, you can use the attribute filters of <code>_user_id</code> and <code>_group_ids</code> or you can provide user and group information in <code>UserContext</code>. </p> </dd> <dt>USER_TOKEN</dt> <dd> <p>Enables token-based user access control to filter search results on user context. All documents with no access control and all documents accessible to the user will be searchable and displayable. </p> </dd> </dl>',
    ),
  ),
  'UserGroupResolutionConfiguration?': type(UserGroupResolutionConfigurationSchema).and(
    type('unknown').describe(
      'Gets users and groups from IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
    ),
  ),
})

export type CreateIndexRequest = typeof CreateIndexRequestSchema.infer

export const QuerySuggestionsBlockListIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type QuerySuggestionsBlockListId = typeof QuerySuggestionsBlockListIdSchema.infer

export const CreateQuerySuggestionsBlockListResponseSchema = type({
  'Id?': type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of the block list.'),
  ),
})

export type CreateQuerySuggestionsBlockListResponse =
  typeof CreateQuerySuggestionsBlockListResponseSchema.infer

export const QuerySuggestionsBlockListNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type QuerySuggestionsBlockListName = typeof QuerySuggestionsBlockListNameSchema.infer

export const CreateQuerySuggestionsBlockListRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index you want to create a query suggestions block list for.',
    ),
  ),
  Name: type(QuerySuggestionsBlockListNameSchema).and(
    type('unknown').describe(
      "<p>A name for the block list.</p> <p>For example, the name 'offensive-words', which includes all offensive words that could appear in user queries and need to be blocked from suggestions.</p>",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      '<p>A description for the block list.</p> <p>For example, the description "List of all offensive words that can appear in user queries and need to be blocked from suggestions."</p>',
    ),
  ),
  SourceS3Path: type(S3PathSchema).and(
    type('unknown').describe(
      '<p>The S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
    ),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create a query suggestions block list.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the block list text file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify or categorize the block list. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
    ),
  ),
})

export type CreateQuerySuggestionsBlockListRequest =
  typeof CreateQuerySuggestionsBlockListRequestSchema.infer

export const ThesaurusIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ThesaurusId = typeof ThesaurusIdSchema.infer

export const CreateThesaurusResponseSchema = type({
  'Id?': type(ThesaurusIdSchema).and(type('unknown').describe('The identifier of the thesaurus. ')),
})

export type CreateThesaurusResponse = typeof CreateThesaurusResponseSchema.infer

export const ThesaurusNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ThesaurusName = typeof ThesaurusNameSchema.infer

export const CreateThesaurusRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the thesaurus.'),
  ),
  Name: type(ThesaurusNameSchema).and(type('unknown').describe('A name for the thesaurus.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the thesaurus.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the thesaurus file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that identify or categorize the thesaurus. You can also use tags to help control access to the thesaurus. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
    ),
  ),
  SourceS3Path: type(S3PathSchema).and(
    type('unknown').describe('The path to the thesaurus file in S3.'),
  ),
  'ClientToken?': type(ClientTokenNameSchema).and(
    type('unknown').describe(
      'A token that you provide to identify the request to create a thesaurus. Multiple calls to the <code>CreateThesaurus</code> API with the same client token will create only one thesaurus. ',
    ),
  ),
})

export type CreateThesaurusRequest = typeof CreateThesaurusRequestSchema.infer

export const DeleteAccessControlConfigurationResponseSchema = type({})

export type DeleteAccessControlConfigurationResponse =
  typeof DeleteAccessControlConfigurationResponseSchema.infer

export const DeleteAccessControlConfigurationRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for an access control configuration.'),
  ),
  Id: type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe(
      'The identifier of the access control configuration you want to delete.',
    ),
  ),
})

export type DeleteAccessControlConfigurationRequest =
  typeof DeleteAccessControlConfigurationRequestSchema.infer

export const DeleteDataSourceRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector you want to delete.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
})

export type DeleteDataSourceRequest = typeof DeleteDataSourceRequestSchema.infer

export const DeleteExperienceResponseSchema = type({})

export type DeleteExperienceResponse = typeof DeleteExperienceResponseSchema.infer

export const DeleteExperienceRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience you want to delete.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
})

export type DeleteExperienceRequest = typeof DeleteExperienceRequestSchema.infer

export const DeleteFaqRequestSchema = type({
  Id: type(FaqIdSchema).and(
    type('unknown').describe('The identifier of the FAQ you want to remove.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the FAQ.'),
  ),
})

export type DeleteFaqRequest = typeof DeleteFaqRequestSchema.infer

export const DeleteIndexRequestSchema = type({
  Id: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to delete.'),
  ),
})

export type DeleteIndexRequest = typeof DeleteIndexRequestSchema.infer

export const GroupIdSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GroupId = typeof GroupIdSchema.infer

export const PrincipalOrderingIdSchema = type(
  'number.integer >= 0 & number.integer <= 32535158400000',
)

export type PrincipalOrderingId = typeof PrincipalOrderingIdSchema.infer

export const DeletePrincipalMappingRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to delete a group from.'),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the data source you want to delete a group from.</p> <p>A group can be tied to multiple data sources. You can delete a group from accessing documents in a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. You want to delete "Research" and "Engineering" groups from Salesforce, so that these groups cannot access customer-related documents stored in Salesforce. Only "Sales and Marketing" should access documents in the Salesforce data source.</p>',
    ),
  ),
  GroupId: type(GroupIdSchema).and(
    type('unknown').describe('The identifier of the group you want to delete.'),
  ),
  'OrderingId?': type(PrincipalOrderingIdSchema).and(
    type('unknown').describe(
      "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>DELETE</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>DELETE</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>DELETE</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra. </p>",
    ),
  ),
})

export type DeletePrincipalMappingRequest = typeof DeletePrincipalMappingRequestSchema.infer

export const DeleteQuerySuggestionsBlockListRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the block list.'),
  ),
  Id: type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of the block list you want to delete.'),
  ),
})

export type DeleteQuerySuggestionsBlockListRequest =
  typeof DeleteQuerySuggestionsBlockListRequestSchema.infer

export const DeleteThesaurusRequestSchema = type({
  Id: type(ThesaurusIdSchema).and(
    type('unknown').describe('The identifier of the thesaurus you want to delete.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the thesaurus.'),
  ),
})

export type DeleteThesaurusRequest = typeof DeleteThesaurusRequestSchema.infer

export const DescribeAccessControlConfigurationResponseSchema = type({
  Name: type(AccessControlConfigurationNameSchema).and(
    type('unknown').describe('The name for the access control configuration.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the access control configuration.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message containing details if there are issues processing the access control configuration.',
    ),
  ),
  'AccessControlList?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    ),
  ),
  'HierarchicalAccessControlList?': type(HierarchicalPrincipalListSchema).and(
    type('unknown').describe(
      'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
    ),
  ),
})

export type DescribeAccessControlConfigurationResponse =
  typeof DescribeAccessControlConfigurationResponseSchema.infer

export const DescribeAccessControlConfigurationRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for an access control configuration.'),
  ),
  Id: type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe(
      'The identifier of the access control configuration you want to get information on.',
    ),
  ),
})

export type DescribeAccessControlConfigurationRequest =
  typeof DescribeAccessControlConfigurationRequestSchema.infer

export const DataSourceStatusSchema = type(
  "'CREATING' | 'DELETING' | 'FAILED' | 'UPDATING' | 'ACTIVE'",
)

export type DataSourceStatus = typeof DataSourceStatusSchema.infer

export const DescribeDataSourceResponseSchema = type({
  'Id?': type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector.'),
  ),
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
  'Name?': type(DataSourceNameSchema).and(
    type('unknown').describe('The name for the data source connector.'),
  ),
  'Type?': type(DataSourceTypeSchema).and(
    type('unknown').describe('The type of the data source. For example, <code>SHAREPOINT</code>.'),
  ),
  'Configuration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration details for the data source connector. This shows how the data source is configured. The configuration options for a data source depend on the data source provider.',
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the data source connector was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the data source connector was last updated.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the data source connector.'),
  ),
  'Status?': type(DataSourceStatusSchema).and(
    type('unknown').describe(
      'The current status of the data source connector. When the status is <code>ACTIVE</code> the data source is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that the data source failed.',
    ),
  ),
  'Schedule?': type(ScanScheduleSchema).and(
    type('unknown').describe('The schedule for Amazon Kendra to update the index.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role with permission to access the data source and required resources.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the data source to fail.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
  'CustomDocumentEnrichmentConfiguration?': type(CustomDocumentEnrichmentConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information for altering document metadata and content during the document ingestion process when you describe a data source.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
})

export type DescribeDataSourceResponse = typeof DescribeDataSourceResponseSchema.infer

export const DescribeDataSourceRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
})

export type DescribeDataSourceRequest = typeof DescribeDataSourceRequestSchema.infer

export const EndpointTypeSchema = type("'HOME'")

export type EndpointType = typeof EndpointTypeSchema.infer

export const EndpointSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const ExperienceEndpointSchema = type({
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      'The type of endpoint for your Amazon Kendra experience. The type currently available is <code>HOME</code>, which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.',
    ),
  ),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe('The endpoint of your Amazon Kendra experience.'),
  ),
}).describe(
  'Provides the configuration information for the endpoint for your Amazon Kendra experience.',
)

export type ExperienceEndpoint = typeof ExperienceEndpointSchema.infer

export const ExperienceEndpointsSchema = type(type(ExperienceEndpointSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type ExperienceEndpoints = typeof ExperienceEndpointsSchema.infer

export const ExperienceStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING' | 'FAILED'")

export type ExperienceStatus = typeof ExperienceStatusSchema.infer

export const DescribeExperienceResponseSchema = type({
  'Id?': type(ExperienceIdSchema).and(
    type('unknown').describe('Shows the identifier of your Amazon Kendra experience.'),
  ),
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe(
      'Shows the identifier of the index for your Amazon Kendra experience.',
    ),
  ),
  'Name?': type(ExperienceNameSchema).and(
    type('unknown').describe('Shows the name of your Amazon Kendra experience.'),
  ),
  'Endpoints?': type(ExperienceEndpointsSchema).and(
    type('unknown').describe(
      'Shows the endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
    ),
  ),
  'Configuration?': type(ExperienceConfigurationSchema).and(
    type('unknown').describe(
      'Shows the configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when your Amazon Kendra experience was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when your Amazon Kendra experience was last updated.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Shows the description for your Amazon Kendra experience.'),
  ),
  'Status?': type(ExperienceStatusSchema).and(
    type('unknown').describe(
      'The current processing status of your Amazon Kendra experience. When the status is <code>ACTIVE</code>, your Amazon Kendra experience is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that this failed.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Shows the Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The reason your Amazon Kendra experience could not properly process.',
    ),
  ),
})

export type DescribeExperienceResponse = typeof DescribeExperienceResponseSchema.infer

export const DescribeExperienceRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe(
      'The identifier of your Amazon Kendra experience you want to get information on.',
    ),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
})

export type DescribeExperienceRequest = typeof DescribeExperienceRequestSchema.infer

export const FaqStatusSchema = type("'CREATING' | 'UPDATING' | 'ACTIVE' | 'DELETING' | 'FAILED'")

export type FaqStatus = typeof FaqStatusSchema.infer

export const DescribeFaqResponseSchema = type({
  'Id?': type(FaqIdSchema).and(type('unknown').describe('The identifier of the FAQ.')),
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the FAQ.'),
  ),
  'Name?': type(FaqNameSchema).and(
    type('unknown').describe('The name that you gave the FAQ when it was created.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the FAQ that you provided when it was created.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the FAQ was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the FAQ was last updated.'),
  ),
  'S3Path?': S3PathSchema,
  'Status?': type(FaqStatusSchema).and(
    type('unknown').describe(
      'The status of the FAQ. It is ready to use when the status is <code>ACTIVE</code>.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that provides access to the S3 bucket containing the input files for the FAQ.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'If the <code>Status</code> field is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason why the FAQ failed.',
    ),
  ),
  'FileFormat?': type(FaqFileFormatSchema).and(
    type('unknown').describe('The file format used by the input files for the FAQ.'),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This shows a supported language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
})

export type DescribeFaqResponse = typeof DescribeFaqResponseSchema.infer

export const DescribeFaqRequestSchema = type({
  Id: type(FaqIdSchema).and(
    type('unknown').describe('The identifier of the FAQ you want to get information on.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the FAQ.'),
  ),
})

export type DescribeFaqRequest = typeof DescribeFaqRequestSchema.infer

export const FeaturedDocumentWithMetadataSchema = type({
  'Id?': type(DocumentIdSchema).and(
    type('unknown').describe(
      'The identifier of the featured document with its metadata. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
    ),
  ),
  'Title?': type(StringSchema).and(
    type('unknown').describe('The main title of the featured document.'),
  ),
  'URI?': type(UrlSchema).and(
    type('unknown').describe('The source URI location of the featured document.'),
  ),
}).describe(
  "A featured document with its metadata information. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
)

export type FeaturedDocumentWithMetadata = typeof FeaturedDocumentWithMetadataSchema.infer

export const FeaturedDocumentWithMetadataListSchema = type(
  FeaturedDocumentWithMetadataSchema,
).array()

export type FeaturedDocumentWithMetadataList = typeof FeaturedDocumentWithMetadataListSchema.infer

export const FeaturedDocumentMissingSchema = type({
  'Id?': type(DocumentIdSchema).and(
    type('unknown').describe(
      "The identifier of the document that doesn't exist but you have specified as a featured document.",
    ),
  ),
}).describe(
  'A document ID doesn\'t exist but you have specified as a featured document. Amazon Kendra cannot feature the document if it doesn\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
)

export type FeaturedDocumentMissing = typeof FeaturedDocumentMissingSchema.infer

export const FeaturedDocumentMissingListSchema = type(FeaturedDocumentMissingSchema).array()

export type FeaturedDocumentMissingList = typeof FeaturedDocumentMissingListSchema.infer

export const DescribeFeaturedResultsSetResponseSchema = type({
  'FeaturedResultsSetId?': type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe('The identifier of the set of featured results.'),
  ),
  'FeaturedResultsSetName?': type(FeaturedResultsSetNameSchema).and(
    type('unknown').describe('The name for the set of featured results.'),
  ),
  'Description?': type(FeaturedResultsSetDescriptionSchema).and(
    type('unknown').describe('The description for the set of featured results.'),
  ),
  'Status?': type(FeaturedResultsSetStatusSchema).and(
    type('unknown').describe(
      'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'QueryTexts?': type(QueryTextListSchema).and(
    type('unknown').describe(
      'The list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
  'FeaturedDocumentsWithMetadata?': type(FeaturedDocumentWithMetadataListSchema).and(
    type('unknown').describe(
      'The list of document IDs for the documents you want to feature with their metadata information. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
  'FeaturedDocumentsMissing?': type(FeaturedDocumentMissingListSchema).and(
    type('unknown').describe(
      'The list of document IDs that don\'t exist but you have specified as featured documents. Amazon Kendra cannot feature these documents if they don\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
    ),
  ),
  'LastUpdatedTimestamp?': type(LongSchema).and(
    type('unknown').describe('The timestamp when the set of featured results was last updated.'),
  ),
  'CreationTimestamp?': type(LongSchema).and(
    type('unknown').describe(
      'The Unix timestamp when the set of the featured results was created.',
    ),
  ),
})

export type DescribeFeaturedResultsSetResponse =
  typeof DescribeFeaturedResultsSetResponseSchema.infer

export const DescribeFeaturedResultsSetRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used for featuring results.'),
  ),
  FeaturedResultsSetId: type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe(
      'The identifier of the set of featured results that you want to get information on.',
    ),
  ),
})

export type DescribeFeaturedResultsSetRequest = typeof DescribeFeaturedResultsSetRequestSchema.infer

export const IndexStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'FAILED' | 'UPDATING' | 'SYSTEM_UPDATING'",
)

export type IndexStatus = typeof IndexStatusSchema.infer

export const DocumentMetadataConfigurationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type DocumentMetadataConfigurationName = typeof DocumentMetadataConfigurationNameSchema.infer

export const DocumentAttributeValueTypeSchema = type(
  "'STRING_VALUE' | 'STRING_LIST_VALUE' | 'LONG_VALUE' | 'DATE_VALUE'",
)

export type DocumentAttributeValueType = typeof DocumentAttributeValueTypeSchema.infer

export const DocumentMetadataBooleanSchema = type('boolean')

export type DocumentMetadataBoolean = typeof DocumentMetadataBooleanSchema.infer

export const ImportanceSchema = type('number.integer >= 1 & number.integer <= 10')

export type Importance = typeof ImportanceSchema.infer

export const DurationSchema = type('string')
  .and(/[0-9]+[s]/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type Duration = typeof DurationSchema.infer

export const OrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type Order = typeof OrderSchema.infer

export const ValueImportanceMapSchema = type({ '[string]': ImportanceSchema })

export type ValueImportanceMap = typeof ValueImportanceMapSchema.infer

export const RelevanceSchema = type({
  'Freshness?': type(DocumentMetadataBooleanSchema).and(
    type('unknown').describe(
      'Indicates that this field determines how "fresh" a document is. For example, if document 1 was created on November 5, and document 2 was created on October 31, document 1 is "fresher" than document 2. You can only set the <code>Freshness</code> field on one <code>DATE</code> type field. Only applies to <code>DATE</code> fields.',
    ),
  ),
  'Importance?': type(ImportanceSchema).and(
    type('unknown').describe(
      'The relative importance of the field in the search. Larger numbers provide more of a boost than smaller numbers.',
    ),
  ),
  'Duration?': type(DurationSchema).and(
    type('unknown').describe(
      '<p>Specifies the time period that the boost applies to. For example, to make the boost apply to documents with the field value within the last month, you would use "2628000s". Once the field value is beyond the specified range, the effect of the boost drops off. The higher the importance, the faster the effect drops off. If you don\'t specify a value, the default is 3 months. The value of the field is a numeric string followed by the character "s", for example "86400s" for one day, or "604800s" for one week. </p> <p>Only applies to <code>DATE</code> fields.</p>',
    ),
  ),
  'RankOrder?': type(OrderSchema).and(
    type('unknown').describe(
      '<p>Determines how values should be interpreted.</p> <p>When the <code>RankOrder</code> field is <code>ASCENDING</code>, higher numbers are better. For example, a document with a rating score of 10 is higher ranking than a document with a rating score of 1.</p> <p>When the <code>RankOrder</code> field is <code>DESCENDING</code>, lower numbers are better. For example, in a task tracking application, a priority 1 task is more important than a priority 5 task.</p> <p>Only applies to <code>LONG</code> and <code>DOUBLE</code> fields.</p>',
    ),
  ),
  'ValueImportanceMap?': type(ValueImportanceMapSchema).and(
    type('unknown').describe(
      '<p>A list of values that should be given a different boost when they appear in the result list. For example, if you are boosting a field called "department," query terms that match the department field are boosted in the result. However, you can add entries from the department field to boost documents with those values higher. </p> <p>For example, you can add entries to the map with names of departments. If you add "HR",5 and "Legal",3 those departments are given special attention when they appear in the metadata of a document. When those terms appear they are given the specified importance instead of the regular importance for the boost.</p>',
    ),
  ),
}).describe(
  'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
)

export type Relevance = typeof RelevanceSchema.infer

export const SearchSchema = type({
  'Facetable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that the field can be used to create search facets, a count of results for each value in the field. The default is <code>false</code> .',
    ),
  ),
  'Searchable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the field is used in the search. If the <code>Searchable</code> field is <code>true</code>, you can use relevance tuning to manually tune how Amazon Kendra weights the field in the search. The default is <code>true</code> for string fields and <code>false</code> for number and date fields.',
    ),
  ),
  'Displayable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the field is returned in the query response. The default is <code>true</code>.',
    ),
  ),
  'Sortable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the field can be used to sort the results of a query. If you specify sorting on a field that does not have <code>Sortable</code> set to <code>true</code>, Amazon Kendra returns an exception. The default is <code>false</code>.',
    ),
  ),
}).describe('Provides information about how a custom index field is used during a search.')

export type Search = typeof SearchSchema.infer

export const DocumentMetadataConfigurationSchema = type({
  Name: type(DocumentMetadataConfigurationNameSchema).and(
    type('unknown').describe('The name of the index field.'),
  ),
  Type: type(DocumentAttributeValueTypeSchema).and(
    type('unknown').describe('The data type of the index field. '),
  ),
  'Relevance?': type(RelevanceSchema).and(
    type('unknown').describe(
      'Provides tuning parameters to determine how the field affects the search results.',
    ),
  ),
  'Search?': type(SearchSchema).and(
    type('unknown').describe('Provides information about how the field is used during a search.'),
  ),
}).describe(
  'Specifies the properties, such as relevance tuning and searchability, of an index field.',
)

export type DocumentMetadataConfiguration = typeof DocumentMetadataConfigurationSchema.infer

export const DocumentMetadataConfigurationListSchema = type(
  type(DocumentMetadataConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 500'))

export type DocumentMetadataConfigurationList = typeof DocumentMetadataConfigurationListSchema.infer

export const IndexedQuestionAnswersCountSchema = type('number.integer >= 0')

export type IndexedQuestionAnswersCount = typeof IndexedQuestionAnswersCountSchema.infer

export const FaqStatisticsSchema = type({
  IndexedQuestionAnswersCount: type(IndexedQuestionAnswersCountSchema).and(
    type('unknown').describe(
      'The total number of FAQ questions and answers contained in the index.',
    ),
  ),
}).describe(
  'Provides statistical information about the FAQ questions and answers contained in an index.',
)

export type FaqStatistics = typeof FaqStatisticsSchema.infer

export const IndexedTextDocumentsCountSchema = type('number.integer >= 0')

export type IndexedTextDocumentsCount = typeof IndexedTextDocumentsCountSchema.infer

export const IndexedTextBytesSchema = type('number.integer >= 0')

export type IndexedTextBytes = typeof IndexedTextBytesSchema.infer

export const TextDocumentStatisticsSchema = type({
  IndexedTextDocumentsCount: type(IndexedTextDocumentsCountSchema).and(
    type('unknown').describe('The number of text documents indexed.'),
  ),
  IndexedTextBytes: type(IndexedTextBytesSchema).and(
    type('unknown').describe('The total size, in bytes, of the indexed documents.'),
  ),
}).describe('Provides information about text documents indexed in an index.')

export type TextDocumentStatistics = typeof TextDocumentStatisticsSchema.infer

export const IndexStatisticsSchema = type({
  FaqStatistics: type(FaqStatisticsSchema).and(
    type('unknown').describe('The number of question and answer topics in the index.'),
  ),
  TextDocumentStatistics: type(TextDocumentStatisticsSchema).and(
    type('unknown').describe('The number of text documents indexed.'),
  ),
}).describe(
  'Provides information about the number of documents and the number of questions and answers in an index.',
)

export type IndexStatistics = typeof IndexStatisticsSchema.infer

export const StorageCapacityUnitSchema = type('number.integer >= 0')

export type StorageCapacityUnit = typeof StorageCapacityUnitSchema.infer

export const QueryCapacityUnitSchema = type('number.integer >= 0')

export type QueryCapacityUnit = typeof QueryCapacityUnitSchema.infer

export const CapacityUnitsConfigurationSchema = type({
  StorageCapacityUnits: type(StorageCapacityUnitSchema).and(
    type('unknown').describe(
      'The amount of extra storage capacity for an index. A single capacity unit provides 30 GB of storage space or 100,000 documents, whichever is reached first. You can add up to 100 extra capacity units.',
    ),
  ),
  QueryCapacityUnits: type(QueryCapacityUnitSchema).and(
    type('unknown').describe(
      '<p>The amount of extra query capacity for an index and <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_GetQuerySuggestions.html">GetQuerySuggestions</a> capacity.</p> <p>A single extra capacity unit for an index provides 0.1 queries per second or approximately 8,000 queries per day. You can add up to 100 extra capacity units.</p> <p> <code>GetQuerySuggestions</code> capacity is five times the provisioned query capacity for an index, or the base capacity of 2.5 calls per second, whichever is higher. For example, the base capacity for an index is 0.1 queries per second, and <code>GetQuerySuggestions</code> capacity has a base of 2.5 calls per second. If you add another 0.1 queries per second to total 0.2 queries per second for an index, the <code>GetQuerySuggestions</code> capacity is 2.5 calls per second (higher than five times 0.2 queries per second).</p>',
    ),
  ),
}).describe(
  'Specifies additional capacity units configured for your Enterprise Edition index. You can add and remove capacity units to fit your usage requirements.',
)

export type CapacityUnitsConfiguration = typeof CapacityUnitsConfigurationSchema.infer

export const DescribeIndexResponseSchema = type({
  'Name?': type(IndexNameSchema).and(type('unknown').describe('The name of the index.')),
  'Id?': type(IndexIdSchema).and(type('unknown').describe('The identifier of the index.')),
  'Edition?': type(IndexEditionSchema).and(
    type('unknown').describe(
      'The Amazon Kendra edition used for the index. You decide the edition when you create the index.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that gives Amazon Kendra permission to write to your Amazon Cloudwatch logs.',
    ),
  ),
  'ServerSideEncryptionConfiguration?': type(ServerSideEncryptionConfigurationSchema).and(
    type('unknown').describe(
      "The identifier of the KMScustomer master key (CMK) that is used to encrypt your data. Amazon Kendra doesn't support asymmetric CMKs.",
    ),
  ),
  'Status?': type(IndexStatusSchema).and(
    type('unknown').describe(
      'The current status of the index. When the value is <code>ACTIVE</code>, the index is ready for use. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the index.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the index was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix when the index was last updated.'),
  ),
  'DocumentMetadataConfigurations?': type(DocumentMetadataConfigurationListSchema).and(
    type('unknown').describe(
      'Configuration information for document metadata or fields. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
    ),
  ),
  'IndexStatistics?': type(IndexStatisticsSchema).and(
    type('unknown').describe(
      'Provides information about the number of FAQ questions and answers and the number of text documents indexed.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
    ),
  ),
  'CapacityUnits?': type(CapacityUnitsConfigurationSchema).and(
    type('unknown').describe(
      'For Enterprise Edition indexes, you can choose to use additional capacity to meet the needs of your application. This contains the capacity units used for the index. A query or document storage capacity of zero indicates that the index is using the default capacity. For more information on the default capacity for an index and adjusting this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/adjusting-capacity.html">Adjusting capacity</a>.',
    ),
  ),
  'UserTokenConfigurations?': type(UserTokenConfigurationListSchema).and(
    type('unknown').describe('The user token configuration for the Amazon Kendra index.'),
  ),
  'UserContextPolicy?': type(UserContextPolicySchema).and(
    type('unknown').describe('The user context policy for the Amazon Kendra index.'),
  ),
  'UserGroupResolutionConfiguration?': type(UserGroupResolutionConfigurationSchema).and(
    type('unknown').describe(
      'Whether you have enabled the configuration for fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source.',
    ),
  ),
})

export type DescribeIndexResponse = typeof DescribeIndexResponseSchema.infer

export const DescribeIndexRequestSchema = type({
  Id: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to get information on.'),
  ),
})

export type DescribeIndexRequest = typeof DescribeIndexRequestSchema.infer

export const PrincipalMappingStatusSchema = type(
  "'FAILED' | 'SUCCEEDED' | 'PROCESSING' | 'DELETING' | 'DELETED'",
)

export type PrincipalMappingStatus = typeof PrincipalMappingStatusSchema.infer

export const FailureReasonSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FailureReason = typeof FailureReasonSchema.infer

export const GroupOrderingIdSummarySchema = type({
  'Status?': type(PrincipalMappingStatusSchema).and(
    type('unknown').describe(
      'The current processing status of actions for mapping users to their groups. The status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.',
    ),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when an action was last updated. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
    ),
  ),
  'ReceivedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when an action was received by Amazon Kendra. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
    ),
  ),
  'OrderingId?': type(PrincipalOrderingIdSchema).and(
    type('unknown').describe(
      'The order in which actions should complete processing. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
    ),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason an action could not be processed. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
    ),
  ),
}).describe(
  'Summary information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
)

export type GroupOrderingIdSummary = typeof GroupOrderingIdSummarySchema.infer

export const GroupOrderingIdSummariesSchema = type(type(GroupOrderingIdSummarySchema).array()).and(
  type('unknown[] <= 10'),
)

export type GroupOrderingIdSummaries = typeof GroupOrderingIdSummariesSchema.infer

export const DescribePrincipalMappingResponseSchema = type({
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe(
      'Shows the identifier of the index to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      'Shows the identifier of the data source to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  'GroupId?': type(GroupIdSchema).and(
    type('unknown').describe(
      'Shows the identifier of the group to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  'GroupOrderingIdSummaries?': type(GroupOrderingIdSummariesSchema).and(
    type('unknown').describe(
      '<p>Shows the following information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups:</p> <ul> <li> <p>Status—the status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.</p> </li> <li> <p>Last updated—the last date-time an action was updated.</p> </li> <li> <p>Received—the last date-time an action was received or submitted.</p> </li> <li> <p>Ordering ID—the latest action that should process and apply after other actions.</p> </li> <li> <p>Failure reason—the reason an action could not be processed.</p> </li> </ul>',
    ),
  ),
})

export type DescribePrincipalMappingResponse = typeof DescribePrincipalMappingResponseSchema.infer

export const DescribePrincipalMappingRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      'The identifier of the data source to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  GroupId: type(GroupIdSchema).and(
    type('unknown').describe(
      'The identifier of the group required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
})

export type DescribePrincipalMappingRequest = typeof DescribePrincipalMappingRequestSchema.infer

export const QuerySuggestionsBlockListStatusSchema = type(
  "'ACTIVE' | 'CREATING' | 'DELETING' | 'UPDATING' | 'ACTIVE_BUT_UPDATE_FAILED' | 'FAILED'",
)

export type QuerySuggestionsBlockListStatus = typeof QuerySuggestionsBlockListStatusSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DescribeQuerySuggestionsBlockListResponseSchema = type({
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the block list.'),
  ),
  'Id?': type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of the block list.'),
  ),
  'Name?': type(QuerySuggestionsBlockListNameSchema).and(
    type('unknown').describe('The name of the block list.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the block list.'),
  ),
  'Status?': type(QuerySuggestionsBlockListStatusSchema).and(
    type('unknown').describe(
      'The current status of the block list. When the value is <code>ACTIVE</code>, the block list is ready for use.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message containing details if there are issues processing the block list.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when a block list for query suggestions was created.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when a block list for query suggestions was last updated.',
    ),
  ),
  'SourceS3Path?': type(S3PathSchema).and(
    type('unknown').describe(
      '<p>Shows the current S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
    ),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The current number of valid, non-empty words or phrases in the block list text file.',
    ),
  ),
  'FileSizeBytes?': type(LongSchema).and(
    type('unknown').describe('The current size of the block list text file in S3.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The IAM (Identity and Access Management) role used by Amazon Kendra to access the block list text file in S3.</p> <p>The role needs S3 read permissions to your file in S3 and needs to give STS (Security Token Service) assume role permissions to Amazon Kendra.</p>',
    ),
  ),
})

export type DescribeQuerySuggestionsBlockListResponse =
  typeof DescribeQuerySuggestionsBlockListResponseSchema.infer

export const DescribeQuerySuggestionsBlockListRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the block list.'),
  ),
  Id: type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of the block list you want to get information on.'),
  ),
})

export type DescribeQuerySuggestionsBlockListRequest =
  typeof DescribeQuerySuggestionsBlockListRequestSchema.infer

export const ModeSchema = type("'ENABLED' | 'LEARN_ONLY'")

export type Mode = typeof ModeSchema.infer

export const QuerySuggestionsStatusSchema = type("'ACTIVE' | 'UPDATING'")

export type QuerySuggestionsStatus = typeof QuerySuggestionsStatusSchema.infer

export const ObjectBooleanSchema = type('boolean')

export type ObjectBoolean = typeof ObjectBooleanSchema.infer

export const MinimumNumberOfQueryingUsersSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
)

export type MinimumNumberOfQueryingUsers = typeof MinimumNumberOfQueryingUsersSchema.infer

export const MinimumQueryCountSchema = type('number.integer >= 1 & number.integer <= 10000')

export type MinimumQueryCount = typeof MinimumQueryCountSchema.infer

export const DescribeQuerySuggestionsConfigResponseSchema = type({
  'Mode?': type(ModeSchema).and(
    type('unknown').describe(
      '<p>Whether query suggestions are currently in <code>ENABLED</code> mode or <code>LEARN_ONLY</code> mode.</p> <p>By default, Amazon Kendra enables query suggestions.<code>LEARN_ONLY</code> turns off query suggestions for your users. You can change the mode using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateQuerySuggestionsConfig.html">UpdateQuerySuggestionsConfig</a> API.</p>',
    ),
  ),
  'Status?': type(QuerySuggestionsStatusSchema).and(
    type('unknown').describe(
      '<p>Whether the status of query suggestions settings is currently <code>ACTIVE</code> or <code>UPDATING</code>.</p> <p>Active means the current settings apply and Updating means your changed settings are in the process of applying.</p>',
    ),
  ),
  'QueryLogLookBackWindowInDays?': type(IntegerSchema).and(
    type('unknown').describe(
      'How recent your queries are in your query log time window (in days).',
    ),
  ),
  'IncludeQueriesWithoutUserInformation?': type(ObjectBooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> to use all queries, otherwise use only queries that include user information to generate the query suggestions.',
    ),
  ),
  'MinimumNumberOfQueryingUsers?': type(MinimumNumberOfQueryingUsersSchema).and(
    type('unknown').describe(
      'The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.',
    ),
  ),
  'MinimumQueryCount?': type(MinimumQueryCountSchema).and(
    type('unknown').describe(
      'The minimum number of times a query must be searched in order for the query to be eligible to suggest to your users.',
    ),
  ),
  'LastSuggestionsBuildTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix timestamp when query suggestions for an index was last updated.',
    ),
  ),
  'LastClearTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The Unix timestamp when query suggestions for an index was last cleared.</p> <p>After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. Amazon Kendra only considers re-occurences of a query from the time you cleared suggestions. </p>',
    ),
  ),
  'TotalSuggestionsCount?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The current total count of query suggestions for an index.</p> <p>This count can change when you update your query suggestions settings, if you filter out certain queries from suggestions using a block list, and as the query log accumulates more queries for Amazon Kendra to learn from.</p>',
    ),
  ),
})

export type DescribeQuerySuggestionsConfigResponse =
  typeof DescribeQuerySuggestionsConfigResponseSchema.infer

export const DescribeQuerySuggestionsConfigRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index with query suggestions that you want to get information on.',
    ),
  ),
})

export type DescribeQuerySuggestionsConfigRequest =
  typeof DescribeQuerySuggestionsConfigRequestSchema.infer

export const ThesaurusStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING' | 'ACTIVE_BUT_UPDATE_FAILED' | 'FAILED'",
)

export type ThesaurusStatus = typeof ThesaurusStatusSchema.infer

export const DescribeThesaurusResponseSchema = type({
  'Id?': type(ThesaurusIdSchema).and(type('unknown').describe('The identifier of the thesaurus.')),
  'IndexId?': type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the thesaurus.'),
  ),
  'Name?': type(ThesaurusNameSchema).and(type('unknown').describe('The thesaurus name.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The thesaurus description.'),
  ),
  'Status?': type(ThesaurusStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the thesaurus. When the value is <code>ACTIVE</code>, queries are able to use the thesaurus. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. </p> <p>If the status is <code>ACTIVE_BUT_UPDATE_FAILED</code>, it means that Amazon Kendra could not ingest the new thesaurus file. The old thesaurus file is still active. </p>',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the thesaurus was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the thesaurus was last updated.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>. ',
    ),
  ),
  'SourceS3Path?': S3PathSchema,
  'FileSizeBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the thesaurus file in bytes.'),
  ),
  'TermCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of unique terms in the thesaurus file. For example, the synonyms <code>a,b,c</code> and <code>a=&gt;d</code>, the term count would be 4. ',
    ),
  ),
  'SynonymRuleCount?': type(LongSchema).and(
    type('unknown').describe('The number of synonym rules in the thesaurus file.'),
  ),
})

export type DescribeThesaurusResponse = typeof DescribeThesaurusResponseSchema.infer

export const DescribeThesaurusRequestSchema = type({
  Id: type(ThesaurusIdSchema).and(
    type('unknown').describe('The identifier of the thesaurus you want to get information on.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the thesaurus.'),
  ),
})

export type DescribeThesaurusRequest = typeof DescribeThesaurusRequestSchema.infer

export const DisassociateEntitiesFromExperienceResponseSchema = type({
  'FailedEntityList?': type(FailedEntityListSchema).and(
    type('unknown').describe(
      'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
    ),
  ),
})

export type DisassociateEntitiesFromExperienceResponse =
  typeof DisassociateEntitiesFromExperienceResponseSchema.infer

export const DisassociateEntityListSchema = type(type(EntityConfigurationSchema).array()).and(
  type('1 <= unknown[] <= 40'),
)

export type DisassociateEntityList = typeof DisassociateEntityListSchema.infer

export const DisassociateEntitiesFromExperienceRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  EntityList: type(DisassociateEntityListSchema).and(
    type('unknown').describe('Lists users or groups in your IAM Identity Center identity source.'),
  ),
})

export type DisassociateEntitiesFromExperienceRequest =
  typeof DisassociateEntitiesFromExperienceRequestSchema.infer

export const DisassociatePersonasFromEntitiesResponseSchema = type({
  'FailedEntityList?': type(FailedEntityListSchema).and(
    type('unknown').describe(
      'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
    ),
  ),
})

export type DisassociatePersonasFromEntitiesResponse =
  typeof DisassociatePersonasFromEntitiesResponseSchema.infer

export const EntityIdsListSchema = type(type(EntityIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type EntityIdsList = typeof EntityIdsListSchema.infer

export const DisassociatePersonasFromEntitiesRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  EntityIds: type(EntityIdsListSchema).and(
    type('unknown').describe(
      'The identifiers of users or groups in your IAM Identity Center identity source. For example, user IDs could be user emails.',
    ),
  ),
})

export type DisassociatePersonasFromEntitiesRequest =
  typeof DisassociatePersonasFromEntitiesRequestSchema.infer

export const QuerySuggestionsIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type QuerySuggestionsId = typeof QuerySuggestionsIdSchema.infer

export const ResultIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 73 || ctx.mustBe('at most 73 characters'))

export type ResultId = typeof ResultIdSchema.infer

export const SuggestionHighlightSchema = type({
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string where the highlight starts.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string where the highlight ends.',
    ),
  ),
}).describe('The text highlights for a single query suggestion.')

export type SuggestionHighlight = typeof SuggestionHighlightSchema.infer

export const SuggestionHighlightListSchema = type(SuggestionHighlightSchema).array()

export type SuggestionHighlightList = typeof SuggestionHighlightListSchema.infer

export const SuggestionTextWithHighlightsSchema = type({
  'Text?': type(StringSchema).and(
    type('unknown').describe('The query suggestion text to display to the user.'),
  ),
  'Highlights?': type(SuggestionHighlightListSchema).and(
    type('unknown').describe(
      'The beginning and end of the query suggestion text that should be highlighted.',
    ),
  ),
}).describe('Provides text and information about where to highlight the query suggestion text.')

export type SuggestionTextWithHighlights = typeof SuggestionTextWithHighlightsSchema.infer

export const SuggestionValueSchema = type({
  'Text?': type(SuggestionTextWithHighlightsSchema).and(
    type('unknown').describe(
      'The <code>SuggestionTextWithHighlights</code> structure that contains the query suggestion text and highlights.',
    ),
  ),
}).describe('The <code>SuggestionTextWithHighlights</code> structure information.')

export type SuggestionValue = typeof SuggestionValueSchema.infer

export const SuggestionSchema = type({
  'Id?': type(ResultIdSchema).and(
    type('unknown').describe(
      'The UUID (universally unique identifier) of a single query suggestion.',
    ),
  ),
  'Value?': type(SuggestionValueSchema).and(
    type('unknown').describe(
      '<p>The value for the UUID (universally unique identifier) of a single query suggestion.</p> <p>The value is the text string of a suggestion.</p>',
    ),
  ),
}).describe('A single query suggestion.')

export type Suggestion = typeof SuggestionSchema.infer

export const SuggestionListSchema = type(SuggestionSchema).array()

export type SuggestionList = typeof SuggestionListSchema.infer

export const GetQuerySuggestionsResponseSchema = type({
  'QuerySuggestionsId?': type(QuerySuggestionsIdSchema).and(
    type('unknown').describe('The identifier for a list of query suggestions for an index.'),
  ),
  'Suggestions?': type(SuggestionListSchema).and(
    type('unknown').describe('A list of query suggestions for an index.'),
  ),
})

export type GetQuerySuggestionsResponse = typeof GetQuerySuggestionsResponseSchema.infer

export const SuggestionQueryTextSchema = type('string').and(/^\P{C}*$/u)

export type SuggestionQueryText = typeof SuggestionQueryTextSchema.infer

export const GetQuerySuggestionsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to get query suggestions from.'),
  ),
  QueryText: type(SuggestionQueryTextSchema).and(
    type('unknown').describe(
      "<p>The text of a user's query to generate query suggestions.</p> <p>A query is suggested if the query prefix matches what a user starts to type as their query.</p> <p>Amazon Kendra does not show any suggestions if a user types fewer than two characters or more than 60 characters. A query must also have at least one search result and contain at least one word of more than four characters.</p>",
    ),
  ),
  'MaxSuggestionsCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of query suggestions you want to show to your users.',
    ),
  ),
})

export type GetQuerySuggestionsRequest = typeof GetQuerySuggestionsRequestSchema.infer

export const TimeRangeSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the beginning of the time range.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the end of the time range.'),
  ),
}).describe('Provides a range of time.')

export type TimeRange = typeof TimeRangeSchema.infer

export const SnapshotsDataHeaderFieldsSchema = type(StringSchema).array()

export type SnapshotsDataHeaderFields = typeof SnapshotsDataHeaderFieldsSchema.infer

export const SnapshotsDataRecordSchema = type(StringSchema).array()

export type SnapshotsDataRecord = typeof SnapshotsDataRecordSchema.infer

export const SnapshotsDataRecordsSchema = type(SnapshotsDataRecordSchema).array()

export type SnapshotsDataRecords = typeof SnapshotsDataRecordsSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const GetSnapshotsResponseSchema = type({
  'SnapShotTimeFilter?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the beginning and end of the time window for the search metrics data.',
    ),
  ),
  'SnapshotsDataHeader?': type(SnapshotsDataHeaderFieldsSchema).and(
    type('unknown').describe('The column headers for the search metrics data.'),
  ),
  'SnapshotsData?': type(SnapshotsDataRecordsSchema).and(
    type('unknown').describe(
      'The search metrics data. The data returned depends on the metric type you requested.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of search metrics data.',
    ),
  ),
})

export type GetSnapshotsResponse = typeof GetSnapshotsResponseSchema.infer

export const IntervalSchema = type(
  "'THIS_MONTH' | 'THIS_WEEK' | 'ONE_WEEK_AGO' | 'TWO_WEEKS_AGO' | 'ONE_MONTH_AGO' | 'TWO_MONTHS_AGO'",
)

export type Interval = typeof IntervalSchema.infer

export const MetricTypeSchema = type(
  "'QUERIES_BY_COUNT' | 'QUERIES_BY_ZERO_CLICK_RATE' | 'QUERIES_BY_ZERO_RESULT_RATE' | 'DOCS_BY_CLICK_COUNT' | 'AGG_QUERY_DOC_METRICS' | 'TREND_QUERY_DOC_METRICS'",
)

export type MetricType = typeof MetricTypeSchema.infer

export const GetSnapshotsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index to get search metrics data.'),
  ),
  Interval: type(IntervalSchema).and(
    type('unknown').describe(
      '<p>The time interval or time window to get search metrics data. The time interval uses the time zone of your index. You can view data in the following time windows:</p> <ul> <li> <p> <code>THIS_WEEK</code>: The current week, starting on the Sunday and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_WEEK_AGO</code>: The previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>TWO_WEEKS_AGO</code>: The week before the previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>THIS_MONTH</code>: The current month, starting on the first day of the month and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_MONTH_AGO</code>: The previous month, starting on the first day of the month and ending on the last day of the month.</p> </li> <li> <p> <code>TWO_MONTHS_AGO</code>: The month before the previous month, starting on the first day of the month and ending on last day of the month.</p> </li> </ul>',
    ),
  ),
  MetricType: type(MetricTypeSchema).and(
    type('unknown').describe(
      '<p>The metric you want to retrieve. You can specify only one metric per call.</p> <p>For more information about the metrics you can view, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/search-analytics.html">Gaining insights with search analytics</a>.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of search metrics data.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of returned data for the metric.'),
  ),
})

export type GetSnapshotsRequest = typeof GetSnapshotsRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const AccessControlConfigurationSummarySchema = type({
  Id: type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe('The identifier of the access control configuration.'),
  ),
}).describe(
  'Summary information on an access control configuration that you created for your documents in an index.',
)

export type AccessControlConfigurationSummary = typeof AccessControlConfigurationSummarySchema.infer

export const AccessControlConfigurationSummaryListSchema = type(
  AccessControlConfigurationSummarySchema,
).array()

export type AccessControlConfigurationSummaryList =
  typeof AccessControlConfigurationSummaryListSchema.infer

export const ListAccessControlConfigurationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token, which you can use in the subsequent request to retrieve the next set of access control configurations.',
    ),
  ),
  AccessControlConfigurations: type(AccessControlConfigurationSummaryListSchema).and(
    type('unknown').describe('The details of your access control configurations.'),
  ),
})

export type ListAccessControlConfigurationsResponse =
  typeof ListAccessControlConfigurationsResponseSchema.infer

export const MaxResultsIntegerForListAccessControlConfigurationsRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListAccessControlConfigurationsRequest =
  typeof MaxResultsIntegerForListAccessControlConfigurationsRequestSchema.infer

export const ListAccessControlConfigurationsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the access control configuration.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "If the previous response was incomplete (because there's more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of access control configurations.",
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListAccessControlConfigurationsRequestSchema).and(
    type('unknown').describe('The maximum number of access control configurations to return.'),
  ),
})

export type ListAccessControlConfigurationsRequest =
  typeof ListAccessControlConfigurationsRequestSchema.infer

export const DataSourceSyncJobStatusSchema = type(
  "'FAILED' | 'SUCCEEDED' | 'SYNCING' | 'INCOMPLETE' | 'STOPPING' | 'ABORTED' | 'SYNCING_INDEXING'",
)

export type DataSourceSyncJobStatus = typeof DataSourceSyncJobStatusSchema.infer

export const MetricValueSchema = type('string').and(/(([1-9][0-9]*)|0)/)

export type MetricValue = typeof MetricValueSchema.infer

export const DataSourceSyncJobMetricsSchema = type({
  'DocumentsAdded?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The number of documents added from the data source up to now in the data source sync.',
    ),
  ),
  'DocumentsModified?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The number of documents modified in the data source up to now in the data source sync run.',
    ),
  ),
  'DocumentsDeleted?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The number of documents deleted from the data source up to now in the data source sync run.',
    ),
  ),
  'DocumentsFailed?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The number of documents that failed to sync from the data source up to now in the data source sync run.',
    ),
  ),
  'DocumentsScanned?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The current number of documents crawled by the current sync job in the data source.',
    ),
  ),
}).describe(
  'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
)

export type DataSourceSyncJobMetrics = typeof DataSourceSyncJobMetricsSchema.infer

export const DataSourceSyncJobSchema = type({
  'ExecutionId?': type(StringSchema).and(
    type('unknown').describe('A identifier for the synchronization job.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the synchronization job started.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the synchronization job completed.'),
  ),
  'Status?': type(DataSourceSyncJobStatusSchema).and(
    type('unknown').describe(
      'The execution status of the synchronization job. When the <code>Status</code> field is set to <code>SUCCEEDED</code>, the synchronization job is done. If the status code is set to <code>FAILED</code>, the <code>ErrorCode</code> and <code>ErrorMessage</code> fields give you the reason for the failure.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'If the <code>Status</code> field is set to <code>ERROR</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the synchronization to fail.',
    ),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'If the <code>Status</code> field is set to <code>FAILED</code>, the <code>ErrorCode</code> field indicates the reason the synchronization failed.',
    ),
  ),
  'DataSourceErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'If the reason that the synchronization failed is due to an error with the underlying data source, this field contains a code that identifies the error.',
    ),
  ),
  'Metrics?': type(DataSourceSyncJobMetricsSchema).and(
    type('unknown').describe(
      'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
    ),
  ),
}).describe('Provides information about a data source synchronization job.')

export type DataSourceSyncJob = typeof DataSourceSyncJobSchema.infer

export const DataSourceSyncJobHistoryListSchema = type(DataSourceSyncJobSchema).array()

export type DataSourceSyncJobHistoryList = typeof DataSourceSyncJobHistoryListSchema.infer

export const ListDataSourceSyncJobsResponseSchema = type({
  'History?': type(DataSourceSyncJobHistoryListSchema).and(
    type('unknown').describe('A history of synchronization jobs for the data source connector.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of jobs.',
    ),
  ),
})

export type ListDataSourceSyncJobsResponse = typeof ListDataSourceSyncJobsResponseSchema.infer

export const MaxResultsIntegerForListDataSourceSyncJobsRequestSchema = type(
  'number.integer >= 1 & number.integer <= 10',
)

export type MaxResultsIntegerForListDataSourceSyncJobsRequest =
  typeof MaxResultsIntegerForListDataSourceSyncJobsRequestSchema.infer

export const ListDataSourceSyncJobsRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of jobs.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListDataSourceSyncJobsRequestSchema).and(
    type('unknown').describe(
      'The maximum number of synchronization jobs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
    ),
  ),
  'StartTimeFilter?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
    ),
  ),
  'StatusFilter?': type(DataSourceSyncJobStatusSchema).and(
    type('unknown').describe(
      'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
    ),
  ),
})

export type ListDataSourceSyncJobsRequest = typeof ListDataSourceSyncJobsRequestSchema.infer

export const DataSourceSummarySchema = type({
  'Name?': type(DataSourceNameSchema).and(type('unknown').describe('The name of the data source.')),
  'Id?': type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier for the data source.'),
  ),
  'Type?': type(DataSourceTypeSchema).and(type('unknown').describe('The type of the data source.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the data source connector was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the data source connector was last updated.'),
  ),
  'Status?': type(DataSourceStatusSchema).and(
    type('unknown').describe(
      'The status of the data source. When the status is <code>ACTIVE</code> the data source is ready to use.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
}).describe('Summary information for a Amazon Kendra data source.')

export type DataSourceSummary = typeof DataSourceSummarySchema.infer

export const DataSourceSummaryListSchema = type(DataSourceSummarySchema).array()

export type DataSourceSummaryList = typeof DataSourceSummaryListSchema.infer

export const ListDataSourcesResponseSchema = type({
  'SummaryItems?': type(DataSourceSummaryListSchema).and(
    type('unknown').describe(
      'An array of summary information for one or more data source connector.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of data source connectors.',
    ),
  ),
})

export type ListDataSourcesResponse = typeof ListDataSourcesResponseSchema.infer

export const MaxResultsIntegerForListDataSourcesRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListDataSourcesRequest =
  typeof MaxResultsIntegerForListDataSourcesRequestSchema.infer

export const ListDataSourcesRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index used with one or more data source connectors.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of data source connectors. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListDataSourcesRequestSchema).and(
    type('unknown').describe('The maximum number of data source connectors to return.'),
  ),
})

export type ListDataSourcesRequest = typeof ListDataSourcesRequestSchema.infer

export const PersonasSummarySchema = type({
  'EntityId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
    ),
  ),
  'Persona?': type(PersonaSchema).and(
    type('unknown').describe(
      'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the summary information was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the summary information was last updated.'),
  ),
}).describe(
  'Summary information for users or groups in your IAM Identity Center identity source. This applies to users and groups with specific permissions that define their level of access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
)

export type PersonasSummary = typeof PersonasSummarySchema.infer

export const PersonasSummaryListSchema = type(PersonasSummarySchema).array()

export type PersonasSummaryList = typeof PersonasSummaryListSchema.infer

export const ListEntityPersonasResponseSchema = type({
  'SummaryItems?': type(PersonasSummaryListSchema).and(
    type('unknown').describe('An array of summary information for one or more users or groups.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
    ),
  ),
})

export type ListEntityPersonasResponse = typeof ListEntityPersonasResponseSchema.infer

export const MaxResultsIntegerForListEntityPersonasRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListEntityPersonasRequest =
  typeof MaxResultsIntegerForListEntityPersonasRequestSchema.infer

export const ListEntityPersonasRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListEntityPersonasRequestSchema).and(
    type('unknown').describe('The maximum number of returned users or groups.'),
  ),
})

export type ListEntityPersonasRequest = typeof ListEntityPersonasRequestSchema.infer

export const NameTypeSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type NameType = typeof NameTypeSchema.infer

export const EntityDisplayDataSchema = type({
  'UserName?': type(NameTypeSchema).and(type('unknown').describe('The name of the user.')),
  'GroupName?': type(NameTypeSchema).and(type('unknown').describe('The name of the group.')),
  'IdentifiedUserName?': type(NameTypeSchema).and(
    type('unknown').describe('The user name of the user.'),
  ),
  'FirstName?': type(NameTypeSchema).and(type('unknown').describe('The first name of the user.')),
  'LastName?': type(NameTypeSchema).and(type('unknown').describe('The last name of the user.')),
}).describe('Information about the user entity.')

export type EntityDisplayData = typeof EntityDisplayDataSchema.infer

export const ExperienceEntitiesSummarySchema = type({
  'EntityId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
    ),
  ),
  'EntityType?': type(EntityTypeSchema).and(
    type('unknown').describe('Shows the type as <code>User</code> or <code>Group</code>.'),
  ),
  'DisplayData?': type(EntityDisplayDataSchema).and(
    type('unknown').describe('Information about the user entity.'),
  ),
}).describe(
  'Summary information for users or groups in your IAM Identity Center identity source with granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
)

export type ExperienceEntitiesSummary = typeof ExperienceEntitiesSummarySchema.infer

export const ExperienceEntitiesSummaryListSchema = type(ExperienceEntitiesSummarySchema).array()

export type ExperienceEntitiesSummaryList = typeof ExperienceEntitiesSummaryListSchema.infer

export const ListExperienceEntitiesResponseSchema = type({
  'SummaryItems?': type(ExperienceEntitiesSummaryListSchema).and(
    type('unknown').describe('An array of summary information for one or more users or groups.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
    ),
  ),
})

export type ListExperienceEntitiesResponse = typeof ListExperienceEntitiesResponseSchema.infer

export const ListExperienceEntitiesRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
    ),
  ),
})

export type ListExperienceEntitiesRequest = typeof ListExperienceEntitiesRequestSchema.infer

export const ExperiencesSummarySchema = type({
  'Name?': type(ExperienceNameSchema).and(
    type('unknown').describe('The name of your Amazon Kendra experience.'),
  ),
  'Id?': type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when your Amazon Kendra experience was created.'),
  ),
  'Status?': type(ExperienceStatusSchema).and(
    type('unknown').describe('The processing status of your Amazon Kendra experience.'),
  ),
  'Endpoints?': type(ExperienceEndpointsSchema).and(
    type('unknown').describe(
      'The endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
    ),
  ),
}).describe(
  'Summary information for your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
)

export type ExperiencesSummary = typeof ExperiencesSummarySchema.infer

export const ExperiencesSummaryListSchema = type(ExperiencesSummarySchema).array()

export type ExperiencesSummaryList = typeof ExperiencesSummaryListSchema.infer

export const ListExperiencesResponseSchema = type({
  'SummaryItems?': type(ExperiencesSummaryListSchema).and(
    type('unknown').describe(
      'An array of summary information for one or more Amazon Kendra experiences.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of Amazon Kendra experiences.',
    ),
  ),
})

export type ListExperiencesResponse = typeof ListExperiencesResponseSchema.infer

export const MaxResultsIntegerForListExperiencesRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListExperiencesRequest =
  typeof MaxResultsIntegerForListExperiencesRequestSchema.infer

export const ListExperiencesRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of Amazon Kendra experiences.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListExperiencesRequestSchema).and(
    type('unknown').describe('The maximum number of returned Amazon Kendra experiences.'),
  ),
})

export type ListExperiencesRequest = typeof ListExperiencesRequestSchema.infer

export const FaqSummarySchema = type({
  'Id?': type(FaqIdSchema).and(type('unknown').describe('The identifier of the FAQ.')),
  'Name?': type(FaqNameSchema).and(
    type('unknown').describe(
      'The name that you assigned the FAQ when you created or updated the FAQ.',
    ),
  ),
  'Status?': type(FaqStatusSchema).and(
    type('unknown').describe(
      'The current status of the FAQ. When the status is <code>ACTIVE</code> the FAQ is ready for use.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the FAQ was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the FAQ was last updated.'),
  ),
  'FileFormat?': type(FaqFileFormatSchema).and(
    type('unknown').describe('The file type used to create the FAQ. '),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language. This shows a supported language for the FAQ document as part of the summary information for FAQs. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
}).describe('Summary information for frequently asked questions and answers included in an index.')

export type FaqSummary = typeof FaqSummarySchema.infer

export const FaqSummaryItemsSchema = type(FaqSummarySchema).array()

export type FaqSummaryItems = typeof FaqSummaryItemsSchema.infer

export const ListFaqsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of FAQs.',
    ),
  ),
  'FaqSummaryItems?': type(FaqSummaryItemsSchema).and(
    type('unknown').describe('information about the FAQs associated with the specified index.'),
  ),
})

export type ListFaqsResponse = typeof ListFaqsResponseSchema.infer

export const MaxResultsIntegerForListFaqsRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListFaqsRequest =
  typeof MaxResultsIntegerForListFaqsRequestSchema.infer

export const ListFaqsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The index that contains the FAQ lists.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of FAQs.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListFaqsRequestSchema).and(
    type('unknown').describe(
      'The maximum number of FAQs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
    ),
  ),
})

export type ListFaqsRequest = typeof ListFaqsRequestSchema.infer

export const FeaturedResultsSetSummarySchema = type({
  'FeaturedResultsSetId?': type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe('The identifier of the set of featured results.'),
  ),
  'FeaturedResultsSetName?': type(FeaturedResultsSetNameSchema).and(
    type('unknown').describe('The name for the set of featured results.'),
  ),
  'Status?': type(FeaturedResultsSetStatusSchema).and(
    type('unknown').describe(
      'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'LastUpdatedTimestamp?': type(LongSchema).and(
    type('unknown').describe(
      'The Unix timestamp when the set of featured results was last updated.',
    ),
  ),
  'CreationTimestamp?': type(LongSchema).and(
    type('unknown').describe('The Unix timestamp when the set of featured results was created.'),
  ),
}).describe(
  "Summary information for a set of featured results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
)

export type FeaturedResultsSetSummary = typeof FeaturedResultsSetSummarySchema.infer

export const FeaturedResultsSetSummaryItemsSchema = type(FeaturedResultsSetSummarySchema).array()

export type FeaturedResultsSetSummaryItems = typeof FeaturedResultsSetSummaryItemsSchema.infer

export const ListFeaturedResultsSetsResponseSchema = type({
  'FeaturedResultsSetSummaryItems?': type(FeaturedResultsSetSummaryItemsSchema).and(
    type('unknown').describe(
      'An array of summary information for one or more featured results sets.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns a pagination token in the response.',
    ),
  ),
})

export type ListFeaturedResultsSetsResponse = typeof ListFeaturedResultsSetsResponseSchema.infer

export const MaxResultsIntegerForListFeaturedResultsSetsRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListFeaturedResultsSetsRequest =
  typeof MaxResultsIntegerForListFeaturedResultsSetsRequestSchema.infer

export const ListFeaturedResultsSetsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used for featuring results.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of featured results sets.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListFeaturedResultsSetsRequestSchema).and(
    type('unknown').describe('The maximum number of featured results sets to return.'),
  ),
})

export type ListFeaturedResultsSetsRequest = typeof ListFeaturedResultsSetsRequestSchema.infer

export const GroupSummarySchema = type({
  'GroupId?': type(GroupIdSchema).and(
    type('unknown').describe('The identifier of the group you want group summary information on.'),
  ),
  'OrderingId?': type(PrincipalOrderingIdSchema).and(
    type('unknown').describe(
      'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action.',
    ),
  ),
}).describe('Summary information for groups.')

export type GroupSummary = typeof GroupSummarySchema.infer

export const ListOfGroupSummariesSchema = type(GroupSummarySchema).array()

export type ListOfGroupSummaries = typeof ListOfGroupSummariesSchema.infer

export const ListGroupsOlderThanOrderingIdResponseSchema = type({
  'GroupsSummaries?': type(ListOfGroupSummariesSchema).and(
    type('unknown').describe(
      ' Summary information for list of groups that are mapped to users before a given ordering or timestamp identifier. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
    ),
  ),
})

export type ListGroupsOlderThanOrderingIdResponse =
  typeof ListGroupsOlderThanOrderingIdResponseSchema.infer

export const MaxResultsIntegerForListPrincipalsRequestSchema = type(
  'number.integer >= 1 & number.integer <= 10',
)

export type MaxResultsIntegerForListPrincipalsRequest =
  typeof MaxResultsIntegerForListPrincipalsRequestSchema.infer

export const ListGroupsOlderThanOrderingIdRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
    ),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
    ),
  ),
  OrderingId: type(PrincipalOrderingIdSchema).and(
    type('unknown').describe(
      'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListPrincipalsRequestSchema).and(
    type('unknown').describe(
      ' The maximum number of returned groups that are mapped to users before a given ordering or timestamp identifier. ',
    ),
  ),
})

export type ListGroupsOlderThanOrderingIdRequest =
  typeof ListGroupsOlderThanOrderingIdRequestSchema.infer

export const IndexConfigurationSummarySchema = type({
  'Name?': type(IndexNameSchema).and(type('unknown').describe('The name of the index.')),
  'Id?': type(IndexIdSchema).and(
    type('unknown').describe(
      'A identifier for the index. Use this to identify the index when you are using APIs such as <code>Query</code>, <code>DescribeIndex</code>, <code>UpdateIndex</code>, and <code>DeleteIndex</code>.',
    ),
  ),
  'Edition?': type(IndexEditionSchema).and(
    type('unknown').describe(
      'Indicates whether the index is a Enterprise Edition index or a Developer Edition index. ',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the index was created.'),
  ),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the index was last updated.'),
  ),
  Status: type(IndexStatusSchema).and(
    type('unknown').describe(
      'The current status of the index. When the status is <code>ACTIVE</code>, the index is ready to search.',
    ),
  ),
}).describe('Summary information on the configuration of an index.')

export type IndexConfigurationSummary = typeof IndexConfigurationSummarySchema.infer

export const IndexConfigurationSummaryListSchema = type(IndexConfigurationSummarySchema).array()

export type IndexConfigurationSummaryList = typeof IndexConfigurationSummaryListSchema.infer

export const ListIndicesResponseSchema = type({
  'IndexConfigurationSummaryItems?': type(IndexConfigurationSummaryListSchema).and(
    type('unknown').describe(
      'An array of summary information on the configuration of one or more indexes.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of indexes.',
    ),
  ),
})

export type ListIndicesResponse = typeof ListIndicesResponseSchema.infer

export const MaxResultsIntegerForListIndicesRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListIndicesRequest =
  typeof MaxResultsIntegerForListIndicesRequestSchema.infer

export const ListIndicesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of indexes. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListIndicesRequestSchema).and(
    type('unknown').describe('The maximum number of indices to return.'),
  ),
})

export type ListIndicesRequest = typeof ListIndicesRequestSchema.infer

export const QuerySuggestionsBlockListSummarySchema = type({
  'Id?': type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of a block list.'),
  ),
  'Name?': type(QuerySuggestionsBlockListNameSchema).and(
    type('unknown').describe('The name of the block list.'),
  ),
  'Status?': type(QuerySuggestionsBlockListStatusSchema).and(
    type('unknown').describe('The status of the block list.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the block list was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the block list was last updated.'),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of items in the block list file.'),
  ),
}).describe(
  '<p>Summary information on a query suggestions block list.</p> <p>This includes information on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
)

export type QuerySuggestionsBlockListSummary = typeof QuerySuggestionsBlockListSummarySchema.infer

export const QuerySuggestionsBlockListSummaryItemsSchema = type(
  QuerySuggestionsBlockListSummarySchema,
).array()

export type QuerySuggestionsBlockListSummaryItems =
  typeof QuerySuggestionsBlockListSummaryItemsSchema.infer

export const ListQuerySuggestionsBlockListsResponseSchema = type({
  'BlockListSummaryItems?': type(QuerySuggestionsBlockListSummaryItemsSchema).and(
    type('unknown').describe(
      '<p>Summary items for a block list.</p> <p>This includes summary items on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of block lists.',
    ),
  ),
})

export type ListQuerySuggestionsBlockListsResponse =
  typeof ListQuerySuggestionsBlockListsResponseSchema.infer

export const MaxResultsIntegerForListQuerySuggestionsBlockListsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListQuerySuggestionsBlockLists =
  typeof MaxResultsIntegerForListQuerySuggestionsBlockListsSchema.infer

export const ListQuerySuggestionsBlockListsRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of block lists (<code>BlockListSummaryItems</code>).',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListQuerySuggestionsBlockListsSchema).and(
    type('unknown').describe('The maximum number of block lists to return.'),
  ),
})

export type ListQuerySuggestionsBlockListsRequest =
  typeof ListQuerySuggestionsBlockListsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with the index, FAQ, or data source.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the index, FAQ, or data source to get a list of tags for.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const ThesaurusSummarySchema = type({
  'Id?': type(ThesaurusIdSchema).and(type('unknown').describe('The identifier of the thesaurus.')),
  'Name?': type(ThesaurusNameSchema).and(type('unknown').describe('The name of the thesaurus.')),
  'Status?': type(ThesaurusStatusSchema).and(
    type('unknown').describe('The status of the thesaurus.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the thesaurus was created.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the thesaurus was last updated.'),
  ),
}).describe('An array of summary information for a thesaurus or multiple thesauri.')

export type ThesaurusSummary = typeof ThesaurusSummarySchema.infer

export const ThesaurusSummaryItemsSchema = type(ThesaurusSummarySchema).array()

export type ThesaurusSummaryItems = typeof ThesaurusSummaryItemsSchema.infer

export const ListThesauriResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of thesauri. ',
    ),
  ),
  'ThesaurusSummaryItems?': type(ThesaurusSummaryItemsSchema).and(
    type('unknown').describe(
      'An array of summary information for a thesaurus or multiple thesauri.',
    ),
  ),
})

export type ListThesauriResponse = typeof ListThesauriResponseSchema.infer

export const MaxResultsIntegerForListThesauriRequestSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type MaxResultsIntegerForListThesauriRequest =
  typeof MaxResultsIntegerForListThesauriRequestSchema.infer

export const ListThesauriRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index with one or more thesauri.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of thesauri (<code>ThesaurusSummaryItems</code>). ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerForListThesauriRequestSchema).and(
    type('unknown').describe('The maximum number of thesauri to return.'),
  ),
})

export type ListThesauriRequest = typeof ListThesauriRequestSchema.infer

export const MemberGroupSchema = type({
  GroupId: type(GroupIdSchema).and(
    type('unknown').describe('The identifier of the sub group you want to map to a group.'),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      'The identifier of the data source for the sub group you want to map to a group.',
    ),
  ),
}).describe('The sub groups that belong to a group.')

export type MemberGroup = typeof MemberGroupSchema.infer

export const MemberGroupsSchema = type(type(MemberGroupSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type MemberGroups = typeof MemberGroupsSchema.infer

export const UserIdSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UserId = typeof UserIdSchema.infer

export const MemberUserSchema = type({
  UserId: type(UserIdSchema).and(
    type('unknown').describe('The identifier of the user you want to map to a group.'),
  ),
}).describe('The users that belong to a group.')

export type MemberUser = typeof MemberUserSchema.infer

export const MemberUsersSchema = type(type(MemberUserSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type MemberUsers = typeof MemberUsersSchema.infer

export const GroupMembersSchema = type({
  'MemberGroups?': type(MemberGroupsSchema).and(
    type('unknown').describe(
      'A list of sub groups that belong to a group. For example, the sub groups "Research", "Engineering", and "Sales and Marketing" all belong to the group "Company".',
    ),
  ),
  'MemberUsers?': type(MemberUsersSchema).and(
    type('unknown').describe(
      'A list of users that belong to a group. For example, a list of interns all belong to the "Interns" group.',
    ),
  ),
  'S3PathforGroupMembers?': type(S3PathSchema).and(
    type('unknown').describe(
      '<p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p> <p>You can download this <a href="https://docs.aws.amazon.com/kendra/latest/dg/samples/group_members.zip">example S3 file</a> that uses the correct format for listing group members. Note, <code>dataSourceId</code> is optional. The value of <code>type</code> for a group is always <code>GROUP</code> and for a user it is always <code>USER</code>.</p>',
    ),
  ),
}).describe(
  'A list of users or sub groups that belong to a group. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
)

export type GroupMembers = typeof GroupMembersSchema.infer

export const PutPrincipalMappingRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to map users to their groups.'),
  ),
  'DataSourceId?': type(DataSourceIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the data source you want to map users to their groups.</p> <p>This is useful if a group is tied to multiple data sources, but you only want the group to access documents of a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. However, "Sales and Marketing" team only needs access to customer-related documents stored in Salesforce.</p>',
    ),
  ),
  GroupId: type(GroupIdSchema).and(
    type('unknown').describe('The identifier of the group you want to map its users to.'),
  ),
  GroupMembers: type(GroupMembersSchema).and(
    type('unknown').describe(
      '<p>The list that contains your users or sub groups that belong the same group.</p> <p>For example, the group "Company" includes the user "CEO" and the sub groups "Research", "Engineering", and "Sales and Marketing".</p> <p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p>',
    ),
  ),
  'OrderingId?': type(PrincipalOrderingIdSchema).and(
    type('unknown').describe(
      "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>PUT</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>PUT</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>PUT</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra.</p>",
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of a role that has access to the S3 file that contains your list of users or sub groups that belong to a group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-ds">IAM roles for Amazon Kendra</a>.</p>',
    ),
  ),
})

export type PutPrincipalMappingRequest = typeof PutPrincipalMappingRequestSchema.infer

export const QueryIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type QueryId = typeof QueryIdSchema.infer

export const QueryResultTypeSchema = type("'DOCUMENT' | 'QUESTION_ANSWER' | 'ANSWER'")

export type QueryResultType = typeof QueryResultTypeSchema.infer

export const QueryResultFormatSchema = type("'TABLE' | 'TEXT'")

export type QueryResultFormat = typeof QueryResultFormatSchema.infer

export const AdditionalResultAttributeValueTypeSchema = type("'TEXT_WITH_HIGHLIGHTS_VALUE'")

export type AdditionalResultAttributeValueType =
  typeof AdditionalResultAttributeValueTypeSchema.infer

export const HighlightTypeSchema = type("'STANDARD' | 'THESAURUS_SYNONYM'")

export type HighlightType = typeof HighlightTypeSchema.infer

export const HighlightSchema = type({
  BeginOffset: type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string where the highlight starts.',
    ),
  ),
  EndOffset: type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string where the highlight ends.',
    ),
  ),
  'TopAnswer?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the response is the best response. True if this is the best response; otherwise, false.',
    ),
  ),
  'Type?': type(HighlightTypeSchema).and(type('unknown').describe('The highlight type. ')),
}).describe(
  'Provides information that you can use to highlight a search result so that your users can quickly identify terms in the response.',
)

export type Highlight = typeof HighlightSchema.infer

export const HighlightListSchema = type(HighlightSchema).array()

export type HighlightList = typeof HighlightListSchema.infer

export const TextWithHighlightsSchema = type({
  'Text?': type(StringSchema).and(type('unknown').describe('The text to display to the user.')),
  'Highlights?': type(HighlightListSchema).and(
    type('unknown').describe('The beginning and end of the text that should be highlighted.'),
  ),
}).describe('Provides text and information about where to highlight the text.')

export type TextWithHighlights = typeof TextWithHighlightsSchema.infer

export const AdditionalResultAttributeValueSchema = type({
  'TextWithHighlightsValue?': type(TextWithHighlightsSchema).and(
    type('unknown').describe(
      'The text associated with the attribute and information about the highlight to apply to the text.',
    ),
  ),
}).describe('An attribute returned with a document from a search.')

export type AdditionalResultAttributeValue = typeof AdditionalResultAttributeValueSchema.infer

export const AdditionalResultAttributeSchema = type({
  Key: type(StringSchema).and(type('unknown').describe('The key that identifies the attribute.')),
  ValueType: type(AdditionalResultAttributeValueTypeSchema).and(
    type('unknown').describe('The data type of the <code>Value</code> property.'),
  ),
  Value: type(AdditionalResultAttributeValueSchema).and(
    type('unknown').describe('An object that contains the attribute value.'),
  ),
}).describe('An attribute returned from an index query.')

export type AdditionalResultAttribute = typeof AdditionalResultAttributeSchema.infer

export const AdditionalResultAttributeListSchema = type(AdditionalResultAttributeSchema).array()

export type AdditionalResultAttributeList = typeof AdditionalResultAttributeListSchema.infer

export const ScoreConfidenceSchema = type(
  "'VERY_HIGH' | 'HIGH' | 'MEDIUM' | 'LOW' | 'NOT_AVAILABLE'",
).describe('Enumeration for query score confidence.')

export type ScoreConfidence = typeof ScoreConfidenceSchema.infer

export const ScoreAttributesSchema = type({
  'ScoreConfidence?': type(ScoreConfidenceSchema).and(
    type('unknown').describe('A relative ranking for how well the response matches the query.'),
  ),
}).describe(
  'Provides a relative ranking that indicates how confident Amazon Kendra is that the response matches the query.',
)

export type ScoreAttributes = typeof ScoreAttributesSchema.infer

export const FeedbackTokenSchema = type('string')
  .and(/^\P{C}*.\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FeedbackToken = typeof FeedbackTokenSchema.infer

export const TableCellSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The actual value or content within a table cell. A table cell could contain a date value of a year, or a string value of text, for example.',
    ),
  ),
  'TopAnswer?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> if the response of the table cell is the top answer. This is the cell value or content with the highest confidence score or is the most relevant to the query.',
    ),
  ),
  'Highlighted?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> means that the table cell has a high enough confidence and is relevant to the query, so the value or content should be highlighted.',
    ),
  ),
  'Header?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>TRUE</code> means that the table cell should be treated as a header.',
    ),
  ),
}).describe('Provides information about a table cell in a table excerpt.')

export type TableCell = typeof TableCellSchema.infer

export const TableCellListSchema = type(TableCellSchema).array()

export type TableCellList = typeof TableCellListSchema.infer

export const TableRowSchema = type({
  'Cells?': type(TableCellListSchema).and(
    type('unknown').describe('A list of table cells in a row.'),
  ),
}).describe('Information about a row in a table excerpt.')

export type TableRow = typeof TableRowSchema.infer

export const TableRowListSchema = type(TableRowSchema).array()

export type TableRowList = typeof TableRowListSchema.infer

export const TableExcerptSchema = type({
  'Rows?': type(TableRowListSchema).and(
    type('unknown').describe('A list of rows in the table excerpt.'),
  ),
  'TotalNumberOfRows?': type(IntegerSchema).and(
    type('unknown').describe(
      'A count of the number of rows in the original table within the document.',
    ),
  ),
}).describe(
  'An excerpt from a table within a document. The table excerpt displays up to five columns and three rows, depending on how many table cells are relevant to the query and how many columns are available in the original table. The top most relevant cell is displayed in the table excerpt, along with the next most relevant cells.',
)

export type TableExcerpt = typeof TableExcerptSchema.infer

export const QueryResultItemSchema = type({
  'Id?': type(ResultIdSchema).and(type('unknown').describe('The identifier for the query result.')),
  'Type?': type(QueryResultTypeSchema).and(
    type('unknown').describe(
      "The type of document within the response. For example, a response could include a question-answer that's relevant to the query.",
    ),
  ),
  'Format?': type(QueryResultFormatSchema).and(
    type('unknown').describe(
      "If the <code>Type</code> of document within the response is <code>ANSWER</code>, then it is either a <code>TABLE</code> answer or <code>TEXT</code> answer. If it's a table answer, a table excerpt is returned in <code>TableExcerpt</code>. If it's a text answer, a text excerpt is returned in <code>DocumentExcerpt</code>.",
    ),
  ),
  'AdditionalAttributes?': type(AdditionalResultAttributeListSchema).and(
    type('unknown').describe('One or more additional attributes associated with the query result.'),
  ),
  'DocumentId?': type(DocumentIdSchema).and(
    type('unknown').describe('The identifier for the document.'),
  ),
  'DocumentTitle?': type(TextWithHighlightsSchema).and(
    type('unknown').describe(
      'The title of the document. Contains the text of the title and information for highlighting the relevant terms in the title.',
    ),
  ),
  'DocumentExcerpt?': type(TextWithHighlightsSchema).and(
    type('unknown').describe(
      'An extract of the text in the document. Contains information about highlighting the relevant terms in the excerpt.',
    ),
  ),
  'DocumentURI?': type(UrlSchema).and(
    type('unknown').describe('The URI of the original location of the document.'),
  ),
  'DocumentAttributes?': type(DocumentAttributeListSchema).and(
    type('unknown').describe(
      'An array of document attributes assigned to a document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
    ),
  ),
  'ScoreAttributes?': type(ScoreAttributesSchema).and(
    type('unknown').describe(
      '<p>Indicates the confidence that Amazon Kendra has that a result matches the query that you provided. Each result is placed into a bin that indicates the confidence, <code>VERY_HIGH</code>, <code>HIGH</code>, <code>MEDIUM</code> and <code>LOW</code>. You can use the score to determine if a response meets the confidence needed for your application.</p> <p>The field is only set to <code>LOW</code> when the <code>Type</code> field is set to <code>DOCUMENT</code> and Amazon Kendra is not confident that the result matches the query.</p>',
    ),
  ),
  'FeedbackToken?': type(FeedbackTokenSchema).and(
    type('unknown').describe(
      'A token that identifies a particular result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback </a>.',
    ),
  ),
  'TableExcerpt?': type(TableExcerptSchema).and(
    type('unknown').describe('An excerpt from a table within a document.'),
  ),
}).describe(
  '<p>A single query result.</p> <p>A query result contains information about a document returned by the query. This includes the original location of the document, a list of attributes assigned to the document, and relevant text from the document that satisfies the query.</p>',
)

export type QueryResultItem = typeof QueryResultItemSchema.infer

export const QueryResultItemListSchema = type(QueryResultItemSchema).array()

export type QueryResultItemList = typeof QueryResultItemListSchema.infer

export const FacetResultListSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  DocumentAttributeValueTypeSchema: DocumentAttributeValueTypeSchema,
  DocumentAttributeValueSchema: DocumentAttributeValueSchema,
  IntegerSchema: IntegerSchema,
  FacetResultSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        [
          'unknown',
          '@',
          'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
        ],
      ],
      'DocumentAttributeValueType?': [
        'DocumentAttributeValueTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
        ],
      ],
      'DocumentAttributeValueCountPairs?': [
        'DocumentAttributeValueCountPairListSchema',
        '&',
        [
          'unknown',
          '@',
          'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
        ],
      ],
    },
    '@',
    'The facet values for the documents in the response.',
  ],
  FacetResultListSchema: 'FacetResultSchema[]',
  DocumentAttributeValueCountPairSchema: [
    {
      'DocumentAttributeValue?': [
        'DocumentAttributeValueSchema',
        '&',
        ['unknown', '@', 'The value of the attribute. For example, "HR".'],
      ],
      'Count?': [
        'IntegerSchema',
        '&',
        [
          'unknown',
          '@',
          'The number of documents in the response that have the attribute value for the key.',
        ],
      ],
      'FacetResults?': [
        'FacetResultListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
        ],
      ],
    },
    '@',
    'Provides the count of documents that match a particular attribute when doing a faceted search.',
  ],
  DocumentAttributeValueCountPairListSchema: 'DocumentAttributeValueCountPairSchema[]',
}).export().FacetResultListSchema

export type FacetResultList = typeof FacetResultListSchema.infer

export const FacetResultSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  DocumentAttributeValueTypeSchema: DocumentAttributeValueTypeSchema,
  DocumentAttributeValueSchema: DocumentAttributeValueSchema,
  IntegerSchema: IntegerSchema,
  FacetResultSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        [
          'unknown',
          '@',
          'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
        ],
      ],
      'DocumentAttributeValueType?': [
        'DocumentAttributeValueTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
        ],
      ],
      'DocumentAttributeValueCountPairs?': [
        'DocumentAttributeValueCountPairListSchema',
        '&',
        [
          'unknown',
          '@',
          'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
        ],
      ],
    },
    '@',
    'The facet values for the documents in the response.',
  ],
  FacetResultListSchema: 'FacetResultSchema[]',
  DocumentAttributeValueCountPairSchema: [
    {
      'DocumentAttributeValue?': [
        'DocumentAttributeValueSchema',
        '&',
        ['unknown', '@', 'The value of the attribute. For example, "HR".'],
      ],
      'Count?': [
        'IntegerSchema',
        '&',
        [
          'unknown',
          '@',
          'The number of documents in the response that have the attribute value for the key.',
        ],
      ],
      'FacetResults?': [
        'FacetResultListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
        ],
      ],
    },
    '@',
    'Provides the count of documents that match a particular attribute when doing a faceted search.',
  ],
  DocumentAttributeValueCountPairListSchema: 'DocumentAttributeValueCountPairSchema[]',
}).export().FacetResultSchema

export type FacetResult = typeof FacetResultSchema.infer

export const DocumentAttributeValueCountPairListSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  DocumentAttributeValueTypeSchema: DocumentAttributeValueTypeSchema,
  DocumentAttributeValueSchema: DocumentAttributeValueSchema,
  IntegerSchema: IntegerSchema,
  FacetResultSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        [
          'unknown',
          '@',
          'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
        ],
      ],
      'DocumentAttributeValueType?': [
        'DocumentAttributeValueTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
        ],
      ],
      'DocumentAttributeValueCountPairs?': [
        'DocumentAttributeValueCountPairListSchema',
        '&',
        [
          'unknown',
          '@',
          'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
        ],
      ],
    },
    '@',
    'The facet values for the documents in the response.',
  ],
  FacetResultListSchema: 'FacetResultSchema[]',
  DocumentAttributeValueCountPairSchema: [
    {
      'DocumentAttributeValue?': [
        'DocumentAttributeValueSchema',
        '&',
        ['unknown', '@', 'The value of the attribute. For example, "HR".'],
      ],
      'Count?': [
        'IntegerSchema',
        '&',
        [
          'unknown',
          '@',
          'The number of documents in the response that have the attribute value for the key.',
        ],
      ],
      'FacetResults?': [
        'FacetResultListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
        ],
      ],
    },
    '@',
    'Provides the count of documents that match a particular attribute when doing a faceted search.',
  ],
  DocumentAttributeValueCountPairListSchema: 'DocumentAttributeValueCountPairSchema[]',
}).export().DocumentAttributeValueCountPairListSchema

export type DocumentAttributeValueCountPairList =
  typeof DocumentAttributeValueCountPairListSchema.infer

export const DocumentAttributeValueCountPairSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  DocumentAttributeValueTypeSchema: DocumentAttributeValueTypeSchema,
  DocumentAttributeValueSchema: DocumentAttributeValueSchema,
  IntegerSchema: IntegerSchema,
  FacetResultSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        [
          'unknown',
          '@',
          'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
        ],
      ],
      'DocumentAttributeValueType?': [
        'DocumentAttributeValueTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
        ],
      ],
      'DocumentAttributeValueCountPairs?': [
        'DocumentAttributeValueCountPairListSchema',
        '&',
        [
          'unknown',
          '@',
          'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
        ],
      ],
    },
    '@',
    'The facet values for the documents in the response.',
  ],
  FacetResultListSchema: 'FacetResultSchema[]',
  DocumentAttributeValueCountPairSchema: [
    {
      'DocumentAttributeValue?': [
        'DocumentAttributeValueSchema',
        '&',
        ['unknown', '@', 'The value of the attribute. For example, "HR".'],
      ],
      'Count?': [
        'IntegerSchema',
        '&',
        [
          'unknown',
          '@',
          'The number of documents in the response that have the attribute value for the key.',
        ],
      ],
      'FacetResults?': [
        'FacetResultListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
        ],
      ],
    },
    '@',
    'Provides the count of documents that match a particular attribute when doing a faceted search.',
  ],
  DocumentAttributeValueCountPairListSchema: 'DocumentAttributeValueCountPairSchema[]',
}).export().DocumentAttributeValueCountPairSchema

export type DocumentAttributeValueCountPair = typeof DocumentAttributeValueCountPairSchema.infer

export const WarningMessageSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type WarningMessage = typeof WarningMessageSchema.infer

export const WarningCodeSchema = type("'QUERY_LANGUAGE_INVALID_SYNTAX'")

export type WarningCode = typeof WarningCodeSchema.infer

export const WarningSchema = type({
  'Message?': type(WarningMessageSchema).and(
    type('unknown').describe('The message that explains the problem with the query.'),
  ),
  'Code?': type(WarningCodeSchema).and(
    type('unknown').describe('The code used to show the type of warning for the query.'),
  ),
}).describe('The warning code and message that explains a problem with a query.')

export type Warning = typeof WarningSchema.infer

export const WarningListSchema = type(type(WarningSchema).array()).and(type('unknown[] == 1'))

export type WarningList = typeof WarningListSchema.infer

export const SuggestedQueryTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SuggestedQueryText = typeof SuggestedQueryTextSchema.infer

export const CorrectionSchema = type({
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string or text where the corrected word starts.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The zero-based location in the response string or text where the corrected word ends.',
    ),
  ),
  'Term?': type(StringSchema).and(
    type('unknown').describe('The string or text of a misspelled word in a query.'),
  ),
  'CorrectedTerm?': type(StringSchema).and(
    type('unknown').describe('The string or text of a corrected misspelled word in a query.'),
  ),
}).describe('A corrected misspelled word in a query.')

export type Correction = typeof CorrectionSchema.infer

export const CorrectionListSchema = type(CorrectionSchema).array()

export type CorrectionList = typeof CorrectionListSchema.infer

export const SpellCorrectedQuerySchema = type({
  'SuggestedQueryText?': type(SuggestedQueryTextSchema).and(
    type('unknown').describe('The query with the suggested spell corrections.'),
  ),
  'Corrections?': type(CorrectionListSchema).and(
    type('unknown').describe('The corrected misspelled word or words in a query.'),
  ),
}).describe('A query with suggested spell corrections. ')

export type SpellCorrectedQuery = typeof SpellCorrectedQuerySchema.infer

export const SpellCorrectedQueryListSchema = type(SpellCorrectedQuerySchema).array()

export type SpellCorrectedQueryList = typeof SpellCorrectedQueryListSchema.infer

export const FeaturedResultsItemSchema = type({
  'Id?': type(ResultIdSchema).and(
    type('unknown').describe('The identifier of the featured result.'),
  ),
  'Type?': type(QueryResultTypeSchema).and(
    type('unknown').describe(
      "The type of document within the featured result response. For example, a response could include a question-answer type that's relevant to the query.",
    ),
  ),
  'AdditionalAttributes?': type(AdditionalResultAttributeListSchema).and(
    type('unknown').describe(
      'One or more additional attributes associated with the featured result.',
    ),
  ),
  'DocumentId?': type(DocumentIdSchema).and(
    type('unknown').describe('The identifier of the featured document.'),
  ),
  'DocumentTitle?': TextWithHighlightsSchema,
  'DocumentExcerpt?': TextWithHighlightsSchema,
  'DocumentURI?': type(UrlSchema).and(
    type('unknown').describe('The source URI location of the featured document.'),
  ),
  'DocumentAttributes?': type(DocumentAttributeListSchema).and(
    type('unknown').describe(
      'An array of document attributes assigned to a featured document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
    ),
  ),
  'FeedbackToken?': type(FeedbackTokenSchema).and(
    type('unknown').describe(
      'A token that identifies a particular featured result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback</a>.',
    ),
  ),
}).describe(
  "A single featured result item. A featured result is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
)

export type FeaturedResultsItem = typeof FeaturedResultsItemSchema.infer

export const FeaturedResultsItemListSchema = type(FeaturedResultsItemSchema).array()

export type FeaturedResultsItemList = typeof FeaturedResultsItemListSchema.infer

export const QueryResultSchema = type({
  'QueryId?': type(QueryIdSchema).and(
    type('unknown').describe(
      'The identifier for the search. You use <code>QueryId</code> to identify the search when using the feedback API.',
    ),
  ),
  'ResultItems?': type(QueryResultItemListSchema).and(
    type('unknown').describe('The results of the search.'),
  ),
  'FacetResults?': type(FacetResultListSchema).and(
    type('unknown').describe(
      'Contains the facet results. A <code>FacetResult</code> contains the counts for each attribute key that was specified in the <code>Facets</code> input parameter.',
    ),
  ),
  'TotalNumberOfResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of items found by the search; however, you can only retrieve up to 100 items. For example, if the search found 192 items, you can only retrieve the first 100 of the items.',
    ),
  ),
  'Warnings?': type(WarningListSchema).and(
    type('unknown').describe(
      '<p>A list of warning codes and their messages on problems with your query.</p> <p>Amazon Kendra currently only supports one type of warning, which is a warning on invalid syntax used in the query. For examples of invalid query syntax, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/searching-example.html#searching-index-query-syntax">Searching with advanced query syntax</a>.</p>',
    ),
  ),
  'SpellCorrectedQueries?': type(SpellCorrectedQueryListSchema).and(
    type('unknown').describe(
      'A list of information related to suggested spell corrections for a query.',
    ),
  ),
  'FeaturedResultsItems?': type(FeaturedResultsItemListSchema).and(
    type('unknown').describe(
      "The list of featured result items. Featured results are displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
    ),
  ),
})

export type QueryResult = typeof QueryResultSchema.infer

export const AttributeFilterSchema = scope({
  DocumentAttributeSchema: DocumentAttributeSchema,
  AttributeFilterSchema: [
    {
      'AndAllFilters?': [
        'AttributeFilterListSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>AND</code> operation on all supplied filters.'],
      ],
      'OrAllFilters?': [
        'AttributeFilterListSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>OR</code> operation on all supplied filters.'],
      ],
      'NotFilter?': [
        'AttributeFilterSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>NOT</code> operation on all supplied filters.'],
      ],
      'EqualsTo?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs an equals operation on two document attributes or metadata fields.',
        ],
      ],
      'ContainsAll?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
        ],
      ],
      'ContainsAny?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
        ],
      ],
      'GreaterThan?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'GreaterThanOrEquals?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'LessThan?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'LessThanOrEquals?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
    },
    '@',
    '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
  ],
  AttributeFilterListSchema: 'AttributeFilterSchema[]',
}).export().AttributeFilterSchema

export type AttributeFilter = typeof AttributeFilterSchema.infer

export const AttributeFilterListSchema = scope({
  DocumentAttributeSchema: DocumentAttributeSchema,
  AttributeFilterSchema: [
    {
      'AndAllFilters?': [
        'AttributeFilterListSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>AND</code> operation on all supplied filters.'],
      ],
      'OrAllFilters?': [
        'AttributeFilterListSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>OR</code> operation on all supplied filters.'],
      ],
      'NotFilter?': [
        'AttributeFilterSchema',
        '&',
        ['unknown', '@', 'Performs a logical <code>NOT</code> operation on all supplied filters.'],
      ],
      'EqualsTo?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs an equals operation on two document attributes or metadata fields.',
        ],
      ],
      'ContainsAll?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
        ],
      ],
      'ContainsAny?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
        ],
      ],
      'GreaterThan?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'GreaterThanOrEquals?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'LessThan?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
      'LessThanOrEquals?': [
        'DocumentAttributeSchema',
        '&',
        [
          'unknown',
          '@',
          'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
        ],
      ],
    },
    '@',
    '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
  ],
  AttributeFilterListSchema: 'AttributeFilterSchema[]',
}).export().AttributeFilterListSchema

export type AttributeFilterList = typeof AttributeFilterListSchema.infer

export const TopDocumentAttributeValueCountPairsSizeSchema = type(
  'number.integer >= 0 & number.integer <= 5000',
)

export type TopDocumentAttributeValueCountPairsSize =
  typeof TopDocumentAttributeValueCountPairsSizeSchema.infer

export const FacetListSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  TopDocumentAttributeValueCountPairsSizeSchema: TopDocumentAttributeValueCountPairsSizeSchema,
  FacetSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        ['unknown', '@', 'The unique key for the document attribute.'],
      ],
      'Facets?': [
        'FacetListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
        ],
      ],
      'MaxResults?': [
        'TopDocumentAttributeValueCountPairsSizeSchema',
        '&',
        [
          'unknown',
          '@',
          'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
        ],
      ],
    },
    '@',
    '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
  ],
  FacetListSchema: 'FacetSchema[]',
}).export().FacetListSchema

export type FacetList = typeof FacetListSchema.infer

export const FacetSchema = scope({
  DocumentAttributeKeySchema: DocumentAttributeKeySchema,
  TopDocumentAttributeValueCountPairsSizeSchema: TopDocumentAttributeValueCountPairsSizeSchema,
  FacetSchema: [
    {
      'DocumentAttributeKey?': [
        'DocumentAttributeKeySchema',
        '&',
        ['unknown', '@', 'The unique key for the document attribute.'],
      ],
      'Facets?': [
        'FacetListSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
        ],
      ],
      'MaxResults?': [
        'TopDocumentAttributeValueCountPairsSizeSchema',
        '&',
        [
          'unknown',
          '@',
          'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
        ],
      ],
    },
    '@',
    '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
  ],
  FacetListSchema: 'FacetSchema[]',
}).export().FacetSchema

export type Facet = typeof FacetSchema.infer

export const DocumentAttributeKeyListSchema = type(type(DocumentAttributeKeySchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type DocumentAttributeKeyList = typeof DocumentAttributeKeyListSchema.infer

export const DocumentRelevanceConfigurationSchema = type({
  Name: type(DocumentMetadataConfigurationNameSchema).and(
    type('unknown').describe('The name of the index field.'),
  ),
  Relevance: type(RelevanceSchema).and(
    type('unknown').describe(
      'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
    ),
  ),
}).describe('Overrides the document relevance properties of a custom index field.')

export type DocumentRelevanceConfiguration = typeof DocumentRelevanceConfigurationSchema.infer

export const DocumentRelevanceOverrideConfigurationListSchema = type(
  type(DocumentRelevanceConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 500'))

export type DocumentRelevanceOverrideConfigurationList =
  typeof DocumentRelevanceOverrideConfigurationListSchema.infer

export const SortOrderSchema = type("'DESC' | 'ASC'")

export type SortOrder = typeof SortOrderSchema.infer

export const SortingConfigurationSchema = type({
  DocumentAttributeKey: type(DocumentAttributeKeySchema).and(
    type('unknown').describe(
      '<p>The name of the document attribute used to sort the response. You can use any field that has the <code>Sortable</code> flag set to true.</p> <p>You can also sort by any of the following built-in attributes:</p> <ul> <li> <p>_category</p> </li> <li> <p>_created_at</p> </li> <li> <p>_last_updated_at</p> </li> <li> <p>_version</p> </li> <li> <p>_view_count</p> </li> </ul>',
    ),
  ),
  SortOrder: type(SortOrderSchema).and(
    type('unknown').describe(
      'The order that the results should be returned in. In case of ties, the relevance assigned to the result by Amazon Kendra is used as the tie-breaker.',
    ),
  ),
}).describe(
  "<p>Specifies the document attribute to use to sort the response to a Amazon Kendra query. You can specify a single attribute for sorting. The attribute must have the <code>Sortable</code> flag set to <code>true</code>, otherwise Amazon Kendra returns an exception.</p> <p>You can sort attributes of the following types.</p> <ul> <li> <p>Date value</p> </li> <li> <p>Long value</p> </li> <li> <p>String value</p> </li> </ul> <p>You can't sort attributes of the following type.</p> <ul> <li> <p>String list value</p> </li> </ul>",
)

export type SortingConfiguration = typeof SortingConfigurationSchema.infer

export const TokenSchema = type('string')
  .and(/^\P{C}*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type Token = typeof TokenSchema.infer

export const GroupsSchema = type(type(PrincipalNameSchema).array()).and(
  type('1 <= unknown[] <= 2048'),
)

export type Groups = typeof GroupsSchema.infer

export const DataSourceGroupSchema = type({
  GroupId: type(PrincipalNameSchema).and(
    type('unknown').describe(
      "The identifier of the group you want to add to your list of groups. This is for filtering search results based on the groups' access to documents.",
    ),
  ),
  DataSourceId: type(DataSourceIdSchema).and(
    type('unknown').describe(
      "The identifier of the data source group you want to add to your list of data source groups. This is for filtering search results based on the groups' access to documents in that data source.",
    ),
  ),
}).describe('Data source information for user context filtering.')

export type DataSourceGroup = typeof DataSourceGroupSchema.infer

export const DataSourceGroupsSchema = type(type(DataSourceGroupSchema).array()).and(
  type('1 <= unknown[] <= 2048'),
)

export type DataSourceGroups = typeof DataSourceGroupsSchema.infer

export const UserContextSchema = type({
  'Token?': type(TokenSchema).and(
    type('unknown').describe(
      'The user context token for filtering search results for a user. It must be a JWT or a JSON token.',
    ),
  ),
  'UserId?': type(PrincipalNameSchema).and(
    type('unknown').describe(
      'The identifier of the user you want to filter search results based on their access to documents.',
    ),
  ),
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe(
      "The list of groups you want to filter search results based on the groups' access to documents.",
    ),
  ),
  'DataSourceGroups?': type(DataSourceGroupsSchema).and(
    type('unknown').describe(
      "The list of data source groups you want to filter search results based on groups' access to documents in that data source.",
    ),
  ),
}).describe(
  '<p>Provides information about the user context for an Amazon Kendra index.</p> <p>User context filtering is a kind of personalized search with the benefit of controlling access to documents. For example, not all teams that search the company portal for information should access top-secret company documents, nor are these documents relevant to all users. Only specific users or groups of teams given access to top-secret documents should see these documents in their search results.</p> <p>You provide one of the following:</p> <ul> <li> <p>User token</p> </li> <li> <p>User ID, the groups the user belongs to, and any data sources the groups can access.</p> </li> </ul> <p>If you provide both, an exception is thrown.</p>',
)

export type UserContext = typeof UserContextSchema.infer

export const VisitorIdSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type VisitorId = typeof VisitorIdSchema.infer

export const SpellCorrectionConfigurationSchema = type({
  IncludeQuerySpellCheckSuggestions: type(BooleanSchema).and(
    type('unknown').describe(' <code>TRUE</code> to suggest spell corrections for queries.'),
  ),
}).describe(
  '<p>Provides the configuration information for suggested query spell corrections.</p> <p>Suggested spell corrections are based on words that appear in your indexed documents and how closely a corrected word matches a misspelled word.</p> <p>This feature is designed with certain defaults or limits. For information on the current limits and how to request more support for some limits, see the <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-spell-check.html">Spell Checker documentation</a>.</p>',
)

export type SpellCorrectionConfiguration = typeof SpellCorrectionConfigurationSchema.infer

export const QueryRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      'The identifier of the index to search. The identifier is returned in the response from the <code>CreateIndex</code> API.',
    ),
  ),
  'QueryText?': type(QueryTextSchema).and(
    type('unknown').describe(
      'The input query text for the search. Amazon Kendra truncates queries at 30 token words, which excludes punctuation and stop words. Truncation still applies if you use Boolean or more advanced, complex queries. ',
    ),
  ),
  'AttributeFilter?': type(AttributeFilterSchema).and(
    type('unknown').describe(
      '<p>Enables filtered searches based on document attributes. You can only provide one attribute filter; however, the <code>AndAllFilters</code>, <code>NotFilter</code>, and <code>OrAllFilters</code> parameters contain a list of other filters.</p> <p>The <code>AttributeFilter</code> parameter enables you to create a set of filtering rules that a document must satisfy to be included in the query results.</p>',
    ),
  ),
  'Facets?': type(FacetListSchema).and(
    type('unknown').describe(
      'An array of documents attributes. Amazon Kendra returns a count for each attribute key specified. This helps your users narrow their search.',
    ),
  ),
  'RequestedDocumentAttributes?': type(DocumentAttributeKeyListSchema).and(
    type('unknown').describe(
      'An array of document attributes to include in the response. You can limit the response to include certain document attributes. By default all document attributes are included in the response.',
    ),
  ),
  'QueryResultTypeFilter?': type(QueryResultTypeSchema).and(
    type('unknown').describe(
      'Sets the type of query. Only results for the specified query type are returned.',
    ),
  ),
  'DocumentRelevanceOverrideConfigurations?': type(
    DocumentRelevanceOverrideConfigurationListSchema,
  ).and(
    type('unknown').describe(
      '<p>Overrides relevance tuning configurations of fields or attributes set at the index level.</p> <p>If you use this API to override the relevance tuning configured at the index level, but there is no relevance tuning configured at the index level, then Amazon Kendra does not apply any relevance tuning.</p> <p>If there is relevance tuning configured at the index level, but you do not use this API to override any relevance tuning in the index, then Amazon Kendra uses the relevance tuning that is configured at the index level.</p> <p>If there is relevance tuning configured for fields at the index level, but you use this API to override only some of these fields, then for the fields you did not override, the importance is set to 1.</p>',
    ),
  ),
  'PageNumber?': type(IntegerSchema).and(
    type('unknown').describe(
      'Query results are returned in pages the size of the <code>PageSize</code> parameter. By default, Amazon Kendra returns the first page of results. Use this parameter to get result pages after the first one.',
    ),
  ),
  'PageSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'Sets the number of results that are returned in each page of results. The default page size is 10. The maximum number of results returned is 100. If you ask for more than 100 results, only 100 are returned.',
    ),
  ),
  'SortingConfiguration?': type(SortingConfigurationSchema).and(
    type('unknown').describe(
      "<p>Provides information that determines how the results of the query are sorted. You can set the field that Amazon Kendra should sort the results on, and specify whether the results should be sorted in ascending or descending order. In the case of ties in sorting the results, the results are sorted by relevance.</p> <p>If you don't provide sorting configuration, the results are sorted by the relevance that Amazon Kendra determines for the result.</p>",
    ),
  ),
  'UserContext?': type(UserContextSchema).and(
    type('unknown').describe('The user context token or user and group information.'),
  ),
  'VisitorId?': type(VisitorIdSchema).and(
    type('unknown').describe(
      "Provides an identifier for a specific user. The <code>VisitorId</code> should be a unique identifier, such as a GUID. Don't use personally identifiable information, such as the user's email address, as the <code>VisitorId</code>.",
    ),
  ),
  'SpellCorrectionConfiguration?': type(SpellCorrectionConfigurationSchema).and(
    type('unknown').describe('Enables suggested spell corrections for queries.'),
  ),
})

export type QueryRequest = typeof QueryRequestSchema.infer

export const StartDataSourceSyncJobResponseSchema = type({
  'ExecutionId?': type(StringSchema).and(
    type('unknown').describe('Identifies a particular synchronization job.'),
  ),
})

export type StartDataSourceSyncJobResponse = typeof StartDataSourceSyncJobResponseSchema.infer

export const StartDataSourceSyncJobRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector to synchronize.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
})

export type StartDataSourceSyncJobRequest = typeof StartDataSourceSyncJobRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const StopDataSourceSyncJobRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe(
      'The identifier of the data source connector for which to stop the synchronization jobs.',
    ),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
})

export type StopDataSourceSyncJobRequest = typeof StopDataSourceSyncJobRequestSchema.infer

export const ClickFeedbackSchema = type({
  ResultId: type(ResultIdSchema).and(
    type('unknown').describe('The identifier of the search result that was clicked.'),
  ),
  ClickTime: type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp when the result was clicked.'),
  ),
}).describe(
  'Gathers information about when a particular result was clicked by a user. Your application uses the <code>SubmitFeedback</code> API to provide click information.',
)

export type ClickFeedback = typeof ClickFeedbackSchema.infer

export const ClickFeedbackListSchema = type(ClickFeedbackSchema).array()

export type ClickFeedbackList = typeof ClickFeedbackListSchema.infer

export const RelevanceTypeSchema = type("'RELEVANT' | 'NOT_RELEVANT'")

export type RelevanceType = typeof RelevanceTypeSchema.infer

export const RelevanceFeedbackSchema = type({
  ResultId: type(ResultIdSchema).and(
    type('unknown').describe(
      'The identifier of the search result that the user provided relevance feedback for.',
    ),
  ),
  RelevanceValue: type(RelevanceTypeSchema).and(
    type('unknown').describe('Whether the document was relevant or not relevant to the search.'),
  ),
}).describe(
  'Provides feedback on how relevant a document is to a search. Your application uses the <code>SubmitFeedback</code> API to provide relevance information.',
)

export type RelevanceFeedback = typeof RelevanceFeedbackSchema.infer

export const RelevanceFeedbackListSchema = type(RelevanceFeedbackSchema).array()

export type RelevanceFeedbackList = typeof RelevanceFeedbackListSchema.infer

export const SubmitFeedbackRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index that was queried.'),
  ),
  QueryId: type(QueryIdSchema).and(
    type('unknown').describe(
      'The identifier of the specific query for which you are submitting feedback. The query ID is returned in the response to the <code>Query</code> API.',
    ),
  ),
  'ClickFeedbackItems?': type(ClickFeedbackListSchema).and(
    type('unknown').describe(
      'Tells Amazon Kendra that a particular search result link was chosen by the user. ',
    ),
  ),
  'RelevanceFeedbackItems?': type(RelevanceFeedbackListSchema).and(
    type('unknown').describe(
      'Provides Amazon Kendra with relevant or not relevant feedback for whether a particular item was relevant to the search.',
    ),
  ),
})

export type SubmitFeedbackRequest = typeof SubmitFeedbackRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the index, FAQ, or data source to tag.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag keys to add to the index, FAQ, or data source. If a tag already exists, the existing value is replaced with the new value.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the index, FAQ, or data source to remove the tag from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys to remove from the index, FAQ, or data source. If a tag key does not exist on the resource, it is ignored.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccessControlConfigurationResponseSchema = type({})

export type UpdateAccessControlConfigurationResponse =
  typeof UpdateAccessControlConfigurationResponseSchema.infer

export const UpdateAccessControlConfigurationRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for an access control configuration.'),
  ),
  Id: type(AccessControlConfigurationIdSchema).and(
    type('unknown').describe(
      'The identifier of the access control configuration you want to update.',
    ),
  ),
  'Name?': type(AccessControlConfigurationNameSchema).and(
    type('unknown').describe('A new name for the access control configuration.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the access control configuration.'),
  ),
  'AccessControlList?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'Information you want to update on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    ),
  ),
  'HierarchicalAccessControlList?': type(HierarchicalPrincipalListSchema).and(
    type('unknown').describe(
      'The updated list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
    ),
  ),
})

export type UpdateAccessControlConfigurationRequest =
  typeof UpdateAccessControlConfigurationRequestSchema.infer

export const UpdateDataSourceRequestSchema = type({
  Id: type(DataSourceIdSchema).and(
    type('unknown').describe('The identifier of the data source connector you want to update.'),
  ),
  'Name?': type(DataSourceNameSchema).and(
    type('unknown').describe('A new name for the data source connector.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used with the data source connector.'),
  ),
  'Configuration?': type(DataSourceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information you want to update for the data source connector.',
    ),
  ),
  'VpcConfiguration?': type(DataSourceVpcConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the data source connector.'),
  ),
  'Schedule?': type(ScanScheduleSchema).and(
    type('unknown').describe('The sync schedule you want to update for the data source connector.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The code for a language you want to update for the data source connector. This allows you to support a language for all documents when updating the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
  'CustomDocumentEnrichmentConfiguration?': type(CustomDocumentEnrichmentConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration information you want to update for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
})

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequestSchema.infer

export const UpdateExperienceRequestSchema = type({
  Id: type(ExperienceIdSchema).and(
    type('unknown').describe('The identifier of your Amazon Kendra experience you want to update.'),
  ),
  'Name?': type(ExperienceNameSchema).and(
    type('unknown').describe('A new name for your Amazon Kendra experience.'),
  ),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
    ),
  ),
  'Configuration?': type(ExperienceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information you want to update for your Amazon Kendra experience.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for your Amazon Kendra experience.'),
  ),
})

export type UpdateExperienceRequest = typeof UpdateExperienceRequestSchema.infer

export const UpdateFeaturedResultsSetResponseSchema = type({
  'FeaturedResultsSet?': type(FeaturedResultsSetSchema).and(
    type('unknown').describe(
      'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was last updated, and more.',
    ),
  ),
})

export type UpdateFeaturedResultsSetResponse = typeof UpdateFeaturedResultsSetResponseSchema.infer

export const UpdateFeaturedResultsSetRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index used for featuring results.'),
  ),
  FeaturedResultsSetId: type(FeaturedResultsSetIdSchema).and(
    type('unknown').describe('The identifier of the index used for featuring results.'),
  ),
  'FeaturedResultsSetName?': type(FeaturedResultsSetNameSchema).and(
    type('unknown').describe('A new name for the set of featured results.'),
  ),
  'Description?': type(FeaturedResultsSetDescriptionSchema).and(
    type('unknown').describe('A new description for the set of featured results.'),
  ),
  'Status?': type(FeaturedResultsSetStatusSchema).and(
    type('unknown').describe(
      'You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code>. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'QueryTexts?': type(QueryTextListSchema).and(
    type('unknown').describe(
      'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
  'FeaturedDocuments?': type(FeaturedDocumentListSchema).and(
    type('unknown').describe(
      'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
    ),
  ),
})

export type UpdateFeaturedResultsSetRequest = typeof UpdateFeaturedResultsSetRequestSchema.infer

export const UpdateIndexRequestSchema = type({
  Id: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index you want to update.'),
  ),
  'Name?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index you want to update.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An Identity and Access Management (IAM) role that gives Amazon Kendra permission to access Amazon CloudWatch logs and metrics.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the index.'),
  ),
  'DocumentMetadataConfigurationUpdates?': type(DocumentMetadataConfigurationListSchema).and(
    type('unknown').describe(
      'The document metadata configuration you want to update for the index. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
    ),
  ),
  'CapacityUnits?': type(CapacityUnitsConfigurationSchema).and(
    type('unknown').describe(
      "<p>Sets the number of additional document storage and query capacity units that should be used by the index. You can change the capacity of the index up to 5 times per day, or make 5 API calls.</p> <p>If you are using extra storage units, you can't reduce the storage capacity below what is required to meet the storage needs for your index.</p>",
    ),
  ),
  'UserTokenConfigurations?': type(UserTokenConfigurationListSchema).and(
    type('unknown').describe('The user token configuration.'),
  ),
  'UserContextPolicy?': type(UserContextPolicySchema).and(
    type('unknown').describe('The user context policy.'),
  ),
  'UserGroupResolutionConfiguration?': type(UserGroupResolutionConfigurationSchema).and(
    type('unknown').describe(
      'Enables fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
    ),
  ),
})

export type UpdateIndexRequest = typeof UpdateIndexRequestSchema.infer

export const UpdateQuerySuggestionsBlockListRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the block list.'),
  ),
  Id: type(QuerySuggestionsBlockListIdSchema).and(
    type('unknown').describe('The identifier of the block list you want to update.'),
  ),
  'Name?': type(QuerySuggestionsBlockListNameSchema).and(
    type('unknown').describe('A new name for the block list.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the block list.'),
  ),
  'SourceS3Path?': type(S3PathSchema).and(
    type('unknown').describe(
      '<p>The S3 path where your block list text file sits in S3.</p> <p>If you update your block list and provide the same path to the block list text file in S3, then Amazon Kendra reloads the file to refresh the block list. Amazon Kendra does not automatically refresh your block list. You need to call the <code>UpdateQuerySuggestionsBlockList</code> API to refresh you block list.</p> <p>If you update your block list, then Amazon Kendra asynchronously refreshes all query suggestions with the latest content in the S3 file. This means changes might not take effect immediately.</p>',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM (Identity and Access Management) role used to access the block list text file in S3.',
    ),
  ),
})

export type UpdateQuerySuggestionsBlockListRequest =
  typeof UpdateQuerySuggestionsBlockListRequestSchema.infer

export const UpdateQuerySuggestionsConfigRequestSchema = type({
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe(
      ' The identifier of the index with query suggestions you want to update.',
    ),
  ),
  'Mode?': type(ModeSchema).and(
    type('unknown').describe(
      '<p>Set the mode to <code>ENABLED</code> or <code>LEARN_ONLY</code>.</p> <p>By default, Amazon Kendra enables query suggestions. <code>LEARN_ONLY</code> mode allows you to turn off query suggestions. You can to update this at any time.</p> <p>In <code>LEARN_ONLY</code> mode, Amazon Kendra continues to learn from new queries to keep suggestions up to date for when you are ready to switch to ENABLED mode again.</p>',
    ),
  ),
  'QueryLogLookBackWindowInDays?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>How recent your queries are in your query log time window.</p> <p>The time window is the number of days from current day to past days.</p> <p>By default, Amazon Kendra sets this to 180.</p>',
    ),
  ),
  'IncludeQueriesWithoutUserInformation?': type(ObjectBooleanSchema).and(
    type('unknown').describe(
      '<p> <code>TRUE</code> to include queries without user information (i.e. all queries, irrespective of the user), otherwise <code>FALSE</code> to only include queries with user information.</p> <p>If you pass user information to Amazon Kendra along with the queries, you can set this flag to <code>FALSE</code> and instruct Amazon Kendra to only consider queries with user information.</p> <p>If you set to <code>FALSE</code>, Amazon Kendra only considers queries searched at least <code>MinimumQueryCount</code> times across <code>MinimumNumberOfQueryingUsers</code> unique users for suggestions.</p> <p>If you set to <code>TRUE</code>, Amazon Kendra ignores all user information and learns from all queries.</p>',
    ),
  ),
  'MinimumNumberOfQueryingUsers?': type(MinimumNumberOfQueryingUsersSchema).and(
    type('unknown').describe(
      '<p>The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.</p> <p>Increasing this number might decrease the number of suggestions. However, this ensures a query is searched by many users and is truly popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
    ),
  ),
  'MinimumQueryCount?': type(MinimumQueryCountSchema).and(
    type('unknown').describe(
      '<p>The the minimum number of times a query must be searched in order to be eligible to suggest to your users.</p> <p>Decreasing this number increases the number of suggestions. However, this affects the quality of suggestions as it sets a low bar for a query to be considered popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
    ),
  ),
})

export type UpdateQuerySuggestionsConfigRequest =
  typeof UpdateQuerySuggestionsConfigRequestSchema.infer

export const UpdateThesaurusRequestSchema = type({
  Id: type(ThesaurusIdSchema).and(
    type('unknown').describe('The identifier of the thesaurus you want to update.'),
  ),
  'Name?': type(ThesaurusNameSchema).and(type('unknown').describe('A new name for the thesaurus.')),
  IndexId: type(IndexIdSchema).and(
    type('unknown').describe('The identifier of the index for the thesaurus.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the thesaurus.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>.',
    ),
  ),
  'SourceS3Path?': S3PathSchema,
})

export type UpdateThesaurusRequest = typeof UpdateThesaurusRequestSchema.infer

export const ValueImportanceMapKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ValueImportanceMapKey = typeof ValueImportanceMapKeySchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.AssociateEntitiesToExperience'",
      })['~standard'],
    },
    json: { '~standard': AssociateEntitiesToExperienceRequestSchema['~standard'] },
    response: { '~standard': AssociateEntitiesToExperienceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.AssociatePersonasToEntities'",
      })['~standard'],
    },
    json: { '~standard': AssociatePersonasToEntitiesRequestSchema['~standard'] },
    response: { '~standard': AssociatePersonasToEntitiesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.BatchDeleteDocument'",
    })['~standard'],
  },
  json: { '~standard': BatchDeleteDocumentRequestSchema['~standard'] },
  response: { '~standard': BatchDeleteDocumentResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'",
      })['~standard'],
    },
    json: { '~standard': BatchDeleteFeaturedResultsSetRequestSchema['~standard'] },
    response: { '~standard': BatchDeleteFeaturedResultsSetResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.BatchGetDocumentStatus'",
    })['~standard'],
  },
  json: { '~standard': BatchGetDocumentStatusRequestSchema['~standard'] },
  response: { '~standard': BatchGetDocumentStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceBatchPutDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.BatchPutDocument'",
    })['~standard'],
  },
  json: { '~standard': BatchPutDocumentRequestSchema['~standard'] },
  response: { '~standard': BatchPutDocumentResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ClearQuerySuggestions'",
    })['~standard'],
  },
  json: { '~standard': ClearQuerySuggestionsRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.CreateAccessControlConfiguration'",
      })['~standard'],
    },
    json: { '~standard': CreateAccessControlConfigurationRequestSchema['~standard'] },
    response: { '~standard': CreateAccessControlConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceCreateDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateDataSource'",
    })['~standard'],
  },
  json: { '~standard': CreateDataSourceRequestSchema['~standard'] },
  response: { '~standard': CreateDataSourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateExperienceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateExperience'",
    })['~standard'],
  },
  json: { '~standard': CreateExperienceRequestSchema['~standard'] },
  response: { '~standard': CreateExperienceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateFaqHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateFaq'",
    })['~standard'],
  },
  json: { '~standard': CreateFaqRequestSchema['~standard'] },
  response: { '~standard': CreateFaqResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateFeaturedResultsSet'",
    })['~standard'],
  },
  json: { '~standard': CreateFeaturedResultsSetRequestSchema['~standard'] },
  response: { '~standard': CreateFeaturedResultsSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateIndex'",
    })['~standard'],
  },
  json: { '~standard': CreateIndexRequestSchema['~standard'] },
  response: { '~standard': CreateIndexResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.CreateQuerySuggestionsBlockList'",
      })['~standard'],
    },
    json: { '~standard': CreateQuerySuggestionsBlockListRequestSchema['~standard'] },
    response: { '~standard': CreateQuerySuggestionsBlockListResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceCreateThesaurusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.CreateThesaurus'",
    })['~standard'],
  },
  json: { '~standard': CreateThesaurusRequestSchema['~standard'] },
  response: { '~standard': CreateThesaurusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DeleteAccessControlConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteAccessControlConfigurationRequestSchema['~standard'] },
    response: { '~standard': DeleteAccessControlConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDeleteDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeleteDataSource'",
    })['~standard'],
  },
  json: { '~standard': DeleteDataSourceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteExperienceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeleteExperience'",
    })['~standard'],
  },
  json: { '~standard': DeleteExperienceRequestSchema['~standard'] },
  response: { '~standard': DeleteExperienceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteFaqHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeleteFaq'",
    })['~standard'],
  },
  json: { '~standard': DeleteFaqRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeleteIndex'",
    })['~standard'],
  },
  json: { '~standard': DeleteIndexRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeletePrincipalMapping'",
    })['~standard'],
  },
  json: { '~standard': DeletePrincipalMappingRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DeleteQuerySuggestionsBlockList'",
      })['~standard'],
    },
    json: { '~standard': DeleteQuerySuggestionsBlockListRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDeleteThesaurusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DeleteThesaurus'",
    })['~standard'],
  },
  json: { '~standard': DeleteThesaurusRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DescribeAccessControlConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeAccessControlConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeAccessControlConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribeDataSource'",
    })['~standard'],
  },
  json: { '~standard': DescribeDataSourceRequestSchema['~standard'] },
  response: { '~standard': DescribeDataSourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeExperienceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribeExperience'",
    })['~standard'],
  },
  json: { '~standard': DescribeExperienceRequestSchema['~standard'] },
  response: { '~standard': DescribeExperienceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeFaqHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribeFaq'",
    })['~standard'],
  },
  json: { '~standard': DescribeFaqRequestSchema['~standard'] },
  response: { '~standard': DescribeFaqResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DescribeFeaturedResultsSet'",
      })['~standard'],
    },
    json: { '~standard': DescribeFeaturedResultsSetRequestSchema['~standard'] },
    response: { '~standard': DescribeFeaturedResultsSetResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribeIndex'",
    })['~standard'],
  },
  json: { '~standard': DescribeIndexRequestSchema['~standard'] },
  response: { '~standard': DescribeIndexResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribePrincipalMapping'",
    })['~standard'],
  },
  json: { '~standard': DescribePrincipalMappingRequestSchema['~standard'] },
  response: { '~standard': DescribePrincipalMappingResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DescribeQuerySuggestionsBlockList'",
      })['~standard'],
    },
    json: { '~standard': DescribeQuerySuggestionsBlockListRequestSchema['~standard'] },
    response: { '~standard': DescribeQuerySuggestionsBlockListResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DescribeQuerySuggestionsConfig'",
      })['~standard'],
    },
    json: { '~standard': DescribeQuerySuggestionsConfigRequestSchema['~standard'] },
    response: { '~standard': DescribeQuerySuggestionsConfigResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeThesaurusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.DescribeThesaurus'",
    })['~standard'],
  },
  json: { '~standard': DescribeThesaurusRequestSchema['~standard'] },
  response: { '~standard': DescribeThesaurusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DisassociateEntitiesFromExperience'",
      })['~standard'],
    },
    json: { '~standard': DisassociateEntitiesFromExperienceRequestSchema['~standard'] },
    response: { '~standard': DisassociateEntitiesFromExperienceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.DisassociatePersonasFromEntities'",
      })['~standard'],
    },
    json: { '~standard': DisassociatePersonasFromEntitiesRequestSchema['~standard'] },
    response: { '~standard': DisassociatePersonasFromEntitiesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.GetQuerySuggestions'",
    })['~standard'],
  },
  json: { '~standard': GetQuerySuggestionsRequestSchema['~standard'] },
  response: { '~standard': GetQuerySuggestionsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceGetSnapshotsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.GetSnapshots'",
    })['~standard'],
  },
  json: { '~standard': GetSnapshotsRequestSchema['~standard'] },
  response: { '~standard': GetSnapshotsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.ListAccessControlConfigurations'",
      })['~standard'],
    },
    json: { '~standard': ListAccessControlConfigurationsRequestSchema['~standard'] },
    response: { '~standard': ListAccessControlConfigurationsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListDataSourceSyncJobs'",
    })['~standard'],
  },
  json: { '~standard': ListDataSourceSyncJobsRequestSchema['~standard'] },
  response: { '~standard': ListDataSourceSyncJobsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListDataSourcesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListDataSources'",
    })['~standard'],
  },
  json: { '~standard': ListDataSourcesRequestSchema['~standard'] },
  response: { '~standard': ListDataSourcesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListEntityPersonasHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListEntityPersonas'",
    })['~standard'],
  },
  json: { '~standard': ListEntityPersonasRequestSchema['~standard'] },
  response: { '~standard': ListEntityPersonasResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListExperienceEntities'",
    })['~standard'],
  },
  json: { '~standard': ListExperienceEntitiesRequestSchema['~standard'] },
  response: { '~standard': ListExperienceEntitiesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListExperiencesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListExperiences'",
    })['~standard'],
  },
  json: { '~standard': ListExperiencesRequestSchema['~standard'] },
  response: { '~standard': ListExperiencesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListFaqsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListFaqs'",
    })['~standard'],
  },
  json: { '~standard': ListFaqsRequestSchema['~standard'] },
  response: { '~standard': ListFaqsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListFeaturedResultsSets'",
    })['~standard'],
  },
  json: { '~standard': ListFeaturedResultsSetsRequestSchema['~standard'] },
  response: { '~standard': ListFeaturedResultsSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.ListGroupsOlderThanOrderingId'",
      })['~standard'],
    },
    json: { '~standard': ListGroupsOlderThanOrderingIdRequestSchema['~standard'] },
    response: { '~standard': ListGroupsOlderThanOrderingIdResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceListIndicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListIndices'",
    })['~standard'],
  },
  json: { '~standard': ListIndicesRequestSchema['~standard'] },
  response: { '~standard': ListIndicesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.ListQuerySuggestionsBlockLists'",
      })['~standard'],
    },
    json: { '~standard': ListQuerySuggestionsBlockListsRequestSchema['~standard'] },
    response: { '~standard': ListQuerySuggestionsBlockListsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceListThesauriHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.ListThesauri'",
    })['~standard'],
  },
  json: { '~standard': ListThesauriRequestSchema['~standard'] },
  response: { '~standard': ListThesauriResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServicePutPrincipalMappingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.PutPrincipalMapping'",
    })['~standard'],
  },
  json: { '~standard': PutPrincipalMappingRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.Query'",
    })['~standard'],
  },
  json: { '~standard': QueryRequestSchema['~standard'] },
  response: { '~standard': QueryResultSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.StartDataSourceSyncJob'",
    })['~standard'],
  },
  json: { '~standard': StartDataSourceSyncJobRequestSchema['~standard'] },
  response: { '~standard': StartDataSourceSyncJobResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.StopDataSourceSyncJob'",
    })['~standard'],
  },
  json: { '~standard': StopDataSourceSyncJobRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceSubmitFeedbackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.SubmitFeedback'",
    })['~standard'],
  },
  json: { '~standard': SubmitFeedbackRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.UpdateAccessControlConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateAccessControlConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateAccessControlConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateDataSourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UpdateDataSource'",
    })['~standard'],
  },
  json: { '~standard': UpdateDataSourceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateExperienceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UpdateExperience'",
    })['~standard'],
  },
  json: { '~standard': UpdateExperienceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UpdateFeaturedResultsSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateFeaturedResultsSetRequestSchema['~standard'] },
  response: { '~standard': UpdateFeaturedResultsSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UpdateIndex'",
    })['~standard'],
  },
  json: { '~standard': UpdateIndexRequestSchema['~standard'] },
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.UpdateQuerySuggestionsBlockList'",
      })['~standard'],
    },
    json: { '~standard': UpdateQuerySuggestionsBlockListRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSKendraFrontendService.UpdateQuerySuggestionsConfig'",
      })['~standard'],
    },
    json: { '~standard': UpdateQuerySuggestionsConfigRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateThesaurusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSKendraFrontendService.UpdateThesaurus'",
    })['~standard'],
  },
  json: { '~standard': UpdateThesaurusRequestSchema['~standard'] },
})
