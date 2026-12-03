import { t } from 'elysia'

export const EntityIdSchema = t.String({
  pattern:
    '^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$',
  minLength: 1,
  maxLength: 47,
})

export const ErrorMessageSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 2048 })

export const FailedEntitySchema = t.Object(
  {
    EntityId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Information on the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
  },
)

export const AssociateEntitiesToExperienceFailedEntityListSchema = t.Array(FailedEntitySchema, {
  minItems: 1,
  maxItems: 20,
})

export const AssociateEntitiesToExperienceResponseSchema = t.Object({
  FailedEntityList: t.Optional(
    t.Intersect([AssociateEntitiesToExperienceFailedEntityListSchema, t.Unknown()]),
  ),
})

export const ExperienceIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 36,
})

export const IndexIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 36,
  maxLength: 36,
})

export const EntityTypeSchema = t.UnionEnum(['USER', 'GROUP'], { default: undefined })

export const EntityConfigurationSchema = t.Object(
  {
    EntityId: t.Intersect([EntityIdSchema, t.Unknown()]),
    EntityType: t.Intersect([EntityTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source to grant access your Amazon Kendra experience.',
  },
)

export const AssociateEntityListSchema = t.Array(EntityConfigurationSchema, {
  minItems: 1,
  maxItems: 20,
})

export const AssociateEntitiesToExperienceRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    EntityList: t.Intersect([AssociateEntityListSchema, t.Unknown()]),
  },
  { title: 'AssociateEntitiesToExperienceRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceAlreadyExistExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const FailedEntityListSchema = t.Array(FailedEntitySchema, { minItems: 1, maxItems: 25 })

export const AssociatePersonasToEntitiesResponseSchema = t.Object({
  FailedEntityList: t.Optional(t.Intersect([FailedEntityListSchema, t.Unknown()])),
})

export const PersonaSchema = t.UnionEnum(['OWNER', 'VIEWER'], { default: undefined })

export const EntityPersonaConfigurationSchema = t.Object(
  {
    EntityId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Persona: t.Intersect([PersonaSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source for access to your Amazon Kendra experience. Specific permissions are defined for each user or group once they are granted access to your Amazon Kendra experience.',
  },
)

export const EntityPersonaConfigurationListSchema = t.Array(EntityPersonaConfigurationSchema, {
  minItems: 1,
  maxItems: 25,
})

export const AssociatePersonasToEntitiesRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Personas: t.Intersect([EntityPersonaConfigurationListSchema, t.Unknown()]),
  },
  { title: 'AssociatePersonasToEntitiesRequest' },
)

export const DocumentIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ErrorCodeSchema = t.UnionEnum(['InternalError', 'InvalidRequest'], {
  default: undefined,
})

export const BatchDeleteDocumentResponseFailedDocumentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about documents that could not be removed from an index by the <code>BatchDeleteDocument</code> API.',
  },
)

export const BatchDeleteDocumentResponseFailedDocumentsSchema = t.Array(
  BatchDeleteDocumentResponseFailedDocumentSchema,
)

export const BatchDeleteDocumentResponseSchema = t.Object({
  FailedDocuments: t.Optional(
    t.Intersect([BatchDeleteDocumentResponseFailedDocumentsSchema, t.Unknown()]),
  ),
})

export const DocumentIdListSchema = t.Array(DocumentIdSchema, { minItems: 1, maxItems: 10 })

export const DataSourceIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const DataSourceSyncJobIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const DataSourceSyncJobMetricTargetSchema = t.Object(
  {
    DataSourceId: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    DataSourceSyncJobId: t.Optional(t.Intersect([DataSourceSyncJobIdSchema, t.Unknown()])),
  },
  { description: 'Maps a particular data source sync job to a particular data source.' },
)

export const BatchDeleteDocumentRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DocumentIdList: t.Intersect([DocumentIdListSchema, t.Unknown()]),
    DataSourceSyncJobMetricTarget: t.Optional(DataSourceSyncJobMetricTargetSchema),
  },
  { title: 'BatchDeleteDocumentRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const FeaturedResultsSetIdSchema = t.String({
  pattern: '^[a-zA-Z-0-9]*',
  minLength: 36,
  maxLength: 36,
})

export const BatchDeleteFeaturedResultsSetErrorSchema = t.Object(
  {
    Id: t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()]),
    ErrorCode: t.Intersect([ErrorCodeSchema, t.Unknown()]),
    ErrorMessage: t.Intersect([ErrorMessageSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about a set of featured results that couldn\'t be removed from an index by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteFeaturedResultsSet.html">BatchDeleteFeaturedResultsSet</a> API.',
  },
)

export const BatchDeleteFeaturedResultsSetErrorsSchema = t.Array(
  BatchDeleteFeaturedResultsSetErrorSchema,
)

export const BatchDeleteFeaturedResultsSetResponseSchema = t.Object({
  Errors: t.Intersect([BatchDeleteFeaturedResultsSetErrorsSchema, t.Unknown()]),
})

export const FeaturedResultsSetIdListSchema = t.Array(FeaturedResultsSetIdSchema, {
  minItems: 1,
  maxItems: 50,
})

export const BatchDeleteFeaturedResultsSetRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    FeaturedResultsSetIds: t.Intersect([FeaturedResultsSetIdListSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteFeaturedResultsSetRequest' },
)

export const BatchGetDocumentStatusResponseErrorSchema = t.Object(
  {
    DocumentId: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Provides a response when the status of a document could not be retrieved.' },
)

export const BatchGetDocumentStatusResponseErrorsSchema = t.Array(
  BatchGetDocumentStatusResponseErrorSchema,
)

export const DocumentStatusSchema = t.UnionEnum(
  ['NOT_FOUND', 'PROCESSING', 'INDEXED', 'UPDATED', 'FAILED', 'UPDATE_FAILED'],
  { default: undefined },
)

export const StringSchema = t.String({ minLength: 1, maxLength: 2048 })

export const StatusSchema = t.Object(
  {
    DocumentId: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    DocumentStatus: t.Optional(t.Intersect([DocumentStatusSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the status of documents submitted for indexing.' },
)

export const DocumentStatusListSchema = t.Array(StatusSchema)

export const BatchGetDocumentStatusResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([BatchGetDocumentStatusResponseErrorsSchema, t.Unknown()])),
  DocumentStatusList: t.Optional(t.Intersect([DocumentStatusListSchema, t.Unknown()])),
})

export const DocumentAttributeKeySchema = t.String({
  pattern: '[a-zA-Z0-9_][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 200,
})

export const DocumentAttributeStringValueSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DocumentAttributeStringListValueSchema = t.Array(StringSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const TimestampSchema = t.Date()

export const DocumentAttributeValueSchema = t.Object(
  {
    StringValue: t.Optional(t.Intersect([DocumentAttributeStringValueSchema, t.Unknown()])),
    StringListValue: t.Optional(t.Intersect([DocumentAttributeStringListValueSchema, t.Unknown()])),
    LongValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DateValue: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The value of a document attribute. You can only provide one value for a document attribute.',
  },
)

export const DocumentAttributeSchema = t.Object(
  {
    Key: t.Intersect([DocumentAttributeKeySchema, t.Unknown()]),
    Value: t.Intersect([DocumentAttributeValueSchema, t.Unknown()]),
  },
  {
    description:
      'A document attribute or metadata field. To create custom document attributes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-attributes.html">Custom attributes</a>.',
  },
)

export const DocumentAttributeListSchema = t.Array(DocumentAttributeSchema)

export const DocumentInfoSchema = t.Object(
  {
    DocumentId: t.Intersect([DocumentIdSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([DocumentAttributeListSchema, t.Unknown()])),
  },
  { description: 'Identifies a document for which to retrieve status information' },
)

export const DocumentInfoListSchema = t.Array(DocumentInfoSchema, { minItems: 1, maxItems: 10 })

export const BatchGetDocumentStatusRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DocumentInfoList: t.Intersect([DocumentInfoListSchema, t.Unknown()]),
  },
  { title: 'BatchGetDocumentStatusRequest' },
)

export const BatchPutDocumentResponseFailedDocumentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Provides information about a document that could not be indexed.' },
)

export const BatchPutDocumentResponseFailedDocumentsSchema = t.Array(
  BatchPutDocumentResponseFailedDocumentSchema,
)

export const BatchPutDocumentResponseSchema = t.Object({
  FailedDocuments: t.Optional(
    t.Intersect([BatchPutDocumentResponseFailedDocumentsSchema, t.Unknown()]),
  ),
})

export const RoleArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 0,
  maxLength: 1284,
})

export const TitleSchema = t.String()

export const BlobSchema = t.String()

export const S3BucketNameSchema = t.String({
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3PathSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    Key: t.Intersect([S3ObjectKeySchema, t.Unknown()]),
  },
  { description: 'Information required to find a specific file in an Amazon S3 bucket.' },
)

export const PrincipalNameSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 200 })

export const PrincipalTypeSchema = t.UnionEnum(['USER', 'GROUP'], { default: undefined })

export const ReadAccessTypeSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const PrincipalSchema = t.Object(
  {
    Name: t.Intersect([PrincipalNameSchema, t.Unknown()]),
    Type: t.Intersect([PrincipalTypeSchema, t.Unknown()]),
    Access: t.Intersect([ReadAccessTypeSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
  },
  {
    description:
      'Provides user and group information for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a>.',
  },
)

export const PrincipalListSchema = t.Array(PrincipalSchema)

export const HierarchicalPrincipalSchema = t.Object(
  { PrincipalList: t.Intersect([PrincipalListSchema, t.Unknown()]) },
  {
    description:
      ' Information to define the hierarchy for which documents users should have access to. ',
  },
)

export const HierarchicalPrincipalListSchema = t.Array(HierarchicalPrincipalSchema, {
  minItems: 1,
  maxItems: 30,
  description:
    'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
})

export const ContentTypeSchema = t.UnionEnum(
  [
    'PDF',
    'HTML',
    'MS_WORD',
    'PLAIN_TEXT',
    'PPT',
    'RTF',
    'XML',
    'XSLT',
    'MS_EXCEL',
    'CSV',
    'JSON',
    'MD',
  ],
  { default: undefined },
)

export const AccessControlConfigurationIdSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 36,
})

export const DocumentSchema = t.Object(
  {
    Id: t.Intersect([DocumentIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([TitleSchema, t.Unknown()])),
    Blob: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    S3Path: t.Optional(S3PathSchema),
    Attributes: t.Optional(t.Intersect([DocumentAttributeListSchema, t.Unknown()])),
    AccessControlList: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
    HierarchicalAccessControlList: t.Optional(
      t.Intersect([HierarchicalPrincipalListSchema, t.Unknown()]),
    ),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    AccessControlConfigurationId: t.Optional(
      t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]),
    ),
  },
  { description: 'A document in an index.' },
)

export const DocumentListSchema = t.Array(DocumentSchema, { minItems: 1, maxItems: 10 })

export const ConditionOperatorSchema = t.UnionEnum(
  [
    'GreaterThan',
    'GreaterThanOrEquals',
    'LessThan',
    'LessThanOrEquals',
    'Equals',
    'NotEquals',
    'Contains',
    'NotContains',
    'Exists',
    'NotExists',
    'BeginsWith',
  ],
  { default: undefined },
)

export const DocumentAttributeConditionSchema = t.Object(
  {
    ConditionDocumentAttributeKey: t.Intersect([DocumentAttributeKeySchema, t.Unknown()]),
    Operator: t.Intersect([ConditionOperatorSchema, t.Unknown()]),
    ConditionOnValue: t.Optional(t.Intersect([DocumentAttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra. You use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeTarget.html\">DocumentAttributeTarget to apply the condition</a>.</p> <p>For example, you can create the 'Department' target field and have it prefill department names associated with the documents based on information in the 'Source_URI' field. Set the condition that if the 'Source_URI' field contains 'financial' in its URI value, then prefill the target field 'Department' with the target value 'Finance' for the document.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p>",
  },
)

export const BooleanSchema = t.Boolean()

export const DocumentAttributeTargetSchema = t.Object(
  {
    TargetDocumentAttributeKey: t.Optional(t.Intersect([DocumentAttributeKeySchema, t.Unknown()])),
    TargetDocumentAttributeValueDeletion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TargetDocumentAttributeValue: t.Optional(
      t.Intersect([DocumentAttributeValueSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>The target document attribute or metadata field you want to alter when ingesting documents into Amazon Kendra.</p> <p>For example, you can delete customer identification numbers associated with the documents, stored in the document metadata field called 'Customer_ID'. You set the target key as 'Customer_ID' and the deletion flag to <code>TRUE</code>. This removes all customer ID values in the field 'Customer_ID'. This would scrub personally identifiable information from each document's metadata.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p> <p>You can also use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeCondition.html\">DocumentAttributeCondition</a>.</p>",
  },
)

export const InlineCustomDocumentEnrichmentConfigurationSchema = t.Object(
  {
    Condition: t.Optional(t.Intersect([DocumentAttributeConditionSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([DocumentAttributeTargetSchema, t.Unknown()])),
    DocumentContentDeletion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information for applying basic logic to alter document metadata and content when ingesting documents into Amazon Kendra. To apply advanced logic, to go beyond what you can do with basic logic, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_HookConfiguration.html">HookConfiguration</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export const InlineCustomDocumentEnrichmentConfigurationListSchema = t.Array(
  InlineCustomDocumentEnrichmentConfigurationSchema,
  { minItems: 0, maxItems: 100 },
)

export const LambdaArnSchema = t.String({
  pattern:
    '/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/',
  minLength: 1,
  maxLength: 2048,
})

export const HookConfigurationSchema = t.Object(
  {
    InvocationCondition: t.Optional(t.Intersect([DocumentAttributeConditionSchema, t.Unknown()])),
    LambdaArn: t.Intersect([LambdaArnSchema, t.Unknown()]),
    S3Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Provides the configuration information for invoking a Lambda function in Lambda to alter document metadata and content when ingesting documents into Amazon Kendra. You can configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PreExtractionHookConfiguration</a> if you want to apply advanced alterations on the original or raw documents. If you want to apply advanced alterations on the Amazon Kendra structured documents, you must configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PostExtractionHookConfiguration</a>. You can only invoke one Lambda function. However, this function can invoke other functions it requires.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export const CustomDocumentEnrichmentConfigurationSchema = t.Object(
  {
    InlineConfigurations: t.Optional(
      t.Intersect([InlineCustomDocumentEnrichmentConfigurationListSchema, t.Unknown()]),
    ),
    PreExtractionHookConfiguration: t.Optional(t.Intersect([HookConfigurationSchema, t.Unknown()])),
    PostExtractionHookConfiguration: t.Optional(
      t.Intersect([HookConfigurationSchema, t.Unknown()]),
    ),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export const BatchPutDocumentRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Documents: t.Intersect([DocumentListSchema, t.Unknown()]),
    CustomDocumentEnrichmentConfiguration: t.Optional(
      t.Intersect([CustomDocumentEnrichmentConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'BatchPutDocumentRequest' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ClearQuerySuggestionsRequestSchema = t.Object(
  { IndexId: t.Intersect([IndexIdSchema, t.Unknown()]) },
  { title: 'ClearQuerySuggestionsRequest' },
)

export const CreateAccessControlConfigurationResponseSchema = t.Object({
  Id: t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]),
})

export const AccessControlConfigurationNameSchema = t.String({
  pattern: '[\\S\\s]*',
  minLength: 1,
  maxLength: 200,
})

export const DescriptionSchema = t.String({ pattern: '^\\P{C}*$', minLength: 0, maxLength: 1000 })

export const ClientTokenNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const CreateAccessControlConfigurationRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Name: t.Intersect([AccessControlConfigurationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AccessControlList: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
    HierarchicalAccessControlList: t.Optional(
      t.Intersect([HierarchicalPrincipalListSchema, t.Unknown()]),
    ),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
  },
  { title: 'CreateAccessControlConfigurationRequest' },
)

export const CreateDataSourceResponseSchema = t.Object({
  Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
})

export const DataSourceNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export const DataSourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DataSourceInclusionsExclusionsStringsMemberSchema = t.String({
  minLength: 1,
  maxLength: 150,
})

export const DataSourceInclusionsExclusionsStringsSchema = t.Array(
  DataSourceInclusionsExclusionsStringsMemberSchema,
  { minItems: 0, maxItems: 100 },
)

export const DocumentsMetadataConfigurationSchema = t.Object(
  { S3Prefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])) },
  {
    description:
      'Document metadata files that contain information such as the document access control information, source URI, document author, and custom attributes. Each metadata file contains metadata about a single document.',
  },
)

export const AccessControlListConfigurationSchema = t.Object(
  { KeyPath: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])) },
  {
    description:
      'Access Control List files for the documents in a data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
  },
)

export const S3DataSourceConfigurationSchema = t.Object(
  {
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    InclusionPrefixes: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    DocumentsMetadataConfiguration: t.Optional(DocumentsMetadataConfigurationSchema),
    AccessControlListConfiguration: t.Optional(
      t.Intersect([AccessControlListConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides the configuration information to connect to an Amazon S3 bucket.' },
)

export const SharePointVersionSchema = t.UnionEnum(
  ['SHAREPOINT_2013', 'SHAREPOINT_2016', 'SHAREPOINT_ONLINE', 'SHAREPOINT_2019'],
  { default: undefined },
)

export const UrlSchema = t.String({
  pattern: '^(https?|ftp|file):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export const SharePointUrlListSchema = t.Array(UrlSchema, { minItems: 1, maxItems: 100 })

export const SecretArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1284,
})

export const SubnetIdSchema = t.String({ pattern: '[\\-0-9a-zA-Z]+', minLength: 1, maxLength: 200 })

export const SubnetIdListSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 6 })

export const VpcSecurityGroupIdSchema = t.String({
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 200,
})

export const SecurityGroupIdListSchema = t.Array(VpcSecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DataSourceVpcConfigurationSchema = t.Object(
  {
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
  },
  { description: 'Provides the configuration information to connect to an Amazon VPC.' },
)

export const DataSourceFieldNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_.]*$',
  minLength: 1,
  maxLength: 100,
})

export const DataSourceDateFieldFormatSchema = t.String({
  pattern: '^(?!\\s).*(?<!\\s)$',
  minLength: 4,
  maxLength: 40,
})

export const IndexFieldNameSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 30 })

export const DataSourceToIndexFieldMappingSchema = t.Object(
  {
    DataSourceFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DateFieldFormat: t.Optional(t.Intersect([DataSourceDateFieldFormatSchema, t.Unknown()])),
    IndexFieldName: t.Intersect([IndexFieldNameSchema, t.Unknown()]),
  },
  {
    description:
      'Maps a column or attribute in the data source to an index field. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
  },
)

export const DataSourceToIndexFieldMappingListSchema = t.Array(
  DataSourceToIndexFieldMappingSchema,
  { minItems: 1, maxItems: 100 },
)

export const SharePointOnlineAuthenticationTypeSchema = t.UnionEnum(['HTTP_BASIC', 'OAUTH2'], {
  default: undefined,
})

export const HostSchema = t.String({ pattern: '([^\\s]*)', minLength: 1, maxLength: 253 })

export const PortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const ProxyConfigurationSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Credentials: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for a web proxy to connect to website hosts.',
  },
)

export const SharePointConfigurationSchema = t.Object(
  {
    SharePointVersion: t.Intersect([SharePointVersionSchema, t.Unknown()]),
    Urls: t.Intersect([SharePointUrlListSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    DisableLocalGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SslCertificateS3Path: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
    AuthenticationType: t.Optional(
      t.Intersect([SharePointOnlineAuthenticationTypeSchema, t.Unknown()]),
    ),
    ProxyConfiguration: t.Optional(t.Intersect([ProxyConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
  },
)

export const DatabaseEngineTypeSchema = t.UnionEnum(
  ['RDS_AURORA_MYSQL', 'RDS_AURORA_POSTGRESQL', 'RDS_MYSQL', 'RDS_POSTGRESQL'],
  { default: undefined },
)

export const DatabaseHostSchema = t.String({ minLength: 1, maxLength: 253 })

export const DatabasePortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const DatabaseNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export const TableNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export const ConnectionConfigurationSchema = t.Object(
  {
    DatabaseHost: t.Intersect([DatabaseHostSchema, t.Unknown()]),
    DatabasePort: t.Intersect([DatabasePortSchema, t.Unknown()]),
    DatabaseName: t.Intersect([DatabaseNameSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
  },
  {
    description: "Provides the configuration information that's required to connect to a database.",
  },
)

export const ColumnNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export const ChangeDetectingColumnsSchema = t.Array(ColumnNameSchema, { minItems: 1, maxItems: 5 })

export const ColumnConfigurationSchema = t.Object(
  {
    DocumentIdColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    DocumentDataColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    DocumentTitleColumnName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    ChangeDetectingColumns: t.Intersect([ChangeDetectingColumnsSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about how Amazon Kendra should use the columns of a database in an index.',
  },
)

export const AclConfigurationSchema = t.Object(
  { AllowedGroupsColumnName: t.Intersect([ColumnNameSchema, t.Unknown()]) },
  {
    description:
      'Provides information about the column that should be used for filtering the query response by groups.',
  },
)

export const QueryIdentifiersEnclosingOptionSchema = t.UnionEnum(['DOUBLE_QUOTES', 'NONE'], {
  default: undefined,
})

export const SqlConfigurationSchema = t.Object(
  {
    QueryIdentifiersEnclosingOption: t.Optional(
      t.Intersect([QueryIdentifiersEnclosingOptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides the configuration information to use a SQL database.' },
)

export const DatabaseConfigurationSchema = t.Object(
  {
    DatabaseEngineType: t.Intersect([DatabaseEngineTypeSchema, t.Unknown()]),
    ConnectionConfiguration: t.Intersect([ConnectionConfigurationSchema, t.Unknown()]),
    VpcConfiguration: t.Optional(DataSourceVpcConfigurationSchema),
    ColumnConfiguration: t.Intersect([ColumnConfigurationSchema, t.Unknown()]),
    AclConfiguration: t.Optional(t.Intersect([AclConfigurationSchema, t.Unknown()])),
    SqlConfiguration: t.Optional(t.Intersect([SqlConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information to connect to a index. ' },
)

export const SalesforceStandardObjectNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SalesforceStandardObjectConfigurationSchema = t.Object(
  {
    Name: t.Intersect([SalesforceStandardObjectNameSchema, t.Unknown()]),
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information for indexing a single standard object.' },
)

export const SalesforceStandardObjectConfigurationListSchema = t.Array(
  SalesforceStandardObjectConfigurationSchema,
  { minItems: 1, maxItems: 17 },
)

export const SalesforceKnowledgeArticleStateSchema = t.UnionEnum(
  ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
  { default: undefined },
)

export const SalesforceKnowledgeArticleStateListSchema = t.Array(
  SalesforceKnowledgeArticleStateSchema,
  { minItems: 1, maxItems: 3 },
)

export const SalesforceStandardKnowledgeArticleTypeConfigurationSchema = t.Object(
  {
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for standard Salesforce knowledge articles.',
  },
)

export const SalesforceCustomKnowledgeArticleTypeNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export const SalesforceCustomKnowledgeArticleTypeConfigurationSchema = t.Object(
  {
    Name: t.Intersect([SalesforceCustomKnowledgeArticleTypeNameSchema, t.Unknown()]),
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description: 'Provides the configuration information for indexing Salesforce custom articles.',
  },
)

export const SalesforceCustomKnowledgeArticleTypeConfigurationListSchema = t.Array(
  SalesforceCustomKnowledgeArticleTypeConfigurationSchema,
  { minItems: 1, maxItems: 10 },
)

export const SalesforceKnowledgeArticleConfigurationSchema = t.Object(
  {
    IncludedStates: t.Intersect([SalesforceKnowledgeArticleStateListSchema, t.Unknown()]),
    StandardKnowledgeArticleTypeConfiguration: t.Optional(
      t.Intersect([SalesforceStandardKnowledgeArticleTypeConfigurationSchema, t.Unknown()]),
    ),
    CustomKnowledgeArticleTypeConfigurations: t.Optional(
      t.Intersect([SalesforceCustomKnowledgeArticleTypeConfigurationListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both ',
  },
)

export const SalesforceChatterFeedIncludeFilterTypeSchema = t.UnionEnum(
  ['ACTIVE_USER', 'STANDARD_USER'],
  { default: undefined },
)

export const SalesforceChatterFeedIncludeFilterTypesSchema = t.Array(
  SalesforceChatterFeedIncludeFilterTypeSchema,
  { minItems: 1, maxItems: 2 },
)

export const SalesforceChatterFeedConfigurationSchema = t.Object(
  {
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    IncludeFilterTypes: t.Optional(
      t.Intersect([SalesforceChatterFeedIncludeFilterTypesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration information for syncing a Salesforce chatter feed. The contents of the object comes from the Salesforce FeedItem table.',
  },
)

export const SalesforceStandardObjectAttachmentConfigurationSchema = t.Object(
  {
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for processing attachments to Salesforce standard objects.',
  },
)

export const SalesforceConfigurationSchema = t.Object(
  {
    ServerUrl: t.Intersect([UrlSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    StandardObjectConfigurations: t.Optional(
      t.Intersect([SalesforceStandardObjectConfigurationListSchema, t.Unknown()]),
    ),
    KnowledgeArticleConfiguration: t.Optional(
      t.Intersect([SalesforceKnowledgeArticleConfigurationSchema, t.Unknown()]),
    ),
    ChatterFeedConfiguration: t.Optional(
      t.Intersect([SalesforceChatterFeedConfigurationSchema, t.Unknown()]),
    ),
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StandardObjectAttachmentConfiguration: t.Optional(
      t.Intersect([SalesforceStandardObjectAttachmentConfigurationSchema, t.Unknown()]),
    ),
    IncludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExcludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the configuration information to connect to Salesforce as your data source.',
  },
)

export const TenantDomainSchema = t.String({
  pattern: '^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\\.)+[a-z]{2,}$',
  minLength: 1,
  maxLength: 256,
})

export const OneDriveUserSchema = t.String({
  pattern: '^(?!\\s).+@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  minLength: 1,
  maxLength: 256,
})

export const OneDriveUserListSchema = t.Array(OneDriveUserSchema, { minItems: 1, maxItems: 100 })

export const OneDriveUsersSchema = t.Object(
  {
    OneDriveUserList: t.Optional(t.Intersect([OneDriveUserListSchema, t.Unknown()])),
    OneDriveUserS3Path: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
  },
  { description: 'User accounts whose documents should be indexed.' },
)

export const OneDriveConfigurationSchema = t.Object(
  {
    TenantDomain: t.Intersect([TenantDomainSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    OneDriveUsers: t.Intersect([OneDriveUsersSchema, t.Unknown()]),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    DisableLocalGroups: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to OneDrive as your data source.',
  },
)

export const ServiceNowHostUrlSchema = t.String({
  pattern: '^(?!(^(https?|ftp|file):\\/\\/))[a-z0-9-]+(\\.service-now\\.com)$',
  minLength: 1,
  maxLength: 2048,
})

export const ServiceNowBuildVersionTypeSchema = t.UnionEnum(['LONDON', 'OTHERS'], {
  default: undefined,
})

export const ServiceNowKnowledgeArticleFilterQuerySchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export const ServiceNowKnowledgeArticleConfigurationSchema = t.Object(
  {
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExcludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    FilterQuery: t.Optional(
      t.Intersect([ServiceNowKnowledgeArticleFilterQuerySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the configuration information for crawling knowledge articles in the ServiceNow site.',
  },
)

export const ServiceNowServiceCatalogConfigurationSchema = t.Object(
  {
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExcludeAttachmentFilePatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    DocumentDataFieldName: t.Intersect([DataSourceFieldNameSchema, t.Unknown()]),
    DocumentTitleFieldName: t.Optional(t.Intersect([DataSourceFieldNameSchema, t.Unknown()])),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for crawling service catalog items in the ServiceNow site',
  },
)

export const ServiceNowAuthenticationTypeSchema = t.UnionEnum(['HTTP_BASIC', 'OAUTH2'], {
  default: undefined,
})

export const ServiceNowConfigurationSchema = t.Object(
  {
    HostUrl: t.Intersect([ServiceNowHostUrlSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    ServiceNowBuildVersion: t.Intersect([ServiceNowBuildVersionTypeSchema, t.Unknown()]),
    KnowledgeArticleConfiguration: t.Optional(
      t.Intersect([ServiceNowKnowledgeArticleConfigurationSchema, t.Unknown()]),
    ),
    ServiceCatalogConfiguration: t.Optional(
      t.Intersect([ServiceNowServiceCatalogConfigurationSchema, t.Unknown()]),
    ),
    AuthenticationType: t.Optional(t.Intersect([ServiceNowAuthenticationTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to ServiceNow as your data source.',
  },
)

export const ConfluenceVersionSchema = t.UnionEnum(['CLOUD', 'SERVER'], { default: undefined })

export const ConfluenceSpaceIdentifierSchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 255,
})

export const ConfluenceSpaceListSchema = t.Array(ConfluenceSpaceIdentifierSchema, { minItems: 1 })

export const ConfluenceSpaceFieldNameSchema = t.UnionEnum(
  ['DISPLAY_URL', 'ITEM_TYPE', 'SPACE_KEY', 'URL'],
  { default: undefined },
)

export const ConfluenceSpaceToIndexFieldMappingSchema = t.Object(
  {
    DataSourceFieldName: t.Optional(t.Intersect([ConfluenceSpaceFieldNameSchema, t.Unknown()])),
    DateFieldFormat: t.Optional(t.Intersect([DataSourceDateFieldFormatSchema, t.Unknown()])),
    IndexFieldName: t.Optional(t.Intersect([IndexFieldNameSchema, t.Unknown()])),
  },
  {
    description:
      'Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export const ConfluenceSpaceFieldMappingsListSchema = t.Array(
  ConfluenceSpaceToIndexFieldMappingSchema,
  { minItems: 1, maxItems: 4 },
)

export const ConfluenceSpaceConfigurationSchema = t.Object(
  {
    CrawlPersonalSpaces: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlArchivedSpaces: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeSpaces: t.Optional(t.Intersect([ConfluenceSpaceListSchema, t.Unknown()])),
    ExcludeSpaces: t.Optional(t.Intersect([ConfluenceSpaceListSchema, t.Unknown()])),
    SpaceFieldMappings: t.Optional(
      t.Intersect([ConfluenceSpaceFieldMappingsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration information for indexing Confluence spaces.' },
)

export const ConfluencePageFieldNameSchema = t.UnionEnum(
  [
    'AUTHOR',
    'CONTENT_STATUS',
    'CREATED_DATE',
    'DISPLAY_URL',
    'ITEM_TYPE',
    'LABELS',
    'MODIFIED_DATE',
    'PARENT_ID',
    'SPACE_KEY',
    'SPACE_NAME',
    'URL',
    'VERSION',
  ],
  { default: undefined },
)

export const ConfluencePageToIndexFieldMappingSchema = t.Object(
  {
    DataSourceFieldName: t.Optional(t.Intersect([ConfluencePageFieldNameSchema, t.Unknown()])),
    DateFieldFormat: t.Optional(t.Intersect([DataSourceDateFieldFormatSchema, t.Unknown()])),
    IndexFieldName: t.Optional(t.Intersect([IndexFieldNameSchema, t.Unknown()])),
  },
  {
    description:
      'Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export const ConfluencePageFieldMappingsListSchema = t.Array(
  ConfluencePageToIndexFieldMappingSchema,
  { minItems: 1, maxItems: 12 },
)

export const ConfluencePageConfigurationSchema = t.Object(
  {
    PageFieldMappings: t.Optional(
      t.Intersect([ConfluencePageFieldMappingsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration of the page settings for the Confluence data source.' },
)

export const ConfluenceBlogFieldNameSchema = t.UnionEnum(
  [
    'AUTHOR',
    'DISPLAY_URL',
    'ITEM_TYPE',
    'LABELS',
    'PUBLISH_DATE',
    'SPACE_KEY',
    'SPACE_NAME',
    'URL',
    'VERSION',
  ],
  { default: undefined },
)

export const ConfluenceBlogToIndexFieldMappingSchema = t.Object(
  {
    DataSourceFieldName: t.Optional(t.Intersect([ConfluenceBlogFieldNameSchema, t.Unknown()])),
    DateFieldFormat: t.Optional(t.Intersect([DataSourceDateFieldFormatSchema, t.Unknown()])),
    IndexFieldName: t.Optional(t.Intersect([IndexFieldNameSchema, t.Unknown()])),
  },
  {
    description:
      'Maps attributes or field names of Confluence blog to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export const ConfluenceBlogFieldMappingsListSchema = t.Array(
  ConfluenceBlogToIndexFieldMappingSchema,
  { minItems: 1, maxItems: 9 },
)

export const ConfluenceBlogConfigurationSchema = t.Object(
  {
    BlogFieldMappings: t.Optional(
      t.Intersect([ConfluenceBlogFieldMappingsListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configuration of blog settings for the Confluence data source. Blogs are always indexed unless filtered from the index by the <code>ExclusionPatterns</code> or <code>InclusionPatterns</code> fields in the <code>ConfluenceConfiguration</code> object.',
  },
)

export const ConfluenceAttachmentFieldNameSchema = t.UnionEnum(
  [
    'AUTHOR',
    'CONTENT_TYPE',
    'CREATED_DATE',
    'DISPLAY_URL',
    'FILE_SIZE',
    'ITEM_TYPE',
    'PARENT_ID',
    'SPACE_KEY',
    'SPACE_NAME',
    'URL',
    'VERSION',
  ],
  { default: undefined },
)

export const ConfluenceAttachmentToIndexFieldMappingSchema = t.Object(
  {
    DataSourceFieldName: t.Optional(
      t.Intersect([ConfluenceAttachmentFieldNameSchema, t.Unknown()]),
    ),
    DateFieldFormat: t.Optional(t.Intersect([DataSourceDateFieldFormatSchema, t.Unknown()])),
    IndexFieldName: t.Optional(t.Intersect([IndexFieldNameSchema, t.Unknown()])),
  },
  {
    description:
      'Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confuence data source field names must exist in your Confluence custom metadata.',
  },
)

export const ConfluenceAttachmentFieldMappingsListSchema = t.Array(
  ConfluenceAttachmentToIndexFieldMappingSchema,
  { minItems: 1, maxItems: 11 },
)

export const ConfluenceAttachmentConfigurationSchema = t.Object(
  {
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AttachmentFieldMappings: t.Optional(
      t.Intersect([ConfluenceAttachmentFieldMappingsListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Configuration of attachment settings for the Confluence data source. Attachment settings are optional, if you don't specify settings attachments, Amazon Kendra won't index them.",
  },
)

export const ConfluenceAuthenticationTypeSchema = t.UnionEnum(['HTTP_BASIC', 'PAT'], {
  default: undefined,
})

export const ConfluenceConfigurationSchema = t.Object(
  {
    ServerUrl: t.Intersect([UrlSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    Version: t.Intersect([ConfluenceVersionSchema, t.Unknown()]),
    SpaceConfiguration: t.Optional(t.Intersect([ConfluenceSpaceConfigurationSchema, t.Unknown()])),
    PageConfiguration: t.Optional(t.Intersect([ConfluencePageConfigurationSchema, t.Unknown()])),
    BlogConfiguration: t.Optional(t.Intersect([ConfluenceBlogConfigurationSchema, t.Unknown()])),
    AttachmentConfiguration: t.Optional(
      t.Intersect([ConfluenceAttachmentConfigurationSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ProxyConfiguration: t.Optional(t.Intersect([ProxyConfigurationSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([ConfluenceAuthenticationTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to Confluence as your data source.',
  },
)

export const MimeTypeSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 256 })

export const ExcludeMimeTypesListSchema = t.Array(MimeTypeSchema, { minItems: 0, maxItems: 30 })

export const UserAccountSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 256 })

export const ExcludeUserAccountsListSchema = t.Array(UserAccountSchema, {
  minItems: 0,
  maxItems: 100,
})

export const SharedDriveIdSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 256 })

export const ExcludeSharedDrivesListSchema = t.Array(SharedDriveIdSchema, {
  minItems: 0,
  maxItems: 100,
})

export const GoogleDriveConfigurationSchema = t.Object(
  {
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
    ExcludeMimeTypes: t.Optional(t.Intersect([ExcludeMimeTypesListSchema, t.Unknown()])),
    ExcludeUserAccounts: t.Optional(t.Intersect([ExcludeUserAccountsListSchema, t.Unknown()])),
    ExcludeSharedDrives: t.Optional(t.Intersect([ExcludeSharedDrivesListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to Google Drive as your data source.',
  },
)

export const SeedUrlSchema = t.String({
  pattern: '^(https?):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export const SeedUrlListSchema = t.Array(SeedUrlSchema, { minItems: 0, maxItems: 100 })

export const WebCrawlerModeSchema = t.UnionEnum(['HOST_ONLY', 'SUBDOMAINS', 'EVERYTHING'], {
  default: undefined,
})

export const SeedUrlConfigurationSchema = t.Object(
  {
    SeedUrls: t.Intersect([SeedUrlListSchema, t.Unknown()]),
    WebCrawlerMode: t.Optional(t.Intersect([WebCrawlerModeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information for the seed or starting point URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export const SiteMapSchema = t.String({
  pattern: '^(https?):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export const SiteMapsListSchema = t.Array(SiteMapSchema, { minItems: 0, maxItems: 3 })

export const SiteMapsConfigurationSchema = t.Object(
  { SiteMaps: t.Intersect([SiteMapsListSchema, t.Unknown()]) },
  {
    description:
      '<p>Provides the configuration information for the sitemap URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export const UrlsSchema = t.Object(
  {
    SeedUrlConfiguration: t.Optional(t.Intersect([SeedUrlConfigurationSchema, t.Unknown()])),
    SiteMapsConfiguration: t.Optional(t.Intersect([SiteMapsConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information of the URLs to crawl.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export const CrawlDepthSchema = t.Integer({ minimum: 0, maximum: 10 })

export const MaxLinksPerPageSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const MaxContentSizePerPageInMegaBytesSchema = t.Number({
  format: 'float',
  minimum: 0.000001,
  maximum: 50,
})

export const MaxUrlsPerMinuteCrawlRateSchema = t.Integer({ minimum: 1, maximum: 300 })

export const BasicAuthenticationConfigurationSchema = t.Object(
  {
    Host: t.Intersect([HostSchema, t.Unknown()]),
    Port: t.Intersect([PortSchema, t.Unknown()]),
    Credentials: t.Intersect([SecretArnSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the configuration information to connect to websites that require basic user authentication.',
  },
)

export const BasicAuthenticationConfigurationListSchema = t.Array(
  BasicAuthenticationConfigurationSchema,
  { minItems: 0, maxItems: 10 },
)

export const AuthenticationConfigurationSchema = t.Object(
  {
    BasicAuthentication: t.Optional(
      t.Intersect([BasicAuthenticationConfigurationListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the configuration information to connect to websites that require user authentication.',
  },
)

export const WebCrawlerConfigurationSchema = t.Object(
  {
    Urls: t.Intersect([UrlsSchema, t.Unknown()]),
    CrawlDepth: t.Optional(t.Intersect([CrawlDepthSchema, t.Unknown()])),
    MaxLinksPerPage: t.Optional(t.Intersect([MaxLinksPerPageSchema, t.Unknown()])),
    MaxContentSizePerPageInMegaBytes: t.Optional(
      t.Intersect([MaxContentSizePerPageInMegaBytesSchema, t.Unknown()]),
    ),
    MaxUrlsPerMinuteCrawlRate: t.Optional(
      t.Intersect([MaxUrlsPerMinuteCrawlRateSchema, t.Unknown()]),
    ),
    UrlInclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    UrlExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ProxyConfiguration: t.Optional(t.Intersect([ProxyConfigurationSchema, t.Unknown()])),
    AuthenticationConfiguration: t.Optional(
      t.Intersect([AuthenticationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides the configuration information required for Amazon Kendra Web Crawler.' },
)

export const OrganizationIdSchema = t.String({
  pattern: 'd-[0-9a-fA-F]{10}',
  minLength: 12,
  maxLength: 12,
})

export const WorkDocsConfigurationSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    CrawlComments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information to connect to Amazon WorkDocs as your data source.</p> <p>Amazon WorkDocs connector is available in Oregon, North Virginia, Sydney, Singapore and Ireland regions.</p>',
  },
)

export const FileSystemIdSchema = t.String({
  pattern: '^(fs-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
})

export const FsxFileSystemTypeSchema = t.Literal('WINDOWS')

export const FsxConfigurationSchema = t.Object(
  {
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    FileSystemType: t.Intersect([FsxFileSystemTypeSchema, t.Unknown()]),
    VpcConfiguration: t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()]),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to connect to Amazon FSx as your data source.',
  },
)

export const TeamIdSchema = t.String({ pattern: '[A-Z0-9]*', minLength: 1, maxLength: 64 })

export const SlackEntitySchema = t.UnionEnum(
  ['PUBLIC_CHANNEL', 'PRIVATE_CHANNEL', 'GROUP_MESSAGE', 'DIRECT_MESSAGE'],
  { default: undefined },
)

export const SlackEntityListSchema = t.Array(SlackEntitySchema, { minItems: 1, maxItems: 4 })

export const SinceCrawlDateSchema = t.String({
  pattern: '(20\\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\\d|2\\d|3[01])',
  minLength: 10,
  maxLength: 10,
})

export const LookBackPeriodSchema = t.Integer({ minimum: 0, maximum: 168 })

export const PrivateChannelFilterSchema = t.Array(StringSchema)

export const PublicChannelFilterSchema = t.Array(StringSchema)

export const SlackConfigurationSchema = t.Object(
  {
    TeamId: t.Intersect([TeamIdSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    SlackEntityList: t.Intersect([SlackEntityListSchema, t.Unknown()]),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlBotMessage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcludeArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SinceCrawlDate: t.Intersect([SinceCrawlDateSchema, t.Unknown()]),
    LookBackPeriod: t.Optional(t.Intersect([LookBackPeriodSchema, t.Unknown()])),
    PrivateChannelFilter: t.Optional(t.Intersect([PrivateChannelFilterSchema, t.Unknown()])),
    PublicChannelFilter: t.Optional(t.Intersect([PublicChannelFilterSchema, t.Unknown()])),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    FieldMappings: t.Optional(t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()])),
  },
  {
    description: 'Provides the configuration information to connect to Slack as your data source.',
  },
)

export const EnterpriseIdSchema = t.String({ pattern: '^[A-Z0-9]*$', minLength: 1, maxLength: 64 })

export const BoxConfigurationSchema = t.Object(
  {
    EnterpriseId: t.Intersect([EnterpriseIdSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlComments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlTasks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlWebLinks: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FileFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    TaskFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    CommentFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    WebLinkFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information to connect to Box as your data source.' },
)

export const DomainSchema = t.String({
  pattern: '^(?!-)[A-Za-z0-9-].*(?<!-)$',
  minLength: 1,
  maxLength: 63,
})

export const FolderIdSchema = t.String({ minLength: 1, maxLength: 500 })

export const FolderIdListSchema = t.Array(FolderIdSchema)

export const QuipConfigurationSchema = t.Object(
  {
    Domain: t.Intersect([DomainSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    CrawlFileComments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlChatRooms: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlAttachments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FolderIds: t.Optional(t.Intersect([FolderIdListSchema, t.Unknown()])),
    ThreadFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    MessageFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    AttachmentFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information to connect to Quip as your data source.' },
)

export const JiraAccountUrlSchema = t.String({
  pattern: '^https:\\/\\/[a-zA-Z0-9_\\-\\.]+(\\.atlassian\\.net\\/)$',
  minLength: 1,
  maxLength: 2048,
})

export const ProjectSchema = t.Array(StringSchema)

export const IssueTypeSchema = t.Array(StringSchema)

export const JiraStatusSchema = t.Array(StringSchema)

export const IssueSubEntitySchema = t.UnionEnum(['COMMENTS', 'ATTACHMENTS', 'WORKLOGS'], {
  default: undefined,
})

export const IssueSubEntityFilterSchema = t.Array(IssueSubEntitySchema, {
  minItems: 0,
  maxItems: 3,
})

export const JiraConfigurationSchema = t.Object(
  {
    JiraAccountUrl: t.Intersect([JiraAccountUrlSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])),
    IssueType: t.Optional(t.Intersect([IssueTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JiraStatusSchema, t.Unknown()])),
    IssueSubEntityFilter: t.Optional(t.Intersect([IssueSubEntityFilterSchema, t.Unknown()])),
    AttachmentFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    CommentFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    IssueFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    ProjectFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    WorkLogFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information to connect to Jira as your data source.' },
)

export const OrganizationNameSchema = t.String({
  pattern: '^[A-Za-z0-9_.-]+$',
  minLength: 1,
  maxLength: 60,
})

export const SaaSConfigurationSchema = t.Object(
  {
    OrganizationName: t.Intersect([OrganizationNameSchema, t.Unknown()]),
    HostUrl: t.Intersect([UrlSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the configuration information to connect to GitHub Enterprise Cloud (SaaS).',
  },
)

export const OnPremiseConfigurationSchema = t.Object(
  {
    HostUrl: t.Intersect([UrlSchema, t.Unknown()]),
    OrganizationName: t.Intersect([OrganizationNameSchema, t.Unknown()]),
    SslCertificateS3Path: t.Intersect([S3PathSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the configuration information to connect to GitHub Enterprise Server (on premises).',
  },
)

export const TypeSchema = t.UnionEnum(['SAAS', 'ON_PREMISE'], { default: undefined })

export const GitHubDocumentCrawlPropertiesSchema = t.Object(
  {
    CrawlRepositoryDocuments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlIssue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlIssueComment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlIssueCommentAttachment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlPullRequest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlPullRequestComment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlPullRequestCommentAttachment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
  },
)

export const RepositoryNameSchema = t.String({
  pattern: '^[A-Za-z0-9_.-]+$',
  minLength: 1,
  maxLength: 64,
})

export const RepositoryNamesSchema = t.Array(RepositoryNameSchema)

export const StringListSchema = t.Array(StringSchema)

export const GitHubConfigurationSchema = t.Object(
  {
    SaaSConfiguration: t.Optional(t.Intersect([SaaSConfigurationSchema, t.Unknown()])),
    OnPremiseConfiguration: t.Optional(t.Intersect([OnPremiseConfigurationSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    UseChangeLog: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GitHubDocumentCrawlProperties: t.Optional(
      t.Intersect([GitHubDocumentCrawlPropertiesSchema, t.Unknown()]),
    ),
    RepositoryFilter: t.Optional(t.Intersect([RepositoryNamesSchema, t.Unknown()])),
    InclusionFolderNamePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    InclusionFileTypePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    InclusionFileNamePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExclusionFolderNamePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExclusionFileTypePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ExclusionFileNamePatterns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    GitHubRepositoryConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubCommitConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubIssueDocumentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubIssueCommentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubIssueAttachmentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubPullRequestCommentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubPullRequestDocumentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    GitHubPullRequestDocumentAttachmentConfigurationFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Provides the configuration information to connect to GitHub as your data source.',
  },
)

export const SiteUrlSchema = t.String({
  pattern: '^https:\\/\\/[a-zA-Z0-9_\\-\\.]+$',
  minLength: 1,
  maxLength: 2048,
})

export const SiteIdSchema = t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 128 })

export const AlfrescoEntitySchema = t.UnionEnum(['wiki', 'blog', 'documentLibrary'], {
  default: undefined,
})

export const EntityFilterSchema = t.Array(AlfrescoEntitySchema, { minItems: 1, maxItems: 3 })

export const AlfrescoConfigurationSchema = t.Object(
  {
    SiteUrl: t.Intersect([SiteUrlSchema, t.Unknown()]),
    SiteId: t.Intersect([SiteIdSchema, t.Unknown()]),
    SecretArn: t.Intersect([SecretArnSchema, t.Unknown()]),
    SslCertificateS3Path: t.Intersect([S3PathSchema, t.Unknown()]),
    CrawlSystemFolders: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrawlComments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EntityFilter: t.Optional(t.Intersect([EntityFilterSchema, t.Unknown()])),
    DocumentLibraryFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    BlogFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    WikiFieldMappings: t.Optional(
      t.Intersect([DataSourceToIndexFieldMappingListSchema, t.Unknown()]),
    ),
    InclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    ExclusionPatterns: t.Optional(
      t.Intersect([DataSourceInclusionsExclusionsStringsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the configuration information to connect to Alfresco as your data source.</p> <note> <p>Alfresco data source connector is currently in preview mode. Basic authentication is currently supported. If you would like to use Alfresco connector in production, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> </note>',
  },
)

export const TemplateSchema = t.Object(
  {},
  {
    description:
      '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
  },
)

export const TemplateConfigurationSchema = t.Object(
  { Template: t.Optional(t.Intersect([TemplateSchema, t.Unknown()])) },
  {
    description:
      'Provides a template for the configuration information to connect to your data source.',
  },
)

export const DataSourceConfigurationSchema = t.Object(
  {
    S3Configuration: t.Optional(t.Intersect([S3DataSourceConfigurationSchema, t.Unknown()])),
    SharePointConfiguration: t.Optional(t.Intersect([SharePointConfigurationSchema, t.Unknown()])),
    DatabaseConfiguration: t.Optional(t.Intersect([DatabaseConfigurationSchema, t.Unknown()])),
    SalesforceConfiguration: t.Optional(t.Intersect([SalesforceConfigurationSchema, t.Unknown()])),
    OneDriveConfiguration: t.Optional(t.Intersect([OneDriveConfigurationSchema, t.Unknown()])),
    ServiceNowConfiguration: t.Optional(t.Intersect([ServiceNowConfigurationSchema, t.Unknown()])),
    ConfluenceConfiguration: t.Optional(t.Intersect([ConfluenceConfigurationSchema, t.Unknown()])),
    GoogleDriveConfiguration: t.Optional(
      t.Intersect([GoogleDriveConfigurationSchema, t.Unknown()]),
    ),
    WebCrawlerConfiguration: t.Optional(WebCrawlerConfigurationSchema),
    WorkDocsConfiguration: t.Optional(t.Intersect([WorkDocsConfigurationSchema, t.Unknown()])),
    FsxConfiguration: t.Optional(t.Intersect([FsxConfigurationSchema, t.Unknown()])),
    SlackConfiguration: t.Optional(t.Intersect([SlackConfigurationSchema, t.Unknown()])),
    BoxConfiguration: t.Optional(t.Intersect([BoxConfigurationSchema, t.Unknown()])),
    QuipConfiguration: t.Optional(t.Intersect([QuipConfigurationSchema, t.Unknown()])),
    JiraConfiguration: t.Optional(t.Intersect([JiraConfigurationSchema, t.Unknown()])),
    GitHubConfiguration: t.Optional(t.Intersect([GitHubConfigurationSchema, t.Unknown()])),
    AlfrescoConfiguration: t.Optional(t.Intersect([AlfrescoConfigurationSchema, t.Unknown()])),
    TemplateConfiguration: t.Optional(t.Intersect([TemplateConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information for an Amazon Kendra data source.' },
)

export const ScanScheduleSchema = t.String()

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A list of key/value pairs that identify an index, FAQ, or data source. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const LanguageCodeSchema = t.String({
  pattern: '[a-zA-Z-]*',
  minLength: 2,
  maxLength: 10,
  description:
    'The code for a language. The default language is English. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
})

export const CreateDataSourceRequestSchema = t.Object(
  {
    Name: t.Intersect([DataSourceNameSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Type: t.Intersect([DataSourceTypeSchema, t.Unknown()]),
    Configuration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScanScheduleSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    CustomDocumentEnrichmentConfiguration: t.Optional(
      t.Intersect([CustomDocumentEnrichmentConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateDataSourceRequest' },
)

export const CreateExperienceResponseSchema = t.Object({
  Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
})

export const ExperienceNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export const DataSourceIdListSchema = t.Array(DataSourceIdSchema, { minItems: 1, maxItems: 100 })

export const FaqIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const FaqIdsListSchema = t.Array(FaqIdSchema, { minItems: 1, maxItems: 100 })

export const ContentSourceConfigurationSchema = t.Object(
  {
    DataSourceIds: t.Optional(t.Intersect([DataSourceIdListSchema, t.Unknown()])),
    FaqIds: t.Optional(t.Intersect([FaqIdsListSchema, t.Unknown()])),
    DirectPutContent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for your content sources, such as data sources, FAQs, and content indexed directly via <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html">BatchPutDocument</a>.',
  },
)

export const IdentityAttributeNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export const UserIdentityConfigurationSchema = t.Object(
  { IdentityAttributeName: t.Optional(t.Intersect([IdentityAttributeNameSchema, t.Unknown()])) },
  { description: 'Provides the configuration information for the identifiers of your users.' },
)

export const ExperienceConfigurationSchema = t.Object(
  {
    ContentSourceConfiguration: t.Optional(
      t.Intersect([ContentSourceConfigurationSchema, t.Unknown()]),
    ),
    UserIdentityConfiguration: t.Optional(
      t.Intersect([UserIdentityConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides the configuration information for your Amazon Kendra experience. This includes the data source IDs and/or FAQ IDs, and user or group information to grant access to your Amazon Kendra experience.',
  },
)

export const CreateExperienceRequestSchema = t.Object(
  {
    Name: t.Intersect([ExperienceNameSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ExperienceConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
  },
  { title: 'CreateExperienceRequest' },
)

export const CreateFaqResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([FaqIdSchema, t.Unknown()])),
})

export const FaqNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const FaqFileFormatSchema = t.UnionEnum(['CSV', 'CSV_WITH_HEADER', 'JSON'], {
  default: undefined,
})

export const CreateFaqRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Name: t.Intersect([FaqNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    S3Path: t.Intersect([S3PathSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    FileFormat: t.Optional(t.Intersect([FaqFileFormatSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  },
  { title: 'CreateFaqRequest' },
)

export const FeaturedResultsSetNameSchema = t.String({
  pattern: '[a-zA-Z0-9][ a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export const FeaturedResultsSetDescriptionSchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 0,
  maxLength: 1000,
})

export const FeaturedResultsSetStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const QueryTextSchema = t.String({ minLength: 1, maxLength: 1000 })

export const QueryTextListSchema = t.Array(QueryTextSchema, { minItems: 0, maxItems: 49 })

export const FeaturedDocumentSchema = t.Object(
  { Id: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])) },
  {
    description:
      "A featured document. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  },
)

export const FeaturedDocumentListSchema = t.Array(FeaturedDocumentSchema)

export const FeaturedResultsSetSchema = t.Object(
  {
    FeaturedResultsSetId: t.Optional(t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()])),
    FeaturedResultsSetName: t.Optional(t.Intersect([FeaturedResultsSetNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([FeaturedResultsSetDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeaturedResultsSetStatusSchema, t.Unknown()])),
    QueryTexts: t.Optional(t.Intersect([QueryTextListSchema, t.Unknown()])),
    FeaturedDocuments: t.Optional(t.Intersect([FeaturedDocumentListSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "A set of featured results that are displayed at the top of your search results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  },
)

export const CreateFeaturedResultsSetResponseSchema = t.Object({
  FeaturedResultsSet: t.Optional(t.Intersect([FeaturedResultsSetSchema, t.Unknown()])),
})

export const CreateFeaturedResultsSetRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    FeaturedResultsSetName: t.Intersect([FeaturedResultsSetNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([FeaturedResultsSetDescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeaturedResultsSetStatusSchema, t.Unknown()])),
    QueryTexts: t.Optional(t.Intersect([QueryTextListSchema, t.Unknown()])),
    FeaturedDocuments: t.Optional(t.Intersect([FeaturedDocumentListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFeaturedResultsSetRequest' },
)

export const FeaturedResultsConflictExceptionSchema = t.Unknown()

export const CreateIndexResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
})

export const IndexNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export const IndexEditionSchema = t.UnionEnum(['DEVELOPER_EDITION', 'ENTERPRISE_EDITION'], {
  default: undefined,
})

export const KmsKeyIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ServerSideEncryptionConfigurationSchema = t.Object(
  { KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])) },
  {
    description:
      "Provides the identifier of the KMS key used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric keys.",
  },
)

export const KeyLocationSchema = t.UnionEnum(['URL', 'SECRET_MANAGER'], { default: undefined })

export const UserNameAttributeFieldSchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100,
})

export const GroupAttributeFieldSchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100,
})

export const IssuerSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 65 })

export const ClaimRegexSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 100 })

export const JwtTokenTypeConfigurationSchema = t.Object(
  {
    KeyLocation: t.Intersect([KeyLocationSchema, t.Unknown()]),
    URL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    SecretManagerArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    UserNameAttributeField: t.Optional(t.Intersect([UserNameAttributeFieldSchema, t.Unknown()])),
    GroupAttributeField: t.Optional(t.Intersect([GroupAttributeFieldSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([IssuerSchema, t.Unknown()])),
    ClaimRegex: t.Optional(t.Intersect([ClaimRegexSchema, t.Unknown()])),
  },
  { description: 'Provides the configuration information for the JWT token type.' },
)

export const JsonTokenTypeConfigurationSchema = t.Object(
  {
    UserNameAttributeField: t.Intersect([StringSchema, t.Unknown()]),
    GroupAttributeField: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Provides the configuration information for the JSON token type.' },
)

export const UserTokenConfigurationSchema = t.Object(
  {
    JwtTokenTypeConfiguration: t.Optional(
      t.Intersect([JwtTokenTypeConfigurationSchema, t.Unknown()]),
    ),
    JsonTokenTypeConfiguration: t.Optional(
      t.Intersect([JsonTokenTypeConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides the configuration information for a token.' },
)

export const UserTokenConfigurationListSchema = t.Array(UserTokenConfigurationSchema, {
  maxItems: 1,
})

export const UserContextPolicySchema = t.UnionEnum(['ATTRIBUTE_FILTER', 'USER_TOKEN'], {
  default: undefined,
})

export const UserGroupResolutionModeSchema = t.UnionEnum(['AWS_SSO', 'NONE'], {
  default: undefined,
})

export const UserGroupResolutionConfigurationSchema = t.Object(
  { UserGroupResolutionMode: t.Intersect([UserGroupResolutionModeSchema, t.Unknown()]) },
  {
    description:
      '<p>Provides the configuration information to get users and groups from an IAM Identity Center (successor to Single Sign-On) identity source. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can also use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_PutPrincipalMapping.html">PutPrincipalMapping</a> API to map users to their groups so that you only need to provide the user ID when you issue the query.</p> <p>To set up an IAM Identity Center identity source in the console to use with Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>. You must also grant the required permissions to use IAM Identity Center with Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-aws-sso">IAM roles for IAM Identity Center</a>.</p> <p>Amazon Kendra currently does not support using <code>UserGroupResolutionConfiguration</code> with an Amazon Web Services organization member account for your IAM Identity Center identify source. You must create your index in the management account for the organization in order to use <code>UserGroupResolutionConfiguration</code>.</p>',
  },
)

export const CreateIndexRequestSchema = t.Object(
  {
    Name: t.Intersect([IndexNameSchema, t.Unknown()]),
    Edition: t.Optional(t.Intersect([IndexEditionSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    ServerSideEncryptionConfiguration: t.Optional(
      t.Intersect([ServerSideEncryptionConfigurationSchema, t.Unknown()]),
    ),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    UserTokenConfigurations: t.Optional(
      t.Intersect([UserTokenConfigurationListSchema, t.Unknown()]),
    ),
    UserContextPolicy: t.Optional(t.Intersect([UserContextPolicySchema, t.Unknown()])),
    UserGroupResolutionConfiguration: t.Optional(
      t.Intersect([UserGroupResolutionConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateIndexRequest' },
)

export const QuerySuggestionsBlockListIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 36,
  maxLength: 36,
})

export const CreateQuerySuggestionsBlockListResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()])),
})

export const QuerySuggestionsBlockListNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 100,
})

export const CreateQuerySuggestionsBlockListRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Name: t.Intersect([QuerySuggestionsBlockListNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    SourceS3Path: t.Intersect([S3PathSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateQuerySuggestionsBlockListRequest' },
)

export const ThesaurusIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const CreateThesaurusResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ThesaurusIdSchema, t.Unknown()])),
})

export const ThesaurusNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export const CreateThesaurusRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Name: t.Intersect([ThesaurusNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SourceS3Path: t.Intersect([S3PathSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenNameSchema, t.Unknown()])),
  },
  { title: 'CreateThesaurusRequest' },
)

export const DeleteAccessControlConfigurationResponseSchema = t.Object({})

export const DeleteAccessControlConfigurationRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]),
  },
  { title: 'DeleteAccessControlConfigurationRequest' },
)

export const DeleteDataSourceRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DeleteDataSourceRequest' },
)

export const DeleteExperienceResponseSchema = t.Object({})

export const DeleteExperienceRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DeleteExperienceRequest' },
)

export const DeleteFaqRequestSchema = t.Object(
  {
    Id: t.Intersect([FaqIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DeleteFaqRequest' },
)

export const DeleteIndexRequestSchema = t.Object(
  { Id: t.Intersect([IndexIdSchema, t.Unknown()]) },
  { title: 'DeleteIndexRequest' },
)

export const GroupIdSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 1024 })

export const PrincipalOrderingIdSchema = t.Integer({ minimum: 0, maximum: 32535158400000 })

export const DeletePrincipalMappingRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
    GroupId: t.Intersect([GroupIdSchema, t.Unknown()]),
    OrderingId: t.Optional(t.Intersect([PrincipalOrderingIdSchema, t.Unknown()])),
  },
  { title: 'DeletePrincipalMappingRequest' },
)

export const DeleteQuerySuggestionsBlockListRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()]),
  },
  { title: 'DeleteQuerySuggestionsBlockListRequest' },
)

export const DeleteThesaurusRequestSchema = t.Object(
  {
    Id: t.Intersect([ThesaurusIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DeleteThesaurusRequest' },
)

export const DescribeAccessControlConfigurationResponseSchema = t.Object({
  Name: t.Intersect([AccessControlConfigurationNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  AccessControlList: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
  HierarchicalAccessControlList: t.Optional(
    t.Intersect([HierarchicalPrincipalListSchema, t.Unknown()]),
  ),
})

export const DescribeAccessControlConfigurationRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]),
  },
  { title: 'DescribeAccessControlConfigurationRequest' },
)

export const DataSourceStatusSchema = t.UnionEnum(
  ['CREATING', 'DELETING', 'FAILED', 'UPDATING', 'ACTIVE'],
  { default: undefined },
)

export const DescribeDataSourceResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([DataSourceNameSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
  Configuration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
  VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([DataSourceStatusSchema, t.Unknown()])),
  Schedule: t.Optional(t.Intersect([ScanScheduleSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  CustomDocumentEnrichmentConfiguration: t.Optional(
    t.Intersect([CustomDocumentEnrichmentConfigurationSchema, t.Unknown()]),
  ),
})

export const DescribeDataSourceRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DescribeDataSourceRequest' },
)

export const EndpointTypeSchema = t.Literal('HOME')

export const EndpointSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 2048 })

export const ExperienceEndpointSchema = t.Object(
  {
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the configuration information for the endpoint for your Amazon Kendra experience.',
  },
)

export const ExperienceEndpointsSchema = t.Array(ExperienceEndpointSchema, {
  minItems: 1,
  maxItems: 2,
})

export const ExperienceStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING', 'FAILED'], {
  default: undefined,
})

export const DescribeExperienceResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ExperienceIdSchema, t.Unknown()])),
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ExperienceNameSchema, t.Unknown()])),
  Endpoints: t.Optional(t.Intersect([ExperienceEndpointsSchema, t.Unknown()])),
  Configuration: t.Optional(t.Intersect([ExperienceConfigurationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ExperienceStatusSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
})

export const DescribeExperienceRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DescribeExperienceRequest' },
)

export const FaqStatusSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'ACTIVE', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const DescribeFaqResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([FaqIdSchema, t.Unknown()])),
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([FaqNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  S3Path: t.Optional(S3PathSchema),
  Status: t.Optional(t.Intersect([FaqStatusSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  FileFormat: t.Optional(t.Intersect([FaqFileFormatSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
})

export const DescribeFaqRequestSchema = t.Object(
  {
    Id: t.Intersect([FaqIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DescribeFaqRequest' },
)

export const FeaturedDocumentWithMetadataSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    URI: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  {
    description:
      "A featured document with its metadata information. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  },
)

export const FeaturedDocumentWithMetadataListSchema = t.Array(FeaturedDocumentWithMetadataSchema)

export const FeaturedDocumentMissingSchema = t.Object(
  { Id: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])) },
  {
    description:
      'A document ID doesn\'t exist but you have specified as a featured document. Amazon Kendra cannot feature the document if it doesn\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
  },
)

export const FeaturedDocumentMissingListSchema = t.Array(FeaturedDocumentMissingSchema)

export const DescribeFeaturedResultsSetResponseSchema = t.Object({
  FeaturedResultsSetId: t.Optional(t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()])),
  FeaturedResultsSetName: t.Optional(t.Intersect([FeaturedResultsSetNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([FeaturedResultsSetDescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([FeaturedResultsSetStatusSchema, t.Unknown()])),
  QueryTexts: t.Optional(t.Intersect([QueryTextListSchema, t.Unknown()])),
  FeaturedDocumentsWithMetadata: t.Optional(
    t.Intersect([FeaturedDocumentWithMetadataListSchema, t.Unknown()]),
  ),
  FeaturedDocumentsMissing: t.Optional(
    t.Intersect([FeaturedDocumentMissingListSchema, t.Unknown()]),
  ),
  LastUpdatedTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const DescribeFeaturedResultsSetRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    FeaturedResultsSetId: t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()]),
  },
  { title: 'DescribeFeaturedResultsSetRequest' },
)

export const IndexStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'FAILED', 'UPDATING', 'SYSTEM_UPDATING'],
  { default: undefined },
)

export const DocumentMetadataConfigurationNameSchema = t.String({ minLength: 1, maxLength: 30 })

export const DocumentAttributeValueTypeSchema = t.UnionEnum(
  ['STRING_VALUE', 'STRING_LIST_VALUE', 'LONG_VALUE', 'DATE_VALUE'],
  { default: undefined },
)

export const DocumentMetadataBooleanSchema = t.Boolean()

export const ImportanceSchema = t.Integer({ minimum: 1, maximum: 10 })

export const DurationSchema = t.String({ pattern: '[0-9]+[s]', minLength: 1, maxLength: 10 })

export const OrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ValueImportanceMapSchema = t.Record(t.String(), ImportanceSchema)

export const RelevanceSchema = t.Object(
  {
    Freshness: t.Optional(t.Intersect([DocumentMetadataBooleanSchema, t.Unknown()])),
    Importance: t.Optional(t.Intersect([ImportanceSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    RankOrder: t.Optional(t.Intersect([OrderSchema, t.Unknown()])),
    ValueImportanceMap: t.Optional(t.Intersect([ValueImportanceMapSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
  },
)

export const SearchSchema = t.Object(
  {
    Facetable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Searchable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Displayable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Sortable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides information about how a custom index field is used during a search.' },
)

export const DocumentMetadataConfigurationSchema = t.Object(
  {
    Name: t.Intersect([DocumentMetadataConfigurationNameSchema, t.Unknown()]),
    Type: t.Intersect([DocumentAttributeValueTypeSchema, t.Unknown()]),
    Relevance: t.Optional(t.Intersect([RelevanceSchema, t.Unknown()])),
    Search: t.Optional(t.Intersect([SearchSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the properties, such as relevance tuning and searchability, of an index field.',
  },
)

export const DocumentMetadataConfigurationListSchema = t.Array(
  DocumentMetadataConfigurationSchema,
  { minItems: 0, maxItems: 500 },
)

export const IndexedQuestionAnswersCountSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const FaqStatisticsSchema = t.Object(
  { IndexedQuestionAnswersCount: t.Intersect([IndexedQuestionAnswersCountSchema, t.Unknown()]) },
  {
    description:
      'Provides statistical information about the FAQ questions and answers contained in an index.',
  },
)

export const IndexedTextDocumentsCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const IndexedTextBytesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TextDocumentStatisticsSchema = t.Object(
  {
    IndexedTextDocumentsCount: t.Intersect([IndexedTextDocumentsCountSchema, t.Unknown()]),
    IndexedTextBytes: t.Intersect([IndexedTextBytesSchema, t.Unknown()]),
  },
  { description: 'Provides information about text documents indexed in an index.' },
)

export const IndexStatisticsSchema = t.Object(
  {
    FaqStatistics: t.Intersect([FaqStatisticsSchema, t.Unknown()]),
    TextDocumentStatistics: t.Intersect([TextDocumentStatisticsSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the number of documents and the number of questions and answers in an index.',
  },
)

export const StorageCapacityUnitSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const QueryCapacityUnitSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CapacityUnitsConfigurationSchema = t.Object(
  {
    StorageCapacityUnits: t.Intersect([StorageCapacityUnitSchema, t.Unknown()]),
    QueryCapacityUnits: t.Intersect([QueryCapacityUnitSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies additional capacity units configured for your Enterprise Edition index. You can add and remove capacity units to fit your usage requirements.',
  },
)

export const DescribeIndexResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Edition: t.Optional(t.Intersect([IndexEditionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ServerSideEncryptionConfiguration: t.Optional(
    t.Intersect([ServerSideEncryptionConfigurationSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([IndexStatusSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DocumentMetadataConfigurations: t.Optional(
    t.Intersect([DocumentMetadataConfigurationListSchema, t.Unknown()]),
  ),
  IndexStatistics: t.Optional(t.Intersect([IndexStatisticsSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CapacityUnits: t.Optional(t.Intersect([CapacityUnitsConfigurationSchema, t.Unknown()])),
  UserTokenConfigurations: t.Optional(t.Intersect([UserTokenConfigurationListSchema, t.Unknown()])),
  UserContextPolicy: t.Optional(t.Intersect([UserContextPolicySchema, t.Unknown()])),
  UserGroupResolutionConfiguration: t.Optional(
    t.Intersect([UserGroupResolutionConfigurationSchema, t.Unknown()]),
  ),
})

export const DescribeIndexRequestSchema = t.Object(
  { Id: t.Intersect([IndexIdSchema, t.Unknown()]) },
  { title: 'DescribeIndexRequest' },
)

export const PrincipalMappingStatusSchema = t.UnionEnum(
  ['FAILED', 'SUCCEEDED', 'PROCESSING', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const FailureReasonSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 2048 })

export const GroupOrderingIdSummarySchema = t.Object(
  {
    Status: t.Optional(t.Intersect([PrincipalMappingStatusSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ReceivedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    OrderingId: t.Optional(t.Intersect([PrincipalOrderingIdSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
  },
)

export const GroupOrderingIdSummariesSchema = t.Array(GroupOrderingIdSummarySchema, {
  maxItems: 10,
})

export const DescribePrincipalMappingResponseSchema = t.Object({
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
  GroupId: t.Optional(t.Intersect([GroupIdSchema, t.Unknown()])),
  GroupOrderingIdSummaries: t.Optional(t.Intersect([GroupOrderingIdSummariesSchema, t.Unknown()])),
})

export const DescribePrincipalMappingRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
    GroupId: t.Intersect([GroupIdSchema, t.Unknown()]),
  },
  { title: 'DescribePrincipalMappingRequest' },
)

export const QuerySuggestionsBlockListStatusSchema = t.UnionEnum(
  ['ACTIVE', 'CREATING', 'DELETING', 'UPDATING', 'ACTIVE_BUT_UPDATE_FAILED', 'FAILED'],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeQuerySuggestionsBlockListResponseSchema = t.Object({
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([QuerySuggestionsBlockListNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([QuerySuggestionsBlockListStatusSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  SourceS3Path: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
  ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  FileSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
})

export const DescribeQuerySuggestionsBlockListRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()]),
  },
  { title: 'DescribeQuerySuggestionsBlockListRequest' },
)

export const ModeSchema = t.UnionEnum(['ENABLED', 'LEARN_ONLY'], { default: undefined })

export const QuerySuggestionsStatusSchema = t.UnionEnum(['ACTIVE', 'UPDATING'], {
  default: undefined,
})

export const ObjectBooleanSchema = t.Boolean()

export const MinimumNumberOfQueryingUsersSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const MinimumQueryCountSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const DescribeQuerySuggestionsConfigResponseSchema = t.Object({
  Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([QuerySuggestionsStatusSchema, t.Unknown()])),
  QueryLogLookBackWindowInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  IncludeQueriesWithoutUserInformation: t.Optional(t.Intersect([ObjectBooleanSchema, t.Unknown()])),
  MinimumNumberOfQueryingUsers: t.Optional(
    t.Intersect([MinimumNumberOfQueryingUsersSchema, t.Unknown()]),
  ),
  MinimumQueryCount: t.Optional(t.Intersect([MinimumQueryCountSchema, t.Unknown()])),
  LastSuggestionsBuildTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastClearTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TotalSuggestionsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const DescribeQuerySuggestionsConfigRequestSchema = t.Object(
  { IndexId: t.Intersect([IndexIdSchema, t.Unknown()]) },
  { title: 'DescribeQuerySuggestionsConfigRequest' },
)

export const ThesaurusStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'UPDATING', 'ACTIVE_BUT_UPDATE_FAILED', 'FAILED'],
  { default: undefined },
)

export const DescribeThesaurusResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ThesaurusIdSchema, t.Unknown()])),
  IndexId: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ThesaurusNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ThesaurusStatusSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  SourceS3Path: t.Optional(S3PathSchema),
  FileSizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  TermCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  SynonymRuleCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const DescribeThesaurusRequestSchema = t.Object(
  {
    Id: t.Intersect([ThesaurusIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'DescribeThesaurusRequest' },
)

export const DisassociateEntitiesFromExperienceResponseSchema = t.Object({
  FailedEntityList: t.Optional(t.Intersect([FailedEntityListSchema, t.Unknown()])),
})

export const DisassociateEntityListSchema = t.Array(EntityConfigurationSchema, {
  minItems: 1,
  maxItems: 40,
})

export const DisassociateEntitiesFromExperienceRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    EntityList: t.Intersect([DisassociateEntityListSchema, t.Unknown()]),
  },
  { title: 'DisassociateEntitiesFromExperienceRequest' },
)

export const DisassociatePersonasFromEntitiesResponseSchema = t.Object({
  FailedEntityList: t.Optional(t.Intersect([FailedEntityListSchema, t.Unknown()])),
})

export const EntityIdsListSchema = t.Array(EntityIdSchema, { minItems: 1, maxItems: 25 })

export const DisassociatePersonasFromEntitiesRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    EntityIds: t.Intersect([EntityIdsListSchema, t.Unknown()]),
  },
  { title: 'DisassociatePersonasFromEntitiesRequest' },
)

export const QuerySuggestionsIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const ResultIdSchema = t.String({ minLength: 1, maxLength: 73 })

export const SuggestionHighlightSchema = t.Object(
  {
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The text highlights for a single query suggestion.' },
)

export const SuggestionHighlightListSchema = t.Array(SuggestionHighlightSchema)

export const SuggestionTextWithHighlightsSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Highlights: t.Optional(t.Intersect([SuggestionHighlightListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides text and information about where to highlight the query suggestion text.',
  },
)

export const SuggestionValueSchema = t.Object(
  { Text: t.Optional(t.Intersect([SuggestionTextWithHighlightsSchema, t.Unknown()])) },
  { description: 'The <code>SuggestionTextWithHighlights</code> structure information.' },
)

export const SuggestionSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResultIdSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([SuggestionValueSchema, t.Unknown()])),
  },
  { description: 'A single query suggestion.' },
)

export const SuggestionListSchema = t.Array(SuggestionSchema)

export const GetQuerySuggestionsResponseSchema = t.Object({
  QuerySuggestionsId: t.Optional(t.Intersect([QuerySuggestionsIdSchema, t.Unknown()])),
  Suggestions: t.Optional(t.Intersect([SuggestionListSchema, t.Unknown()])),
})

export const SuggestionQueryTextSchema = t.String({ pattern: '^\\P{C}*$' })

export const GetQuerySuggestionsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    QueryText: t.Intersect([SuggestionQueryTextSchema, t.Unknown()]),
    MaxSuggestionsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'GetQuerySuggestionsRequest' },
)

export const TimeRangeSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides a range of time.' },
)

export const SnapshotsDataHeaderFieldsSchema = t.Array(StringSchema)

export const SnapshotsDataRecordSchema = t.Array(StringSchema)

export const SnapshotsDataRecordsSchema = t.Array(SnapshotsDataRecordSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 800 })

export const GetSnapshotsResponseSchema = t.Object({
  SnapShotTimeFilter: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
  SnapshotsDataHeader: t.Optional(t.Intersect([SnapshotsDataHeaderFieldsSchema, t.Unknown()])),
  SnapshotsData: t.Optional(t.Intersect([SnapshotsDataRecordsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IntervalSchema = t.UnionEnum(
  ['THIS_MONTH', 'THIS_WEEK', 'ONE_WEEK_AGO', 'TWO_WEEKS_AGO', 'ONE_MONTH_AGO', 'TWO_MONTHS_AGO'],
  { default: undefined },
)

export const MetricTypeSchema = t.UnionEnum(
  [
    'QUERIES_BY_COUNT',
    'QUERIES_BY_ZERO_CLICK_RATE',
    'QUERIES_BY_ZERO_RESULT_RATE',
    'DOCS_BY_CLICK_COUNT',
    'AGG_QUERY_DOC_METRICS',
    'TREND_QUERY_DOC_METRICS',
  ],
  { default: undefined },
)

export const GetSnapshotsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Interval: t.Intersect([IntervalSchema, t.Unknown()]),
    MetricType: t.Intersect([MetricTypeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'GetSnapshotsRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const AccessControlConfigurationSummarySchema = t.Object(
  { Id: t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]) },
  {
    description:
      'Summary information on an access control configuration that you created for your documents in an index.',
  },
)

export const AccessControlConfigurationSummaryListSchema = t.Array(
  AccessControlConfigurationSummarySchema,
)

export const ListAccessControlConfigurationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AccessControlConfigurations: t.Intersect([
    AccessControlConfigurationSummaryListSchema,
    t.Unknown(),
  ]),
})

export const MaxResultsIntegerForListAccessControlConfigurationsRequestSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListAccessControlConfigurationsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListAccessControlConfigurationsRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListAccessControlConfigurationsRequest' },
)

export const DataSourceSyncJobStatusSchema = t.UnionEnum(
  ['FAILED', 'SUCCEEDED', 'SYNCING', 'INCOMPLETE', 'STOPPING', 'ABORTED', 'SYNCING_INDEXING'],
  { default: undefined },
)

export const MetricValueSchema = t.String({ pattern: '(([1-9][0-9]*)|0)' })

export const DataSourceSyncJobMetricsSchema = t.Object(
  {
    DocumentsAdded: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    DocumentsModified: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    DocumentsDeleted: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    DocumentsFailed: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    DocumentsScanned: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  {
    description:
      'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
  },
)

export const DataSourceSyncJobSchema = t.Object(
  {
    ExecutionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataSourceSyncJobStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    DataSourceErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([DataSourceSyncJobMetricsSchema, t.Unknown()])),
  },
  { description: 'Provides information about a data source synchronization job.' },
)

export const DataSourceSyncJobHistoryListSchema = t.Array(DataSourceSyncJobSchema)

export const ListDataSourceSyncJobsResponseSchema = t.Object({
  History: t.Optional(t.Intersect([DataSourceSyncJobHistoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListDataSourceSyncJobsRequestSchema = t.Integer({
  minimum: 1,
  maximum: 10,
})

export const ListDataSourceSyncJobsRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListDataSourceSyncJobsRequestSchema, t.Unknown()]),
    ),
    StartTimeFilter: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
    StatusFilter: t.Optional(t.Intersect([DataSourceSyncJobStatusSchema, t.Unknown()])),
  },
  { title: 'ListDataSourceSyncJobsRequest' },
)

export const DataSourceSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DataSourceNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataSourceStatusSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  },
  { description: 'Summary information for a Amazon Kendra data source.' },
)

export const DataSourceSummaryListSchema = t.Array(DataSourceSummarySchema)

export const ListDataSourcesResponseSchema = t.Object({
  SummaryItems: t.Optional(t.Intersect([DataSourceSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListDataSourcesRequestSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListDataSourcesRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListDataSourcesRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListDataSourcesRequest' },
)

export const PersonasSummarySchema = t.Object(
  {
    EntityId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Persona: t.Optional(t.Intersect([PersonaSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information for users or groups in your IAM Identity Center identity source. This applies to users and groups with specific permissions that define their level of access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export const PersonasSummaryListSchema = t.Array(PersonasSummarySchema)

export const ListEntityPersonasResponseSchema = t.Object({
  SummaryItems: t.Optional(t.Intersect([PersonasSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListEntityPersonasRequestSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListEntityPersonasRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListEntityPersonasRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListEntityPersonasRequest' },
)

export const NameTypeSchema = t.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 100 })

export const EntityDisplayDataSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    IdentifiedUserName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([NameTypeSchema, t.Unknown()])),
  },
  { description: 'Information about the user entity.' },
)

export const ExperienceEntitiesSummarySchema = t.Object(
  {
    EntityId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    EntityType: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    DisplayData: t.Optional(t.Intersect([EntityDisplayDataSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information for users or groups in your IAM Identity Center identity source with granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export const ExperienceEntitiesSummaryListSchema = t.Array(ExperienceEntitiesSummarySchema)

export const ListExperienceEntitiesResponseSchema = t.Object({
  SummaryItems: t.Optional(t.Intersect([ExperienceEntitiesSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListExperienceEntitiesRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListExperienceEntitiesRequest' },
)

export const ExperiencesSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ExperienceNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ExperienceIdSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ExperienceStatusSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([ExperienceEndpointsSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information for your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export const ExperiencesSummaryListSchema = t.Array(ExperiencesSummarySchema)

export const ListExperiencesResponseSchema = t.Object({
  SummaryItems: t.Optional(t.Intersect([ExperiencesSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListExperiencesRequestSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListExperiencesRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListExperiencesRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListExperiencesRequest' },
)

export const FaqSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([FaqIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([FaqNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FaqStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FileFormat: t.Optional(t.Intersect([FaqFileFormatSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information for frequently asked questions and answers included in an index.',
  },
)

export const FaqSummaryItemsSchema = t.Array(FaqSummarySchema)

export const ListFaqsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FaqSummaryItems: t.Optional(t.Intersect([FaqSummaryItemsSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListFaqsRequestSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListFaqsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerForListFaqsRequestSchema, t.Unknown()])),
  },
  { title: 'ListFaqsRequest' },
)

export const FeaturedResultsSetSummarySchema = t.Object(
  {
    FeaturedResultsSetId: t.Optional(t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()])),
    FeaturedResultsSetName: t.Optional(t.Intersect([FeaturedResultsSetNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeaturedResultsSetStatusSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Summary information for a set of featured results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  },
)

export const FeaturedResultsSetSummaryItemsSchema = t.Array(FeaturedResultsSetSummarySchema)

export const ListFeaturedResultsSetsResponseSchema = t.Object({
  FeaturedResultsSetSummaryItems: t.Optional(
    t.Intersect([FeaturedResultsSetSummaryItemsSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListFeaturedResultsSetsRequestSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListFeaturedResultsSetsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListFeaturedResultsSetsRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListFeaturedResultsSetsRequest' },
)

export const GroupSummarySchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([GroupIdSchema, t.Unknown()])),
    OrderingId: t.Optional(t.Intersect([PrincipalOrderingIdSchema, t.Unknown()])),
  },
  { description: 'Summary information for groups.' },
)

export const ListOfGroupSummariesSchema = t.Array(GroupSummarySchema)

export const ListGroupsOlderThanOrderingIdResponseSchema = t.Object({
  GroupsSummaries: t.Optional(t.Intersect([ListOfGroupSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListPrincipalsRequestSchema = t.Integer({
  minimum: 1,
  maximum: 10,
})

export const ListGroupsOlderThanOrderingIdRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
    OrderingId: t.Intersect([PrincipalOrderingIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListPrincipalsRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListGroupsOlderThanOrderingIdRequest' },
)

export const IndexConfigurationSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IndexIdSchema, t.Unknown()])),
    Edition: t.Optional(t.Intersect([IndexEditionSchema, t.Unknown()])),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Status: t.Intersect([IndexStatusSchema, t.Unknown()]),
  },
  { description: 'Summary information on the configuration of an index.' },
)

export const IndexConfigurationSummaryListSchema = t.Array(IndexConfigurationSummarySchema)

export const ListIndicesResponseSchema = t.Object({
  IndexConfigurationSummaryItems: t.Optional(
    t.Intersect([IndexConfigurationSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListIndicesRequestSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListIndicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListIndicesRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListIndicesRequest' },
)

export const QuerySuggestionsBlockListSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([QuerySuggestionsBlockListNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QuerySuggestionsBlockListStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Summary information on a query suggestions block list.</p> <p>This includes information on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
  },
)

export const QuerySuggestionsBlockListSummaryItemsSchema = t.Array(
  QuerySuggestionsBlockListSummarySchema,
)

export const ListQuerySuggestionsBlockListsResponseSchema = t.Object({
  BlockListSummaryItems: t.Optional(
    t.Intersect([QuerySuggestionsBlockListSummaryItemsSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListQuerySuggestionsBlockListsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListQuerySuggestionsBlockListsRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListQuerySuggestionsBlockListsSchema, t.Unknown()]),
    ),
  },
  { title: 'ListQuerySuggestionsBlockListsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const ThesaurusSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ThesaurusIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ThesaurusNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ThesaurusStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An array of summary information for a thesaurus or multiple thesauri.' },
)

export const ThesaurusSummaryItemsSchema = t.Array(ThesaurusSummarySchema)

export const ListThesauriResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ThesaurusSummaryItems: t.Optional(t.Intersect([ThesaurusSummaryItemsSchema, t.Unknown()])),
})

export const MaxResultsIntegerForListThesauriRequestSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListThesauriRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(
      t.Intersect([MaxResultsIntegerForListThesauriRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'ListThesauriRequest' },
)

export const MemberGroupSchema = t.Object(
  {
    GroupId: t.Intersect([GroupIdSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
  },
  { description: 'The sub groups that belong to a group.' },
)

export const MemberGroupsSchema = t.Array(MemberGroupSchema, { minItems: 1, maxItems: 1000 })

export const UserIdSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 1024 })

export const MemberUserSchema = t.Object(
  { UserId: t.Intersect([UserIdSchema, t.Unknown()]) },
  { description: 'The users that belong to a group.' },
)

export const MemberUsersSchema = t.Array(MemberUserSchema, { minItems: 1, maxItems: 1000 })

export const GroupMembersSchema = t.Object(
  {
    MemberGroups: t.Optional(t.Intersect([MemberGroupsSchema, t.Unknown()])),
    MemberUsers: t.Optional(t.Intersect([MemberUsersSchema, t.Unknown()])),
    S3PathforGroupMembers: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
  },
  {
    description:
      'A list of users or sub groups that belong to a group. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
  },
)

export const PutPrincipalMappingRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    DataSourceId: t.Optional(t.Intersect([DataSourceIdSchema, t.Unknown()])),
    GroupId: t.Intersect([GroupIdSchema, t.Unknown()]),
    GroupMembers: t.Intersect([GroupMembersSchema, t.Unknown()]),
    OrderingId: t.Optional(t.Intersect([PrincipalOrderingIdSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'PutPrincipalMappingRequest' },
)

export const QueryIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 1,
  maxLength: 36,
})

export const QueryResultTypeSchema = t.UnionEnum(['DOCUMENT', 'QUESTION_ANSWER', 'ANSWER'], {
  default: undefined,
})

export const QueryResultFormatSchema = t.UnionEnum(['TABLE', 'TEXT'], { default: undefined })

export const AdditionalResultAttributeValueTypeSchema = t.Literal('TEXT_WITH_HIGHLIGHTS_VALUE')

export const HighlightTypeSchema = t.UnionEnum(['STANDARD', 'THESAURUS_SYNONYM'], {
  default: undefined,
})

export const HighlightSchema = t.Object(
  {
    BeginOffset: t.Intersect([IntegerSchema, t.Unknown()]),
    EndOffset: t.Intersect([IntegerSchema, t.Unknown()]),
    TopAnswer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([HighlightTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information that you can use to highlight a search result so that your users can quickly identify terms in the response.',
  },
)

export const HighlightListSchema = t.Array(HighlightSchema)

export const TextWithHighlightsSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Highlights: t.Optional(t.Intersect([HighlightListSchema, t.Unknown()])),
  },
  { description: 'Provides text and information about where to highlight the text.' },
)

export const AdditionalResultAttributeValueSchema = t.Object(
  { TextWithHighlightsValue: t.Optional(t.Intersect([TextWithHighlightsSchema, t.Unknown()])) },
  { description: 'An attribute returned with a document from a search.' },
)

export const AdditionalResultAttributeSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    ValueType: t.Intersect([AdditionalResultAttributeValueTypeSchema, t.Unknown()]),
    Value: t.Intersect([AdditionalResultAttributeValueSchema, t.Unknown()]),
  },
  { description: 'An attribute returned from an index query.' },
)

export const AdditionalResultAttributeListSchema = t.Array(AdditionalResultAttributeSchema)

export const ScoreConfidenceSchema = t.UnionEnum(
  ['VERY_HIGH', 'HIGH', 'MEDIUM', 'LOW', 'NOT_AVAILABLE'],
  { description: 'Enumeration for query score confidence.', default: undefined },
)

export const ScoreAttributesSchema = t.Object(
  { ScoreConfidence: t.Optional(t.Intersect([ScoreConfidenceSchema, t.Unknown()])) },
  {
    description:
      'Provides a relative ranking that indicates how confident Amazon Kendra is that the response matches the query.',
  },
)

export const FeedbackTokenSchema = t.String({
  pattern: '^\\P{C}*.\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export const TableCellSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TopAnswer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Highlighted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides information about a table cell in a table excerpt.' },
)

export const TableCellListSchema = t.Array(TableCellSchema)

export const TableRowSchema = t.Object(
  { Cells: t.Optional(t.Intersect([TableCellListSchema, t.Unknown()])) },
  { description: 'Information about a row in a table excerpt.' },
)

export const TableRowListSchema = t.Array(TableRowSchema)

export const TableExcerptSchema = t.Object(
  {
    Rows: t.Optional(t.Intersect([TableRowListSchema, t.Unknown()])),
    TotalNumberOfRows: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'An excerpt from a table within a document. The table excerpt displays up to five columns and three rows, depending on how many table cells are relevant to the query and how many columns are available in the original table. The top most relevant cell is displayed in the table excerpt, along with the next most relevant cells.',
  },
)

export const QueryResultItemSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResultIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([QueryResultTypeSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([QueryResultFormatSchema, t.Unknown()])),
    AdditionalAttributes: t.Optional(
      t.Intersect([AdditionalResultAttributeListSchema, t.Unknown()]),
    ),
    DocumentId: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    DocumentTitle: t.Optional(t.Intersect([TextWithHighlightsSchema, t.Unknown()])),
    DocumentExcerpt: t.Optional(t.Intersect([TextWithHighlightsSchema, t.Unknown()])),
    DocumentURI: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    DocumentAttributes: t.Optional(t.Intersect([DocumentAttributeListSchema, t.Unknown()])),
    ScoreAttributes: t.Optional(t.Intersect([ScoreAttributesSchema, t.Unknown()])),
    FeedbackToken: t.Optional(t.Intersect([FeedbackTokenSchema, t.Unknown()])),
    TableExcerpt: t.Optional(t.Intersect([TableExcerptSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A single query result.</p> <p>A query result contains information about a document returned by the query. This includes the original location of the document, a list of attributes assigned to the document, and relevant text from the document that satisfies the query.</p>',
  },
)

export const QueryResultItemListSchema = t.Array(QueryResultItemSchema)

const DocumentAttributeValueCountPairModule = t.Module({
  DocumentAttributeValueCountPair: t.Object(
    {
      DocumentAttributeValue: t.Optional(t.Intersect([DocumentAttributeValueSchema, t.Unknown()])),
      Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      FacetResults: t.Optional(t.Intersect([t.Ref('FacetResultList'), t.Unknown()])),
    },
    {
      description:
        'Provides the count of documents that match a particular attribute when doing a faceted search.',
    },
  ),
  DocumentAttributeValueCountPairList: t.Array(t.Ref('DocumentAttributeValueCountPair')),
  FacetResult: t.Object(
    {
      DocumentAttributeKey: t.Optional(t.Intersect([DocumentAttributeKeySchema, t.Unknown()])),
      DocumentAttributeValueType: t.Optional(
        t.Intersect([DocumentAttributeValueTypeSchema, t.Unknown()]),
      ),
      DocumentAttributeValueCountPairs: t.Optional(
        t.Intersect([t.Ref('DocumentAttributeValueCountPairList'), t.Unknown()]),
      ),
    },
    { description: 'The facet values for the documents in the response.' },
  ),
  FacetResultList: t.Array(t.Ref('FacetResult')),
})

export const DocumentAttributeValueCountPairSchema = DocumentAttributeValueCountPairModule.Import(
  'DocumentAttributeValueCountPair',
)

export const DocumentAttributeValueCountPairListSchema =
  DocumentAttributeValueCountPairModule.Import('DocumentAttributeValueCountPairList')

export const FacetResultSchema = DocumentAttributeValueCountPairModule.Import('FacetResult')

export const FacetResultListSchema = DocumentAttributeValueCountPairModule.Import('FacetResultList')

export const WarningMessageSchema = t.String({
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export const WarningCodeSchema = t.Literal('QUERY_LANGUAGE_INVALID_SYNTAX')

export const WarningSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([WarningMessageSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([WarningCodeSchema, t.Unknown()])),
  },
  { description: 'The warning code and message that explains a problem with a query.' },
)

export const WarningListSchema = t.Array(WarningSchema, { minItems: 1, maxItems: 1 })

export const SuggestedQueryTextSchema = t.String({ minLength: 1, maxLength: 1000 })

export const CorrectionSchema = t.Object(
  {
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Term: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CorrectedTerm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A corrected misspelled word in a query.' },
)

export const CorrectionListSchema = t.Array(CorrectionSchema)

export const SpellCorrectedQuerySchema = t.Object(
  {
    SuggestedQueryText: t.Optional(t.Intersect([SuggestedQueryTextSchema, t.Unknown()])),
    Corrections: t.Optional(t.Intersect([CorrectionListSchema, t.Unknown()])),
  },
  { description: 'A query with suggested spell corrections. ' },
)

export const SpellCorrectedQueryListSchema = t.Array(SpellCorrectedQuerySchema)

export const FeaturedResultsItemSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResultIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([QueryResultTypeSchema, t.Unknown()])),
    AdditionalAttributes: t.Optional(
      t.Intersect([AdditionalResultAttributeListSchema, t.Unknown()]),
    ),
    DocumentId: t.Optional(t.Intersect([DocumentIdSchema, t.Unknown()])),
    DocumentTitle: t.Optional(TextWithHighlightsSchema),
    DocumentExcerpt: t.Optional(TextWithHighlightsSchema),
    DocumentURI: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    DocumentAttributes: t.Optional(t.Intersect([DocumentAttributeListSchema, t.Unknown()])),
    FeedbackToken: t.Optional(t.Intersect([FeedbackTokenSchema, t.Unknown()])),
  },
  {
    description:
      "A single featured result item. A featured result is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
  },
)

export const FeaturedResultsItemListSchema = t.Array(FeaturedResultsItemSchema)

export const QueryResultSchema = t.Object({
  QueryId: t.Optional(t.Intersect([QueryIdSchema, t.Unknown()])),
  ResultItems: t.Optional(t.Intersect([QueryResultItemListSchema, t.Unknown()])),
  FacetResults: t.Optional(t.Intersect([FacetResultListSchema, t.Unknown()])),
  TotalNumberOfResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([WarningListSchema, t.Unknown()])),
  SpellCorrectedQueries: t.Optional(t.Intersect([SpellCorrectedQueryListSchema, t.Unknown()])),
  FeaturedResultsItems: t.Optional(t.Intersect([FeaturedResultsItemListSchema, t.Unknown()])),
})

export const AttributeFilterSchema = t.Recursive((Self) =>
  t.Object(
    {
      AndAllFilters: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      OrAllFilters: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      NotFilter: t.Optional(t.Intersect([Self, t.Unknown()])),
      EqualsTo: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      ContainsAll: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      ContainsAny: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      GreaterThan: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      GreaterThanOrEquals: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      LessThan: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
      LessThanOrEquals: t.Optional(t.Intersect([DocumentAttributeSchema, t.Unknown()])),
    },
    {
      description:
        '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
    },
  ),
)

export const AttributeFilterListSchema = t.Array(AttributeFilterSchema)

export const TopDocumentAttributeValueCountPairsSizeSchema = t.Integer({
  minimum: 0,
  maximum: 5000,
})

export const FacetSchema = t.Recursive((Self) =>
  t.Object(
    {
      DocumentAttributeKey: t.Optional(t.Intersect([DocumentAttributeKeySchema, t.Unknown()])),
      Facets: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      MaxResults: t.Optional(
        t.Intersect([TopDocumentAttributeValueCountPairsSizeSchema, t.Unknown()]),
      ),
    },
    {
      description:
        '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
    },
  ),
)

export const FacetListSchema = t.Array(FacetSchema)

export const DocumentAttributeKeyListSchema = t.Array(DocumentAttributeKeySchema, {
  minItems: 1,
  maxItems: 100,
})

export const DocumentRelevanceConfigurationSchema = t.Object(
  {
    Name: t.Intersect([DocumentMetadataConfigurationNameSchema, t.Unknown()]),
    Relevance: t.Intersect([RelevanceSchema, t.Unknown()]),
  },
  { description: 'Overrides the document relevance properties of a custom index field.' },
)

export const DocumentRelevanceOverrideConfigurationListSchema = t.Array(
  DocumentRelevanceConfigurationSchema,
  { minItems: 0, maxItems: 500 },
)

export const SortOrderSchema = t.UnionEnum(['DESC', 'ASC'], { default: undefined })

export const SortingConfigurationSchema = t.Object(
  {
    DocumentAttributeKey: t.Intersect([DocumentAttributeKeySchema, t.Unknown()]),
    SortOrder: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Specifies the document attribute to use to sort the response to a Amazon Kendra query. You can specify a single attribute for sorting. The attribute must have the <code>Sortable</code> flag set to <code>true</code>, otherwise Amazon Kendra returns an exception.</p> <p>You can sort attributes of the following types.</p> <ul> <li> <p>Date value</p> </li> <li> <p>Long value</p> </li> <li> <p>String value</p> </li> </ul> <p>You can't sort attributes of the following type.</p> <ul> <li> <p>String list value</p> </li> </ul>",
  },
)

export const TokenSchema = t.String({ pattern: '^\\P{C}*$', minLength: 1, maxLength: 100000 })

export const GroupsSchema = t.Array(PrincipalNameSchema, { minItems: 1, maxItems: 2048 })

export const DataSourceGroupSchema = t.Object(
  {
    GroupId: t.Intersect([PrincipalNameSchema, t.Unknown()]),
    DataSourceId: t.Intersect([DataSourceIdSchema, t.Unknown()]),
  },
  { description: 'Data source information for user context filtering.' },
)

export const DataSourceGroupsSchema = t.Array(DataSourceGroupSchema, {
  minItems: 1,
  maxItems: 2048,
})

export const UserContextSchema = t.Object(
  {
    Token: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([PrincipalNameSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupsSchema, t.Unknown()])),
    DataSourceGroups: t.Optional(t.Intersect([DataSourceGroupsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides information about the user context for an Amazon Kendra index.</p> <p>User context filtering is a kind of personalized search with the benefit of controlling access to documents. For example, not all teams that search the company portal for information should access top-secret company documents, nor are these documents relevant to all users. Only specific users or groups of teams given access to top-secret documents should see these documents in their search results.</p> <p>You provide one of the following:</p> <ul> <li> <p>User token</p> </li> <li> <p>User ID, the groups the user belongs to, and any data sources the groups can access.</p> </li> </ul> <p>If you provide both, an exception is thrown.</p>',
  },
)

export const VisitorIdSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 256,
})

export const SpellCorrectionConfigurationSchema = t.Object(
  { IncludeQuerySpellCheckSuggestions: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '<p>Provides the configuration information for suggested query spell corrections.</p> <p>Suggested spell corrections are based on words that appear in your indexed documents and how closely a corrected word matches a misspelled word.</p> <p>This feature is designed with certain defaults or limits. For information on the current limits and how to request more support for some limits, see the <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-spell-check.html">Spell Checker documentation</a>.</p>',
  },
)

export const QueryRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    QueryText: t.Optional(t.Intersect([QueryTextSchema, t.Unknown()])),
    AttributeFilter: t.Optional(t.Intersect([AttributeFilterSchema, t.Unknown()])),
    Facets: t.Optional(t.Intersect([FacetListSchema, t.Unknown()])),
    RequestedDocumentAttributes: t.Optional(
      t.Intersect([DocumentAttributeKeyListSchema, t.Unknown()]),
    ),
    QueryResultTypeFilter: t.Optional(t.Intersect([QueryResultTypeSchema, t.Unknown()])),
    DocumentRelevanceOverrideConfigurations: t.Optional(
      t.Intersect([DocumentRelevanceOverrideConfigurationListSchema, t.Unknown()]),
    ),
    PageNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SortingConfiguration: t.Optional(t.Intersect([SortingConfigurationSchema, t.Unknown()])),
    UserContext: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    VisitorId: t.Optional(t.Intersect([VisitorIdSchema, t.Unknown()])),
    SpellCorrectionConfiguration: t.Optional(
      t.Intersect([SpellCorrectionConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'QueryRequest' },
)

export const StartDataSourceSyncJobResponseSchema = t.Object({
  ExecutionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartDataSourceSyncJobRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'StartDataSourceSyncJobRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const StopDataSourceSyncJobRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
  },
  { title: 'StopDataSourceSyncJobRequest' },
)

export const ClickFeedbackSchema = t.Object(
  {
    ResultId: t.Intersect([ResultIdSchema, t.Unknown()]),
    ClickTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Gathers information about when a particular result was clicked by a user. Your application uses the <code>SubmitFeedback</code> API to provide click information.',
  },
)

export const ClickFeedbackListSchema = t.Array(ClickFeedbackSchema)

export const RelevanceTypeSchema = t.UnionEnum(['RELEVANT', 'NOT_RELEVANT'], { default: undefined })

export const RelevanceFeedbackSchema = t.Object(
  {
    ResultId: t.Intersect([ResultIdSchema, t.Unknown()]),
    RelevanceValue: t.Intersect([RelevanceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Provides feedback on how relevant a document is to a search. Your application uses the <code>SubmitFeedback</code> API to provide relevance information.',
  },
)

export const RelevanceFeedbackListSchema = t.Array(RelevanceFeedbackSchema)

export const SubmitFeedbackRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    QueryId: t.Intersect([QueryIdSchema, t.Unknown()]),
    ClickFeedbackItems: t.Optional(t.Intersect([ClickFeedbackListSchema, t.Unknown()])),
    RelevanceFeedbackItems: t.Optional(t.Intersect([RelevanceFeedbackListSchema, t.Unknown()])),
  },
  { title: 'SubmitFeedbackRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAccessControlConfigurationResponseSchema = t.Object({})

export const UpdateAccessControlConfigurationRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([AccessControlConfigurationIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([AccessControlConfigurationNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AccessControlList: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
    HierarchicalAccessControlList: t.Optional(
      t.Intersect([HierarchicalPrincipalListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateAccessControlConfigurationRequest' },
)

export const UpdateDataSourceRequestSchema = t.Object(
  {
    Id: t.Intersect([DataSourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([DataSourceNameSchema, t.Unknown()])),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Configuration: t.Optional(t.Intersect([DataSourceConfigurationSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([DataSourceVpcConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScanScheduleSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    CustomDocumentEnrichmentConfiguration: t.Optional(
      t.Intersect([CustomDocumentEnrichmentConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDataSourceRequest' },
)

export const UpdateExperienceRequestSchema = t.Object(
  {
    Id: t.Intersect([ExperienceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ExperienceNameSchema, t.Unknown()])),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ExperienceConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateExperienceRequest' },
)

export const UpdateFeaturedResultsSetResponseSchema = t.Object({
  FeaturedResultsSet: t.Optional(t.Intersect([FeaturedResultsSetSchema, t.Unknown()])),
})

export const UpdateFeaturedResultsSetRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    FeaturedResultsSetId: t.Intersect([FeaturedResultsSetIdSchema, t.Unknown()]),
    FeaturedResultsSetName: t.Optional(t.Intersect([FeaturedResultsSetNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([FeaturedResultsSetDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeaturedResultsSetStatusSchema, t.Unknown()])),
    QueryTexts: t.Optional(t.Intersect([QueryTextListSchema, t.Unknown()])),
    FeaturedDocuments: t.Optional(t.Intersect([FeaturedDocumentListSchema, t.Unknown()])),
  },
  { title: 'UpdateFeaturedResultsSetRequest' },
)

export const UpdateIndexRequestSchema = t.Object(
  {
    Id: t.Intersect([IndexIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DocumentMetadataConfigurationUpdates: t.Optional(
      t.Intersect([DocumentMetadataConfigurationListSchema, t.Unknown()]),
    ),
    CapacityUnits: t.Optional(t.Intersect([CapacityUnitsConfigurationSchema, t.Unknown()])),
    UserTokenConfigurations: t.Optional(
      t.Intersect([UserTokenConfigurationListSchema, t.Unknown()]),
    ),
    UserContextPolicy: t.Optional(t.Intersect([UserContextPolicySchema, t.Unknown()])),
    UserGroupResolutionConfiguration: t.Optional(
      t.Intersect([UserGroupResolutionConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateIndexRequest' },
)

export const UpdateQuerySuggestionsBlockListRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Id: t.Intersect([QuerySuggestionsBlockListIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([QuerySuggestionsBlockListNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    SourceS3Path: t.Optional(t.Intersect([S3PathSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateQuerySuggestionsBlockListRequest' },
)

export const UpdateQuerySuggestionsConfigRequestSchema = t.Object(
  {
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
    QueryLogLookBackWindowInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IncludeQueriesWithoutUserInformation: t.Optional(
      t.Intersect([ObjectBooleanSchema, t.Unknown()]),
    ),
    MinimumNumberOfQueryingUsers: t.Optional(
      t.Intersect([MinimumNumberOfQueryingUsersSchema, t.Unknown()]),
    ),
    MinimumQueryCount: t.Optional(t.Intersect([MinimumQueryCountSchema, t.Unknown()])),
  },
  { title: 'UpdateQuerySuggestionsConfigRequest' },
)

export const UpdateThesaurusRequestSchema = t.Object(
  {
    Id: t.Intersect([ThesaurusIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ThesaurusNameSchema, t.Unknown()])),
    IndexId: t.Intersect([IndexIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    SourceS3Path: t.Optional(S3PathSchema),
  },
  { title: 'UpdateThesaurusRequest' },
)

export const ValueImportanceMapKeySchema = t.String({ minLength: 1, maxLength: 50 })
