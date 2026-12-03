import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EntityIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(47),
  ),
  v.metadata({ ref: 'EntityId' }),
)

export type EntityId = v.InferOutput<typeof EntityIdSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const FailedEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EntityId: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason the user or group in your IAM Identity Center identity source failed to properly configure with your Amazon Kendra experience.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information on the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
    ),
  ),
  v.metadata({ ref: 'FailedEntity' }),
)

export type FailedEntity = v.InferOutput<typeof FailedEntitySchema>

export const AssociateEntitiesToExperienceFailedEntityListSchema = v.pipe(
  v.pipe(v.array(FailedEntitySchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'AssociateEntitiesToExperienceFailedEntityList' }),
)

export type AssociateEntitiesToExperienceFailedEntityList = v.InferOutput<
  typeof AssociateEntitiesToExperienceFailedEntityListSchema
>

export const AssociateEntitiesToExperienceResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedEntityList: v.intersect([
        AssociateEntitiesToExperienceFailedEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateEntitiesToExperienceResponse' }),
)

export type AssociateEntitiesToExperienceResponse = v.InferOutput<
  typeof AssociateEntitiesToExperienceResponseSchema
>

export const ExperienceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'ExperienceId' }),
)

export type ExperienceId = v.InferOutput<typeof ExperienceIdSchema>

export const IndexIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/), v.codePoints(36)),
  v.metadata({ ref: 'IndexId' }),
)

export type IndexId = v.InferOutput<typeof IndexIdSchema>

export const EntityTypeSchema = v.pipe(
  v.picklist(['USER', 'GROUP']),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const EntityConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EntityId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
          ),
        ),
      ]),
      EntityType: v.intersect([
        EntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether you are configuring a <code>User</code> or a <code>Group</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the configuration information for users or groups in your IAM Identity Center identity source to grant access your Amazon Kendra experience.',
    ),
  ),
  v.metadata({ ref: 'EntityConfiguration' }),
)

export type EntityConfiguration = v.InferOutput<typeof EntityConfigurationSchema>

export const AssociateEntityListSchema = v.pipe(
  v.pipe(v.array(EntityConfigurationSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'AssociateEntityList' }),
)

export type AssociateEntityList = v.InferOutput<typeof AssociateEntityListSchema>

export const AssociateEntitiesToExperienceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    EntityList: v.intersect([
      AssociateEntityListSchema,
      v.pipe(
        v.any(),
        v.description('Lists users or groups in your IAM Identity Center identity source.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateEntitiesToExperienceRequest' }),
)

export type AssociateEntitiesToExperienceRequest = v.InferOutput<
  typeof AssociateEntitiesToExperienceRequestSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistException' }),
)

export type ResourceAlreadyExistException = v.InferOutput<
  typeof ResourceAlreadyExistExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const FailedEntityListSchema = v.pipe(
  v.pipe(v.array(FailedEntitySchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'FailedEntityList' }),
)

export type FailedEntityList = v.InferOutput<typeof FailedEntityListSchema>

export const AssociatePersonasToEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedEntityList: v.intersect([
        FailedEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociatePersonasToEntitiesResponse' }),
)

export type AssociatePersonasToEntitiesResponse = v.InferOutput<
  typeof AssociatePersonasToEntitiesResponseSchema
>

export const PersonaSchema = v.pipe(v.picklist(['OWNER', 'VIEWER']), v.metadata({ ref: 'Persona' }))

export type Persona = v.InferOutput<typeof PersonaSchema>

export const EntityPersonaConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EntityId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
          ),
        ),
      ]),
      Persona: v.intersect([
        PersonaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the configuration information for users or groups in your IAM Identity Center identity source for access to your Amazon Kendra experience. Specific permissions are defined for each user or group once they are granted access to your Amazon Kendra experience.',
    ),
  ),
  v.metadata({ ref: 'EntityPersonaConfiguration' }),
)

export type EntityPersonaConfiguration = v.InferOutput<typeof EntityPersonaConfigurationSchema>

export const EntityPersonaConfigurationListSchema = v.pipe(
  v.pipe(v.array(EntityPersonaConfigurationSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'EntityPersonaConfigurationList' }),
)

export type EntityPersonaConfigurationList = v.InferOutput<
  typeof EntityPersonaConfigurationListSchema
>

export const AssociatePersonasToEntitiesRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    Personas: v.intersect([
      EntityPersonaConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The personas that define the specific permissions of users or groups in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociatePersonasToEntitiesRequest' }),
)

export type AssociatePersonasToEntitiesRequest = v.InferOutput<
  typeof AssociatePersonasToEntitiesRequestSchema
>

export const DocumentIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DocumentId' }),
)

export type DocumentId = v.InferOutput<typeof DocumentIdSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist(['InternalError', 'InvalidRequest']),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const BatchDeleteDocumentResponseFailedDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The identifier of the document that couldn't be removed from the index.",
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The error code for why the document couldn't be removed from the index.",
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              "An explanation for why the document couldn't be removed from the index.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information about documents that could not be removed from an index by the <code>BatchDeleteDocument</code> API.',
    ),
  ),
  v.metadata({ ref: 'BatchDeleteDocumentResponseFailedDocument' }),
)

export type BatchDeleteDocumentResponseFailedDocument = v.InferOutput<
  typeof BatchDeleteDocumentResponseFailedDocumentSchema
>

export const BatchDeleteDocumentResponseFailedDocumentsSchema = v.pipe(
  v.array(BatchDeleteDocumentResponseFailedDocumentSchema),
  v.metadata({ ref: 'BatchDeleteDocumentResponseFailedDocuments' }),
)

export type BatchDeleteDocumentResponseFailedDocuments = v.InferOutput<
  typeof BatchDeleteDocumentResponseFailedDocumentsSchema
>

export const BatchDeleteDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedDocuments: v.intersect([
        BatchDeleteDocumentResponseFailedDocumentsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of documents that could not be removed from the index. Each entry contains an error message that indicates why the document couldn't be removed from the index.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteDocumentResponse' }),
)

export type BatchDeleteDocumentResponse = v.InferOutput<typeof BatchDeleteDocumentResponseSchema>

export const DocumentIdListSchema = v.pipe(
  v.pipe(v.array(DocumentIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DocumentIdList' }),
)

export type DocumentIdList = v.InferOutput<typeof DocumentIdListSchema>

export const DataSourceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'DataSourceId' }),
)

export type DataSourceId = v.InferOutput<typeof DataSourceIdSchema>

export const DataSourceSyncJobIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'DataSourceSyncJobId' }),
)

export type DataSourceSyncJobId = v.InferOutput<typeof DataSourceSyncJobIdSchema>

export const DataSourceSyncJobMetricTargetSchema = v.pipe(
  v.pipe(
    v.object({
      DataSourceId: v.intersect([
        DataSourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the data source that is running the sync job.')),
      ]),
      DataSourceSyncJobId: v.optional(
        v.intersect([
          DataSourceSyncJobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the sync job that is running on the data source.</p> <p>If the ID of a sync job is not provided and there is a sync job running, then the ID of this sync job is used and metrics are generated for this sync job.</p> <p>If the ID of a sync job is not provided and there is no sync job running, then no metrics are generated and documents are indexed/deleted at the index level without sync job metrics included.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Maps a particular data source sync job to a particular data source.'),
  ),
  v.metadata({ ref: 'DataSourceSyncJobMetricTarget' }),
)

export type DataSourceSyncJobMetricTarget = v.InferOutput<
  typeof DataSourceSyncJobMetricTargetSchema
>

export const BatchDeleteDocumentRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index that contains the documents to delete.'),
      ),
    ]),
    DocumentIdList: v.intersect([
      DocumentIdListSchema,
      v.pipe(
        v.any(),
        v.description('One or more identifiers for documents to delete from the index.'),
      ),
    ]),
    DataSourceSyncJobMetricTarget: v.optional(DataSourceSyncJobMetricTargetSchema),
  }),
  v.metadata({ ref: 'BatchDeleteDocumentRequest' }),
)

export type BatchDeleteDocumentRequest = v.InferOutput<typeof BatchDeleteDocumentRequestSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const FeaturedResultsSetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z-0-9]*/), v.codePoints(36)),
  v.metadata({ ref: 'FeaturedResultsSetId' }),
)

export type FeaturedResultsSetId = v.InferOutput<typeof FeaturedResultsSetIdSchema>

export const BatchDeleteFeaturedResultsSetErrorSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        FeaturedResultsSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the set of featured results that couldn't be removed from the index.",
          ),
        ),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The error code for why the set of featured results couldn't be removed from the index.",
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "An explanation for why the set of featured results couldn't be removed from the index.",
          ),
        ),
      ]),
    }),
    v.description(
      'Provides information about a set of featured results that couldn\'t be removed from an index by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteFeaturedResultsSet.html">BatchDeleteFeaturedResultsSet</a> API.',
    ),
  ),
  v.metadata({ ref: 'BatchDeleteFeaturedResultsSetError' }),
)

export type BatchDeleteFeaturedResultsSetError = v.InferOutput<
  typeof BatchDeleteFeaturedResultsSetErrorSchema
>

export const BatchDeleteFeaturedResultsSetErrorsSchema = v.pipe(
  v.array(BatchDeleteFeaturedResultsSetErrorSchema),
  v.metadata({ ref: 'BatchDeleteFeaturedResultsSetErrors' }),
)

export type BatchDeleteFeaturedResultsSetErrors = v.InferOutput<
  typeof BatchDeleteFeaturedResultsSetErrorsSchema
>

export const BatchDeleteFeaturedResultsSetResponseSchema = v.pipe(
  v.object({
    Errors: v.intersect([
      BatchDeleteFeaturedResultsSetErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The list of errors for the featured results set IDs, explaining why they couldn't be removed from the index.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteFeaturedResultsSetResponse' }),
)

export type BatchDeleteFeaturedResultsSetResponse = v.InferOutput<
  typeof BatchDeleteFeaturedResultsSetResponseSchema
>

export const FeaturedResultsSetIdListSchema = v.pipe(
  v.pipe(v.array(FeaturedResultsSetIdSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'FeaturedResultsSetIdList' }),
)

export type FeaturedResultsSetIdList = v.InferOutput<typeof FeaturedResultsSetIdListSchema>

export const BatchDeleteFeaturedResultsSetRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index used for featuring results.')),
    ]),
    FeaturedResultsSetIds: v.intersect([
      FeaturedResultsSetIdListSchema,
      v.pipe(
        v.any(),
        v.description('The identifiers of the featured results sets that you want to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteFeaturedResultsSetRequest' }),
)

export type BatchDeleteFeaturedResultsSetRequest = v.InferOutput<
  typeof BatchDeleteFeaturedResultsSetRequestSchema
>

export const BatchGetDocumentStatusResponseErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentId: v.intersect([
          DocumentIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the document whose status could not be retrieved.'),
          ),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('Indicates the source of the error.')),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'States that the API could not get the status of a document. This could be because the request is not valid or there is a system error.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides a response when the status of a document could not be retrieved.'),
  ),
  v.metadata({ ref: 'BatchGetDocumentStatusResponseError' }),
)

export type BatchGetDocumentStatusResponseError = v.InferOutput<
  typeof BatchGetDocumentStatusResponseErrorSchema
>

export const BatchGetDocumentStatusResponseErrorsSchema = v.pipe(
  v.array(BatchGetDocumentStatusResponseErrorSchema),
  v.metadata({ ref: 'BatchGetDocumentStatusResponseErrors' }),
)

export type BatchGetDocumentStatusResponseErrors = v.InferOutput<
  typeof BatchGetDocumentStatusResponseErrorsSchema
>

export const DocumentStatusSchema = v.pipe(
  v.picklist(['NOT_FOUND', 'PROCESSING', 'INDEXED', 'UPDATED', 'FAILED', 'UPDATE_FAILED']),
  v.metadata({ ref: 'DocumentStatus' }),
)

export type DocumentStatus = v.InferOutput<typeof DocumentStatusSchema>

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentId: v.intersect([
          DocumentIdSchema,
          v.pipe(v.any(), v.description('The identifier of the document.')),
        ]),
        DocumentStatus: v.intersect([
          DocumentStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current status of a document.</p> <p>If the document was submitted for deletion, the status is <code>NOT_FOUND</code> after the document is deleted.</p>',
            ),
          ),
        ]),
        FailureCode: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Indicates the source of the error.')),
        ]),
        FailureReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides detailed information about why the document couldn't be indexed. Use this information to correct the error before you resubmit the document for indexing.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about the status of documents submitted for indexing.'),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const DocumentStatusListSchema = v.pipe(
  v.array(StatusSchema),
  v.metadata({ ref: 'DocumentStatusList' }),
)

export type DocumentStatusList = v.InferOutput<typeof DocumentStatusListSchema>

export const BatchGetDocumentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        BatchGetDocumentStatusResponseErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of documents that Amazon Kendra couldn't get the status for. The list includes the ID of the document and the reason that the status couldn't be found.",
          ),
        ),
      ]),
      DocumentStatusList: v.intersect([
        DocumentStatusListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of documents. The status indicates if the document is waiting to be indexed, is in the process of indexing, has completed indexing, or failed indexing. If a document failed indexing, the status provides the reason why.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetDocumentStatusResponse' }),
)

export type BatchGetDocumentStatusResponse = v.InferOutput<
  typeof BatchGetDocumentStatusResponseSchema
>

export const DocumentAttributeKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9_][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'DocumentAttributeKey' }),
)

export type DocumentAttributeKey = v.InferOutput<typeof DocumentAttributeKeySchema>

export const DocumentAttributeStringValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DocumentAttributeStringValue' }),
)

export type DocumentAttributeStringValue = v.InferOutput<typeof DocumentAttributeStringValueSchema>

export const DocumentAttributeStringListValueSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'DocumentAttributeStringListValue' }),
)

export type DocumentAttributeStringListValue = v.InferOutput<
  typeof DocumentAttributeStringListValueSchema
>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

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

export const DocumentAttributeValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StringValue: v.intersect([
          DocumentAttributeStringValueSchema,
          v.pipe(v.any(), v.description('A string, such as "department".')),
        ]),
        StringListValue: v.intersect([
          DocumentAttributeStringListValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of strings. The default maximum length or number of strings is 10.',
            ),
          ),
        ]),
        LongValue: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('A long integer value.')),
        ]),
        DateValue: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A date expressed as an ISO 8601 string.</p> <p>It is important for the time zone to be included in the ISO 8601 date-time format. For example, 2012-03-25T12:30:10+01:00 is the ISO 8601 date-time format for March 25th 2012 at 12:30PM (plus 10 seconds) in Central European Time.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The value of a document attribute. You can only provide one value for a document attribute.',
    ),
  ),
  v.metadata({ ref: 'DocumentAttributeValue' }),
)

export type DocumentAttributeValue = v.InferOutput<typeof DocumentAttributeValueSchema>

export const DocumentAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        DocumentAttributeKeySchema,
        v.pipe(v.any(), v.description('The identifier for the attribute.')),
      ]),
      Value: v.intersect([
        DocumentAttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
    v.description(
      'A document attribute or metadata field. To create custom document attributes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-attributes.html">Custom attributes</a>.',
    ),
  ),
  v.metadata({ ref: 'DocumentAttribute' }),
)

export type DocumentAttribute = v.InferOutput<typeof DocumentAttributeSchema>

export const DocumentAttributeListSchema = v.pipe(
  v.array(DocumentAttributeSchema),
  v.metadata({ ref: 'DocumentAttributeList' }),
)

export type DocumentAttributeList = v.InferOutput<typeof DocumentAttributeListSchema>

export const DocumentInfoSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentId: v.intersect([
        DocumentIdSchema,
        v.pipe(v.any(), v.description('The identifier of the document.')),
      ]),
      Attributes: v.optional(
        v.intersect([
          DocumentAttributeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Attributes that identify a specific version of a document to check.</p> <p>The only valid attributes are:</p> <ul> <li> <p>version</p> </li> <li> <p>datasourceId</p> </li> <li> <p>jobExecutionId</p> </li> </ul> <p>The attributes follow these rules:</p> <ul> <li> <p> <code>dataSourceId</code> and <code>jobExecutionId</code> must be used together.</p> </li> <li> <p> <code>version</code> is ignored if <code>dataSourceId</code> and <code>jobExecutionId</code> are not provided.</p> </li> <li> <p>If <code>dataSourceId</code> and <code>jobExecutionId</code> are provided, but <code>version</code> is not, the version defaults to "0".</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Identifies a document for which to retrieve status information'),
  ),
  v.metadata({ ref: 'DocumentInfo' }),
)

export type DocumentInfo = v.InferOutput<typeof DocumentInfoSchema>

export const DocumentInfoListSchema = v.pipe(
  v.pipe(v.array(DocumentInfoSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DocumentInfoList' }),
)

export type DocumentInfoList = v.InferOutput<typeof DocumentInfoListSchema>

export const BatchGetDocumentStatusRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index to add documents to. The index ID is returned by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CreateIndex.html">CreateIndex </a> API.',
        ),
      ),
    ]),
    DocumentInfoList: v.intersect([
      DocumentInfoListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>DocumentInfo</code> objects that identify the documents for which to get the status. You identify the documents by their document ID and optional attributes.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetDocumentStatusRequest' }),
)

export type BatchGetDocumentStatusRequest = v.InferOutput<
  typeof BatchGetDocumentStatusRequestSchema
>

export const BatchPutDocumentResponseFailedDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentIdSchema,
          v.pipe(v.any(), v.description('The identifier of the document.')),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description('The type of error that caused the document to fail to be indexed.'),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('A description of the reason why the document could not be indexed.'),
          ),
        ]),
      }),
    ),
    v.description('Provides information about a document that could not be indexed.'),
  ),
  v.metadata({ ref: 'BatchPutDocumentResponseFailedDocument' }),
)

export type BatchPutDocumentResponseFailedDocument = v.InferOutput<
  typeof BatchPutDocumentResponseFailedDocumentSchema
>

export const BatchPutDocumentResponseFailedDocumentsSchema = v.pipe(
  v.array(BatchPutDocumentResponseFailedDocumentSchema),
  v.metadata({ ref: 'BatchPutDocumentResponseFailedDocuments' }),
)

export type BatchPutDocumentResponseFailedDocuments = v.InferOutput<
  typeof BatchPutDocumentResponseFailedDocumentsSchema
>

export const BatchPutDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedDocuments: v.intersect([
        BatchPutDocumentResponseFailedDocumentsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of documents that were not added to the index because the document failed a validation check. Each document contains an error message that indicates why the document couldn\'t be added to the index.</p> <p>If there was an error adding a document to an index the error is reported in your Amazon Web Services CloudWatch log. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/cloudwatch-logs.html">Monitoring Amazon Kendra with Amazon CloudWatch Logs</a> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchPutDocumentResponse' }),
)

export type BatchPutDocumentResponse = v.InferOutput<typeof BatchPutDocumentResponseSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(1284),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const TitleSchema = v.pipe(v.string(), v.metadata({ ref: 'Title' }))

export type Title = v.InferOutput<typeof TitleSchema>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: 'Blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectKey' }),
)

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const S3PathSchema = v.pipe(
  v.pipe(
    v.object({
      Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket that contains the file.')),
      ]),
      Key: v.intersect([
        S3ObjectKeySchema,
        v.pipe(v.any(), v.description('The name of the file.')),
      ]),
    }),
    v.description('Information required to find a specific file in an Amazon S3 bucket.'),
  ),
  v.metadata({ ref: 'S3Path' }),
)

export type S3Path = v.InferOutput<typeof S3PathSchema>

export const PrincipalNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'PrincipalName' }),
)

export type PrincipalName = v.InferOutput<typeof PrincipalNameSchema>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['USER', 'GROUP']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const ReadAccessTypeSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY']),
  v.metadata({ ref: 'ReadAccessType' }),
)

export type ReadAccessType = v.InferOutput<typeof ReadAccessTypeSchema>

export const PrincipalSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        PrincipalNameSchema,
        v.pipe(v.any(), v.description('The name of the user or group.')),
      ]),
      Type: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The type of principal.')),
      ]),
      Access: v.intersect([
        ReadAccessTypeSchema,
        v.pipe(
          v.any(),
          v.description('Whether to allow or deny document access to the principal.'),
        ),
      ]),
      DataSourceId: v.optional(
        v.intersect([
          DataSourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the data source the principal should access documents from.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides user and group information for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a>.',
    ),
  ),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const PrincipalListSchema = v.pipe(
  v.array(PrincipalSchema),
  v.metadata({ ref: 'PrincipalList' }),
)

export type PrincipalList = v.InferOutput<typeof PrincipalListSchema>

export const HierarchicalPrincipalSchema = v.pipe(
  v.pipe(
    v.object({
      PrincipalList: v.intersect([
        PrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
          ),
        ),
      ]),
    }),
    v.description(
      ' Information to define the hierarchy for which documents users should have access to. ',
    ),
  ),
  v.metadata({ ref: 'HierarchicalPrincipal' }),
)

export type HierarchicalPrincipal = v.InferOutput<typeof HierarchicalPrincipalSchema>

export const HierarchicalPrincipalListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(HierarchicalPrincipalSchema), v.minLength(1), v.maxLength(30)),
    v.description(
      'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
    ),
  ),
  v.metadata({ ref: 'HierarchicalPrincipalList' }),
)

export type HierarchicalPrincipalList = v.InferOutput<typeof HierarchicalPrincipalListSchema>

export const ContentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const AccessControlConfigurationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'AccessControlConfigurationId' }),
)

export type AccessControlConfigurationId = v.InferOutput<typeof AccessControlConfigurationIdSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        DocumentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A identifier of the document in the index.</p> <p>Note, each document ID must be unique per index. You cannot create a data source to index your documents with their unique IDs and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa. You can delete a data source and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa.</p>',
          ),
        ),
      ]),
      Title: v.optional(
        v.intersect([TitleSchema, v.pipe(v.any(), v.description('The title of the document.'))]),
      ),
      Blob: v.optional(
        v.intersect([
          BlobSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The contents of the document. </p> <p>Documents passed to the <code>Blob</code> parameter must be base64 encoded. Your code might not need to encode the document file bytes if you're using an Amazon Web Services SDK to call Amazon Kendra APIs. If you are calling the Amazon Kendra endpoint directly using REST, you must base64 encode the contents before sending.</p>",
            ),
          ),
        ]),
      ),
      S3Path: v.optional(S3PathSchema),
      Attributes: v.optional(
        v.intersect([
          DocumentAttributeListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Custom attributes to apply to the document. Use the custom attributes to provide additional information for searching, to provide facets for refining searches, and to provide additional information in the query response.</p> <p>For example, 'DataSourceId' and 'DataSourceSyncJobId' are custom attributes that provide information on the synchronization of documents running on a data source. Note, 'DataSourceSyncJobId' could be an optional custom attribute as Amazon Kendra will use the ID of a running sync job.</p>",
            ),
          ),
        ]),
      ),
      AccessControlList: v.optional(
        v.intersect([
          PrincipalListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
            ),
          ),
        ]),
      ),
      HierarchicalAccessControlList: v.optional(
        v.intersect([
          HierarchicalPrincipalListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
            ),
          ),
        ]),
      ),
      ContentType: v.optional(
        v.intersect([
          ContentTypeSchema,
          v.pipe(
            v.any(),
            v.description('The file type of the document in the <code>Blob</code> field.'),
          ),
        ]),
      ),
      AccessControlConfigurationId: v.optional(
        v.intersect([
          AccessControlConfigurationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the access control configuration that you want to apply to the document.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A document in an index.'),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentListSchema = v.pipe(
  v.pipe(v.array(DocumentSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DocumentList' }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const ConditionOperatorSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ConditionOperator' }),
)

export type ConditionOperator = v.InferOutput<typeof ConditionOperatorSchema>

export const DocumentAttributeConditionSchema = v.pipe(
  v.pipe(
    v.object({
      ConditionDocumentAttributeKey: v.intersect([
        DocumentAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier of the document attribute used for the condition.</p> <p>For example, 'Source_URI' could be an identifier for the attribute or metadata field that contains source URIs associated with the documents.</p> <p>Amazon Kendra currently does not support <code>_document_body</code> as an attribute key used for the condition.</p>",
          ),
        ),
      ]),
      Operator: v.intersect([
        ConditionOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The condition operator.</p> <p>For example, you can use 'Contains' to partially match a string.</p>",
          ),
        ),
      ]),
      ConditionOnValue: v.optional(
        v.intersect([
          DocumentAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value used by the operator.</p> <p>For example, you can specify the value 'financial' for strings in the 'Source_URI' field that partially match or contain this value.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>The condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra. You use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeTarget.html\">DocumentAttributeTarget to apply the condition</a>.</p> <p>For example, you can create the 'Department' target field and have it prefill department names associated with the documents based on information in the 'Source_URI' field. Set the condition that if the 'Source_URI' field contains 'financial' in its URI value, then prefill the target field 'Department' with the target value 'Finance' for the document.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p>",
    ),
  ),
  v.metadata({ ref: 'DocumentAttributeCondition' }),
)

export type DocumentAttributeCondition = v.InferOutput<typeof DocumentAttributeConditionSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DocumentAttributeTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TargetDocumentAttributeKey: v.intersect([
          DocumentAttributeKeySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The identifier of the target document attribute or metadata field.</p> <p>For example, 'Department' could be an identifier for the target attribute or metadata field that includes the department names associated with the documents.</p>",
            ),
          ),
        ]),
        TargetDocumentAttributeValueDeletion: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to delete the existing target value for your specified target attribute key. You cannot create a target value and set this to <code>TRUE</code>. To create a target value (<code>TargetDocumentAttributeValue</code>), set this to <code>FALSE</code>.',
            ),
          ),
        ]),
        TargetDocumentAttributeValue: v.intersect([
          DocumentAttributeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The target value you want to create for the target attribute.</p> <p>For example, 'Finance' could be the target value for the target attribute key 'Department'.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The target document attribute or metadata field you want to alter when ingesting documents into Amazon Kendra.</p> <p>For example, you can delete customer identification numbers associated with the documents, stored in the document metadata field called 'Customer_ID'. You set the target key as 'Customer_ID' and the deletion flag to <code>TRUE</code>. This removes all customer ID values in the field 'Customer_ID'. This would scrub personally identifiable information from each document's metadata.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p> <p>You can also use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeCondition.html\">DocumentAttributeCondition</a>.</p>",
    ),
  ),
  v.metadata({ ref: 'DocumentAttributeTarget' }),
)

export type DocumentAttributeTarget = v.InferOutput<typeof DocumentAttributeTargetSchema>

export const InlineCustomDocumentEnrichmentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Condition: v.intersect([
          DocumentAttributeConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration of the condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra.',
            ),
          ),
        ]),
        Target: v.intersect([
          DocumentAttributeTargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration of the target document attribute or metadata field when ingesting documents into Amazon Kendra. You can also include a value.',
            ),
          ),
        ]),
        DocumentContentDeletion: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to delete content if the condition used for the target attribute is met.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the configuration information for applying basic logic to alter document metadata and content when ingesting documents into Amazon Kendra. To apply advanced logic, to go beyond what you can do with basic logic, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_HookConfiguration.html">HookConfiguration</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'InlineCustomDocumentEnrichmentConfiguration' }),
)

export type InlineCustomDocumentEnrichmentConfiguration = v.InferOutput<
  typeof InlineCustomDocumentEnrichmentConfigurationSchema
>

export const InlineCustomDocumentEnrichmentConfigurationListSchema = v.pipe(
  v.pipe(
    v.array(InlineCustomDocumentEnrichmentConfigurationSchema),
    v.minLength(0),
    v.maxLength(100),
  ),
  v.metadata({ ref: 'InlineCustomDocumentEnrichmentConfigurationList' }),
)

export type InlineCustomDocumentEnrichmentConfigurationList = v.InferOutput<
  typeof InlineCustomDocumentEnrichmentConfigurationListSchema
>

export const LambdaArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /\/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?\//,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'LambdaArn' }),
)

export type LambdaArn = v.InferOutput<typeof LambdaArnSchema>

export const HookConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      InvocationCondition: v.optional(
        v.intersect([
          DocumentAttributeConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The condition used for when a Lambda function should be invoked.</p> <p>For example, you can specify a condition that if there are empty date-time values, then Amazon Kendra should invoke a function that inserts the current date-time.</p>',
            ),
          ),
        ]),
      ),
      LambdaArn: v.intersect([
        LambdaArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a role with permission to run a Lambda function during ingestion. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
          ),
        ),
      ]),
      S3Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stores the original, raw documents or the structured, parsed documents before and after altering them. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#cde-data-contracts-lambda">Data contracts for Lambda functions</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Provides the configuration information for invoking a Lambda function in Lambda to alter document metadata and content when ingesting documents into Amazon Kendra. You can configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PreExtractionHookConfiguration</a> if you want to apply advanced alterations on the original or raw documents. If you want to apply advanced alterations on the Amazon Kendra structured documents, you must configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PostExtractionHookConfiguration</a>. You can only invoke one Lambda function. However, this function can invoke other functions it requires.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'HookConfiguration' }),
)

export type HookConfiguration = v.InferOutput<typeof HookConfigurationSchema>

export const CustomDocumentEnrichmentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InlineConfigurations: v.intersect([
          InlineCustomDocumentEnrichmentConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information to alter document attributes or metadata fields and content when ingesting documents into Amazon Kendra.',
            ),
          ),
        ]),
        PreExtractionHookConfiguration: v.intersect([
          HookConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for invoking a Lambda function in Lambda on the original or raw documents before extracting their metadata and text. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
            ),
          ),
        ]),
        PostExtractionHookConfiguration: v.intersect([
          HookConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for invoking a Lambda function in Lambda on the structured documents with their metadata and text extracted. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
            ),
          ),
        ]),
        RoleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of a role with permission to run <code>PreExtractionHookConfiguration</code> and <code>PostExtractionHookConfiguration</code> for altering document metadata and content during the document ingestion process. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'CustomDocumentEnrichmentConfiguration' }),
)

export type CustomDocumentEnrichmentConfiguration = v.InferOutput<
  typeof CustomDocumentEnrichmentConfigurationSchema
>

export const BatchPutDocumentRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index to add the documents to. You need to create the index first using the <code>CreateIndex</code> API.',
        ),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
          ),
        ),
      ]),
    ),
    Documents: v.intersect([
      DocumentListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more documents to add to the index.</p> <p>Documents have the following file size limits.</p> <ul> <li> <p>50 MB total size for any file</p> </li> <li> <p>5 MB extracted text for any file</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
        ),
      ),
    ]),
    CustomDocumentEnrichmentConfiguration: v.optional(
      v.intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configuration information for altering your document metadata and content during the document ingestion process when you use the <code>BatchPutDocument</code> API.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchPutDocumentRequest' }),
)

export type BatchPutDocumentRequest = v.InferOutput<typeof BatchPutDocumentRequestSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ClearQuerySuggestionsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index you want to clear query suggestions from.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ClearQuerySuggestionsRequest' }),
)

export type ClearQuerySuggestionsRequest = v.InferOutput<typeof ClearQuerySuggestionsRequestSchema>

export const CreateAccessControlConfigurationResponseSchema = v.pipe(
  v.object({
    Id: v.intersect([
      AccessControlConfigurationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the access control configuration for your documents in an index.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAccessControlConfigurationResponse' }),
)

export type CreateAccessControlConfigurationResponse = v.InferOutput<
  typeof CreateAccessControlConfigurationResponseSchema
>

export const AccessControlConfigurationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'AccessControlConfigurationName' }),
)

export type AccessControlConfigurationName = v.InferOutput<
  typeof AccessControlConfigurationNameSchema
>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ClientTokenNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ClientTokenName' }),
)

export type ClientTokenName = v.InferOutput<typeof ClientTokenNameSchema>

export const CreateAccessControlConfigurationRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index to create an access control configuration for your documents.',
        ),
      ),
    ]),
    Name: v.intersect([
      AccessControlConfigurationNameSchema,
      v.pipe(v.any(), v.description('A name for the access control configuration.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the access control configuration.')),
      ]),
    ),
    AccessControlList: v.optional(
      v.intersect([
        PrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
          ),
        ),
      ]),
    ),
    HierarchicalAccessControlList: v.optional(
      v.intersect([
        HierarchicalPrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create an access control configuration. Multiple calls to the <code>CreateAccessControlConfiguration</code> API with the same client token will create only one access control configuration.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAccessControlConfigurationRequest' }),
)

export type CreateAccessControlConfigurationRequest = v.InferOutput<
  typeof CreateAccessControlConfigurationRequestSchema
>

export const CreateDataSourceResponseSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the data source connector.')),
    ]),
  }),
  v.metadata({ ref: 'CreateDataSourceResponse' }),
)

export type CreateDataSourceResponse = v.InferOutput<typeof CreateDataSourceResponseSchema>

export const DataSourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'DataSourceName' }),
)

export type DataSourceName = v.InferOutput<typeof DataSourceNameSchema>

export const DataSourceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataSourceType' }),
)

export type DataSourceType = v.InferOutput<typeof DataSourceTypeSchema>

export const DataSourceInclusionsExclusionsStringsMemberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  v.metadata({ ref: 'DataSourceInclusionsExclusionsStringsMember' }),
)

export type DataSourceInclusionsExclusionsStringsMember = v.InferOutput<
  typeof DataSourceInclusionsExclusionsStringsMemberSchema
>

export const DataSourceInclusionsExclusionsStringsSchema = v.pipe(
  v.pipe(
    v.array(DataSourceInclusionsExclusionsStringsMemberSchema),
    v.minLength(0),
    v.maxLength(100),
  ),
  v.metadata({ ref: 'DataSourceInclusionsExclusionsStrings' }),
)

export type DataSourceInclusionsExclusionsStrings = v.InferOutput<
  typeof DataSourceInclusionsExclusionsStringsSchema
>

export const DocumentsMetadataConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Prefix: v.intersect([
          S3ObjectKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix used to filter metadata configuration files in the Amazon Web Services S3 bucket. The S3 bucket might contain multiple metadata files. Use <code>S3Prefix</code> to include only the desired metadata files.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Document metadata files that contain information such as the document access control information, source URI, document author, and custom attributes. Each metadata file contains metadata about a single document.',
    ),
  ),
  v.metadata({ ref: 'DocumentsMetadataConfiguration' }),
)

export type DocumentsMetadataConfiguration = v.InferOutput<
  typeof DocumentsMetadataConfigurationSchema
>

export const AccessControlListConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KeyPath: v.intersect([
          S3ObjectKeySchema,
          v.pipe(
            v.any(),
            v.description('Path to the Amazon S3 bucket that contains the ACL files.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Access Control List files for the documents in a data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
    ),
  ),
  v.metadata({ ref: 'AccessControlListConfiguration' }),
)

export type AccessControlListConfiguration = v.InferOutput<
  typeof AccessControlListConfigurationSchema
>

export const S3DataSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the bucket that contains the documents.')),
      ]),
      InclusionPrefixes: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of S3 prefixes for the documents that should be included in the index.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of glob patterns for documents that should be indexed. If a document that matches an inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.txt</i> will include all text files in a directory (files with the extension .txt).</p> </li> <li> <p> <i>**/*.txt</i> will include all text files in a directory and its subdirectories.</p> </li> <li> <p> <i>*tax*</i> will include all files in a directory that contain 'tax' in the file name, such as 'tax', 'taxes', 'income_tax'.</p> </li> </ul>",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of glob patterns for documents that should not be indexed. If a document that matches an inclusion prefix or inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.png , *.jpg</i> will exclude all PNG and JPEG image files in a directory (files with the extensions .png and .jpg).</p> </li> <li> <p> <i>*internal*</i> will exclude all files in a directory that contain 'internal' in the file name, such as 'internal', 'internal_only', 'company_internal'.</p> </li> <li> <p> <i>**/*internal*</i> will exclude all internal-related files in a directory and its subdirectories.</p> </li> </ul>",
            ),
          ),
        ]),
      ),
      DocumentsMetadataConfiguration: v.optional(DocumentsMetadataConfigurationSchema),
      AccessControlListConfiguration: v.optional(
        v.intersect([
          AccessControlListConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the path to the S3 bucket that contains the user context filtering files for the data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information to connect to an Amazon S3 bucket.'),
  ),
  v.metadata({ ref: 'S3DataSourceConfiguration' }),
)

export type S3DataSourceConfiguration = v.InferOutput<typeof S3DataSourceConfigurationSchema>

export const SharePointVersionSchema = v.pipe(
  v.picklist(['SHAREPOINT_2013', 'SHAREPOINT_2016', 'SHAREPOINT_ONLINE', 'SHAREPOINT_2019']),
  v.metadata({ ref: 'SharePointVersion' }),
)

export type SharePointVersion = v.InferOutput<typeof SharePointVersionSchema>

export const UrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(https?|ftp|file):\/\/([^\s]*)/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const SharePointUrlListSchema = v.pipe(
  v.pipe(v.array(UrlSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'SharePointUrlList' }),
)

export type SharePointUrlList = v.InferOutput<typeof SharePointUrlListSchema>

export const SecretArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1284),
  ),
  v.metadata({ ref: 'SecretArn' }),
)

export type SecretArn = v.InferOutput<typeof SecretArnSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\-0-9a-zA-Z]+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdListSchema = v.pipe(
  v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(6)),
  v.metadata({ ref: 'SubnetIdList' }),
)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const VpcSecurityGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[-0-9a-zA-Z]+/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'VpcSecurityGroupId' }),
)

export type VpcSecurityGroupId = v.InferOutput<typeof VpcSecurityGroupIdSchema>

export const SecurityGroupIdListSchema = v.pipe(
  v.pipe(v.array(VpcSecurityGroupIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SecurityGroupIdList' }),
)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const DataSourceVpcConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of identifiers for subnets within your Amazon VPC. The subnets should be able to connect to each other in the VPC, and they should have outgoing access to the Internet through a NAT device.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of identifiers of security groups within your Amazon VPC. The security groups should enable Amazon Kendra to connect to the data source.',
          ),
        ),
      ]),
    }),
    v.description('Provides the configuration information to connect to an Amazon VPC.'),
  ),
  v.metadata({ ref: 'DataSourceVpcConfiguration' }),
)

export type DataSourceVpcConfiguration = v.InferOutput<typeof DataSourceVpcConfigurationSchema>

export const DataSourceFieldNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_.]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DataSourceFieldName' }),
)

export type DataSourceFieldName = v.InferOutput<typeof DataSourceFieldNameSchema>

export const DataSourceDateFieldFormatSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s).*(?<!\s)$/), v.minCodePoints(4), v.maxCodePoints(40)),
  v.metadata({ ref: 'DataSourceDateFieldFormat' }),
)

export type DataSourceDateFieldFormat = v.InferOutput<typeof DataSourceDateFieldFormatSchema>

export const IndexFieldNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(30)),
  v.metadata({ ref: 'IndexFieldName' }),
)

export type IndexFieldName = v.InferOutput<typeof IndexFieldNameSchema>

export const DataSourceToIndexFieldMappingSchema = v.pipe(
  v.pipe(
    v.object({
      DataSourceFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(v.any(), v.description('The name of the column or attribute in the data source.')),
      ]),
      DateFieldFormat: v.optional(
        v.intersect([
          DataSourceDateFieldFormatSchema,
          v.pipe(v.any(), v.description('The type of data stored in the column or attribute.')),
        ]),
      ),
      IndexFieldName: v.intersect([
        IndexFieldNameSchema,
        v.pipe(v.any(), v.description('The name of the field in the index.')),
      ]),
    }),
    v.description(
      'Maps a column or attribute in the data source to an index field. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
    ),
  ),
  v.metadata({ ref: 'DataSourceToIndexFieldMapping' }),
)

export type DataSourceToIndexFieldMapping = v.InferOutput<
  typeof DataSourceToIndexFieldMappingSchema
>

export const DataSourceToIndexFieldMappingListSchema = v.pipe(
  v.pipe(v.array(DataSourceToIndexFieldMappingSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'DataSourceToIndexFieldMappingList' }),
)

export type DataSourceToIndexFieldMappingList = v.InferOutput<
  typeof DataSourceToIndexFieldMappingListSchema
>

export const SharePointOnlineAuthenticationTypeSchema = v.pipe(
  v.picklist(['HTTP_BASIC', 'OAUTH2']),
  v.metadata({ ref: 'SharePointOnlineAuthenticationType' }),
)

export type SharePointOnlineAuthenticationType = v.InferOutput<
  typeof SharePointOnlineAuthenticationTypeSchema
>

export const HostSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([^\s]*)/), v.minCodePoints(1), v.maxCodePoints(253)),
  v.metadata({ ref: 'Host' }),
)

export type Host = v.InferOutput<typeof HostSchema>

export const PortSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  v.metadata({ ref: 'Port' }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const ProxyConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Host: v.intersect([
        HostSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the website host you want to connect to via a web proxy server.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number of the website host you want to connect to via a web proxy server. </p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
          ),
        ),
      ]),
      Credentials: v.optional(
        v.intersect([
          SecretArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>The credentials are optional. You use a secret if web proxy credentials are required to connect to a website host. Amazon Kendra currently support basic authentication to connect to a web proxy server. The secret stores your credentials.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for a web proxy to connect to website hosts.',
    ),
  ),
  v.metadata({ ref: 'ProxyConfiguration' }),
)

export type ProxyConfiguration = v.InferOutput<typeof ProxyConfigurationSchema>

export const SharePointConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SharePointVersion: v.intersect([
        SharePointVersionSchema,
        v.pipe(v.any(), v.description('The version of Microsoft SharePoint that you use.')),
      ]),
      Urls: v.intersect([
        SharePointUrlListSchema,
        v.pipe(
          v.any(),
          v.description('The Microsoft SharePoint site URLs for the documents you want to index.'),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the SharePoint instance. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-sharepoint.html">Microsoft SharePoint</a>.',
          ),
        ),
      ]),
      CrawlAttachments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index document attachments.')),
        ]),
      ),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the SharePoint change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in SharePoint.",
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to include certain documents in your SharePoint. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to exclude certain documents in your SharePoint. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Microsoft SharePoint. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map SharePoint data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to SharePoint fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The SharePoint data source field names must exist in your SharePoint custom metadata.',
            ),
          ),
        ]),
      ),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Microsoft SharePoint attribute field that contains the title of the document.',
            ),
          ),
        ]),
      ),
      DisableLocalGroups: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to disable local groups information.')),
        ]),
      ),
      SslCertificateS3Path: v.optional(
        v.intersect([
          S3PathSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to SharePoint Server if you require a secure SSL connection.</p> <p>You can generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
            ),
          ),
        ]),
      ),
      AuthenticationType: v.optional(
        v.intersect([
          SharePointOnlineAuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether you want to connect to SharePoint Online using basic authentication of user name and password, or OAuth authentication of user name, password, client ID, and client secret, or AD App-only authentication of client secret.',
            ),
          ),
        ]),
      ),
      ProxyConfiguration: v.optional(
        v.intersect([
          ProxyConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration information to connect to your Microsoft SharePoint site URLs via instance via a web proxy. You can use this option for SharePoint Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
    ),
  ),
  v.metadata({ ref: 'SharePointConfiguration' }),
)

export type SharePointConfiguration = v.InferOutput<typeof SharePointConfigurationSchema>

export const DatabaseEngineTypeSchema = v.pipe(
  v.picklist(['RDS_AURORA_MYSQL', 'RDS_AURORA_POSTGRESQL', 'RDS_MYSQL', 'RDS_POSTGRESQL']),
  v.metadata({ ref: 'DatabaseEngineType' }),
)

export type DatabaseEngineType = v.InferOutput<typeof DatabaseEngineTypeSchema>

export const DatabaseHostSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
  v.metadata({ ref: 'DatabaseHost' }),
)

export type DatabaseHost = v.InferOutput<typeof DatabaseHostSchema>

export const DatabasePortSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  v.metadata({ ref: 'DatabasePort' }),
)

export type DatabasePort = v.InferOutput<typeof DatabasePortSchema>

export const DatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DatabaseName' }),
)

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

export const TableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TableName' }),
)

export type TableName = v.InferOutput<typeof TableNameSchema>

export const ConnectionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseHost: v.intersect([
        DatabaseHostSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the host for the database. Can be either a string (host.subdomain.domain.tld) or an IPv4 or IPv6 address.',
          ),
        ),
      ]),
      DatabasePort: v.intersect([
        DatabasePortSchema,
        v.pipe(v.any(), v.description('The port that the database uses for connections.')),
      ]),
      DatabaseName: v.intersect([
        DatabaseNameSchema,
        v.pipe(v.any(), v.description('The name of the database containing the document data.')),
      ]),
      TableName: v.intersect([
        TableNameSchema,
        v.pipe(v.any(), v.description('The name of the table that contains the document data.')),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of credentials stored in Secrets Manager. The credentials should be a user/password pair. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-database.html">Using a Database Data Source</a>. For more information about Secrets Manager, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"> What Is Secrets Manager</a> in the <i> Secrets Manager </i> user guide.',
          ),
        ),
      ]),
    }),
    v.description(
      "Provides the configuration information that's required to connect to a database.",
    ),
  ),
  v.metadata({ ref: 'ConnectionConfiguration' }),
)

export type ConnectionConfiguration = v.InferOutput<typeof ConnectionConfigurationSchema>

export const ColumnNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ColumnName' }),
)

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const ChangeDetectingColumnsSchema = v.pipe(
  v.pipe(v.array(ColumnNameSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ChangeDetectingColumns' }),
)

export type ChangeDetectingColumns = v.InferOutput<typeof ChangeDetectingColumnsSchema>

export const ColumnConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentIdColumnName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description("The column that provides the document's identifier.")),
      ]),
      DocumentDataColumnName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The column that contains the contents of the document.')),
      ]),
      DocumentTitleColumnName: v.optional(
        v.intersect([
          ColumnNameSchema,
          v.pipe(v.any(), v.description('The column that contains the title of the document.')),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that map database column names to the corresponding fields in an index. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
            ),
          ),
        ]),
      ),
      ChangeDetectingColumns: v.intersect([
        ChangeDetectingColumnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'One to five columns that indicate when a document in the database has changed.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides information about how Amazon Kendra should use the columns of a database in an index.',
    ),
  ),
  v.metadata({ ref: 'ColumnConfiguration' }),
)

export type ColumnConfiguration = v.InferOutput<typeof ColumnConfigurationSchema>

export const AclConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AllowedGroupsColumnName: v.intersect([
        ColumnNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of groups, separated by semi-colons, that filters a query response based on user context. The document is only returned to users that are in one of the groups specified in the <code>UserContext</code> field of the <code>Query</code> API.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides information about the column that should be used for filtering the query response by groups.',
    ),
  ),
  v.metadata({ ref: 'AclConfiguration' }),
)

export type AclConfiguration = v.InferOutput<typeof AclConfigurationSchema>

export const QueryIdentifiersEnclosingOptionSchema = v.pipe(
  v.picklist(['DOUBLE_QUOTES', 'NONE']),
  v.metadata({ ref: 'QueryIdentifiersEnclosingOption' }),
)

export type QueryIdentifiersEnclosingOption = v.InferOutput<
  typeof QueryIdentifiersEnclosingOptionSchema
>

export const SqlConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QueryIdentifiersEnclosingOption: v.intersect([
          QueryIdentifiersEnclosingOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double quotes (") when making a database query.</p> <p>By default, Amazon Kendra passes SQL identifiers the way that they are entered into the data source configuration. It does not change the case of identifiers or enclose them in quotes.</p> <p>PostgreSQL internally converts uppercase characters to lower case characters in identifiers unless they are quoted. Choosing this option encloses identifiers in quotes so that PostgreSQL does not convert the character\'s case.</p> <p>For MySQL databases, you must enable the <code>ansi_quotes</code> option when you set this field to <code>DOUBLE_QUOTES</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides the configuration information to use a SQL database.'),
  ),
  v.metadata({ ref: 'SqlConfiguration' }),
)

export type SqlConfiguration = v.InferOutput<typeof SqlConfigurationSchema>

export const DatabaseConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseEngineType: v.intersect([
        DatabaseEngineTypeSchema,
        v.pipe(v.any(), v.description('The type of database engine that runs the database.')),
      ]),
      ConnectionConfiguration: v.intersect([
        ConnectionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description("Configuration information that's required to connect to a database."),
        ),
      ]),
      VpcConfiguration: v.optional(DataSourceVpcConfigurationSchema),
      ColumnConfiguration: v.intersect([
        ColumnConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about where the index should get the document information from the database.',
          ),
        ),
      ]),
      AclConfiguration: v.optional(
        v.intersect([
          AclConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the database column that provides information for user context filtering.',
            ),
          ),
        ]),
      ),
      SqlConfiguration: v.optional(
        v.intersect([
          SqlConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides information about how Amazon Kendra uses quote marks around SQL identifiers when querying a database data source.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information to connect to a index. '),
  ),
  v.metadata({ ref: 'DatabaseConfiguration' }),
)

export type DatabaseConfiguration = v.InferOutput<typeof DatabaseConfigurationSchema>

export const SalesforceStandardObjectNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'SalesforceStandardObjectName' }),
)

export type SalesforceStandardObjectName = v.InferOutput<typeof SalesforceStandardObjectNameSchema>

export const SalesforceStandardObjectConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        SalesforceStandardObjectNameSchema,
        v.pipe(v.any(), v.description('The name of the standard object.')),
      ]),
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the field in the standard object table that contains the document contents.',
          ),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the field in the standard object table that contains the document title.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps attributes or field names of the standard object to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information for indexing a single standard object.'),
  ),
  v.metadata({ ref: 'SalesforceStandardObjectConfiguration' }),
)

export type SalesforceStandardObjectConfiguration = v.InferOutput<
  typeof SalesforceStandardObjectConfigurationSchema
>

export const SalesforceStandardObjectConfigurationListSchema = v.pipe(
  v.pipe(v.array(SalesforceStandardObjectConfigurationSchema), v.minLength(1), v.maxLength(17)),
  v.metadata({ ref: 'SalesforceStandardObjectConfigurationList' }),
)

export type SalesforceStandardObjectConfigurationList = v.InferOutput<
  typeof SalesforceStandardObjectConfigurationListSchema
>

export const SalesforceKnowledgeArticleStateSchema = v.pipe(
  v.picklist(['DRAFT', 'PUBLISHED', 'ARCHIVED']),
  v.metadata({ ref: 'SalesforceKnowledgeArticleState' }),
)

export type SalesforceKnowledgeArticleState = v.InferOutput<
  typeof SalesforceKnowledgeArticleStateSchema
>

export const SalesforceKnowledgeArticleStateListSchema = v.pipe(
  v.pipe(v.array(SalesforceKnowledgeArticleStateSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'SalesforceKnowledgeArticleStateList' }),
)

export type SalesforceKnowledgeArticleStateList = v.InferOutput<
  typeof SalesforceKnowledgeArticleStateListSchema
>

export const SalesforceStandardKnowledgeArticleTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the field that contains the document data to index.'),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the field that contains the document title.')),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps attributes or field names of the knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for standard Salesforce knowledge articles.',
    ),
  ),
  v.metadata({ ref: 'SalesforceStandardKnowledgeArticleTypeConfiguration' }),
)

export type SalesforceStandardKnowledgeArticleTypeConfiguration = v.InferOutput<
  typeof SalesforceStandardKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SalesforceCustomKnowledgeArticleTypeName' }),
)

export type SalesforceCustomKnowledgeArticleTypeName = v.InferOutput<
  typeof SalesforceCustomKnowledgeArticleTypeNameSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        SalesforceCustomKnowledgeArticleTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the field in the custom knowledge article that contains the document data to index.',
          ),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the field in the custom knowledge article that contains the document title.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps attributes or field names of the custom knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for indexing Salesforce custom articles.',
    ),
  ),
  v.metadata({ ref: 'SalesforceCustomKnowledgeArticleTypeConfiguration' }),
)

export type SalesforceCustomKnowledgeArticleTypeConfiguration = v.InferOutput<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationListSchema = v.pipe(
  v.pipe(
    v.array(SalesforceCustomKnowledgeArticleTypeConfigurationSchema),
    v.minLength(1),
    v.maxLength(10),
  ),
  v.metadata({ ref: 'SalesforceCustomKnowledgeArticleTypeConfigurationList' }),
)

export type SalesforceCustomKnowledgeArticleTypeConfigurationList = v.InferOutput<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationListSchema
>

export const SalesforceKnowledgeArticleConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      IncludedStates: v.intersect([
        SalesforceKnowledgeArticleStateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the document states that should be included when Amazon Kendra indexes knowledge articles. You must specify at least one state.',
          ),
        ),
      ]),
      StandardKnowledgeArticleTypeConfiguration: v.optional(
        v.intersect([
          SalesforceStandardKnowledgeArticleTypeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for standard Salesforce knowledge articles.'),
          ),
        ]),
      ),
      CustomKnowledgeArticleTypeConfigurations: v.optional(
        v.intersect([
          SalesforceCustomKnowledgeArticleTypeConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for custom Salesforce knowledge articles.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both ',
    ),
  ),
  v.metadata({ ref: 'SalesforceKnowledgeArticleConfiguration' }),
)

export type SalesforceKnowledgeArticleConfiguration = v.InferOutput<
  typeof SalesforceKnowledgeArticleConfigurationSchema
>

export const SalesforceChatterFeedIncludeFilterTypeSchema = v.pipe(
  v.picklist(['ACTIVE_USER', 'STANDARD_USER']),
  v.metadata({ ref: 'SalesforceChatterFeedIncludeFilterType' }),
)

export type SalesforceChatterFeedIncludeFilterType = v.InferOutput<
  typeof SalesforceChatterFeedIncludeFilterTypeSchema
>

export const SalesforceChatterFeedIncludeFilterTypesSchema = v.pipe(
  v.pipe(v.array(SalesforceChatterFeedIncludeFilterTypeSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'SalesforceChatterFeedIncludeFilterTypes' }),
)

export type SalesforceChatterFeedIncludeFilterTypes = v.InferOutput<
  typeof SalesforceChatterFeedIncludeFilterTypesSchema
>

export const SalesforceChatterFeedConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the column in the Salesforce FeedItem table that contains the content to index. Typically this is the <code>Body</code> column.',
          ),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the column in the Salesforce FeedItem table that contains the title of the document. This is typically the <code>Title</code> column.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps fields from a Salesforce chatter feed into Amazon Kendra index fields.',
            ),
          ),
        ]),
      ),
      IncludeFilterTypes: v.optional(
        v.intersect([
          SalesforceChatterFeedIncludeFilterTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the documents in the feed based on status of the user. When you specify <code>ACTIVE_USERS</code> only documents from users who have an active account are indexed. When you specify <code>STANDARD_USER</code> only documents for Salesforce standard users are documented. You can specify both.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration information for syncing a Salesforce chatter feed. The contents of the object comes from the Salesforce FeedItem table.',
    ),
  ),
  v.metadata({ ref: 'SalesforceChatterFeedConfiguration' }),
)

export type SalesforceChatterFeedConfiguration = v.InferOutput<
  typeof SalesforceChatterFeedConfigurationSchema
>

export const SalesforceStandardObjectAttachmentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentTitleFieldName: v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the field used for the document title.')),
        ]),
        FieldMappings: v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more objects that map fields in attachments to Amazon Kendra index fields.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information for processing attachments to Salesforce standard objects.',
    ),
  ),
  v.metadata({ ref: 'SalesforceStandardObjectAttachmentConfiguration' }),
)

export type SalesforceStandardObjectAttachmentConfiguration = v.InferOutput<
  typeof SalesforceStandardObjectAttachmentConfigurationSchema
>

export const SalesforceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ServerUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('The instance URL for the Salesforce site that you want to index.'),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the key/value pairs required to connect to your Salesforce instance. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>authenticationUrl - The OAUTH endpoint that Amazon Kendra connects to get an OAUTH token. </p> </li> <li> <p>consumerKey - The application public key generated when you created your Salesforce application.</p> </li> <li> <p>consumerSecret - The application private key generated when you created your Salesforce application.</p> </li> <li> <p>password - The password associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>securityToken - The token associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>username - The user name of the user logging in to the Salesforce instance.</p> </li> </ul>',
          ),
        ),
      ]),
      StandardObjectConfigurations: v.optional(
        v.intersect([
          SalesforceStandardObjectConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration of the Salesforce standard objects that Amazon Kendra indexes.',
            ),
          ),
        ]),
      ),
      KnowledgeArticleConfiguration: v.optional(
        v.intersect([
          SalesforceKnowledgeArticleConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both.',
            ),
          ),
        ]),
      ),
      ChatterFeedConfiguration: v.optional(
        v.intersect([
          SalesforceChatterFeedConfigurationSchema,
          v.pipe(v.any(), v.description('Configuration information for Salesforce chatter feeds.')),
        ]),
      ),
      CrawlAttachments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether Amazon Kendra should index attachments to Salesforce objects.',
            ),
          ),
        ]),
      ),
      StandardObjectAttachmentConfiguration: v.optional(
        v.intersect([
          SalesforceStandardObjectAttachmentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for processing attachments to Salesforce standard objects. ',
            ),
          ),
        ]),
      ),
      IncludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to include certain documents in your Salesforce. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
            ),
          ),
        ]),
      ),
      ExcludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to exclude certain documents in your Salesforce. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Salesforce as your data source.',
    ),
  ),
  v.metadata({ ref: 'SalesforceConfiguration' }),
)

export type SalesforceConfiguration = v.InferOutput<typeof SalesforceConfigurationSchema>

export const TenantDomainSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\.)+[a-z]{2,}$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TenantDomain' }),
)

export type TenantDomain = v.InferOutput<typeof TenantDomainSchema>

export const OneDriveUserSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!\s).+@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'OneDriveUser' }),
)

export type OneDriveUser = v.InferOutput<typeof OneDriveUserSchema>

export const OneDriveUserListSchema = v.pipe(
  v.pipe(v.array(OneDriveUserSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'OneDriveUserList' }),
)

export type OneDriveUserList = v.InferOutput<typeof OneDriveUserListSchema>

export const OneDriveUsersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OneDriveUserList: v.intersect([
          OneDriveUserListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of users whose documents should be indexed. Specify the user names in email format, for example, <code>username@tenantdomain</code>. If you need to index the documents of more than 100 users, use the <code>OneDriveUserS3Path</code> field to specify the location of a file containing a list of users.',
            ),
          ),
        ]),
        OneDriveUserS3Path: v.intersect([
          S3PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 bucket location of a file containing a list of users whose documents should be indexed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('User accounts whose documents should be indexed.'),
  ),
  v.metadata({ ref: 'OneDriveUsers' }),
)

export type OneDriveUsers = v.InferOutput<typeof OneDriveUsersSchema>

export const OneDriveConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      TenantDomain: v.intersect([
        TenantDomainSchema,
        v.pipe(v.any(), v.description('The Azure Active Directory domain of the organization. ')),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the user name and password to connect to OneDrive. The user name should be the application ID for the OneDrive application, and the password is the application key for the OneDrive application.',
          ),
        ),
      ]),
      OneDriveUsers: v.intersect([
        OneDriveUsersSchema,
        v.pipe(
          v.any(),
          v.description('A list of user accounts whose documents should be indexed.'),
        ),
      ]),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to include certain documents in your OneDrive. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to exclude certain documents in your OneDrive. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map OneDrive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to OneDrive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The OneDrive data source field names must exist in your OneDrive custom metadata.',
            ),
          ),
        ]),
      ),
      DisableLocalGroups: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to disable local groups information.')),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to OneDrive as your data source.',
    ),
  ),
  v.metadata({ ref: 'OneDriveConfiguration' }),
)

export type OneDriveConfiguration = v.InferOutput<typeof OneDriveConfigurationSchema>

export const ServiceNowHostUrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!(^(https?|ftp|file):\/\/))[a-z0-9-]+(\.service-now\.com)$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'ServiceNowHostUrl' }),
)

export type ServiceNowHostUrl = v.InferOutput<typeof ServiceNowHostUrlSchema>

export const ServiceNowBuildVersionTypeSchema = v.pipe(
  v.picklist(['LONDON', 'OTHERS']),
  v.metadata({ ref: 'ServiceNowBuildVersionType' }),
)

export type ServiceNowBuildVersionType = v.InferOutput<typeof ServiceNowBuildVersionTypeSchema>

export const ServiceNowKnowledgeArticleFilterQuerySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ServiceNowKnowledgeArticleFilterQuery' }),
)

export type ServiceNowKnowledgeArticleFilterQuery = v.InferOutput<
  typeof ServiceNowKnowledgeArticleFilterQuerySchema
>

export const ServiceNowKnowledgeArticleConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      CrawlAttachments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index attachments to knowledge articles.'),
          ),
        ]),
      ),
      IncludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to include certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
            ),
          ),
        ]),
      ),
      ExcludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to exclude certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
            ),
          ),
        ]),
      ),
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
          ),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the ServiceNow field that is mapped to the index document title field.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps attributes or field names of knoweldge articles to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
            ),
          ),
        ]),
      ),
      FilterQuery: v.optional(
        v.intersect([
          ServiceNowKnowledgeArticleFilterQuerySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A query that selects the knowledge articles to index. The query can return articles from multiple knowledge bases, and the knowledge bases can be public or private.</p> <p>The query string must be one generated by the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/servicenow-query.html">Specifying documents to index with a query</a>. </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for crawling knowledge articles in the ServiceNow site.',
    ),
  ),
  v.metadata({ ref: 'ServiceNowKnowledgeArticleConfiguration' }),
)

export type ServiceNowKnowledgeArticleConfiguration = v.InferOutput<
  typeof ServiceNowKnowledgeArticleConfigurationSchema
>

export const ServiceNowServiceCatalogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      CrawlAttachments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index attachments to service catalog items.'),
          ),
        ]),
      ),
      IncludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to include certain attachments of catalogs in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
            ),
          ),
        ]),
      ),
      ExcludeAttachmentFilePatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of regular expression patterns to exclude certain attachments of catalogs in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
            ),
          ),
        ]),
      ),
      DocumentDataFieldName: v.intersect([
        DataSourceFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
          ),
        ),
      ]),
      DocumentTitleFieldName: v.optional(
        v.intersect([
          DataSourceFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the ServiceNow field that is mapped to the index document title field.',
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps attributes or field names of catalogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information for crawling service catalog items in the ServiceNow site',
    ),
  ),
  v.metadata({ ref: 'ServiceNowServiceCatalogConfiguration' }),
)

export type ServiceNowServiceCatalogConfiguration = v.InferOutput<
  typeof ServiceNowServiceCatalogConfigurationSchema
>

export const ServiceNowAuthenticationTypeSchema = v.pipe(
  v.picklist(['HTTP_BASIC', 'OAUTH2']),
  v.metadata({ ref: 'ServiceNowAuthenticationType' }),
)

export type ServiceNowAuthenticationType = v.InferOutput<typeof ServiceNowAuthenticationTypeSchema>

export const ServiceNowConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      HostUrl: v.intersect([
        ServiceNowHostUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ServiceNow instance that the data source connects to. The host endpoint should look like the following: <i>{instance}.service-now.com.</i> ',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Secrets Manager secret that contains the user name and password required to connect to the ServiceNow instance. You can also provide OAuth authentication credentials of user name, password, client ID, and client secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.',
          ),
        ),
      ]),
      ServiceNowBuildVersion: v.intersect([
        ServiceNowBuildVersionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the release that the ServiceNow host is running. If the host is not running the <code>LONDON</code> release, use <code>OTHERS</code>.',
          ),
        ),
      ]),
      KnowledgeArticleConfiguration: v.optional(
        v.intersect([
          ServiceNowKnowledgeArticleConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for crawling knowledge articles in the ServiceNow site.',
            ),
          ),
        ]),
      ),
      ServiceCatalogConfiguration: v.optional(
        v.intersect([
          ServiceNowServiceCatalogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for crawling service catalogs in the ServiceNow site.',
            ),
          ),
        ]),
      ),
      AuthenticationType: v.optional(
        v.intersect([
          ServiceNowAuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of authentication used to connect to the ServiceNow instance. If you choose <code>HTTP_BASIC</code>, Amazon Kendra is authenticated using the user name and password provided in the Secrets Manager secret in the <code>SecretArn</code> field. If you choose <code>OAUTH2</code>, Amazon Kendra is authenticated using the credentials of client ID, client secret, user name and password.</p> <p>When you use <code>OAUTH2</code> authentication, you must generate a token and a client secret using the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to ServiceNow as your data source.',
    ),
  ),
  v.metadata({ ref: 'ServiceNowConfiguration' }),
)

export type ServiceNowConfiguration = v.InferOutput<typeof ServiceNowConfigurationSchema>

export const ConfluenceVersionSchema = v.pipe(
  v.picklist(['CLOUD', 'SERVER']),
  v.metadata({ ref: 'ConfluenceVersion' }),
)

export type ConfluenceVersion = v.InferOutput<typeof ConfluenceVersionSchema>

export const ConfluenceSpaceIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ConfluenceSpaceIdentifier' }),
)

export type ConfluenceSpaceIdentifier = v.InferOutput<typeof ConfluenceSpaceIdentifierSchema>

export const ConfluenceSpaceListSchema = v.pipe(
  v.pipe(v.array(ConfluenceSpaceIdentifierSchema), v.minLength(1)),
  v.metadata({ ref: 'ConfluenceSpaceList' }),
)

export type ConfluenceSpaceList = v.InferOutput<typeof ConfluenceSpaceListSchema>

export const ConfluenceSpaceFieldNameSchema = v.pipe(
  v.picklist(['DISPLAY_URL', 'ITEM_TYPE', 'SPACE_KEY', 'URL']),
  v.metadata({ ref: 'ConfluenceSpaceFieldName' }),
)

export type ConfluenceSpaceFieldName = v.InferOutput<typeof ConfluenceSpaceFieldNameSchema>

export const ConfluenceSpaceToIndexFieldMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSourceFieldName: v.intersect([
          ConfluenceSpaceFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the field in the data source. ')),
        ]),
        DateFieldFormat: v.intersect([
          DataSourceDateFieldFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
            ),
          ),
        ]),
        IndexFieldName: v.intersect([
          IndexFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
    ),
  ),
  v.metadata({ ref: 'ConfluenceSpaceToIndexFieldMapping' }),
)

export type ConfluenceSpaceToIndexFieldMapping = v.InferOutput<
  typeof ConfluenceSpaceToIndexFieldMappingSchema
>

export const ConfluenceSpaceFieldMappingsListSchema = v.pipe(
  v.pipe(v.array(ConfluenceSpaceToIndexFieldMappingSchema), v.minLength(1), v.maxLength(4)),
  v.metadata({ ref: 'ConfluenceSpaceFieldMappingsList' }),
)

export type ConfluenceSpaceFieldMappingsList = v.InferOutput<
  typeof ConfluenceSpaceFieldMappingsListSchema
>

export const ConfluenceSpaceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlPersonalSpaces: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to index personal spaces. You can add restrictions to items in personal spaces. If personal spaces are indexed, queries without user context information may return restricted items from a personal space in their results. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">Filtering on user context</a>.',
            ),
          ),
        ]),
        CrawlArchivedSpaces: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index archived spaces.')),
        ]),
        IncludeSpaces: v.intersect([
          ConfluenceSpaceListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of space keys for Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are indexed. Spaces that aren't in the list aren't indexed. A space in the list must exist. Otherwise, Amazon Kendra logs an error when the data source is synchronized. If a space is in both the <code>IncludeSpaces</code> and the <code>ExcludeSpaces</code> list, the space is excluded.",
            ),
          ),
        ]),
        ExcludeSpaces: v.intersect([
          ConfluenceSpaceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of space keys of Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are not indexed. If a space is in both the <code>ExcludeSpaces</code> and the <code>IncludeSpaces</code> list, the space is excluded.',
            ),
          ),
        ]),
        SpaceFieldMappings: v.intersect([
          ConfluenceSpaceFieldMappingsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>SpaceFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Configuration information for indexing Confluence spaces.'),
  ),
  v.metadata({ ref: 'ConfluenceSpaceConfiguration' }),
)

export type ConfluenceSpaceConfiguration = v.InferOutput<typeof ConfluenceSpaceConfigurationSchema>

export const ConfluencePageFieldNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ConfluencePageFieldName' }),
)

export type ConfluencePageFieldName = v.InferOutput<typeof ConfluencePageFieldNameSchema>

export const ConfluencePageToIndexFieldMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSourceFieldName: v.intersect([
          ConfluencePageFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the field in the data source.')),
        ]),
        DateFieldFormat: v.intersect([
          DataSourceDateFieldFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
            ),
          ),
        ]),
        IndexFieldName: v.intersect([
          IndexFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
    ),
  ),
  v.metadata({ ref: 'ConfluencePageToIndexFieldMapping' }),
)

export type ConfluencePageToIndexFieldMapping = v.InferOutput<
  typeof ConfluencePageToIndexFieldMappingSchema
>

export const ConfluencePageFieldMappingsListSchema = v.pipe(
  v.pipe(v.array(ConfluencePageToIndexFieldMappingSchema), v.minLength(1), v.maxLength(12)),
  v.metadata({ ref: 'ConfluencePageFieldMappingsList' }),
)

export type ConfluencePageFieldMappingsList = v.InferOutput<
  typeof ConfluencePageFieldMappingsListSchema
>

export const ConfluencePageConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PageFieldMappings: v.intersect([
          ConfluencePageFieldMappingsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>PageFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Configuration of the page settings for the Confluence data source.'),
  ),
  v.metadata({ ref: 'ConfluencePageConfiguration' }),
)

export type ConfluencePageConfiguration = v.InferOutput<typeof ConfluencePageConfigurationSchema>

export const ConfluenceBlogFieldNameSchema = v.pipe(
  v.picklist([
    'AUTHOR',
    'DISPLAY_URL',
    'ITEM_TYPE',
    'LABELS',
    'PUBLISH_DATE',
    'SPACE_KEY',
    'SPACE_NAME',
    'URL',
    'VERSION',
  ]),
  v.metadata({ ref: 'ConfluenceBlogFieldName' }),
)

export type ConfluenceBlogFieldName = v.InferOutput<typeof ConfluenceBlogFieldNameSchema>

export const ConfluenceBlogToIndexFieldMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSourceFieldName: v.intersect([
          ConfluenceBlogFieldNameSchema,
          v.pipe(v.any(), v.description('The name of the field in the data source. ')),
        ]),
        DateFieldFormat: v.intersect([
          DataSourceDateFieldFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
            ),
          ),
        ]),
        IndexFieldName: v.intersect([
          IndexFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Maps attributes or field names of Confluence blog to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
    ),
  ),
  v.metadata({ ref: 'ConfluenceBlogToIndexFieldMapping' }),
)

export type ConfluenceBlogToIndexFieldMapping = v.InferOutput<
  typeof ConfluenceBlogToIndexFieldMappingSchema
>

export const ConfluenceBlogFieldMappingsListSchema = v.pipe(
  v.pipe(v.array(ConfluenceBlogToIndexFieldMappingSchema), v.minLength(1), v.maxLength(9)),
  v.metadata({ ref: 'ConfluenceBlogFieldMappingsList' }),
)

export type ConfluenceBlogFieldMappingsList = v.InferOutput<
  typeof ConfluenceBlogFieldMappingsListSchema
>

export const ConfluenceBlogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlogFieldMappings: v.intersect([
          ConfluenceBlogFieldMappingsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Maps attributes or field names of Confluence blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>BlogFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configuration of blog settings for the Confluence data source. Blogs are always indexed unless filtered from the index by the <code>ExclusionPatterns</code> or <code>InclusionPatterns</code> fields in the <code>ConfluenceConfiguration</code> object.',
    ),
  ),
  v.metadata({ ref: 'ConfluenceBlogConfiguration' }),
)

export type ConfluenceBlogConfiguration = v.InferOutput<typeof ConfluenceBlogConfigurationSchema>

export const ConfluenceAttachmentFieldNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ConfluenceAttachmentFieldName' }),
)

export type ConfluenceAttachmentFieldName = v.InferOutput<
  typeof ConfluenceAttachmentFieldNameSchema
>

export const ConfluenceAttachmentToIndexFieldMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSourceFieldName: v.intersect([
          ConfluenceAttachmentFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the field in the data source. </p> <p>You must first create the index field using the <code>UpdateIndex</code> API. </p>',
            ),
          ),
        ]),
        DateFieldFormat: v.intersect([
          DataSourceDateFieldFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
            ),
          ),
        ]),
        IndexFieldName: v.intersect([
          IndexFieldNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confuence data source field names must exist in your Confluence custom metadata.',
    ),
  ),
  v.metadata({ ref: 'ConfluenceAttachmentToIndexFieldMapping' }),
)

export type ConfluenceAttachmentToIndexFieldMapping = v.InferOutput<
  typeof ConfluenceAttachmentToIndexFieldMappingSchema
>

export const ConfluenceAttachmentFieldMappingsListSchema = v.pipe(
  v.pipe(v.array(ConfluenceAttachmentToIndexFieldMappingSchema), v.minLength(1), v.maxLength(11)),
  v.metadata({ ref: 'ConfluenceAttachmentFieldMappingsList' }),
)

export type ConfluenceAttachmentFieldMappingsList = v.InferOutput<
  typeof ConfluenceAttachmentFieldMappingsListSchema
>

export const ConfluenceAttachmentConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlAttachments: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to index attachments of pages and blogs in Confluence.',
            ),
          ),
        ]),
        AttachmentFieldMappings: v.intersect([
          ConfluenceAttachmentFieldMappingsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>AttachentFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Configuration of attachment settings for the Confluence data source. Attachment settings are optional, if you don't specify settings attachments, Amazon Kendra won't index them.",
    ),
  ),
  v.metadata({ ref: 'ConfluenceAttachmentConfiguration' }),
)

export type ConfluenceAttachmentConfiguration = v.InferOutput<
  typeof ConfluenceAttachmentConfigurationSchema
>

export const ConfluenceAuthenticationTypeSchema = v.pipe(
  v.picklist(['HTTP_BASIC', 'PAT']),
  v.metadata({ ref: 'ConfluenceAuthenticationType' }),
)

export type ConfluenceAuthenticationType = v.InferOutput<typeof ConfluenceAuthenticationTypeSchema>

export const ConfluenceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ServerUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of your Confluence instance. Use the full URL of the server. For example, <i>https://server.example.com:port/</i>. You can also use an IP address, for example, <i>https://192.168.1.113/</i>.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the Confluence instance. If you use Confluence Cloud, you use a generated API token as the password.</p> <p>You can also provide authentication credentials in the form of a personal access token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-confluence.html">Using a Confluence data source</a>.</p>',
          ),
        ),
      ]),
      Version: v.intersect([
        ConfluenceVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version or the type of Confluence installation to connect to.'),
        ),
      ]),
      SpaceConfiguration: v.optional(
        v.intersect([
          ConfluenceSpaceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for indexing Confluence spaces.'),
          ),
        ]),
      ),
      PageConfiguration: v.optional(
        v.intersect([
          ConfluencePageConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for indexing Confluence pages.'),
          ),
        ]),
      ),
      BlogConfiguration: v.optional(
        v.intersect([
          ConfluenceBlogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Configuration information for indexing Confluence blogs.'),
          ),
        ]),
      ),
      AttachmentConfiguration: v.optional(
        v.intersect([
          ConfluenceAttachmentConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for indexing attachments to Confluence blogs and pages.',
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Confluence. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are included in the index. Content that doesn't match the patterns is excluded from the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are excluded from the index. Content that doesn't match the patterns is included in the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
            ),
          ),
        ]),
      ),
      ProxyConfiguration: v.optional(
        v.intersect([
          ProxyConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration information to connect to your Confluence URL instance via a web proxy. You can use this option for Confluence Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
            ),
          ),
        ]),
      ),
      AuthenticationType: v.optional(
        v.intersect([
          ConfluenceAuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether you want to connect to Confluence using basic authentication of user name and password, or a personal access token. You can use a personal access token for Confluence Server.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Confluence as your data source.',
    ),
  ),
  v.metadata({ ref: 'ConfluenceConfiguration' }),
)

export type ConfluenceConfiguration = v.InferOutput<typeof ConfluenceConfigurationSchema>

export const MimeTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MimeType' }),
)

export type MimeType = v.InferOutput<typeof MimeTypeSchema>

export const ExcludeMimeTypesListSchema = v.pipe(
  v.pipe(v.array(MimeTypeSchema), v.minLength(0), v.maxLength(30)),
  v.metadata({ ref: 'ExcludeMimeTypesList' }),
)

export type ExcludeMimeTypesList = v.InferOutput<typeof ExcludeMimeTypesListSchema>

export const UserAccountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'UserAccount' }),
)

export type UserAccount = v.InferOutput<typeof UserAccountSchema>

export const ExcludeUserAccountsListSchema = v.pipe(
  v.pipe(v.array(UserAccountSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ExcludeUserAccountsList' }),
)

export type ExcludeUserAccountsList = v.InferOutput<typeof ExcludeUserAccountsListSchema>

export const SharedDriveIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SharedDriveId' }),
)

export type SharedDriveId = v.InferOutput<typeof SharedDriveIdSchema>

export const ExcludeSharedDrivesListSchema = v.pipe(
  v.pipe(v.array(SharedDriveIdSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ExcludeSharedDrivesList' }),
)

export type ExcludeSharedDrivesList = v.InferOutput<typeof ExcludeSharedDrivesListSchema>

export const GoogleDriveConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a Secrets Managersecret that contains the credentials required to connect to Google Drive. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.',
          ),
        ),
      ]),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps Google Drive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Google Drive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Google Drive data source field names must exist in your Google Drive custom metadata.',
            ),
          ),
        ]),
      ),
      ExcludeMimeTypes: v.optional(
        v.intersect([
          ExcludeMimeTypesListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of MIME types to exclude from the index. All documents matching the specified MIME type are excluded. </p> <p>For a list of MIME types, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.</p>',
            ),
          ),
        ]),
      ),
      ExcludeUserAccounts: v.optional(
        v.intersect([
          ExcludeUserAccountsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of email addresses of the users. Documents owned by these users are excluded from the index. Documents shared with excluded users are indexed unless they are excluded in another way.',
            ),
          ),
        ]),
      ),
      ExcludeSharedDrives: v.optional(
        v.intersect([
          ExcludeSharedDrivesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of identifiers or shared drives to exclude from the index. All files and folders stored on the shared drive are excluded.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Google Drive as your data source.',
    ),
  ),
  v.metadata({ ref: 'GoogleDriveConfiguration' }),
)

export type GoogleDriveConfiguration = v.InferOutput<typeof GoogleDriveConfigurationSchema>

export const SeedUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?):\/\/([^\s]*)/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'SeedUrl' }),
)

export type SeedUrl = v.InferOutput<typeof SeedUrlSchema>

export const SeedUrlListSchema = v.pipe(
  v.pipe(v.array(SeedUrlSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'SeedUrlList' }),
)

export type SeedUrlList = v.InferOutput<typeof SeedUrlListSchema>

export const WebCrawlerModeSchema = v.pipe(
  v.picklist(['HOST_ONLY', 'SUBDOMAINS', 'EVERYTHING']),
  v.metadata({ ref: 'WebCrawlerMode' }),
)

export type WebCrawlerMode = v.InferOutput<typeof WebCrawlerModeSchema>

export const SeedUrlConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SeedUrls: v.intersect([
        SeedUrlListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of seed or starting point URLs of the websites you want to crawl.</p> <p>The list can include a maximum of 100 seed URLs.</p>',
          ),
        ),
      ]),
      WebCrawlerMode: v.optional(
        v.intersect([
          WebCrawlerModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>You can choose one of the following modes:</p> <ul> <li> <p> <code>HOST_ONLY</code> – crawl only the website host names. For example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com" are crawled.</p> </li> <li> <p> <code>SUBDOMAINS</code> – crawl the website host names with subdomains. For example, if the seed URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.</p> </li> <li> <p> <code>EVERYTHING</code> – crawl the website host names with subdomains and other domains that the web pages link to.</p> </li> </ul> <p>The default mode is set to <code>HOST_ONLY</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Provides the configuration information for the seed or starting point URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
    ),
  ),
  v.metadata({ ref: 'SeedUrlConfiguration' }),
)

export type SeedUrlConfiguration = v.InferOutput<typeof SeedUrlConfigurationSchema>

export const SiteMapSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(https?):\/\/([^\s]*)/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'SiteMap' }),
)

export type SiteMap = v.InferOutput<typeof SiteMapSchema>

export const SiteMapsListSchema = v.pipe(
  v.pipe(v.array(SiteMapSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'SiteMapsList' }),
)

export type SiteMapsList = v.InferOutput<typeof SiteMapsListSchema>

export const SiteMapsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SiteMaps: v.intersect([
        SiteMapsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of sitemap URLs of the websites you want to crawl.</p> <p>The list can include a maximum of three sitemap URLs.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Provides the configuration information for the sitemap URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
    ),
  ),
  v.metadata({ ref: 'SiteMapsConfiguration' }),
)

export type SiteMapsConfiguration = v.InferOutput<typeof SiteMapsConfigurationSchema>

export const UrlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SeedUrlConfiguration: v.intersect([
          SeedUrlConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration of the seed or starting point URLs of the websites you want to crawl.</p> <p>You can choose to crawl only the website host names, or the website host names with subdomains, or the website host names with subdomains and other domains that the web pages link to.</p> <p>You can list up to 100 seed URLs.</p>',
            ),
          ),
        ]),
        SiteMapsConfiguration: v.intersect([
          SiteMapsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration of the sitemap URLs of the websites you want to crawl.</p> <p>Only URLs belonging to the same website host names are crawled. You can list up to three sitemap URLs.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the configuration information of the URLs to crawl.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
    ),
  ),
  v.metadata({ ref: 'Urls' }),
)

export type Urls = v.InferOutput<typeof UrlsSchema>

export const CrawlDepthSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
  v.metadata({ ref: 'CrawlDepth' }),
)

export type CrawlDepth = v.InferOutput<typeof CrawlDepthSchema>

export const MaxLinksPerPageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxLinksPerPage' }),
)

export type MaxLinksPerPage = v.InferOutput<typeof MaxLinksPerPageSchema>

export const MaxContentSizePerPageInMegaBytesSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0.000001),
    v.maxValue(50),
  ),
  v.metadata({ ref: 'MaxContentSizePerPageInMegaBytes' }),
)

export type MaxContentSizePerPageInMegaBytes = v.InferOutput<
  typeof MaxContentSizePerPageInMegaBytesSchema
>

export const MaxUrlsPerMinuteCrawlRateSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
  v.metadata({ ref: 'MaxUrlsPerMinuteCrawlRate' }),
)

export type MaxUrlsPerMinuteCrawlRate = v.InferOutput<typeof MaxUrlsPerMinuteCrawlRateSchema>

export const BasicAuthenticationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Host: v.intersect([
        HostSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the website host you want to connect to using authentication credentials.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number of the website host you want to connect to using authentication credentials.</p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
          ),
        ),
      ]),
      Credentials: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>You use a secret if basic authentication credentials are required to connect to a website. The secret stores your credentials of user name and password.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the configuration information to connect to websites that require basic user authentication.',
    ),
  ),
  v.metadata({ ref: 'BasicAuthenticationConfiguration' }),
)

export type BasicAuthenticationConfiguration = v.InferOutput<
  typeof BasicAuthenticationConfigurationSchema
>

export const BasicAuthenticationConfigurationListSchema = v.pipe(
  v.pipe(v.array(BasicAuthenticationConfigurationSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'BasicAuthenticationConfigurationList' }),
)

export type BasicAuthenticationConfigurationList = v.InferOutput<
  typeof BasicAuthenticationConfigurationListSchema
>

export const AuthenticationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BasicAuthentication: v.intersect([
          BasicAuthenticationConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The list of configuration information that's required to connect to and crawl a website host using basic authentication credentials.</p> <p>The list includes the name and port number of the website host.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information to connect to websites that require user authentication.',
    ),
  ),
  v.metadata({ ref: 'AuthenticationConfiguration' }),
)

export type AuthenticationConfiguration = v.InferOutput<typeof AuthenticationConfigurationSchema>

export const WebCrawlerConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Urls: v.intersect([
        UrlsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the seed or starting point URLs of the websites or the sitemap URLs of the websites you want to crawl.</p> <p>You can include website subdomains. You can list up to 100 seed URLs and up to three sitemap URLs.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
          ),
        ),
      ]),
      CrawlDepth: v.optional(
        v.intersect([
          CrawlDepthSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the number of levels in a website that you want to crawl.</p> <p>The first level begins from the website seed or starting point URL. For example, if a website has three levels—index level (the seed in this example), sections level, and subsections level—and you are only interested in crawling information up to the sections level (levels 0-1), you can set your depth to 1.</p> <p>The default crawl depth is set to 2.</p>',
            ),
          ),
        ]),
      ),
      MaxLinksPerPage: v.optional(
        v.intersect([
          MaxLinksPerPageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of URLs on a web page to include when crawling a website. This number is per web page.</p> <p>As a website’s web pages are crawled, any URLs the web pages link to are also crawled. URLs on a web page are crawled in order of appearance.</p> <p>The default maximum links per page is 100.</p>',
            ),
          ),
        ]),
      ),
      MaxContentSizePerPageInMegaBytes: v.optional(
        v.intersect([
          MaxContentSizePerPageInMegaBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum size (in MB) of a web page or attachment to crawl.</p> <p>Files larger than this size (in MB) are skipped/not crawled.</p> <p>The default maximum size of a web page or attachment is set to 50 MB.</p>',
            ),
          ),
        ]),
      ),
      MaxUrlsPerMinuteCrawlRate: v.optional(
        v.intersect([
          MaxUrlsPerMinuteCrawlRateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of URLs crawled per website host per minute.</p> <p>A minimum of one URL is required.</p> <p>The default maximum number of URLs crawled per website host per minute is 300.</p>',
            ),
          ),
        ]),
      ),
      UrlInclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain URLs to crawl. URLs that match the patterns are included in the index. URLs that don't match the patterns are excluded from the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
            ),
          ),
        ]),
      ),
      UrlExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain URLs to crawl. URLs that match the patterns are excluded from the index. URLs that don't match the patterns are included in the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ProxyConfiguration: v.optional(
        v.intersect([
          ProxyConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration information required to connect to your internal websites via a web proxy.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication. To store web proxy credentials, you use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a>.</p>',
            ),
          ),
        ]),
      ),
      AuthenticationConfiguration: v.optional(
        v.intersect([
          AuthenticationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Configuration information required to connect to websites using authentication.</p> <p>You can connect to websites using basic authentication of user name and password. You use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> to store your authentication credentials.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information required for Amazon Kendra Web Crawler.'),
  ),
  v.metadata({ ref: 'WebCrawlerConfiguration' }),
)

export type WebCrawlerConfiguration = v.InferOutput<typeof WebCrawlerConfigurationSchema>

export const OrganizationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/d-[0-9a-fA-F]{10}/), v.codePoints(12)),
  v.metadata({ ref: 'OrganizationId' }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const WorkDocsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the directory corresponding to your Amazon WorkDocs site repository.</p> <p>You can find the organization ID in the <a href="https://console.aws.amazon.com/directoryservicev2/">Directory Service</a> by going to <b>Active Directory</b>, then <b>Directories</b>. Your Amazon WorkDocs site directory has an ID, which is the organization ID. You can also set up a new Amazon WorkDocs directory in the Directory Service console and enable a Amazon WorkDocs site for the directory in the Amazon WorkDocs console.</p>',
          ),
        ),
      ]),
      CrawlComments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <code>TRUE</code> to include comments on documents in your index. Including comments in your index means each comment is a document that can be searched on.</p> <p>The default is set to <code>FALSE</code>.</p>',
            ),
          ),
        ]),
      ),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the Amazon WorkDocs change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Amazon WorkDocs.",
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain files in your Amazon WorkDocs site repository. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain files in your Amazon WorkDocs site repository. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon WorkDocs data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon WorkDocs fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon WorkDocs data source field names must exist in your Amazon WorkDocs custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Provides the configuration information to connect to Amazon WorkDocs as your data source.</p> <p>Amazon WorkDocs connector is available in Oregon, North Virginia, Sydney, Singapore and Ireland regions.</p>',
    ),
  ),
  v.metadata({ ref: 'WorkDocsConfiguration' }),
)

export type WorkDocsConfiguration = v.InferOutput<typeof WorkDocsConfigurationSchema>

export const FileSystemIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(fs-[0-9a-f]{8,})$/), v.minCodePoints(11), v.maxCodePoints(21)),
  v.metadata({ ref: 'FileSystemId' }),
)

export type FileSystemId = v.InferOutput<typeof FileSystemIdSchema>

export const FsxFileSystemTypeSchema = v.pipe(
  v.literal('WINDOWS'),
  v.metadata({ ref: 'FsxFileSystemType' }),
)

export type FsxFileSystemType = v.InferOutput<typeof FsxFileSystemTypeSchema>

export const FsxConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the Amazon FSx file system.</p> <p>You can find your file system ID on the file system dashboard in the Amazon FSx console. For information on how to create a file system in Amazon FSx console, using Windows File Server as an example, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html">Amazon FSx Getting started guide</a>.</p>',
          ),
        ),
      ]),
      FileSystemType: v.intersect([
        FsxFileSystemTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon FSx file system type. Windows is currently the only supported type.',
          ),
        ),
      ]),
      VpcConfiguration: v.intersect([
        DataSourceVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Amazon FSx. Your Amazon FSx instance must reside inside your VPC.',
          ),
        ),
      ]),
      SecretArn: v.optional(
        v.intersect([
          SecretArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Amazon FSx file system. Windows is currently the only supported type. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The Active Directory user name, along with the Domain Name System (DNS) domain name. For example, <i>user@corp.example.com</i>. The Active Directory user account must have read and mounting access to the Amazon FSx file system for Windows.</p> </li> <li> <p>password—The password of the Active Directory user account with read and mounting access to the Amazon FSx Windows file system.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain files in your Amazon FSx file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain files in your Amazon FSx file system. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon FSx data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon FSx fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon FSx data source field names must exist in your Amazon FSx custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Amazon FSx as your data source.',
    ),
  ),
  v.metadata({ ref: 'FsxConfiguration' }),
)

export type FsxConfiguration = v.InferOutput<typeof FsxConfigurationSchema>

export const TeamIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'TeamId' }),
)

export type TeamId = v.InferOutput<typeof TeamIdSchema>

export const SlackEntitySchema = v.pipe(
  v.picklist(['PUBLIC_CHANNEL', 'PRIVATE_CHANNEL', 'GROUP_MESSAGE', 'DIRECT_MESSAGE']),
  v.metadata({ ref: 'SlackEntity' }),
)

export type SlackEntity = v.InferOutput<typeof SlackEntitySchema>

export const SlackEntityListSchema = v.pipe(
  v.pipe(v.array(SlackEntitySchema), v.minLength(1), v.maxLength(4)),
  v.metadata({ ref: 'SlackEntityList' }),
)

export type SlackEntityList = v.InferOutput<typeof SlackEntityListSchema>

export const SinceCrawlDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(20\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\d|2\d|3[01])/),
    v.codePoints(10),
  ),
  v.metadata({ ref: 'SinceCrawlDate' }),
)

export type SinceCrawlDate = v.InferOutput<typeof SinceCrawlDateSchema>

export const LookBackPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(168)),
  v.metadata({ ref: 'LookBackPeriod' }),
)

export type LookBackPeriod = v.InferOutput<typeof LookBackPeriodSchema>

export const PrivateChannelFilterSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'PrivateChannelFilter' }),
)

export type PrivateChannelFilter = v.InferOutput<typeof PrivateChannelFilterSchema>

export const PublicChannelFilterSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'PublicChannelFilter' }),
)

export type PublicChannelFilter = v.InferOutput<typeof PublicChannelFilterSchema>

export const SlackConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      TeamId: v.intersect([
        TeamIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the team in the Slack workspace. For example, <i>T0123456789</i>.</p> <p>You can find your team ID in the URL of the main page of your Slack workspace. When you log in to Slack via a browser, you are directed to the URL of the main page. For example, <i>https://app.slack.com/client/<b>T0123456789</b>/...</i>.</p>',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Slack workspace team. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>slackToken—The user or bot token created in Slack. For more information on creating a token in Slack, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html#slack-authentication">Authentication for a Slack data source</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Slack. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
      SlackEntityList: v.intersect([
        SlackEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify whether to index public channels, private channels, group messages, and direct messages. You can specify one or more of these options.',
          ),
        ),
      ]),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the Slack change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Slack.",
            ),
          ),
        ]),
      ),
      CrawlBotMessage: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to index bot messages from your Slack workspace team.',
            ),
          ),
        ]),
      ),
      ExcludeArchived: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to exclude archived messages to index from your Slack workspace team.',
            ),
          ),
        ]),
      ),
      SinceCrawlDate: v.intersect([
        SinceCrawlDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date to start crawling your data from your Slack workspace team. The date must follow this format: <code>yyyy-mm-dd</code>.',
          ),
        ),
      ]),
      LookBackPeriod: v.optional(
        v.intersect([
          LookBackPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of hours for change log to look back from when you last synchronized your data. You can look back up to 7 days or 168 hours.</p> <p>Change log updates your index only if new content was added since you last synced your data. Updated or deleted content from before you last synced does not get updated in your index. To capture updated or deleted content before you last synced, set the <code>LookBackPeriod</code> to the number of hours you want change log to look back.</p>',
            ),
          ),
        ]),
      ),
      PrivateChannelFilter: v.optional(
        v.intersect([
          PrivateChannelFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of private channel names from your Slack workspace team. You use this if you want to index specific private channels, not all private channels. You can also use regular expression patterns to filter private channels.',
            ),
          ),
        ]),
      ),
      PublicChannelFilter: v.optional(
        v.intersect([
          PublicChannelFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of public channel names to index from your Slack workspace team. You use this if you want to index specific public channels, not all public channels. You can also use regular expression patterns to filter public channels.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain attached files in your Slack workspace team. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain attached files in your Slack workspace team. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      FieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Slack data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Slack fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Slack data source field names must exist in your Slack custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to Slack as your data source.',
    ),
  ),
  v.metadata({ ref: 'SlackConfiguration' }),
)

export type SlackConfiguration = v.InferOutput<typeof SlackConfigurationSchema>

export const EnterpriseIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'EnterpriseId' }),
)

export type EnterpriseId = v.InferOutput<typeof EnterpriseIdSchema>

export const BoxConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EnterpriseId: v.intersect([
        EnterpriseIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Box Enterprise platform. You can find the enterprise ID in the Box Developer Console settings or when you create an app in Box and download your authentication credentials. For example, <i>801234567</i>.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Box platform. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>clientID—The identifier of the client OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>clientSecret—A set of characters known only to the OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>publicKeyId—The identifier of the public key contained within an identity certificate.</p> </li> <li> <p>privateKey—A set of characters that make up an encryption key.</p> </li> <li> <p>passphrase—A set of characters that act like a password.</p> </li> </ul> <p>You create an application in Box to generate the keys or credentials required for the secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-box.html">Using a Box data source</a>.</p>',
          ),
        ),
      ]),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the data source change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents.",
            ),
          ),
        ]),
      ),
      CrawlComments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index comments.')),
        ]),
      ),
      CrawlTasks: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index the contents of tasks.')),
        ]),
      ),
      CrawlWebLinks: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index web links.')),
        ]),
      ),
      FileFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box files to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
            ),
          ),
        ]),
      ),
      TaskFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box tasks to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
            ),
          ),
        ]),
      ),
      CommentFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
            ),
          ),
        ]),
      ),
      WebLinkFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box web links to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain files and folders in your Box platform. Files and folders that match the patterns are included in the index. Files and folders that don't match the patterns are excluded from the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain files and folders from your Box platform. Files and folders that match the patterns are excluded from the index.Files and folders that don't match the patterns are included in the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon VPC to connect to your Box. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information to connect to Box as your data source.'),
  ),
  v.metadata({ ref: 'BoxConfiguration' }),
)

export type BoxConfiguration = v.InferOutput<typeof BoxConfigurationSchema>

export const DomainSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!-)[A-Za-z0-9-].*(?<!-)$/),
    v.minCodePoints(1),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const FolderIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'FolderId' }),
)

export type FolderId = v.InferOutput<typeof FolderIdSchema>

export const FolderIdListSchema = v.pipe(
  v.array(FolderIdSchema),
  v.metadata({ ref: 'FolderIdList' }),
)

export type FolderIdList = v.InferOutput<typeof FolderIdListSchema>

export const QuipConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Domain: v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Quip site domain. For example, <i>https://quip-company.quipdomain.com/browse</i>. The domain in this example is "quipdomain".',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs that are required to connect to your Quip. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>accessToken—The token created in Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html">Using a Quip data source</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      CrawlFileComments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index file comments.')),
        ]),
      ),
      CrawlChatRooms: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index the contents of chat rooms.')),
        ]),
      ),
      CrawlAttachments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index attachments.')),
        ]),
      ),
      FolderIds: v.optional(
        v.intersect([
          FolderIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the Quip folders you want to index. You can find the folder ID in your browser URL when you access your folder in Quip. For example, <i>https://quip-company.quipdomain.com/zlLuOVNSarTL/folder-name</i>. The folder ID in this example is "zlLuOVNSarTL".',
            ),
          ),
        ]),
      ),
      ThreadFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip threads to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
            ),
          ),
        ]),
      ),
      MessageFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip messages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
            ),
          ),
        ]),
      ),
      AttachmentFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain files in your Quip file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain files in your Quip file system. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud (VPC) to connect to your Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information to connect to Quip as your data source.'),
  ),
  v.metadata({ ref: 'QuipConfiguration' }),
)

export type QuipConfiguration = v.InferOutput<typeof QuipConfigurationSchema>

export const JiraAccountUrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^https:\/\/[a-zA-Z0-9_\-\.]+(\.atlassian\.net\/)$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'JiraAccountUrl' }),
)

export type JiraAccountUrl = v.InferOutput<typeof JiraAccountUrlSchema>

export const ProjectSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Project' }))

export type Project = v.InferOutput<typeof ProjectSchema>

export const IssueTypeSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'IssueType' }))

export type IssueType = v.InferOutput<typeof IssueTypeSchema>

export const JiraStatusSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'JiraStatus' }))

export type JiraStatus = v.InferOutput<typeof JiraStatusSchema>

export const IssueSubEntitySchema = v.pipe(
  v.picklist(['COMMENTS', 'ATTACHMENTS', 'WORKLOGS']),
  v.metadata({ ref: 'IssueSubEntity' }),
)

export type IssueSubEntity = v.InferOutput<typeof IssueSubEntitySchema>

export const IssueSubEntityFilterSchema = v.pipe(
  v.pipe(v.array(IssueSubEntitySchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'IssueSubEntityFilter' }),
)

export type IssueSubEntityFilter = v.InferOutput<typeof IssueSubEntityFilterSchema>

export const JiraConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      JiraAccountUrl: v.intersect([
        JiraAccountUrlSchema,
        v.pipe(
          v.any(),
          v.description('The URL of the Jira account. For example, <i>company.atlassian.net</i>.'),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of a secret in Secrets Manager contains the key-value pairs required to connect to your Jira data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>jiraId—The Jira user name or email.</p> </li> <li> <p>jiraCredentials—The Jira API token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-jira.html">Using a Jira data source</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the Jira change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Jira.",
            ),
          ),
        ]),
      ),
      Project: v.optional(
        v.intersect([
          ProjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify which projects to crawl in your Jira data source. You can specify one or more Jira project IDs.',
            ),
          ),
        ]),
      ),
      IssueType: v.optional(
        v.intersect([
          IssueTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify which issue types to crawl in your Jira data source. You can specify one or more of these options to crawl.',
            ),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          JiraStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify which statuses to crawl in your Jira data source. You can specify one or more of these options to crawl.',
            ),
          ),
        ]),
      ),
      IssueSubEntityFilter: v.optional(
        v.intersect([
          IssueSubEntityFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify whether to crawl comments, attachments, and work logs. You can specify one or more of these options.',
            ),
          ),
        ]),
      ),
      AttachmentFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
            ),
          ),
        ]),
      ),
      CommentFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
            ),
          ),
        ]),
      ),
      IssueFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
            ),
          ),
        ]),
      ),
      ProjectFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira projects to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
            ),
          ),
        ]),
      ),
      WorkLogFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira work logs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain file paths, file names, and file types in your Jira data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain file paths, file names, and file types in your Jira data source. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Jira. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the configuration information to connect to Jira as your data source.'),
  ),
  v.metadata({ ref: 'JiraConfiguration' }),
)

export type JiraConfiguration = v.InferOutput<typeof JiraConfigurationSchema>

export const OrganizationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9_.-]+$/), v.minCodePoints(1), v.maxCodePoints(60)),
  v.metadata({ ref: 'OrganizationName' }),
)

export type OrganizationName = v.InferOutput<typeof OrganizationNameSchema>

export const SaaSConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      OrganizationName: v.intersect([
        OrganizationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the organization of the GitHub Enterprise Cloud (SaaS) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
          ),
        ),
      ]),
      HostUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The GitHub host URL or API endpoint URL. For example, <i>https://api.github.com</i>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the configuration information to connect to GitHub Enterprise Cloud (SaaS).',
    ),
  ),
  v.metadata({ ref: 'SaaSConfiguration' }),
)

export type SaaSConfiguration = v.InferOutput<typeof SaaSConfigurationSchema>

export const OnPremiseConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      HostUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The GitHub host URL or API endpoint URL. For example, <i>https://on-prem-host-url/api/v3/</i> ',
          ),
        ),
      ]),
      OrganizationName: v.intersect([
        OrganizationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the organization of the GitHub Enterprise Server (in-premise) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
          ),
        ),
      ]),
      SslCertificateS3Path: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to GitHub if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the configuration information to connect to GitHub Enterprise Server (on premises).',
    ),
  ),
  v.metadata({ ref: 'OnPremiseConfiguration' }),
)

export type OnPremiseConfiguration = v.InferOutput<typeof OnPremiseConfigurationSchema>

export const TypeSchema = v.pipe(v.picklist(['SAAS', 'ON_PREMISE']), v.metadata({ ref: 'Type' }))

export type Type = v.InferOutput<typeof TypeSchema>

export const GitHubDocumentCrawlPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CrawlRepositoryDocuments: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index all files with a repository.'),
          ),
        ]),
        CrawlIssue: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index all issues within a repository.'),
          ),
        ]),
        CrawlIssueComment: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index all comments on issues.')),
        ]),
        CrawlIssueCommentAttachment: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to include all comment attachments for issues.'),
          ),
        ]),
        CrawlPullRequest: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index all pull requests within a repository.'),
          ),
        ]),
        CrawlPullRequestComment: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index all comments on pull requests.'),
          ),
        ]),
        CrawlPullRequestCommentAttachment: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to include all comment attachments for pull requests.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
    ),
  ),
  v.metadata({ ref: 'GitHubDocumentCrawlProperties' }),
)

export type GitHubDocumentCrawlProperties = v.InferOutput<
  typeof GitHubDocumentCrawlPropertiesSchema
>

export const RepositoryNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9_.-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'RepositoryName' }),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const RepositoryNamesSchema = v.pipe(
  v.array(RepositoryNameSchema),
  v.metadata({ ref: 'RepositoryNames' }),
)

export type RepositoryNames = v.InferOutput<typeof RepositoryNamesSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const GitHubConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SaaSConfiguration: v.optional(
        v.intersect([
          SaaSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information to connect to GitHub Enterprise Cloud (SaaS).',
            ),
          ),
        ]),
      ),
      OnPremiseConfiguration: v.optional(
        v.intersect([
          OnPremiseConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information to connect to GitHub Enterprise Server (on premises).',
            ),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          TypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub Enterprise Server (on premises).',
            ),
          ),
        ]),
      ),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your GitHub. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>personalToken—The access token created in GitHub. For more information on creating a token in GitHub, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-github.html">Using a GitHub data source</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      UseChangeLog: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              " <code>TRUE</code> to use the GitHub change log to determine which documents require updating in the index. Depending on the GitHub change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in GitHub.",
            ),
          ),
        ]),
      ),
      GitHubDocumentCrawlProperties: v.optional(
        v.intersect([
          GitHubDocumentCrawlPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
            ),
          ),
        ]),
      ),
      RepositoryFilter: v.optional(
        v.intersect([
          RepositoryNamesSchema,
          v.pipe(
            v.any(),
            v.description('A list of names of the specific repositories you want to index.'),
          ),
        ]),
      ),
      InclusionFolderNamePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain folder names in your GitHub repository or repositories. Folder names that match the patterns are included in the index. Folder names that don't match the patterns are excluded from the index. If a folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
            ),
          ),
        ]),
      ),
      InclusionFileTypePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain file types in your GitHub repository or repositories. File types that match the patterns are included in the index. File types that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      InclusionFileNamePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain file names in your GitHub repository or repositories. File names that match the patterns are included in the index. File names that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionFolderNamePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain folder names in your GitHub repository or repositories. Folder names that match the patterns are excluded from the index. Folder names that don't match the patterns are included in the index. If a folder matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionFileTypePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain file types in your GitHub repository or repositories. File types that match the patterns are excluded from the index. File types that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionFileNamePatterns: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain file names in your GitHub repository or repositories. File names that match the patterns are excluded from the index. File names that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information of an Amazon Virtual Private Cloud to connect to your GitHub. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
      GitHubRepositoryConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map GitHub repository attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubCommitConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub commits to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubIssueDocumentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubIssueCommentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubIssueAttachmentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubPullRequestCommentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubPullRequestDocumentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull requests to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
      GitHubPullRequestDocumentAttachmentConfigurationFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the configuration information to connect to GitHub as your data source.',
    ),
  ),
  v.metadata({ ref: 'GitHubConfiguration' }),
)

export type GitHubConfiguration = v.InferOutput<typeof GitHubConfigurationSchema>

export const SiteUrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^https:\/\/[a-zA-Z0-9_\-\.]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'SiteUrl' }),
)

export type SiteUrl = v.InferOutput<typeof SiteUrlSchema>

export const SiteIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'SiteId' }),
)

export type SiteId = v.InferOutput<typeof SiteIdSchema>

export const AlfrescoEntitySchema = v.pipe(
  v.picklist(['wiki', 'blog', 'documentLibrary']),
  v.metadata({ ref: 'AlfrescoEntity' }),
)

export type AlfrescoEntity = v.InferOutput<typeof AlfrescoEntitySchema>

export const EntityFilterSchema = v.pipe(
  v.pipe(v.array(AlfrescoEntitySchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'EntityFilter' }),
)

export type EntityFilter = v.InferOutput<typeof EntityFilterSchema>

export const AlfrescoConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SiteUrl: v.intersect([
        SiteUrlSchema,
        v.pipe(
          v.any(),
          v.description('The URL of the Alfresco site. For example, <i>https://hostname:8080</i>.'),
        ),
      ]),
      SiteId: v.intersect([
        SiteIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the Alfresco site. For example, <i>my-site</i>.'),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Alfresco data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The user name of the Alfresco account.</p> </li> <li> <p>password—The password of the Alfresco account.</p> </li> </ul>',
          ),
        ),
      ]),
      SslCertificateS3Path: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to Alfresco if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
          ),
        ),
      ]),
      CrawlSystemFolders: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' <code>TRUE</code> to index shared files.')),
        ]),
      ),
      CrawlComments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(' <code>TRUE</code> to index comments of blogs and other content.'),
          ),
        ]),
      ),
      EntityFilter: v.optional(
        v.intersect([
          EntityFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify whether to index document libraries, wikis, or blogs. You can specify one or more of these options.',
            ),
          ),
        ]),
      ),
      DocumentLibraryFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco document libraries to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
            ),
          ),
        ]),
      ),
      BlogFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
            ),
          ),
        ]),
      ),
      WikiFieldMappings: v.optional(
        v.intersect([
          DataSourceToIndexFieldMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco wikis to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
            ),
          ),
        ]),
      ),
      InclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to include certain files in your Alfresco data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      ExclusionPatterns: v.optional(
        v.intersect([
          DataSourceInclusionsExclusionsStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of regular expression patterns to exclude certain files in your Alfresco data source. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
            ),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          DataSourceVpcConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Alfresco. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Provides the configuration information to connect to Alfresco as your data source.</p> <note> <p>Alfresco data source connector is currently in preview mode. Basic authentication is currently supported. If you would like to use Alfresco connector in production, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'AlfrescoConfiguration' }),
)

export type AlfrescoConfiguration = v.InferOutput<typeof AlfrescoConfigurationSchema>

export const TemplateSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Template: v.intersect([
          TemplateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a template for the configuration information to connect to your data source.',
    ),
  ),
  v.metadata({ ref: 'TemplateConfiguration' }),
)

export type TemplateConfiguration = v.InferOutput<typeof TemplateConfigurationSchema>

export const DataSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Configuration: v.intersect([
          S3DataSourceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to an Amazon S3 bucket as your data source.',
            ),
          ),
        ]),
        SharePointConfiguration: v.intersect([
          SharePointConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
            ),
          ),
        ]),
        DatabaseConfiguration: v.intersect([
          DatabaseConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to a database as your data source.',
            ),
          ),
        ]),
        SalesforceConfiguration: v.intersect([
          SalesforceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Salesforce as your data source.',
            ),
          ),
        ]),
        OneDriveConfiguration: v.intersect([
          OneDriveConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Microsoft OneDrive as your data source.',
            ),
          ),
        ]),
        ServiceNowConfiguration: v.intersect([
          ServiceNowConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to ServiceNow as your data source.',
            ),
          ),
        ]),
        ConfluenceConfiguration: v.intersect([
          ConfluenceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Confluence as your data source.',
            ),
          ),
        ]),
        GoogleDriveConfiguration: v.intersect([
          GoogleDriveConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Google Drive as your data source.',
            ),
          ),
        ]),
        WebCrawlerConfiguration: WebCrawlerConfigurationSchema,
        WorkDocsConfiguration: v.intersect([
          WorkDocsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Amazon WorkDocs as your data source.',
            ),
          ),
        ]),
        FsxConfiguration: v.intersect([
          FsxConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Amazon FSx as your data source.',
            ),
          ),
        ]),
        SlackConfiguration: v.intersect([
          SlackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Slack as your data source.',
            ),
          ),
        ]),
        BoxConfiguration: v.intersect([
          BoxConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Box as your data source.',
            ),
          ),
        ]),
        QuipConfiguration: v.intersect([
          QuipConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Quip as your data source.',
            ),
          ),
        ]),
        JiraConfiguration: v.intersect([
          JiraConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Jira as your data source.',
            ),
          ),
        ]),
        GitHubConfiguration: v.intersect([
          GitHubConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to GitHub as your data source.',
            ),
          ),
        ]),
        AlfrescoConfiguration: v.intersect([
          AlfrescoConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the configuration information to connect to Alfresco as your data source.',
            ),
          ),
        ]),
        TemplateConfiguration: v.intersect([
          TemplateConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides a template for the configuration information to connect to your data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides the configuration information for an Amazon Kendra data source.'),
  ),
  v.metadata({ ref: 'DataSourceConfiguration' }),
)

export type DataSourceConfiguration = v.InferOutput<typeof DataSourceConfigurationSchema>

export const ScanScheduleSchema = v.pipe(v.string(), v.metadata({ ref: 'ScanSchedule' }))

export type ScanSchedule = v.InferOutput<typeof ScanScheduleSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key for the tag. Keys are not case sensitive and must be unique for the index, FAQ, or data source.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value associated with the tag. The value may be an empty string but it can't be null.",
          ),
        ),
      ]),
    }),
    v.description(
      'A list of key/value pairs that identify an index, FAQ, or data source. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const LanguageCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[a-zA-Z-]*/), v.minCodePoints(2), v.maxCodePoints(10)),
    v.description(
      'The code for a language. The default language is English. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
    ),
  ),
  v.metadata({ ref: 'LanguageCode' }),
)

export type LanguageCode = v.InferOutput<typeof LanguageCodeSchema>

export const CreateDataSourceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DataSourceNameSchema,
      v.pipe(v.any(), v.description('A name for the data source connector.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index you want to use with the data source connector.',
        ),
      ),
    ]),
    Type: v.intersect([
      DataSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of data source repository. For example, <code>SHAREPOINT</code>.'),
      ),
    ]),
    Configuration: v.optional(
      v.intersect([
        DataSourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Configuration information to connect to your data source repository.</p> <p>You can't specify the <code>Configuration</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>Configuration</code> parameter is required for all other data sources.</p>",
          ),
        ),
      ]),
    ),
    VpcConfiguration: v.optional(
      v.intersect([
        DataSourceVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the data source connector.')),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        ScanScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the frequency for Amazon Kendra to check the documents in your data source repository and update the index. If you don't set a schedule Amazon Kendra will not periodically update the index. You can call the <code>StartDataSourceSyncJob</code> API to update the index.</p> <p>Specify a <code>cron-</code> format schedule string or an empty string to indicate that the index is updated on demand.</p> <p>You can't specify the <code>Schedule</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p>",
          ),
        ),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra.</a>.</p> <p>You can\'t specify the <code>RoleArn</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>RoleArn</code> parameter is required for all other data sources.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify or categorize the data source connector. You can also use tags to help control access to the data source connector. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create a data source connector. Multiple calls to the <code>CreateDataSource</code> API with the same client token will create only one data source connector.',
          ),
        ),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for a language. This allows you to support a language for all documents when creating the data source connector. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          ),
        ),
      ]),
    ),
    CustomDocumentEnrichmentConfiguration: v.optional(
      v.intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDataSourceRequest' }),
)

export type CreateDataSourceRequest = v.InferOutput<typeof CreateDataSourceRequestSchema>

export const CreateExperienceResponseSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
  }),
  v.metadata({ ref: 'CreateExperienceResponse' }),
)

export type CreateExperienceResponse = v.InferOutput<typeof CreateExperienceResponseSchema>

export const ExperienceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'ExperienceName' }),
)

export type ExperienceName = v.InferOutput<typeof ExperienceNameSchema>

export const DataSourceIdListSchema = v.pipe(
  v.pipe(v.array(DataSourceIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'DataSourceIdList' }),
)

export type DataSourceIdList = v.InferOutput<typeof DataSourceIdListSchema>

export const FaqIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'FaqId' }),
)

export type FaqId = v.InferOutput<typeof FaqIdSchema>

export const FaqIdsListSchema = v.pipe(
  v.pipe(v.array(FaqIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'FaqIdsList' }),
)

export type FaqIdsList = v.InferOutput<typeof FaqIdsListSchema>

export const ContentSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSourceIds: v.intersect([
          DataSourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the data sources you want to use for your Amazon Kendra experience.',
            ),
          ),
        ]),
        FaqIds: v.intersect([
          FaqIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the FAQs that you want to use for your Amazon Kendra experience.',
            ),
          ),
        ]),
        DirectPutContent: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> to use documents you indexed directly using the <code>BatchPutDocument</code> API.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information for your content sources, such as data sources, FAQs, and content indexed directly via <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html">BatchPutDocument</a>.',
    ),
  ),
  v.metadata({ ref: 'ContentSourceConfiguration' }),
)

export type ContentSourceConfiguration = v.InferOutput<typeof ContentSourceConfigurationSchema>

export const IdentityAttributeNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'IdentityAttributeName' }),
)

export type IdentityAttributeName = v.InferOutput<typeof IdentityAttributeNameSchema>

export const UserIdentityConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IdentityAttributeName: v.intersect([
          IdentityAttributeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IAM Identity Center field name that contains the identifiers of your users, such as their emails. This is used for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a> and for granting access to your Amazon Kendra experience. You must set up IAM Identity Center with Amazon Kendra. You must include your users and groups in your Access Control List when you ingest documents into your index. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides the configuration information for the identifiers of your users.'),
  ),
  v.metadata({ ref: 'UserIdentityConfiguration' }),
)

export type UserIdentityConfiguration = v.InferOutput<typeof UserIdentityConfigurationSchema>

export const ExperienceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContentSourceConfiguration: v.intersect([
          ContentSourceConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of your data sources and FAQs. Or, you can specify that you want to use documents indexed via the <code>BatchPutDocument</code> API. This is the content you want to use for your Amazon Kendra experience.',
            ),
          ),
        ]),
        UserIdentityConfiguration: v.intersect([
          UserIdentityConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IAM Identity Center field name that contains the identifiers of your users, such as their emails.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information for your Amazon Kendra experience. This includes the data source IDs and/or FAQ IDs, and user or group information to grant access to your Amazon Kendra experience.',
    ),
  ),
  v.metadata({ ref: 'ExperienceConfiguration' }),
)

export type ExperienceConfiguration = v.InferOutput<typeof ExperienceConfigurationSchema>

export const CreateExperienceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ExperienceNameSchema,
      v.pipe(v.any(), v.description('A name for your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role with permission to access <code>Query</code> API, <code>GetQuerySuggestions</code> API, and other required APIs. The role also must include permission to access IAM Identity Center (successor to Single Sign-On) that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
          ),
        ),
      ]),
    ),
    Configuration: v.optional(
      v.intersect([
        ExperienceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for your Amazon Kendra experience.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create your Amazon Kendra experience. Multiple calls to the <code>CreateExperience</code> API with the same client token creates only one Amazon Kendra experience.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExperienceRequest' }),
)

export type CreateExperienceRequest = v.InferOutput<typeof CreateExperienceRequestSchema>

export const CreateFaqResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([FaqIdSchema, v.pipe(v.any(), v.description('The identifier of the FAQ.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateFaqResponse' }),
)

export type CreateFaqResponse = v.InferOutput<typeof CreateFaqResponseSchema>

export const FaqNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'FaqName' }),
)

export type FaqName = v.InferOutput<typeof FaqNameSchema>

export const FaqFileFormatSchema = v.pipe(
  v.picklist(['CSV', 'CSV_WITH_HEADER', 'JSON']),
  v.metadata({ ref: 'FaqFileFormat' }),
)

export type FaqFileFormat = v.InferOutput<typeof FaqFileFormatSchema>

export const CreateFaqRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the FAQ.')),
    ]),
    Name: v.intersect([FaqNameSchema, v.pipe(v.any(), v.description('A name for the FAQ.'))]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the FAQ.')),
      ]),
    ),
    S3Path: v.intersect([
      S3PathSchema,
      v.pipe(v.any(), v.description('The path to the FAQ file in S3.')),
    ]),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to access the S3 bucket that contains the FAQs. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify the FAQ. You can use the tags to identify and organize your resources and to control access to resources.',
          ),
        ),
      ]),
    ),
    FileFormat: v.optional(
      v.intersect([
        FaqFileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that includes customs attributes in a header, and a JSON format that includes custom attributes.</p> <p>The format must match the format of the file stored in the S3 bucket identified in the <code>S3Path</code> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-creating-faq.html">Adding questions and answers</a>.</p>',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create a FAQ. Multiple calls to the <code>CreateFaqRequest</code> API with the same client token will create only one FAQ. ',
          ),
        ),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for a language. This allows you to support a language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFaqRequest' }),
)

export type CreateFaqRequest = v.InferOutput<typeof CreateFaqRequestSchema>

export const FeaturedResultsSetNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][ a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'FeaturedResultsSetName' }),
)

export type FeaturedResultsSetName = v.InferOutput<typeof FeaturedResultsSetNameSchema>

export const FeaturedResultsSetDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'FeaturedResultsSetDescription' }),
)

export type FeaturedResultsSetDescription = v.InferOutput<
  typeof FeaturedResultsSetDescriptionSchema
>

export const FeaturedResultsSetStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE']),
  v.metadata({ ref: 'FeaturedResultsSetStatus' }),
)

export type FeaturedResultsSetStatus = v.InferOutput<typeof FeaturedResultsSetStatusSchema>

export const QueryTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'QueryText' }),
)

export type QueryText = v.InferOutput<typeof QueryTextSchema>

export const QueryTextListSchema = v.pipe(
  v.pipe(v.array(QueryTextSchema), v.minLength(0), v.maxLength(49)),
  v.metadata({ ref: 'QueryTextList' }),
)

export type QueryTextList = v.InferOutput<typeof QueryTextListSchema>

export const FeaturedDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the document to feature in the search results. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A featured document. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
    ),
  ),
  v.metadata({ ref: 'FeaturedDocument' }),
)

export type FeaturedDocument = v.InferOutput<typeof FeaturedDocumentSchema>

export const FeaturedDocumentListSchema = v.pipe(
  v.array(FeaturedDocumentSchema),
  v.metadata({ ref: 'FeaturedDocumentList' }),
)

export type FeaturedDocumentList = v.InferOutput<typeof FeaturedDocumentListSchema>

export const FeaturedResultsSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FeaturedResultsSetId: v.intersect([
          FeaturedResultsSetIdSchema,
          v.pipe(v.any(), v.description('The identifier of the set of featured results.')),
        ]),
        FeaturedResultsSetName: v.intersect([
          FeaturedResultsSetNameSchema,
          v.pipe(v.any(), v.description('The name for the set of featured results.')),
        ]),
        Description: v.intersect([
          FeaturedResultsSetDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the set of featured results.')),
        ]),
        Status: v.intersect([
          FeaturedResultsSetStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
            ),
          ),
        ]),
        QueryTexts: v.intersect([
          QueryTextListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The list of queries for featuring results.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify 'Kendra', queries such as 'How does kendra semantically rank results?' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>",
            ),
          ),
        ]),
        FeaturedDocuments: v.intersect([
          FeaturedDocumentListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The list of document IDs for the documents you want to feature at the top of the search results page. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.</p> <p>You can add up to four featured documents. You can request to increase this limit by contacting <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify \'Kendra\', queries such as \'How does kendra semantically rank results?\' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the set of featured results was last updated.'),
          ),
        ]),
        CreationTimestamp: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the set of featured results was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      "A set of featured results that are displayed at the top of your search results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
    ),
  ),
  v.metadata({ ref: 'FeaturedResultsSet' }),
)

export type FeaturedResultsSet = v.InferOutput<typeof FeaturedResultsSetSchema>

export const CreateFeaturedResultsSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      FeaturedResultsSet: v.intersect([
        FeaturedResultsSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was created, and more.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFeaturedResultsSetResponse' }),
)

export type CreateFeaturedResultsSetResponse = v.InferOutput<
  typeof CreateFeaturedResultsSetResponseSchema
>

export const CreateFeaturedResultsSetRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index that you want to use for featuring results.'),
      ),
    ]),
    FeaturedResultsSetName: v.intersect([
      FeaturedResultsSetNameSchema,
      v.pipe(v.any(), v.description('A name for the set of featured results.')),
    ]),
    Description: v.optional(
      v.intersect([
        FeaturedResultsSetDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the set of featured results.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create a set of featured results. Multiple calls to the <code>CreateFeaturedResultsSet</code> API with the same client token will create only one featured results set.',
          ),
        ),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        FeaturedResultsSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
          ),
        ),
      ]),
    ),
    QueryTexts: v.optional(
      v.intersect([
        QueryTextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
    ),
    FeaturedDocuments: v.optional(
      v.intersect([
        FeaturedDocumentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify or categorize the featured results set. You can also use tags to help control access to the featured results set. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols:_ . : / = + - @.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFeaturedResultsSetRequest' }),
)

export type CreateFeaturedResultsSetRequest = v.InferOutput<
  typeof CreateFeaturedResultsSetRequestSchema
>

export const FeaturedResultsConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FeaturedResultsConflictException' }),
)

export type FeaturedResultsConflictException = v.InferOutput<
  typeof FeaturedResultsConflictExceptionSchema
>

export const CreateIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the index. Use this identifier when you query an index, set up a data source, or index a document.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateIndexResponse' }),
)

export type CreateIndexResponse = v.InferOutput<typeof CreateIndexResponseSchema>

export const IndexNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(1000),
  ),
  v.metadata({ ref: 'IndexName' }),
)

export type IndexName = v.InferOutput<typeof IndexNameSchema>

export const IndexEditionSchema = v.pipe(
  v.picklist(['DEVELOPER_EDITION', 'ENTERPRISE_EDITION']),
  v.metadata({ ref: 'IndexEdition' }),
)

export type IndexEdition = v.InferOutput<typeof IndexEditionSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const ServerSideEncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The identifier of the KMS key. Amazon Kendra doesn't support asymmetric keys.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Provides the identifier of the KMS key used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric keys.",
    ),
  ),
  v.metadata({ ref: 'ServerSideEncryptionConfiguration' }),
)

export type ServerSideEncryptionConfiguration = v.InferOutput<
  typeof ServerSideEncryptionConfigurationSchema
>

export const KeyLocationSchema = v.pipe(
  v.picklist(['URL', 'SECRET_MANAGER']),
  v.metadata({ ref: 'KeyLocation' }),
)

export type KeyLocation = v.InferOutput<typeof KeyLocationSchema>

export const UserNameAttributeFieldSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'UserNameAttributeField' }),
)

export type UserNameAttributeField = v.InferOutput<typeof UserNameAttributeFieldSchema>

export const GroupAttributeFieldSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'GroupAttributeField' }),
)

export type GroupAttributeField = v.InferOutput<typeof GroupAttributeFieldSchema>

export const IssuerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(65)),
  v.metadata({ ref: 'Issuer' }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const ClaimRegexSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ClaimRegex' }),
)

export type ClaimRegex = v.InferOutput<typeof ClaimRegexSchema>

export const JwtTokenTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      KeyLocation: v.intersect([
        KeyLocationSchema,
        v.pipe(v.any(), v.description('The location of the key.')),
      ]),
      URL: v.optional(
        v.intersect([UrlSchema, v.pipe(v.any(), v.description('The signing key URL.'))]),
      ),
      SecretManagerArn: v.optional(
        v.intersect([
          RoleArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the secret.')),
        ]),
      ),
      UserNameAttributeField: v.optional(
        v.intersect([
          UserNameAttributeFieldSchema,
          v.pipe(v.any(), v.description('The user name attribute field.')),
        ]),
      ),
      GroupAttributeField: v.optional(
        v.intersect([
          GroupAttributeFieldSchema,
          v.pipe(v.any(), v.description('The group attribute field.')),
        ]),
      ),
      Issuer: v.optional(
        v.intersect([IssuerSchema, v.pipe(v.any(), v.description('The issuer of the token.'))]),
      ),
      ClaimRegex: v.optional(
        v.intersect([
          ClaimRegexSchema,
          v.pipe(v.any(), v.description('The regular expression that identifies the claim.')),
        ]),
      ),
    }),
    v.description('Provides the configuration information for the JWT token type.'),
  ),
  v.metadata({ ref: 'JwtTokenTypeConfiguration' }),
)

export type JwtTokenTypeConfiguration = v.InferOutput<typeof JwtTokenTypeConfigurationSchema>

export const JsonTokenTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      UserNameAttributeField: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user name attribute field.')),
      ]),
      GroupAttributeField: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The group attribute field.')),
      ]),
    }),
    v.description('Provides the configuration information for the JSON token type.'),
  ),
  v.metadata({ ref: 'JsonTokenTypeConfiguration' }),
)

export type JsonTokenTypeConfiguration = v.InferOutput<typeof JsonTokenTypeConfigurationSchema>

export const UserTokenConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JwtTokenTypeConfiguration: v.intersect([
          JwtTokenTypeConfigurationSchema,
          v.pipe(v.any(), v.description('Information about the JWT token type configuration.')),
        ]),
        JsonTokenTypeConfiguration: v.intersect([
          JsonTokenTypeConfigurationSchema,
          v.pipe(v.any(), v.description('Information about the JSON token type configuration.')),
        ]),
      }),
    ),
    v.description('Provides the configuration information for a token.'),
  ),
  v.metadata({ ref: 'UserTokenConfiguration' }),
)

export type UserTokenConfiguration = v.InferOutput<typeof UserTokenConfigurationSchema>

export const UserTokenConfigurationListSchema = v.pipe(
  v.pipe(v.array(UserTokenConfigurationSchema), v.maxLength(1)),
  v.metadata({ ref: 'UserTokenConfigurationList' }),
)

export type UserTokenConfigurationList = v.InferOutput<typeof UserTokenConfigurationListSchema>

export const UserContextPolicySchema = v.pipe(
  v.picklist(['ATTRIBUTE_FILTER', 'USER_TOKEN']),
  v.metadata({ ref: 'UserContextPolicy' }),
)

export type UserContextPolicy = v.InferOutput<typeof UserContextPolicySchema>

export const UserGroupResolutionModeSchema = v.pipe(
  v.picklist(['AWS_SSO', 'NONE']),
  v.metadata({ ref: 'UserGroupResolutionMode' }),
)

export type UserGroupResolutionMode = v.InferOutput<typeof UserGroupResolutionModeSchema>

export const UserGroupResolutionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      UserGroupResolutionMode: v.intersect([
        UserGroupResolutionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identity store provider (mode) you want to use to get users and groups. IAM Identity Center (successor to Single Sign-On) is currently the only available mode. Your users and groups must exist in an IAM Identity Center identity source in order to use this mode.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Provides the configuration information to get users and groups from an IAM Identity Center (successor to Single Sign-On) identity source. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can also use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_PutPrincipalMapping.html">PutPrincipalMapping</a> API to map users to their groups so that you only need to provide the user ID when you issue the query.</p> <p>To set up an IAM Identity Center identity source in the console to use with Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>. You must also grant the required permissions to use IAM Identity Center with Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-aws-sso">IAM roles for IAM Identity Center</a>.</p> <p>Amazon Kendra currently does not support using <code>UserGroupResolutionConfiguration</code> with an Amazon Web Services organization member account for your IAM Identity Center identify source. You must create your index in the management account for the organization in order to use <code>UserGroupResolutionConfiguration</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'UserGroupResolutionConfiguration' }),
)

export type UserGroupResolutionConfiguration = v.InferOutput<
  typeof UserGroupResolutionConfigurationSchema
>

export const CreateIndexRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([IndexNameSchema, v.pipe(v.any(), v.description('A name for the index.'))]),
    Edition: v.optional(
      v.intersect([
        IndexEditionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Kendra edition to use for the index. Choose <code>DEVELOPER_EDITION</code> for indexes intended for development, testing, or proof of concept. Use <code>ENTERPRISE_EDITION</code> for production. Once you set the edition for an index, it can\'t be changed.</p> <p>The <code>Edition</code> parameter is optional. If you don\'t supply a value, the default is <code>ENTERPRISE_EDITION</code>.</p> <p>For more information on quota limits for Enterprise and Developer editions, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
          ),
        ),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your Amazon CloudWatch logs and metrics. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        ),
      ),
    ]),
    ServerSideEncryptionConfiguration: v.optional(
      v.intersect([
        ServerSideEncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the KMS customer managed key (CMK) that's used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric CMKs.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the index.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create an index. Multiple calls to the <code>CreateIndex</code> API with the same client token will create only one index.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify or categorize the index. You can also use tags to help control access to the index. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
          ),
        ),
      ]),
    ),
    UserTokenConfigurations: v.optional(
      v.intersect([
        UserTokenConfigurationListSchema,
        v.pipe(v.any(), v.description('The user token configuration.')),
      ]),
    ),
    UserContextPolicy: v.optional(
      v.intersect([
        UserContextPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user context policy.</p> <dl> <dt>ATTRIBUTE_FILTER</dt> <dd> <p>All indexed content is searchable and displayable for all users. If you want to filter search results on user context, you can use the attribute filters of <code>_user_id</code> and <code>_group_ids</code> or you can provide user and group information in <code>UserContext</code>. </p> </dd> <dt>USER_TOKEN</dt> <dd> <p>Enables token-based user access control to filter search results on user context. All documents with no access control and all documents accessible to the user will be searchable and displayable. </p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    UserGroupResolutionConfiguration: v.optional(
      v.intersect([
        UserGroupResolutionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Gets users and groups from IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIndexRequest' }),
)

export type CreateIndexRequest = v.InferOutput<typeof CreateIndexRequestSchema>

export const QuerySuggestionsBlockListIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/), v.codePoints(36)),
  v.metadata({ ref: 'QuerySuggestionsBlockListId' }),
)

export type QuerySuggestionsBlockListId = v.InferOutput<typeof QuerySuggestionsBlockListIdSchema>

export const CreateQuerySuggestionsBlockListResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        QuerySuggestionsBlockListIdSchema,
        v.pipe(v.any(), v.description('The identifier of the block list.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateQuerySuggestionsBlockListResponse' }),
)

export type CreateQuerySuggestionsBlockListResponse = v.InferOutput<
  typeof CreateQuerySuggestionsBlockListResponseSchema
>

export const QuerySuggestionsBlockListNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'QuerySuggestionsBlockListName' }),
)

export type QuerySuggestionsBlockListName = v.InferOutput<
  typeof QuerySuggestionsBlockListNameSchema
>

export const CreateQuerySuggestionsBlockListRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index you want to create a query suggestions block list for.',
        ),
      ),
    ]),
    Name: v.intersect([
      QuerySuggestionsBlockListNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A name for the block list.</p> <p>For example, the name 'offensive-words', which includes all offensive words that could appear in user queries and need to be blocked from suggestions.</p>",
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A description for the block list.</p> <p>For example, the description "List of all offensive words that can appear in user queries and need to be blocked from suggestions."</p>',
          ),
        ),
      ]),
    ),
    SourceS3Path: v.intersect([
      S3PathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create a query suggestions block list.',
          ),
        ),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the block list text file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify or categorize the block list. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateQuerySuggestionsBlockListRequest' }),
)

export type CreateQuerySuggestionsBlockListRequest = v.InferOutput<
  typeof CreateQuerySuggestionsBlockListRequestSchema
>

export const ThesaurusIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ThesaurusId' }),
)

export type ThesaurusId = v.InferOutput<typeof ThesaurusIdSchema>

export const CreateThesaurusResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ThesaurusIdSchema,
        v.pipe(v.any(), v.description('The identifier of the thesaurus. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateThesaurusResponse' }),
)

export type CreateThesaurusResponse = v.InferOutput<typeof CreateThesaurusResponseSchema>

export const ThesaurusNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ThesaurusName' }),
)

export type ThesaurusName = v.InferOutput<typeof ThesaurusNameSchema>

export const CreateThesaurusRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the thesaurus.')),
    ]),
    Name: v.intersect([
      ThesaurusNameSchema,
      v.pipe(v.any(), v.description('A name for the thesaurus.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the thesaurus.')),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the thesaurus file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs that identify or categorize the thesaurus. You can also use tags to help control access to the thesaurus. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
          ),
        ),
      ]),
    ),
    SourceS3Path: v.intersect([
      S3PathSchema,
      v.pipe(v.any(), v.description('The path to the thesaurus file in S3.')),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that you provide to identify the request to create a thesaurus. Multiple calls to the <code>CreateThesaurus</code> API with the same client token will create only one thesaurus. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateThesaurusRequest' }),
)

export type CreateThesaurusRequest = v.InferOutput<typeof CreateThesaurusRequestSchema>

export const DeleteAccessControlConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAccessControlConfigurationResponse' }),
)

export type DeleteAccessControlConfigurationResponse = v.InferOutput<
  typeof DeleteAccessControlConfigurationResponseSchema
>

export const DeleteAccessControlConfigurationRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for an access control configuration.'),
      ),
    ]),
    Id: v.intersect([
      AccessControlConfigurationIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the access control configuration you want to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAccessControlConfigurationRequest' }),
)

export type DeleteAccessControlConfigurationRequest = v.InferOutput<
  typeof DeleteAccessControlConfigurationRequestSchema
>

export const DeleteDataSourceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the data source connector you want to delete.'),
      ),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDataSourceRequest' }),
)

export type DeleteDataSourceRequest = v.InferOutput<typeof DeleteDataSourceRequestSchema>

export const DeleteExperienceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteExperienceResponse' }),
)

export type DeleteExperienceResponse = v.InferOutput<typeof DeleteExperienceResponseSchema>

export const DeleteExperienceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of your Amazon Kendra experience you want to delete.'),
      ),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteExperienceRequest' }),
)

export type DeleteExperienceRequest = v.InferOutput<typeof DeleteExperienceRequestSchema>

export const DeleteFaqRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      FaqIdSchema,
      v.pipe(v.any(), v.description('The identifier of the FAQ you want to remove.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the FAQ.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteFaqRequest' }),
)

export type DeleteFaqRequest = v.InferOutput<typeof DeleteFaqRequestSchema>

export const DeleteIndexRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteIndexRequest' }),
)

export type DeleteIndexRequest = v.InferOutput<typeof DeleteIndexRequestSchema>

export const GroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'GroupId' }),
)

export type GroupId = v.InferOutput<typeof GroupIdSchema>

export const PrincipalOrderingIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32535158400000)),
  v.metadata({ ref: 'PrincipalOrderingId' }),
)

export type PrincipalOrderingId = v.InferOutput<typeof PrincipalOrderingIdSchema>

export const DeletePrincipalMappingRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index you want to delete a group from.'),
      ),
    ]),
    DataSourceId: v.optional(
      v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the data source you want to delete a group from.</p> <p>A group can be tied to multiple data sources. You can delete a group from accessing documents in a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. You want to delete "Research" and "Engineering" groups from Salesforce, so that these groups cannot access customer-related documents stored in Salesforce. Only "Sales and Marketing" should access documents in the Salesforce data source.</p>',
          ),
        ),
      ]),
    ),
    GroupId: v.intersect([
      GroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the group you want to delete.')),
    ]),
    OrderingId: v.optional(
      v.intersect([
        PrincipalOrderingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>DELETE</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>DELETE</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>DELETE</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra. </p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeletePrincipalMappingRequest' }),
)

export type DeletePrincipalMappingRequest = v.InferOutput<
  typeof DeletePrincipalMappingRequestSchema
>

export const DeleteQuerySuggestionsBlockListRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the block list.')),
    ]),
    Id: v.intersect([
      QuerySuggestionsBlockListIdSchema,
      v.pipe(v.any(), v.description('The identifier of the block list you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteQuerySuggestionsBlockListRequest' }),
)

export type DeleteQuerySuggestionsBlockListRequest = v.InferOutput<
  typeof DeleteQuerySuggestionsBlockListRequestSchema
>

export const DeleteThesaurusRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ThesaurusIdSchema,
      v.pipe(v.any(), v.description('The identifier of the thesaurus you want to delete.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the thesaurus.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteThesaurusRequest' }),
)

export type DeleteThesaurusRequest = v.InferOutput<typeof DeleteThesaurusRequestSchema>

export const DescribeAccessControlConfigurationResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      AccessControlConfigurationNameSchema,
      v.pipe(v.any(), v.description('The name for the access control configuration.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description for the access control configuration.')),
      ]),
    ),
    ErrorMessage: v.optional(
      v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message containing details if there are issues processing the access control configuration.',
          ),
        ),
      ]),
    ),
    AccessControlList: v.optional(
      v.intersect([
        PrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
          ),
        ),
      ]),
    ),
    HierarchicalAccessControlList: v.optional(
      v.intersect([
        HierarchicalPrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAccessControlConfigurationResponse' }),
)

export type DescribeAccessControlConfigurationResponse = v.InferOutput<
  typeof DescribeAccessControlConfigurationResponseSchema
>

export const DescribeAccessControlConfigurationRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for an access control configuration.'),
      ),
    ]),
    Id: v.intersect([
      AccessControlConfigurationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the access control configuration you want to get information on.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAccessControlConfigurationRequest' }),
)

export type DescribeAccessControlConfigurationRequest = v.InferOutput<
  typeof DescribeAccessControlConfigurationRequestSchema
>

export const DataSourceStatusSchema = v.pipe(
  v.picklist(['CREATING', 'DELETING', 'FAILED', 'UPDATING', 'ACTIVE']),
  v.metadata({ ref: 'DataSourceStatus' }),
)

export type DataSourceStatus = v.InferOutput<typeof DataSourceStatusSchema>

export const DescribeDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        DataSourceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the data source connector.')),
      ]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the index used with the data source connector.'),
        ),
      ]),
      Name: v.intersect([
        DataSourceNameSchema,
        v.pipe(v.any(), v.description('The name for the data source connector.')),
      ]),
      Type: v.intersect([
        DataSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of the data source. For example, <code>SHAREPOINT</code>.'),
        ),
      ]),
      Configuration: v.intersect([
        DataSourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration details for the data source connector. This shows how the data source is configured. The configuration options for a data source depend on the data source provider.',
          ),
        ),
      ]),
      VpcConfiguration: v.intersect([
        DataSourceVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when the data source connector was created.'),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when the data source connector was last updated.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description for the data source connector.')),
      ]),
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the data source connector. When the status is <code>ACTIVE</code> the data source is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that the data source failed.',
          ),
        ),
      ]),
      Schedule: v.intersect([
        ScanScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for Amazon Kendra to update the index.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role with permission to access the data source and required resources.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the data source to fail.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          ),
        ),
      ]),
      CustomDocumentEnrichmentConfiguration: v.intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configuration information for altering document metadata and content during the document ingestion process when you describe a data source.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDataSourceResponse' }),
)

export type DescribeDataSourceResponse = v.InferOutput<typeof DescribeDataSourceResponseSchema>

export const DescribeDataSourceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the data source connector.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeDataSourceRequest' }),
)

export type DescribeDataSourceRequest = v.InferOutput<typeof DescribeDataSourceRequestSchema>

export const EndpointTypeSchema = v.pipe(v.literal('HOME'), v.metadata({ ref: 'EndpointType' }))

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const EndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ExperienceEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointType: v.intersect([
          EndpointTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of endpoint for your Amazon Kendra experience. The type currently available is <code>HOME</code>, which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.',
            ),
          ),
        ]),
        Endpoint: v.intersect([
          EndpointSchema,
          v.pipe(v.any(), v.description('The endpoint of your Amazon Kendra experience.')),
        ]),
      }),
    ),
    v.description(
      'Provides the configuration information for the endpoint for your Amazon Kendra experience.',
    ),
  ),
  v.metadata({ ref: 'ExperienceEndpoint' }),
)

export type ExperienceEndpoint = v.InferOutput<typeof ExperienceEndpointSchema>

export const ExperienceEndpointsSchema = v.pipe(
  v.pipe(v.array(ExperienceEndpointSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'ExperienceEndpoints' }),
)

export type ExperienceEndpoints = v.InferOutput<typeof ExperienceEndpointsSchema>

export const ExperienceStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'ExperienceStatus' }),
)

export type ExperienceStatus = v.InferOutput<typeof ExperienceStatusSchema>

export const DescribeExperienceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ExperienceIdSchema,
        v.pipe(v.any(), v.description('Shows the identifier of your Amazon Kendra experience.')),
      ]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description('Shows the identifier of the index for your Amazon Kendra experience.'),
        ),
      ]),
      Name: v.intersect([
        ExperienceNameSchema,
        v.pipe(v.any(), v.description('Shows the name of your Amazon Kendra experience.')),
      ]),
      Endpoints: v.intersect([
        ExperienceEndpointsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
          ),
        ),
      ]),
      Configuration: v.intersect([
        ExperienceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when your Amazon Kendra experience was created.'),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when your Amazon Kendra experience was last updated.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Shows the description for your Amazon Kendra experience.')),
      ]),
      Status: v.intersect([
        ExperienceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current processing status of your Amazon Kendra experience. When the status is <code>ACTIVE</code>, your Amazon Kendra experience is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that this failed.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('The reason your Amazon Kendra experience could not properly process.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExperienceResponse' }),
)

export type DescribeExperienceResponse = v.InferOutput<typeof DescribeExperienceResponseSchema>

export const DescribeExperienceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of your Amazon Kendra experience you want to get information on.',
        ),
      ),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeExperienceRequest' }),
)

export type DescribeExperienceRequest = v.InferOutput<typeof DescribeExperienceRequestSchema>

export const FaqStatusSchema = v.pipe(
  v.picklist(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'FaqStatus' }),
)

export type FaqStatus = v.InferOutput<typeof FaqStatusSchema>

export const DescribeFaqResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([FaqIdSchema, v.pipe(v.any(), v.description('The identifier of the FAQ.'))]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index for the FAQ.')),
      ]),
      Name: v.intersect([
        FaqNameSchema,
        v.pipe(v.any(), v.description('The name that you gave the FAQ when it was created.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the FAQ that you provided when it was created.'),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the FAQ was created.')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the FAQ was last updated.')),
      ]),
      S3Path: S3PathSchema,
      Status: v.intersect([
        FaqStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the FAQ. It is ready to use when the status is <code>ACTIVE</code>.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role that provides access to the S3 bucket containing the input files for the FAQ.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>Status</code> field is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason why the FAQ failed.',
          ),
        ),
      ]),
      FileFormat: v.intersect([
        FaqFileFormatSchema,
        v.pipe(v.any(), v.description('The file format used by the input files for the FAQ.')),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for a language. This shows a supported language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFaqResponse' }),
)

export type DescribeFaqResponse = v.InferOutput<typeof DescribeFaqResponseSchema>

export const DescribeFaqRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      FaqIdSchema,
      v.pipe(v.any(), v.description('The identifier of the FAQ you want to get information on.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the FAQ.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeFaqRequest' }),
)

export type DescribeFaqRequest = v.InferOutput<typeof DescribeFaqRequestSchema>

export const FeaturedDocumentWithMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the featured document with its metadata. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
            ),
          ),
        ]),
        Title: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The main title of the featured document.')),
        ]),
        URI: v.intersect([
          UrlSchema,
          v.pipe(v.any(), v.description('The source URI location of the featured document.')),
        ]),
      }),
    ),
    v.description(
      "A featured document with its metadata information. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
    ),
  ),
  v.metadata({ ref: 'FeaturedDocumentWithMetadata' }),
)

export type FeaturedDocumentWithMetadata = v.InferOutput<typeof FeaturedDocumentWithMetadataSchema>

export const FeaturedDocumentWithMetadataListSchema = v.pipe(
  v.array(FeaturedDocumentWithMetadataSchema),
  v.metadata({ ref: 'FeaturedDocumentWithMetadataList' }),
)

export type FeaturedDocumentWithMetadataList = v.InferOutput<
  typeof FeaturedDocumentWithMetadataListSchema
>

export const FeaturedDocumentMissingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          DocumentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The identifier of the document that doesn't exist but you have specified as a featured document.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A document ID doesn\'t exist but you have specified as a featured document. Amazon Kendra cannot feature the document if it doesn\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
    ),
  ),
  v.metadata({ ref: 'FeaturedDocumentMissing' }),
)

export type FeaturedDocumentMissing = v.InferOutput<typeof FeaturedDocumentMissingSchema>

export const FeaturedDocumentMissingListSchema = v.pipe(
  v.array(FeaturedDocumentMissingSchema),
  v.metadata({ ref: 'FeaturedDocumentMissingList' }),
)

export type FeaturedDocumentMissingList = v.InferOutput<typeof FeaturedDocumentMissingListSchema>

export const DescribeFeaturedResultsSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      FeaturedResultsSetId: v.intersect([
        FeaturedResultsSetIdSchema,
        v.pipe(v.any(), v.description('The identifier of the set of featured results.')),
      ]),
      FeaturedResultsSetName: v.intersect([
        FeaturedResultsSetNameSchema,
        v.pipe(v.any(), v.description('The name for the set of featured results.')),
      ]),
      Description: v.intersect([
        FeaturedResultsSetDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the set of featured results.')),
      ]),
      Status: v.intersect([
        FeaturedResultsSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
          ),
        ),
      ]),
      QueryTexts: v.intersect([
        QueryTextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
      FeaturedDocumentsWithMetadata: v.intersect([
        FeaturedDocumentWithMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of document IDs for the documents you want to feature with their metadata information. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
      FeaturedDocumentsMissing: v.intersect([
        FeaturedDocumentMissingListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of document IDs that don\'t exist but you have specified as featured documents. Amazon Kendra cannot feature these documents if they don\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
          ),
        ),
      ]),
      LastUpdatedTimestamp: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the set of featured results was last updated.'),
        ),
      ]),
      CreationTimestamp: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when the set of the featured results was created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFeaturedResultsSetResponse' }),
)

export type DescribeFeaturedResultsSetResponse = v.InferOutput<
  typeof DescribeFeaturedResultsSetResponseSchema
>

export const DescribeFeaturedResultsSetRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index used for featuring results.')),
    ]),
    FeaturedResultsSetId: v.intersect([
      FeaturedResultsSetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the set of featured results that you want to get information on.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeFeaturedResultsSetRequest' }),
)

export type DescribeFeaturedResultsSetRequest = v.InferOutput<
  typeof DescribeFeaturedResultsSetRequestSchema
>

export const IndexStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'FAILED', 'UPDATING', 'SYSTEM_UPDATING']),
  v.metadata({ ref: 'IndexStatus' }),
)

export type IndexStatus = v.InferOutput<typeof IndexStatusSchema>

export const DocumentMetadataConfigurationNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  v.metadata({ ref: 'DocumentMetadataConfigurationName' }),
)

export type DocumentMetadataConfigurationName = v.InferOutput<
  typeof DocumentMetadataConfigurationNameSchema
>

export const DocumentAttributeValueTypeSchema = v.pipe(
  v.picklist(['STRING_VALUE', 'STRING_LIST_VALUE', 'LONG_VALUE', 'DATE_VALUE']),
  v.metadata({ ref: 'DocumentAttributeValueType' }),
)

export type DocumentAttributeValueType = v.InferOutput<typeof DocumentAttributeValueTypeSchema>

export const DocumentMetadataBooleanSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DocumentMetadataBoolean' }),
)

export type DocumentMetadataBoolean = v.InferOutput<typeof DocumentMetadataBooleanSchema>

export const ImportanceSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'Importance' }),
)

export type Importance = v.InferOutput<typeof ImportanceSchema>

export const DurationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]+[s]/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const OrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const ValueImportanceMapSchema = v.pipe(
  v.record(v.string(), ImportanceSchema),
  v.metadata({ ref: 'ValueImportanceMap' }),
)

export type ValueImportanceMap = v.InferOutput<typeof ValueImportanceMapSchema>

export const RelevanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Freshness: v.intersect([
          DocumentMetadataBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates that this field determines how "fresh" a document is. For example, if document 1 was created on November 5, and document 2 was created on October 31, document 1 is "fresher" than document 2. You can only set the <code>Freshness</code> field on one <code>DATE</code> type field. Only applies to <code>DATE</code> fields.',
            ),
          ),
        ]),
        Importance: v.intersect([
          ImportanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The relative importance of the field in the search. Larger numbers provide more of a boost than smaller numbers.',
            ),
          ),
        ]),
        Duration: v.intersect([
          DurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the time period that the boost applies to. For example, to make the boost apply to documents with the field value within the last month, you would use "2628000s". Once the field value is beyond the specified range, the effect of the boost drops off. The higher the importance, the faster the effect drops off. If you don\'t specify a value, the default is 3 months. The value of the field is a numeric string followed by the character "s", for example "86400s" for one day, or "604800s" for one week. </p> <p>Only applies to <code>DATE</code> fields.</p>',
            ),
          ),
        ]),
        RankOrder: v.intersect([
          OrderSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines how values should be interpreted.</p> <p>When the <code>RankOrder</code> field is <code>ASCENDING</code>, higher numbers are better. For example, a document with a rating score of 10 is higher ranking than a document with a rating score of 1.</p> <p>When the <code>RankOrder</code> field is <code>DESCENDING</code>, lower numbers are better. For example, in a task tracking application, a priority 1 task is more important than a priority 5 task.</p> <p>Only applies to <code>LONG</code> and <code>DOUBLE</code> fields.</p>',
            ),
          ),
        ]),
        ValueImportanceMap: v.intersect([
          ValueImportanceMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of values that should be given a different boost when they appear in the result list. For example, if you are boosting a field called "department," query terms that match the department field are boosted in the result. However, you can add entries from the department field to boost documents with those values higher. </p> <p>For example, you can add entries to the map with names of departments. If you add "HR",5 and "Legal",3 those departments are given special attention when they appear in the metadata of a document. When those terms appear they are given the specified importance instead of the regular importance for the boost.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
    ),
  ),
  v.metadata({ ref: 'Relevance' }),
)

export type Relevance = v.InferOutput<typeof RelevanceSchema>

export const SearchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Facetable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates that the field can be used to create search facets, a count of results for each value in the field. The default is <code>false</code> .',
            ),
          ),
        ]),
        Searchable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the field is used in the search. If the <code>Searchable</code> field is <code>true</code>, you can use relevance tuning to manually tune how Amazon Kendra weights the field in the search. The default is <code>true</code> for string fields and <code>false</code> for number and date fields.',
            ),
          ),
        ]),
        Displayable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the field is returned in the query response. The default is <code>true</code>.',
            ),
          ),
        ]),
        Sortable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the field can be used to sort the results of a query. If you specify sorting on a field that does not have <code>Sortable</code> set to <code>true</code>, Amazon Kendra returns an exception. The default is <code>false</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about how a custom index field is used during a search.'),
  ),
  v.metadata({ ref: 'Search' }),
)

export type Search = v.InferOutput<typeof SearchSchema>

export const DocumentMetadataConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        DocumentMetadataConfigurationNameSchema,
        v.pipe(v.any(), v.description('The name of the index field.')),
      ]),
      Type: v.intersect([
        DocumentAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The data type of the index field. ')),
      ]),
      Relevance: v.optional(
        v.intersect([
          RelevanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides tuning parameters to determine how the field affects the search results.',
            ),
          ),
        ]),
      ),
      Search: v.optional(
        v.intersect([
          SearchSchema,
          v.pipe(
            v.any(),
            v.description('Provides information about how the field is used during a search.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the properties, such as relevance tuning and searchability, of an index field.',
    ),
  ),
  v.metadata({ ref: 'DocumentMetadataConfiguration' }),
)

export type DocumentMetadataConfiguration = v.InferOutput<
  typeof DocumentMetadataConfigurationSchema
>

export const DocumentMetadataConfigurationListSchema = v.pipe(
  v.pipe(v.array(DocumentMetadataConfigurationSchema), v.minLength(0), v.maxLength(500)),
  v.metadata({ ref: 'DocumentMetadataConfigurationList' }),
)

export type DocumentMetadataConfigurationList = v.InferOutput<
  typeof DocumentMetadataConfigurationListSchema
>

export const IndexedQuestionAnswersCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'IndexedQuestionAnswersCount' }),
)

export type IndexedQuestionAnswersCount = v.InferOutput<typeof IndexedQuestionAnswersCountSchema>

export const FaqStatisticsSchema = v.pipe(
  v.pipe(
    v.object({
      IndexedQuestionAnswersCount: v.intersect([
        IndexedQuestionAnswersCountSchema,
        v.pipe(
          v.any(),
          v.description('The total number of FAQ questions and answers contained in the index.'),
        ),
      ]),
    }),
    v.description(
      'Provides statistical information about the FAQ questions and answers contained in an index.',
    ),
  ),
  v.metadata({ ref: 'FaqStatistics' }),
)

export type FaqStatistics = v.InferOutput<typeof FaqStatisticsSchema>

export const IndexedTextDocumentsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'IndexedTextDocumentsCount' }),
)

export type IndexedTextDocumentsCount = v.InferOutput<typeof IndexedTextDocumentsCountSchema>

export const IndexedTextBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'IndexedTextBytes' }),
)

export type IndexedTextBytes = v.InferOutput<typeof IndexedTextBytesSchema>

export const TextDocumentStatisticsSchema = v.pipe(
  v.pipe(
    v.object({
      IndexedTextDocumentsCount: v.intersect([
        IndexedTextDocumentsCountSchema,
        v.pipe(v.any(), v.description('The number of text documents indexed.')),
      ]),
      IndexedTextBytes: v.intersect([
        IndexedTextBytesSchema,
        v.pipe(v.any(), v.description('The total size, in bytes, of the indexed documents.')),
      ]),
    }),
    v.description('Provides information about text documents indexed in an index.'),
  ),
  v.metadata({ ref: 'TextDocumentStatistics' }),
)

export type TextDocumentStatistics = v.InferOutput<typeof TextDocumentStatisticsSchema>

export const IndexStatisticsSchema = v.pipe(
  v.pipe(
    v.object({
      FaqStatistics: v.intersect([
        FaqStatisticsSchema,
        v.pipe(v.any(), v.description('The number of question and answer topics in the index.')),
      ]),
      TextDocumentStatistics: v.intersect([
        TextDocumentStatisticsSchema,
        v.pipe(v.any(), v.description('The number of text documents indexed.')),
      ]),
    }),
    v.description(
      'Provides information about the number of documents and the number of questions and answers in an index.',
    ),
  ),
  v.metadata({ ref: 'IndexStatistics' }),
)

export type IndexStatistics = v.InferOutput<typeof IndexStatisticsSchema>

export const StorageCapacityUnitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'StorageCapacityUnit' }),
)

export type StorageCapacityUnit = v.InferOutput<typeof StorageCapacityUnitSchema>

export const QueryCapacityUnitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'QueryCapacityUnit' }),
)

export type QueryCapacityUnit = v.InferOutput<typeof QueryCapacityUnitSchema>

export const CapacityUnitsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      StorageCapacityUnits: v.intersect([
        StorageCapacityUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of extra storage capacity for an index. A single capacity unit provides 30 GB of storage space or 100,000 documents, whichever is reached first. You can add up to 100 extra capacity units.',
          ),
        ),
      ]),
      QueryCapacityUnits: v.intersect([
        QueryCapacityUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of extra query capacity for an index and <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_GetQuerySuggestions.html">GetQuerySuggestions</a> capacity.</p> <p>A single extra capacity unit for an index provides 0.1 queries per second or approximately 8,000 queries per day. You can add up to 100 extra capacity units.</p> <p> <code>GetQuerySuggestions</code> capacity is five times the provisioned query capacity for an index, or the base capacity of 2.5 calls per second, whichever is higher. For example, the base capacity for an index is 0.1 queries per second, and <code>GetQuerySuggestions</code> capacity has a base of 2.5 calls per second. If you add another 0.1 queries per second to total 0.2 queries per second for an index, the <code>GetQuerySuggestions</code> capacity is 2.5 calls per second (higher than five times 0.2 queries per second).</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies additional capacity units configured for your Enterprise Edition index. You can add and remove capacity units to fit your usage requirements.',
    ),
  ),
  v.metadata({ ref: 'CapacityUnitsConfiguration' }),
)

export type CapacityUnitsConfiguration = v.InferOutput<typeof CapacityUnitsConfigurationSchema>

export const DescribeIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the index.')),
      ]),
      Id: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index.')),
      ]),
      Edition: v.intersect([
        IndexEditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Kendra edition used for the index. You decide the edition when you create the index.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that gives Amazon Kendra permission to write to your Amazon Cloudwatch logs.',
          ),
        ),
      ]),
      ServerSideEncryptionConfiguration: v.intersect([
        ServerSideEncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the KMScustomer master key (CMK) that is used to encrypt your data. Amazon Kendra doesn't support asymmetric CMKs.",
          ),
        ),
      ]),
      Status: v.intersect([
        IndexStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the index. When the value is <code>ACTIVE</code>, the index is ready for use. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description for the index.')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the index was created.')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix when the index was last updated.')),
      ]),
      DocumentMetadataConfigurations: v.intersect([
        DocumentMetadataConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for document metadata or fields. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
          ),
        ),
      ]),
      IndexStatistics: v.intersect([
        IndexStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides information about the number of FAQ questions and answers and the number of text documents indexed.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
          ),
        ),
      ]),
      CapacityUnits: v.intersect([
        CapacityUnitsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For Enterprise Edition indexes, you can choose to use additional capacity to meet the needs of your application. This contains the capacity units used for the index. A query or document storage capacity of zero indicates that the index is using the default capacity. For more information on the default capacity for an index and adjusting this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/adjusting-capacity.html">Adjusting capacity</a>.',
          ),
        ),
      ]),
      UserTokenConfigurations: v.intersect([
        UserTokenConfigurationListSchema,
        v.pipe(v.any(), v.description('The user token configuration for the Amazon Kendra index.')),
      ]),
      UserContextPolicy: v.intersect([
        UserContextPolicySchema,
        v.pipe(v.any(), v.description('The user context policy for the Amazon Kendra index.')),
      ]),
      UserGroupResolutionConfiguration: v.intersect([
        UserGroupResolutionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether you have enabled the configuration for fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeIndexResponse' }),
)

export type DescribeIndexResponse = v.InferOutput<typeof DescribeIndexResponseSchema>

export const DescribeIndexRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index you want to get information on.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeIndexRequest' }),
)

export type DescribeIndexRequest = v.InferOutput<typeof DescribeIndexRequestSchema>

export const PrincipalMappingStatusSchema = v.pipe(
  v.picklist(['FAILED', 'SUCCEEDED', 'PROCESSING', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'PrincipalMappingStatus' }),
)

export type PrincipalMappingStatus = v.InferOutput<typeof PrincipalMappingStatusSchema>

export const FailureReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'FailureReason' }),
)

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const GroupOrderingIdSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          PrincipalMappingStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current processing status of actions for mapping users to their groups. The status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.',
            ),
          ),
        ]),
        LastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp when an action was last updated. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            ),
          ),
        ]),
        ReceivedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp when an action was received by Amazon Kendra. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            ),
          ),
        ]),
        OrderingId: v.intersect([
          PrincipalOrderingIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The order in which actions should complete processing. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason an action could not be processed. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
    ),
  ),
  v.metadata({ ref: 'GroupOrderingIdSummary' }),
)

export type GroupOrderingIdSummary = v.InferOutput<typeof GroupOrderingIdSummarySchema>

export const GroupOrderingIdSummariesSchema = v.pipe(
  v.pipe(v.array(GroupOrderingIdSummarySchema), v.maxLength(10)),
  v.metadata({ ref: 'GroupOrderingIdSummaries' }),
)

export type GroupOrderingIdSummaries = v.InferOutput<typeof GroupOrderingIdSummariesSchema>

export const DescribePrincipalMappingResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the identifier of the index to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
          ),
        ),
      ]),
      DataSourceId: v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the identifier of the data source to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
          ),
        ),
      ]),
      GroupId: v.intersect([
        GroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the identifier of the group to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
          ),
        ),
      ]),
      GroupOrderingIdSummaries: v.intersect([
        GroupOrderingIdSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Shows the following information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups:</p> <ul> <li> <p>Status—the status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.</p> </li> <li> <p>Last updated—the last date-time an action was updated.</p> </li> <li> <p>Received—the last date-time an action was received or submitted.</p> </li> <li> <p>Ordering ID—the latest action that should process and apply after other actions.</p> </li> <li> <p>Failure reason—the reason an action could not be processed.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePrincipalMappingResponse' }),
)

export type DescribePrincipalMappingResponse = v.InferOutput<
  typeof DescribePrincipalMappingResponseSchema
>

export const DescribePrincipalMappingRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        ),
      ),
    ]),
    DataSourceId: v.optional(
      v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the data source to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
          ),
        ),
      ]),
    ),
    GroupId: v.intersect([
      GroupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the group required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePrincipalMappingRequest' }),
)

export type DescribePrincipalMappingRequest = v.InferOutput<
  typeof DescribePrincipalMappingRequestSchema
>

export const QuerySuggestionsBlockListStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'CREATING', 'DELETING', 'UPDATING', 'ACTIVE_BUT_UPDATE_FAILED', 'FAILED']),
  v.metadata({ ref: 'QuerySuggestionsBlockListStatus' }),
)

export type QuerySuggestionsBlockListStatus = v.InferOutput<
  typeof QuerySuggestionsBlockListStatusSchema
>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DescribeQuerySuggestionsBlockListResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index for the block list.')),
      ]),
      Id: v.intersect([
        QuerySuggestionsBlockListIdSchema,
        v.pipe(v.any(), v.description('The identifier of the block list.')),
      ]),
      Name: v.intersect([
        QuerySuggestionsBlockListNameSchema,
        v.pipe(v.any(), v.description('The name of the block list.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description for the block list.')),
      ]),
      Status: v.intersect([
        QuerySuggestionsBlockListStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the block list. When the value is <code>ACTIVE</code>, the block list is ready for use.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message containing details if there are issues processing the block list.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when a block list for query suggestions was created.'),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix timestamp when a block list for query suggestions was last updated.',
          ),
        ),
      ]),
      SourceS3Path: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Shows the current S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
          ),
        ),
      ]),
      ItemCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current number of valid, non-empty words or phrases in the block list text file.',
          ),
        ),
      ]),
      FileSizeBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The current size of the block list text file in S3.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IAM (Identity and Access Management) role used by Amazon Kendra to access the block list text file in S3.</p> <p>The role needs S3 read permissions to your file in S3 and needs to give STS (Security Token Service) assume role permissions to Amazon Kendra.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeQuerySuggestionsBlockListResponse' }),
)

export type DescribeQuerySuggestionsBlockListResponse = v.InferOutput<
  typeof DescribeQuerySuggestionsBlockListResponseSchema
>

export const DescribeQuerySuggestionsBlockListRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the block list.')),
    ]),
    Id: v.intersect([
      QuerySuggestionsBlockListIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the block list you want to get information on.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeQuerySuggestionsBlockListRequest' }),
)

export type DescribeQuerySuggestionsBlockListRequest = v.InferOutput<
  typeof DescribeQuerySuggestionsBlockListRequestSchema
>

export const ModeSchema = v.pipe(v.picklist(['ENABLED', 'LEARN_ONLY']), v.metadata({ ref: 'Mode' }))

export type Mode = v.InferOutput<typeof ModeSchema>

export const QuerySuggestionsStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'UPDATING']),
  v.metadata({ ref: 'QuerySuggestionsStatus' }),
)

export type QuerySuggestionsStatus = v.InferOutput<typeof QuerySuggestionsStatusSchema>

export const ObjectBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ObjectBoolean' }))

export type ObjectBoolean = v.InferOutput<typeof ObjectBooleanSchema>

export const MinimumNumberOfQueryingUsersSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'MinimumNumberOfQueryingUsers' }),
)

export type MinimumNumberOfQueryingUsers = v.InferOutput<typeof MinimumNumberOfQueryingUsersSchema>

export const MinimumQueryCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'MinimumQueryCount' }),
)

export type MinimumQueryCount = v.InferOutput<typeof MinimumQueryCountSchema>

export const DescribeQuerySuggestionsConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        ModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether query suggestions are currently in <code>ENABLED</code> mode or <code>LEARN_ONLY</code> mode.</p> <p>By default, Amazon Kendra enables query suggestions.<code>LEARN_ONLY</code> turns off query suggestions for your users. You can change the mode using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateQuerySuggestionsConfig.html">UpdateQuerySuggestionsConfig</a> API.</p>',
          ),
        ),
      ]),
      Status: v.intersect([
        QuerySuggestionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether the status of query suggestions settings is currently <code>ACTIVE</code> or <code>UPDATING</code>.</p> <p>Active means the current settings apply and Updating means your changed settings are in the process of applying.</p>',
          ),
        ),
      ]),
      QueryLogLookBackWindowInDays: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('How recent your queries are in your query log time window (in days).'),
        ),
      ]),
      IncludeQueriesWithoutUserInformation: v.intersect([
        ObjectBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>TRUE</code> to use all queries, otherwise use only queries that include user information to generate the query suggestions.',
          ),
        ),
      ]),
      MinimumNumberOfQueryingUsers: v.intersect([
        MinimumNumberOfQueryingUsersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.',
          ),
        ),
      ]),
      MinimumQueryCount: v.intersect([
        MinimumQueryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of times a query must be searched in order for the query to be eligible to suggest to your users.',
          ),
        ),
      ]),
      LastSuggestionsBuildTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp when query suggestions for an index was last updated.'),
        ),
      ]),
      LastClearTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Unix timestamp when query suggestions for an index was last cleared.</p> <p>After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. Amazon Kendra only considers re-occurences of a query from the time you cleared suggestions. </p>',
          ),
        ),
      ]),
      TotalSuggestionsCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current total count of query suggestions for an index.</p> <p>This count can change when you update your query suggestions settings, if you filter out certain queries from suggestions using a block list, and as the query log accumulates more queries for Amazon Kendra to learn from.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeQuerySuggestionsConfigResponse' }),
)

export type DescribeQuerySuggestionsConfigResponse = v.InferOutput<
  typeof DescribeQuerySuggestionsConfigResponseSchema
>

export const DescribeQuerySuggestionsConfigRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index with query suggestions that you want to get information on.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeQuerySuggestionsConfigRequest' }),
)

export type DescribeQuerySuggestionsConfigRequest = v.InferOutput<
  typeof DescribeQuerySuggestionsConfigRequestSchema
>

export const ThesaurusStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'UPDATING', 'ACTIVE_BUT_UPDATE_FAILED', 'FAILED']),
  v.metadata({ ref: 'ThesaurusStatus' }),
)

export type ThesaurusStatus = v.InferOutput<typeof ThesaurusStatusSchema>

export const DescribeThesaurusResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ThesaurusIdSchema,
        v.pipe(v.any(), v.description('The identifier of the thesaurus.')),
      ]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index for the thesaurus.')),
      ]),
      Name: v.intersect([
        ThesaurusNameSchema,
        v.pipe(v.any(), v.description('The thesaurus name.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The thesaurus description.')),
      ]),
      Status: v.intersect([
        ThesaurusStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the thesaurus. When the value is <code>ACTIVE</code>, queries are able to use the thesaurus. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. </p> <p>If the status is <code>ACTIVE_BUT_UPDATE_FAILED</code>, it means that Amazon Kendra could not ingest the new thesaurus file. The old thesaurus file is still active. </p>',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. ',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the thesaurus was created.')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the thesaurus was last updated.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>. ',
          ),
        ),
      ]),
      SourceS3Path: S3PathSchema,
      FileSizeBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the thesaurus file in bytes.')),
      ]),
      TermCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of unique terms in the thesaurus file. For example, the synonyms <code>a,b,c</code> and <code>a=&gt;d</code>, the term count would be 4. ',
          ),
        ),
      ]),
      SynonymRuleCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of synonym rules in the thesaurus file.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeThesaurusResponse' }),
)

export type DescribeThesaurusResponse = v.InferOutput<typeof DescribeThesaurusResponseSchema>

export const DescribeThesaurusRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ThesaurusIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the thesaurus you want to get information on.'),
      ),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the thesaurus.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeThesaurusRequest' }),
)

export type DescribeThesaurusRequest = v.InferOutput<typeof DescribeThesaurusRequestSchema>

export const DisassociateEntitiesFromExperienceResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedEntityList: v.intersect([
        FailedEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateEntitiesFromExperienceResponse' }),
)

export type DisassociateEntitiesFromExperienceResponse = v.InferOutput<
  typeof DisassociateEntitiesFromExperienceResponseSchema
>

export const DisassociateEntityListSchema = v.pipe(
  v.pipe(v.array(EntityConfigurationSchema), v.minLength(1), v.maxLength(40)),
  v.metadata({ ref: 'DisassociateEntityList' }),
)

export type DisassociateEntityList = v.InferOutput<typeof DisassociateEntityListSchema>

export const DisassociateEntitiesFromExperienceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    EntityList: v.intersect([
      DisassociateEntityListSchema,
      v.pipe(
        v.any(),
        v.description('Lists users or groups in your IAM Identity Center identity source.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateEntitiesFromExperienceRequest' }),
)

export type DisassociateEntitiesFromExperienceRequest = v.InferOutput<
  typeof DisassociateEntitiesFromExperienceRequestSchema
>

export const DisassociatePersonasFromEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      FailedEntityList: v.intersect([
        FailedEntityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociatePersonasFromEntitiesResponse' }),
)

export type DisassociatePersonasFromEntitiesResponse = v.InferOutput<
  typeof DisassociatePersonasFromEntitiesResponseSchema
>

export const EntityIdsListSchema = v.pipe(
  v.pipe(v.array(EntityIdSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'EntityIdsList' }),
)

export type EntityIdsList = v.InferOutput<typeof EntityIdsListSchema>

export const DisassociatePersonasFromEntitiesRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    EntityIds: v.intersect([
      EntityIdsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifiers of users or groups in your IAM Identity Center identity source. For example, user IDs could be user emails.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociatePersonasFromEntitiesRequest' }),
)

export type DisassociatePersonasFromEntitiesRequest = v.InferOutput<
  typeof DisassociatePersonasFromEntitiesRequestSchema
>

export const QuerySuggestionsIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'QuerySuggestionsId' }),
)

export type QuerySuggestionsId = v.InferOutput<typeof QuerySuggestionsIdSchema>

export const ResultIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(73)),
  v.metadata({ ref: 'ResultId' }),
)

export type ResultId = v.InferOutput<typeof ResultIdSchema>

export const SuggestionHighlightSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BeginOffset: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The zero-based location in the response string where the highlight starts.',
            ),
          ),
        ]),
        EndOffset: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The zero-based location in the response string where the highlight ends.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The text highlights for a single query suggestion.'),
  ),
  v.metadata({ ref: 'SuggestionHighlight' }),
)

export type SuggestionHighlight = v.InferOutput<typeof SuggestionHighlightSchema>

export const SuggestionHighlightListSchema = v.pipe(
  v.array(SuggestionHighlightSchema),
  v.metadata({ ref: 'SuggestionHighlightList' }),
)

export type SuggestionHighlightList = v.InferOutput<typeof SuggestionHighlightListSchema>

export const SuggestionTextWithHighlightsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The query suggestion text to display to the user.')),
        ]),
        Highlights: v.intersect([
          SuggestionHighlightListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The beginning and end of the query suggestion text that should be highlighted.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides text and information about where to highlight the query suggestion text.',
    ),
  ),
  v.metadata({ ref: 'SuggestionTextWithHighlights' }),
)

export type SuggestionTextWithHighlights = v.InferOutput<typeof SuggestionTextWithHighlightsSchema>

export const SuggestionValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          SuggestionTextWithHighlightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>SuggestionTextWithHighlights</code> structure that contains the query suggestion text and highlights.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The <code>SuggestionTextWithHighlights</code> structure information.'),
  ),
  v.metadata({ ref: 'SuggestionValue' }),
)

export type SuggestionValue = v.InferOutput<typeof SuggestionValueSchema>

export const SuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResultIdSchema,
          v.pipe(
            v.any(),
            v.description('The UUID (universally unique identifier) of a single query suggestion.'),
          ),
        ]),
        Value: v.intersect([
          SuggestionValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value for the UUID (universally unique identifier) of a single query suggestion.</p> <p>The value is the text string of a suggestion.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A single query suggestion.'),
  ),
  v.metadata({ ref: 'Suggestion' }),
)

export type Suggestion = v.InferOutput<typeof SuggestionSchema>

export const SuggestionListSchema = v.pipe(
  v.array(SuggestionSchema),
  v.metadata({ ref: 'SuggestionList' }),
)

export type SuggestionList = v.InferOutput<typeof SuggestionListSchema>

export const GetQuerySuggestionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      QuerySuggestionsId: v.intersect([
        QuerySuggestionsIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for a list of query suggestions for an index.'),
        ),
      ]),
      Suggestions: v.intersect([
        SuggestionListSchema,
        v.pipe(v.any(), v.description('A list of query suggestions for an index.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetQuerySuggestionsResponse' }),
)

export type GetQuerySuggestionsResponse = v.InferOutput<typeof GetQuerySuggestionsResponseSchema>

export const SuggestionQueryTextSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u)),
  v.metadata({ ref: 'SuggestionQueryText' }),
)

export type SuggestionQueryText = v.InferOutput<typeof SuggestionQueryTextSchema>

export const GetQuerySuggestionsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index you want to get query suggestions from.'),
      ),
    ]),
    QueryText: v.intersect([
      SuggestionQueryTextSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The text of a user's query to generate query suggestions.</p> <p>A query is suggested if the query prefix matches what a user starts to type as their query.</p> <p>Amazon Kendra does not show any suggestions if a user types fewer than two characters or more than 60 characters. A query must also have at least one search result and contain at least one word of more than four characters.</p>",
        ),
      ),
    ]),
    MaxSuggestionsCount: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of query suggestions you want to show to your users.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetQuerySuggestionsRequest' }),
)

export type GetQuerySuggestionsRequest = v.InferOutput<typeof GetQuerySuggestionsRequestSchema>

export const TimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp for the beginning of the time range.')),
        ]),
        EndTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp for the end of the time range.')),
        ]),
      }),
    ),
    v.description('Provides a range of time.'),
  ),
  v.metadata({ ref: 'TimeRange' }),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const SnapshotsDataHeaderFieldsSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'SnapshotsDataHeaderFields' }),
)

export type SnapshotsDataHeaderFields = v.InferOutput<typeof SnapshotsDataHeaderFieldsSchema>

export const SnapshotsDataRecordSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'SnapshotsDataRecord' }),
)

export type SnapshotsDataRecord = v.InferOutput<typeof SnapshotsDataRecordSchema>

export const SnapshotsDataRecordsSchema = v.pipe(
  v.array(SnapshotsDataRecordSchema),
  v.metadata({ ref: 'SnapshotsDataRecords' }),
)

export type SnapshotsDataRecords = v.InferOutput<typeof SnapshotsDataRecordsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(800)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SnapShotTimeFilter: v.intersect([
        TimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix timestamp for the beginning and end of the time window for the search metrics data.',
          ),
        ),
      ]),
      SnapshotsDataHeader: v.intersect([
        SnapshotsDataHeaderFieldsSchema,
        v.pipe(v.any(), v.description('The column headers for the search metrics data.')),
      ]),
      SnapshotsData: v.intersect([
        SnapshotsDataRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The search metrics data. The data returned depends on the metric type you requested.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of search metrics data.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSnapshotsResponse' }),
)

export type GetSnapshotsResponse = v.InferOutput<typeof GetSnapshotsResponseSchema>

export const IntervalSchema = v.pipe(
  v.picklist([
    'THIS_MONTH',
    'THIS_WEEK',
    'ONE_WEEK_AGO',
    'TWO_WEEKS_AGO',
    'ONE_MONTH_AGO',
    'TWO_MONTHS_AGO',
  ]),
  v.metadata({ ref: 'Interval' }),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const MetricTypeSchema = v.pipe(
  v.picklist([
    'QUERIES_BY_COUNT',
    'QUERIES_BY_ZERO_CLICK_RATE',
    'QUERIES_BY_ZERO_RESULT_RATE',
    'DOCS_BY_CLICK_COUNT',
    'AGG_QUERY_DOC_METRICS',
    'TREND_QUERY_DOC_METRICS',
  ]),
  v.metadata({ ref: 'MetricType' }),
)

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const GetSnapshotsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index to get search metrics data.')),
    ]),
    Interval: v.intersect([
      IntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time interval or time window to get search metrics data. The time interval uses the time zone of your index. You can view data in the following time windows:</p> <ul> <li> <p> <code>THIS_WEEK</code>: The current week, starting on the Sunday and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_WEEK_AGO</code>: The previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>TWO_WEEKS_AGO</code>: The week before the previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>THIS_MONTH</code>: The current month, starting on the first day of the month and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_MONTH_AGO</code>: The previous month, starting on the first day of the month and ending on the last day of the month.</p> </li> <li> <p> <code>TWO_MONTHS_AGO</code>: The month before the previous month, starting on the first day of the month and ending on last day of the month.</p> </li> </ul>',
        ),
      ),
    ]),
    MetricType: v.intersect([
      MetricTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metric you want to retrieve. You can specify only one metric per call.</p> <p>For more information about the metrics you can view, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/search-analytics.html">Gaining insights with search analytics</a>.</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of search metrics data.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of returned data for the metric.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSnapshotsRequest' }),
)

export type GetSnapshotsRequest = v.InferOutput<typeof GetSnapshotsRequestSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AccessControlConfigurationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        AccessControlConfigurationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the access control configuration.')),
      ]),
    }),
    v.description(
      'Summary information on an access control configuration that you created for your documents in an index.',
    ),
  ),
  v.metadata({ ref: 'AccessControlConfigurationSummary' }),
)

export type AccessControlConfigurationSummary = v.InferOutput<
  typeof AccessControlConfigurationSummarySchema
>

export const AccessControlConfigurationSummaryListSchema = v.pipe(
  v.array(AccessControlConfigurationSummarySchema),
  v.metadata({ ref: 'AccessControlConfigurationSummaryList' }),
)

export type AccessControlConfigurationSummaryList = v.InferOutput<
  typeof AccessControlConfigurationSummaryListSchema
>

export const ListAccessControlConfigurationsResponseSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token, which you can use in the subsequent request to retrieve the next set of access control configurations.',
          ),
        ),
      ]),
    ),
    AccessControlConfigurations: v.intersect([
      AccessControlConfigurationSummaryListSchema,
      v.pipe(v.any(), v.description('The details of your access control configurations.')),
    ]),
  }),
  v.metadata({ ref: 'ListAccessControlConfigurationsResponse' }),
)

export type ListAccessControlConfigurationsResponse = v.InferOutput<
  typeof ListAccessControlConfigurationsResponseSchema
>

export const MaxResultsIntegerForListAccessControlConfigurationsRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListAccessControlConfigurationsRequest' }),
)

export type MaxResultsIntegerForListAccessControlConfigurationsRequest = v.InferOutput<
  typeof MaxResultsIntegerForListAccessControlConfigurationsRequestSchema
>

export const ListAccessControlConfigurationsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for the access control configuration.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous response was incomplete (because there's more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of access control configurations.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListAccessControlConfigurationsRequestSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of access control configurations to return.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccessControlConfigurationsRequest' }),
)

export type ListAccessControlConfigurationsRequest = v.InferOutput<
  typeof ListAccessControlConfigurationsRequestSchema
>

export const DataSourceSyncJobStatusSchema = v.pipe(
  v.picklist([
    'FAILED',
    'SUCCEEDED',
    'SYNCING',
    'INCOMPLETE',
    'STOPPING',
    'ABORTED',
    'SYNCING_INDEXING',
  ]),
  v.metadata({ ref: 'DataSourceSyncJobStatus' }),
)

export type DataSourceSyncJobStatus = v.InferOutput<typeof DataSourceSyncJobStatusSchema>

export const MetricValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(([1-9][0-9]*)|0)/)),
  v.metadata({ ref: 'MetricValue' }),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const DataSourceSyncJobMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentsAdded: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of documents added from the data source up to now in the data source sync.',
            ),
          ),
        ]),
        DocumentsModified: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of documents modified in the data source up to now in the data source sync run.',
            ),
          ),
        ]),
        DocumentsDeleted: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of documents deleted from the data source up to now in the data source sync run.',
            ),
          ),
        ]),
        DocumentsFailed: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of documents that failed to sync from the data source up to now in the data source sync run.',
            ),
          ),
        ]),
        DocumentsScanned: v.intersect([
          MetricValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current number of documents crawled by the current sync job in the data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
    ),
  ),
  v.metadata({ ref: 'DataSourceSyncJobMetrics' }),
)

export type DataSourceSyncJobMetrics = v.InferOutput<typeof DataSourceSyncJobMetricsSchema>

export const DataSourceSyncJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExecutionId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A identifier for the synchronization job.')),
        ]),
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the synchronization job started.'),
          ),
        ]),
        EndTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the synchronization job completed.'),
          ),
        ]),
        Status: v.intersect([
          DataSourceSyncJobStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The execution status of the synchronization job. When the <code>Status</code> field is set to <code>SUCCEEDED</code>, the synchronization job is done. If the status code is set to <code>FAILED</code>, the <code>ErrorCode</code> and <code>ErrorMessage</code> fields give you the reason for the failure.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the <code>Status</code> field is set to <code>ERROR</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the synchronization to fail.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the <code>Status</code> field is set to <code>FAILED</code>, the <code>ErrorCode</code> field indicates the reason the synchronization failed.',
            ),
          ),
        ]),
        DataSourceErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the reason that the synchronization failed is due to an error with the underlying data source, this field contains a code that identifies the error.',
            ),
          ),
        ]),
        Metrics: v.intersect([
          DataSourceSyncJobMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about a data source synchronization job.'),
  ),
  v.metadata({ ref: 'DataSourceSyncJob' }),
)

export type DataSourceSyncJob = v.InferOutput<typeof DataSourceSyncJobSchema>

export const DataSourceSyncJobHistoryListSchema = v.pipe(
  v.array(DataSourceSyncJobSchema),
  v.metadata({ ref: 'DataSourceSyncJobHistoryList' }),
)

export type DataSourceSyncJobHistoryList = v.InferOutput<typeof DataSourceSyncJobHistoryListSchema>

export const ListDataSourceSyncJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      History: v.intersect([
        DataSourceSyncJobHistoryListSchema,
        v.pipe(
          v.any(),
          v.description('A history of synchronization jobs for the data source connector.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of jobs.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataSourceSyncJobsResponse' }),
)

export type ListDataSourceSyncJobsResponse = v.InferOutput<
  typeof ListDataSourceSyncJobsResponseSchema
>

export const MaxResultsIntegerForListDataSourceSyncJobsRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'MaxResultsIntegerForListDataSourceSyncJobsRequest' }),
)

export type MaxResultsIntegerForListDataSourceSyncJobsRequest = v.InferOutput<
  typeof MaxResultsIntegerForListDataSourceSyncJobsRequestSchema
>

export const ListDataSourceSyncJobsRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the data source connector.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of jobs.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListDataSourceSyncJobsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of synchronization jobs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
          ),
        ),
      ]),
    ),
    StartTimeFilter: v.optional(
      v.intersect([
        TimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
          ),
        ),
      ]),
    ),
    StatusFilter: v.optional(
      v.intersect([
        DataSourceSyncJobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDataSourceSyncJobsRequest' }),
)

export type ListDataSourceSyncJobsRequest = v.InferOutput<
  typeof ListDataSourceSyncJobsRequestSchema
>

export const DataSourceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          DataSourceNameSchema,
          v.pipe(v.any(), v.description('The name of the data source.')),
        ]),
        Id: v.intersect([
          DataSourceIdSchema,
          v.pipe(v.any(), v.description('The identifier for the data source.')),
        ]),
        Type: v.intersect([
          DataSourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the data source.')),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the data source connector was created.'),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the data source connector was last updated.'),
          ),
        ]),
        Status: v.intersect([
          DataSourceStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the data source. When the status is <code>ACTIVE</code> the data source is ready to use.',
            ),
          ),
        ]),
        LanguageCode: v.intersect([
          LanguageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary information for a Amazon Kendra data source.'),
  ),
  v.metadata({ ref: 'DataSourceSummary' }),
)

export type DataSourceSummary = v.InferOutput<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = v.pipe(
  v.array(DataSourceSummarySchema),
  v.metadata({ ref: 'DataSourceSummaryList' }),
)

export type DataSourceSummaryList = v.InferOutput<typeof DataSourceSummaryListSchema>

export const ListDataSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SummaryItems: v.intersect([
        DataSourceSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('An array of summary information for one or more data source connector.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of data source connectors.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataSourcesResponse' }),
)

export type ListDataSourcesResponse = v.InferOutput<typeof ListDataSourcesResponseSchema>

export const MaxResultsIntegerForListDataSourcesRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListDataSourcesRequest' }),
)

export type MaxResultsIntegerForListDataSourcesRequest = v.InferOutput<
  typeof MaxResultsIntegerForListDataSourcesRequestSchema
>

export const ListDataSourcesRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with one or more data source connectors.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of data source connectors. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListDataSourcesRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of data source connectors to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDataSourcesRequest' }),
)

export type ListDataSourcesRequest = v.InferOutput<typeof ListDataSourcesRequestSchema>

export const PersonasSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EntityId: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
            ),
          ),
        ]),
        Persona: v.intersect([
          PersonaSchema,
          v.pipe(
            v.any(),
            v.description(
              'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
            ),
          ),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the summary information was created.'),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the summary information was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information for users or groups in your IAM Identity Center identity source. This applies to users and groups with specific permissions that define their level of access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    ),
  ),
  v.metadata({ ref: 'PersonasSummary' }),
)

export type PersonasSummary = v.InferOutput<typeof PersonasSummarySchema>

export const PersonasSummaryListSchema = v.pipe(
  v.array(PersonasSummarySchema),
  v.metadata({ ref: 'PersonasSummaryList' }),
)

export type PersonasSummaryList = v.InferOutput<typeof PersonasSummaryListSchema>

export const ListEntityPersonasResponseSchema = v.pipe(
  v.partial(
    v.object({
      SummaryItems: v.intersect([
        PersonasSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('An array of summary information for one or more users or groups.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEntityPersonasResponse' }),
)

export type ListEntityPersonasResponse = v.InferOutput<typeof ListEntityPersonasResponseSchema>

export const MaxResultsIntegerForListEntityPersonasRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListEntityPersonasRequest' }),
)

export type MaxResultsIntegerForListEntityPersonasRequest = v.InferOutput<
  typeof MaxResultsIntegerForListEntityPersonasRequestSchema
>

export const ListEntityPersonasRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListEntityPersonasRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of returned users or groups.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEntityPersonasRequest' }),
)

export type ListEntityPersonasRequest = v.InferOutput<typeof ListEntityPersonasRequestSchema>

export const NameTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'NameType' }),
)

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const EntityDisplayDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserName: v.intersect([
          NameTypeSchema,
          v.pipe(v.any(), v.description('The name of the user.')),
        ]),
        GroupName: v.intersect([
          NameTypeSchema,
          v.pipe(v.any(), v.description('The name of the group.')),
        ]),
        IdentifiedUserName: v.intersect([
          NameTypeSchema,
          v.pipe(v.any(), v.description('The user name of the user.')),
        ]),
        FirstName: v.intersect([
          NameTypeSchema,
          v.pipe(v.any(), v.description('The first name of the user.')),
        ]),
        LastName: v.intersect([
          NameTypeSchema,
          v.pipe(v.any(), v.description('The last name of the user.')),
        ]),
      }),
    ),
    v.description('Information about the user entity.'),
  ),
  v.metadata({ ref: 'EntityDisplayData' }),
)

export type EntityDisplayData = v.InferOutput<typeof EntityDisplayDataSchema>

export const ExperienceEntitiesSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EntityId: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
            ),
          ),
        ]),
        EntityType: v.intersect([
          EntityTypeSchema,
          v.pipe(
            v.any(),
            v.description('Shows the type as <code>User</code> or <code>Group</code>.'),
          ),
        ]),
        DisplayData: v.intersect([
          EntityDisplayDataSchema,
          v.pipe(v.any(), v.description('Information about the user entity.')),
        ]),
      }),
    ),
    v.description(
      'Summary information for users or groups in your IAM Identity Center identity source with granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    ),
  ),
  v.metadata({ ref: 'ExperienceEntitiesSummary' }),
)

export type ExperienceEntitiesSummary = v.InferOutput<typeof ExperienceEntitiesSummarySchema>

export const ExperienceEntitiesSummaryListSchema = v.pipe(
  v.array(ExperienceEntitiesSummarySchema),
  v.metadata({ ref: 'ExperienceEntitiesSummaryList' }),
)

export type ExperienceEntitiesSummaryList = v.InferOutput<
  typeof ExperienceEntitiesSummaryListSchema
>

export const ListExperienceEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SummaryItems: v.intersect([
        ExperienceEntitiesSummaryListSchema,
        v.pipe(
          v.any(),
          v.description('An array of summary information for one or more users or groups.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExperienceEntitiesResponse' }),
)

export type ListExperienceEntitiesResponse = v.InferOutput<
  typeof ListExperienceEntitiesResponseSchema
>

export const ListExperienceEntitiesRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListExperienceEntitiesRequest' }),
)

export type ListExperienceEntitiesRequest = v.InferOutput<
  typeof ListExperienceEntitiesRequestSchema
>

export const ExperiencesSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ExperienceNameSchema,
          v.pipe(v.any(), v.description('The name of your Amazon Kendra experience.')),
        ]),
        Id: v.intersect([
          ExperienceIdSchema,
          v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when your Amazon Kendra experience was created.'),
          ),
        ]),
        Status: v.intersect([
          ExperienceStatusSchema,
          v.pipe(v.any(), v.description('The processing status of your Amazon Kendra experience.')),
        ]),
        Endpoints: v.intersect([
          ExperienceEndpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information for your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    ),
  ),
  v.metadata({ ref: 'ExperiencesSummary' }),
)

export type ExperiencesSummary = v.InferOutput<typeof ExperiencesSummarySchema>

export const ExperiencesSummaryListSchema = v.pipe(
  v.array(ExperiencesSummarySchema),
  v.metadata({ ref: 'ExperiencesSummaryList' }),
)

export type ExperiencesSummaryList = v.InferOutput<typeof ExperiencesSummaryListSchema>

export const ListExperiencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      SummaryItems: v.intersect([
        ExperiencesSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of summary information for one or more Amazon Kendra experiences.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of Amazon Kendra experiences.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExperiencesResponse' }),
)

export type ListExperiencesResponse = v.InferOutput<typeof ListExperiencesResponseSchema>

export const MaxResultsIntegerForListExperiencesRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListExperiencesRequest' }),
)

export type MaxResultsIntegerForListExperiencesRequest = v.InferOutput<
  typeof MaxResultsIntegerForListExperiencesRequestSchema
>

export const ListExperiencesRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of Amazon Kendra experiences.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListExperiencesRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of returned Amazon Kendra experiences.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListExperiencesRequest' }),
)

export type ListExperiencesRequest = v.InferOutput<typeof ListExperiencesRequestSchema>

export const FaqSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          FaqIdSchema,
          v.pipe(v.any(), v.description('The identifier of the FAQ.')),
        ]),
        Name: v.intersect([
          FaqNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name that you assigned the FAQ when you created or updated the FAQ.',
            ),
          ),
        ]),
        Status: v.intersect([
          FaqStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the FAQ. When the status is <code>ACTIVE</code> the FAQ is ready for use.',
            ),
          ),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp when the FAQ was created.')),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp when the FAQ was last updated.')),
        ]),
        FileFormat: v.intersect([
          FaqFileFormatSchema,
          v.pipe(v.any(), v.description('The file type used to create the FAQ. ')),
        ]),
        LanguageCode: v.intersect([
          LanguageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The code for a language. This shows a supported language for the FAQ document as part of the summary information for FAQs. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information for frequently asked questions and answers included in an index.',
    ),
  ),
  v.metadata({ ref: 'FaqSummary' }),
)

export type FaqSummary = v.InferOutput<typeof FaqSummarySchema>

export const FaqSummaryItemsSchema = v.pipe(
  v.array(FaqSummarySchema),
  v.metadata({ ref: 'FaqSummaryItems' }),
)

export type FaqSummaryItems = v.InferOutput<typeof FaqSummaryItemsSchema>

export const ListFaqsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of FAQs.',
          ),
        ),
      ]),
      FaqSummaryItems: v.intersect([
        FaqSummaryItemsSchema,
        v.pipe(
          v.any(),
          v.description('information about the FAQs associated with the specified index.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFaqsResponse' }),
)

export type ListFaqsResponse = v.InferOutput<typeof ListFaqsResponseSchema>

export const MaxResultsIntegerForListFaqsRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListFaqsRequest' }),
)

export type MaxResultsIntegerForListFaqsRequest = v.InferOutput<
  typeof MaxResultsIntegerForListFaqsRequestSchema
>

export const ListFaqsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The index that contains the FAQ lists.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of FAQs.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListFaqsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of FAQs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFaqsRequest' }),
)

export type ListFaqsRequest = v.InferOutput<typeof ListFaqsRequestSchema>

export const FeaturedResultsSetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FeaturedResultsSetId: v.intersect([
          FeaturedResultsSetIdSchema,
          v.pipe(v.any(), v.description('The identifier of the set of featured results.')),
        ]),
        FeaturedResultsSetName: v.intersect([
          FeaturedResultsSetNameSchema,
          v.pipe(v.any(), v.description('The name for the set of featured results.')),
        ]),
        Status: v.intersect([
          FeaturedResultsSetStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the set of featured results was last updated.'),
          ),
        ]),
        CreationTimestamp: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the set of featured results was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      "Summary information for a set of featured results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
    ),
  ),
  v.metadata({ ref: 'FeaturedResultsSetSummary' }),
)

export type FeaturedResultsSetSummary = v.InferOutput<typeof FeaturedResultsSetSummarySchema>

export const FeaturedResultsSetSummaryItemsSchema = v.pipe(
  v.array(FeaturedResultsSetSummarySchema),
  v.metadata({ ref: 'FeaturedResultsSetSummaryItems' }),
)

export type FeaturedResultsSetSummaryItems = v.InferOutput<
  typeof FeaturedResultsSetSummaryItemsSchema
>

export const ListFeaturedResultsSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FeaturedResultsSetSummaryItems: v.intersect([
        FeaturedResultsSetSummaryItemsSchema,
        v.pipe(
          v.any(),
          v.description('An array of summary information for one or more featured results sets.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns a pagination token in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFeaturedResultsSetsResponse' }),
)

export type ListFeaturedResultsSetsResponse = v.InferOutput<
  typeof ListFeaturedResultsSetsResponseSchema
>

export const MaxResultsIntegerForListFeaturedResultsSetsRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListFeaturedResultsSetsRequest' }),
)

export type MaxResultsIntegerForListFeaturedResultsSetsRequest = v.InferOutput<
  typeof MaxResultsIntegerForListFeaturedResultsSetsRequestSchema
>

export const ListFeaturedResultsSetsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index used for featuring results.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of featured results sets.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListFeaturedResultsSetsRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of featured results sets to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFeaturedResultsSetsRequest' }),
)

export type ListFeaturedResultsSetsRequest = v.InferOutput<
  typeof ListFeaturedResultsSetsRequestSchema
>

export const GroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupId: v.intersect([
          GroupIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the group you want group summary information on.'),
          ),
        ]),
        OrderingId: v.intersect([
          PrincipalOrderingIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary information for groups.'),
  ),
  v.metadata({ ref: 'GroupSummary' }),
)

export type GroupSummary = v.InferOutput<typeof GroupSummarySchema>

export const ListOfGroupSummariesSchema = v.pipe(
  v.array(GroupSummarySchema),
  v.metadata({ ref: 'ListOfGroupSummaries' }),
)

export type ListOfGroupSummaries = v.InferOutput<typeof ListOfGroupSummariesSchema>

export const ListGroupsOlderThanOrderingIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      GroupsSummaries: v.intersect([
        ListOfGroupSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Summary information for list of groups that are mapped to users before a given ordering or timestamp identifier. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGroupsOlderThanOrderingIdResponse' }),
)

export type ListGroupsOlderThanOrderingIdResponse = v.InferOutput<
  typeof ListGroupsOlderThanOrderingIdResponseSchema
>

export const MaxResultsIntegerForListPrincipalsRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'MaxResultsIntegerForListPrincipalsRequest' }),
)

export type MaxResultsIntegerForListPrincipalsRequest = v.InferOutput<
  typeof MaxResultsIntegerForListPrincipalsRequestSchema
>

export const ListGroupsOlderThanOrderingIdRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
        ),
      ),
    ]),
    DataSourceId: v.optional(
      v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
          ),
        ),
      ]),
    ),
    OrderingId: v.intersect([
      PrincipalOrderingIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListPrincipalsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The maximum number of returned groups that are mapped to users before a given ordering or timestamp identifier. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListGroupsOlderThanOrderingIdRequest' }),
)

export type ListGroupsOlderThanOrderingIdRequest = v.InferOutput<
  typeof ListGroupsOlderThanOrderingIdRequestSchema
>

export const IndexConfigurationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.optional(
        v.intersect([IndexNameSchema, v.pipe(v.any(), v.description('The name of the index.'))]),
      ),
      Id: v.optional(
        v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A identifier for the index. Use this to identify the index when you are using APIs such as <code>Query</code>, <code>DescribeIndex</code>, <code>UpdateIndex</code>, and <code>DeleteIndex</code>.',
            ),
          ),
        ]),
      ),
      Edition: v.optional(
        v.intersect([
          IndexEditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the index is a Enterprise Edition index or a Developer Edition index. ',
            ),
          ),
        ]),
      ),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the index was created.')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the index was last updated.')),
      ]),
      Status: v.intersect([
        IndexStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the index. When the status is <code>ACTIVE</code>, the index is ready to search.',
          ),
        ),
      ]),
    }),
    v.description('Summary information on the configuration of an index.'),
  ),
  v.metadata({ ref: 'IndexConfigurationSummary' }),
)

export type IndexConfigurationSummary = v.InferOutput<typeof IndexConfigurationSummarySchema>

export const IndexConfigurationSummaryListSchema = v.pipe(
  v.array(IndexConfigurationSummarySchema),
  v.metadata({ ref: 'IndexConfigurationSummaryList' }),
)

export type IndexConfigurationSummaryList = v.InferOutput<
  typeof IndexConfigurationSummaryListSchema
>

export const ListIndicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndexConfigurationSummaryItems: v.intersect([
        IndexConfigurationSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of summary information on the configuration of one or more indexes.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of indexes.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIndicesResponse' }),
)

export type ListIndicesResponse = v.InferOutput<typeof ListIndicesResponseSchema>

export const MaxResultsIntegerForListIndicesRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListIndicesRequest' }),
)

export type MaxResultsIntegerForListIndicesRequest = v.InferOutput<
  typeof MaxResultsIntegerForListIndicesRequestSchema
>

export const ListIndicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of indexes. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsIntegerForListIndicesRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of indices to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIndicesRequest' }),
)

export type ListIndicesRequest = v.InferOutput<typeof ListIndicesRequestSchema>

export const QuerySuggestionsBlockListSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          QuerySuggestionsBlockListIdSchema,
          v.pipe(v.any(), v.description('The identifier of a block list.')),
        ]),
        Name: v.intersect([
          QuerySuggestionsBlockListNameSchema,
          v.pipe(v.any(), v.description('The name of the block list.')),
        ]),
        Status: v.intersect([
          QuerySuggestionsBlockListStatusSchema,
          v.pipe(v.any(), v.description('The status of the block list.')),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp when the block list was created.')),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp when the block list was last updated.'),
          ),
        ]),
        ItemCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of items in the block list file.')),
        ]),
      }),
    ),
    v.description(
      '<p>Summary information on a query suggestions block list.</p> <p>This includes information on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'QuerySuggestionsBlockListSummary' }),
)

export type QuerySuggestionsBlockListSummary = v.InferOutput<
  typeof QuerySuggestionsBlockListSummarySchema
>

export const QuerySuggestionsBlockListSummaryItemsSchema = v.pipe(
  v.array(QuerySuggestionsBlockListSummarySchema),
  v.metadata({ ref: 'QuerySuggestionsBlockListSummaryItems' }),
)

export type QuerySuggestionsBlockListSummaryItems = v.InferOutput<
  typeof QuerySuggestionsBlockListSummaryItemsSchema
>

export const ListQuerySuggestionsBlockListsResponseSchema = v.pipe(
  v.partial(
    v.object({
      BlockListSummaryItems: v.intersect([
        QuerySuggestionsBlockListSummaryItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Summary items for a block list.</p> <p>This includes summary items on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of block lists.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQuerySuggestionsBlockListsResponse' }),
)

export type ListQuerySuggestionsBlockListsResponse = v.InferOutput<
  typeof ListQuerySuggestionsBlockListsResponseSchema
>

export const MaxResultsIntegerForListQuerySuggestionsBlockListsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListQuerySuggestionsBlockLists' }),
)

export type MaxResultsIntegerForListQuerySuggestionsBlockLists = v.InferOutput<
  typeof MaxResultsIntegerForListQuerySuggestionsBlockListsSchema
>

export const ListQuerySuggestionsBlockListsRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of block lists (<code>BlockListSummaryItems</code>).',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListQuerySuggestionsBlockListsSchema,
        v.pipe(v.any(), v.description('The maximum number of block lists to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListQuerySuggestionsBlockListsRequest' }),
)

export type ListQuerySuggestionsBlockListsRequest = v.InferOutput<
  typeof ListQuerySuggestionsBlockListsRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A list of tags associated with the index, FAQ, or data source.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to get a list of tags for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResourceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceUnavailableException' }),
)

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const ThesaurusSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ThesaurusIdSchema,
          v.pipe(v.any(), v.description('The identifier of the thesaurus.')),
        ]),
        Name: v.intersect([
          ThesaurusNameSchema,
          v.pipe(v.any(), v.description('The name of the thesaurus.')),
        ]),
        Status: v.intersect([
          ThesaurusStatusSchema,
          v.pipe(v.any(), v.description('The status of the thesaurus.')),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp when the thesaurus was created.')),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp when the thesaurus was last updated.')),
        ]),
      }),
    ),
    v.description('An array of summary information for a thesaurus or multiple thesauri.'),
  ),
  v.metadata({ ref: 'ThesaurusSummary' }),
)

export type ThesaurusSummary = v.InferOutput<typeof ThesaurusSummarySchema>

export const ThesaurusSummaryItemsSchema = v.pipe(
  v.array(ThesaurusSummarySchema),
  v.metadata({ ref: 'ThesaurusSummaryItems' }),
)

export type ThesaurusSummaryItems = v.InferOutput<typeof ThesaurusSummaryItemsSchema>

export const ListThesauriResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of thesauri. ',
          ),
        ),
      ]),
      ThesaurusSummaryItems: v.intersect([
        ThesaurusSummaryItemsSchema,
        v.pipe(
          v.any(),
          v.description('An array of summary information for a thesaurus or multiple thesauri.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListThesauriResponse' }),
)

export type ListThesauriResponse = v.InferOutput<typeof ListThesauriResponseSchema>

export const MaxResultsIntegerForListThesauriRequestSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResultsIntegerForListThesauriRequest' }),
)

export type MaxResultsIntegerForListThesauriRequest = v.InferOutput<
  typeof MaxResultsIntegerForListThesauriRequestSchema
>

export const ListThesauriRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index with one or more thesauri.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of thesauri (<code>ThesaurusSummaryItems</code>). ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerForListThesauriRequestSchema,
        v.pipe(v.any(), v.description('The maximum number of thesauri to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListThesauriRequest' }),
)

export type ListThesauriRequest = v.InferOutput<typeof ListThesauriRequestSchema>

export const MemberGroupSchema = v.pipe(
  v.pipe(
    v.object({
      GroupId: v.intersect([
        GroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the sub group you want to map to a group.'),
        ),
      ]),
      DataSourceId: v.optional(
        v.intersect([
          DataSourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the data source for the sub group you want to map to a group.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The sub groups that belong to a group.'),
  ),
  v.metadata({ ref: 'MemberGroup' }),
)

export type MemberGroup = v.InferOutput<typeof MemberGroupSchema>

export const MemberGroupsSchema = v.pipe(
  v.pipe(v.array(MemberGroupSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'MemberGroups' }),
)

export type MemberGroups = v.InferOutput<typeof MemberGroupsSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const MemberUserSchema = v.pipe(
  v.pipe(
    v.object({
      UserId: v.intersect([
        UserIdSchema,
        v.pipe(v.any(), v.description('The identifier of the user you want to map to a group.')),
      ]),
    }),
    v.description('The users that belong to a group.'),
  ),
  v.metadata({ ref: 'MemberUser' }),
)

export type MemberUser = v.InferOutput<typeof MemberUserSchema>

export const MemberUsersSchema = v.pipe(
  v.pipe(v.array(MemberUserSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'MemberUsers' }),
)

export type MemberUsers = v.InferOutput<typeof MemberUsersSchema>

export const GroupMembersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MemberGroups: v.intersect([
          MemberGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of sub groups that belong to a group. For example, the sub groups "Research", "Engineering", and "Sales and Marketing" all belong to the group "Company".',
            ),
          ),
        ]),
        MemberUsers: v.intersect([
          MemberUsersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of users that belong to a group. For example, a list of interns all belong to the "Interns" group.',
            ),
          ),
        ]),
        S3PathforGroupMembers: v.intersect([
          S3PathSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p> <p>You can download this <a href="https://docs.aws.amazon.com/kendra/latest/dg/samples/group_members.zip">example S3 file</a> that uses the correct format for listing group members. Note, <code>dataSourceId</code> is optional. The value of <code>type</code> for a group is always <code>GROUP</code> and for a user it is always <code>USER</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of users or sub groups that belong to a group. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    ),
  ),
  v.metadata({ ref: 'GroupMembers' }),
)

export type GroupMembers = v.InferOutput<typeof GroupMembersSchema>

export const PutPrincipalMappingRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index you want to map users to their groups.'),
      ),
    ]),
    DataSourceId: v.optional(
      v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the data source you want to map users to their groups.</p> <p>This is useful if a group is tied to multiple data sources, but you only want the group to access documents of a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. However, "Sales and Marketing" team only needs access to customer-related documents stored in Salesforce.</p>',
          ),
        ),
      ]),
    ),
    GroupId: v.intersect([
      GroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the group you want to map its users to.')),
    ]),
    GroupMembers: v.intersect([
      GroupMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list that contains your users or sub groups that belong the same group.</p> <p>For example, the group "Company" includes the user "CEO" and the sub groups "Research", "Engineering", and "Sales and Marketing".</p> <p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p>',
        ),
      ),
    ]),
    OrderingId: v.optional(
      v.intersect([
        PrincipalOrderingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>PUT</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>PUT</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>PUT</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra.</p>",
          ),
        ),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of a role that has access to the S3 file that contains your list of users or sub groups that belong to a group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-ds">IAM roles for Amazon Kendra</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutPrincipalMappingRequest' }),
)

export type PutPrincipalMappingRequest = v.InferOutput<typeof PutPrincipalMappingRequestSchema>

export const QueryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/), v.minCodePoints(1), v.maxCodePoints(36)),
  v.metadata({ ref: 'QueryId' }),
)

export type QueryId = v.InferOutput<typeof QueryIdSchema>

export const QueryResultTypeSchema = v.pipe(
  v.picklist(['DOCUMENT', 'QUESTION_ANSWER', 'ANSWER']),
  v.metadata({ ref: 'QueryResultType' }),
)

export type QueryResultType = v.InferOutput<typeof QueryResultTypeSchema>

export const QueryResultFormatSchema = v.pipe(
  v.picklist(['TABLE', 'TEXT']),
  v.metadata({ ref: 'QueryResultFormat' }),
)

export type QueryResultFormat = v.InferOutput<typeof QueryResultFormatSchema>

export const AdditionalResultAttributeValueTypeSchema = v.pipe(
  v.literal('TEXT_WITH_HIGHLIGHTS_VALUE'),
  v.metadata({ ref: 'AdditionalResultAttributeValueType' }),
)

export type AdditionalResultAttributeValueType = v.InferOutput<
  typeof AdditionalResultAttributeValueTypeSchema
>

export const HighlightTypeSchema = v.pipe(
  v.picklist(['STANDARD', 'THESAURUS_SYNONYM']),
  v.metadata({ ref: 'HighlightType' }),
)

export type HighlightType = v.InferOutput<typeof HighlightTypeSchema>

export const HighlightSchema = v.pipe(
  v.pipe(
    v.object({
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The zero-based location in the response string where the highlight starts.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The zero-based location in the response string where the highlight ends.'),
        ),
      ]),
      TopAnswer: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the response is the best response. True if this is the best response; otherwise, false.',
            ),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([HighlightTypeSchema, v.pipe(v.any(), v.description('The highlight type. '))]),
      ),
    }),
    v.description(
      'Provides information that you can use to highlight a search result so that your users can quickly identify terms in the response.',
    ),
  ),
  v.metadata({ ref: 'Highlight' }),
)

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const HighlightListSchema = v.pipe(
  v.array(HighlightSchema),
  v.metadata({ ref: 'HighlightList' }),
)

export type HighlightList = v.InferOutput<typeof HighlightListSchema>

export const TextWithHighlightsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Text: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The text to display to the user.')),
        ]),
        Highlights: v.intersect([
          HighlightListSchema,
          v.pipe(
            v.any(),
            v.description('The beginning and end of the text that should be highlighted.'),
          ),
        ]),
      }),
    ),
    v.description('Provides text and information about where to highlight the text.'),
  ),
  v.metadata({ ref: 'TextWithHighlights' }),
)

export type TextWithHighlights = v.InferOutput<typeof TextWithHighlightsSchema>

export const AdditionalResultAttributeValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextWithHighlightsValue: v.intersect([
          TextWithHighlightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text associated with the attribute and information about the highlight to apply to the text.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An attribute returned with a document from a search.'),
  ),
  v.metadata({ ref: 'AdditionalResultAttributeValue' }),
)

export type AdditionalResultAttributeValue = v.InferOutput<
  typeof AdditionalResultAttributeValueSchema
>

export const AdditionalResultAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key that identifies the attribute.')),
      ]),
      ValueType: v.intersect([
        AdditionalResultAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The data type of the <code>Value</code> property.')),
      ]),
      Value: v.intersect([
        AdditionalResultAttributeValueSchema,
        v.pipe(v.any(), v.description('An object that contains the attribute value.')),
      ]),
    }),
    v.description('An attribute returned from an index query.'),
  ),
  v.metadata({ ref: 'AdditionalResultAttribute' }),
)

export type AdditionalResultAttribute = v.InferOutput<typeof AdditionalResultAttributeSchema>

export const AdditionalResultAttributeListSchema = v.pipe(
  v.array(AdditionalResultAttributeSchema),
  v.metadata({ ref: 'AdditionalResultAttributeList' }),
)

export type AdditionalResultAttributeList = v.InferOutput<
  typeof AdditionalResultAttributeListSchema
>

export const ScoreConfidenceSchema = v.pipe(
  v.pipe(
    v.picklist(['VERY_HIGH', 'HIGH', 'MEDIUM', 'LOW', 'NOT_AVAILABLE']),
    v.description('Enumeration for query score confidence.'),
  ),
  v.metadata({ ref: 'ScoreConfidence' }),
)

export type ScoreConfidence = v.InferOutput<typeof ScoreConfidenceSchema>

export const ScoreAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScoreConfidence: v.intersect([
          ScoreConfidenceSchema,
          v.pipe(
            v.any(),
            v.description('A relative ranking for how well the response matches the query.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a relative ranking that indicates how confident Amazon Kendra is that the response matches the query.',
    ),
  ),
  v.metadata({ ref: 'ScoreAttributes' }),
)

export type ScoreAttributes = v.InferOutput<typeof ScoreAttributesSchema>

export const FeedbackTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*.\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'FeedbackToken' }),
)

export type FeedbackToken = v.InferOutput<typeof FeedbackTokenSchema>

export const TableCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The actual value or content within a table cell. A table cell could contain a date value of a year, or a string value of text, for example.',
            ),
          ),
        ]),
        TopAnswer: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> if the response of the table cell is the top answer. This is the cell value or content with the highest confidence score or is the most relevant to the query.',
            ),
          ),
        ]),
        Highlighted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> means that the table cell has a high enough confidence and is relevant to the query, so the value or content should be highlighted.',
            ),
          ),
        ]),
        Header: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>TRUE</code> means that the table cell should be treated as a header.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about a table cell in a table excerpt.'),
  ),
  v.metadata({ ref: 'TableCell' }),
)

export type TableCell = v.InferOutput<typeof TableCellSchema>

export const TableCellListSchema = v.pipe(
  v.array(TableCellSchema),
  v.metadata({ ref: 'TableCellList' }),
)

export type TableCellList = v.InferOutput<typeof TableCellListSchema>

export const TableRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Cells: v.intersect([
          TableCellListSchema,
          v.pipe(v.any(), v.description('A list of table cells in a row.')),
        ]),
      }),
    ),
    v.description('Information about a row in a table excerpt.'),
  ),
  v.metadata({ ref: 'TableRow' }),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

export const TableRowListSchema = v.pipe(
  v.array(TableRowSchema),
  v.metadata({ ref: 'TableRowList' }),
)

export type TableRowList = v.InferOutput<typeof TableRowListSchema>

export const TableExcerptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Rows: v.intersect([
          TableRowListSchema,
          v.pipe(v.any(), v.description('A list of rows in the table excerpt.')),
        ]),
        TotalNumberOfRows: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count of the number of rows in the original table within the document.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An excerpt from a table within a document. The table excerpt displays up to five columns and three rows, depending on how many table cells are relevant to the query and how many columns are available in the original table. The top most relevant cell is displayed in the table excerpt, along with the next most relevant cells.',
    ),
  ),
  v.metadata({ ref: 'TableExcerpt' }),
)

export type TableExcerpt = v.InferOutput<typeof TableExcerptSchema>

export const QueryResultItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResultIdSchema,
          v.pipe(v.any(), v.description('The identifier for the query result.')),
        ]),
        Type: v.intersect([
          QueryResultTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The type of document within the response. For example, a response could include a question-answer that's relevant to the query.",
            ),
          ),
        ]),
        Format: v.intersect([
          QueryResultFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the <code>Type</code> of document within the response is <code>ANSWER</code>, then it is either a <code>TABLE</code> answer or <code>TEXT</code> answer. If it's a table answer, a table excerpt is returned in <code>TableExcerpt</code>. If it's a text answer, a text excerpt is returned in <code>DocumentExcerpt</code>.",
            ),
          ),
        ]),
        AdditionalAttributes: v.intersect([
          AdditionalResultAttributeListSchema,
          v.pipe(
            v.any(),
            v.description('One or more additional attributes associated with the query result.'),
          ),
        ]),
        DocumentId: v.intersect([
          DocumentIdSchema,
          v.pipe(v.any(), v.description('The identifier for the document.')),
        ]),
        DocumentTitle: v.intersect([
          TextWithHighlightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The title of the document. Contains the text of the title and information for highlighting the relevant terms in the title.',
            ),
          ),
        ]),
        DocumentExcerpt: v.intersect([
          TextWithHighlightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An extract of the text in the document. Contains information about highlighting the relevant terms in the excerpt.',
            ),
          ),
        ]),
        DocumentURI: v.intersect([
          UrlSchema,
          v.pipe(v.any(), v.description('The URI of the original location of the document.')),
        ]),
        DocumentAttributes: v.intersect([
          DocumentAttributeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of document attributes assigned to a document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
            ),
          ),
        ]),
        ScoreAttributes: v.intersect([
          ScoreAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the confidence that Amazon Kendra has that a result matches the query that you provided. Each result is placed into a bin that indicates the confidence, <code>VERY_HIGH</code>, <code>HIGH</code>, <code>MEDIUM</code> and <code>LOW</code>. You can use the score to determine if a response meets the confidence needed for your application.</p> <p>The field is only set to <code>LOW</code> when the <code>Type</code> field is set to <code>DOCUMENT</code> and Amazon Kendra is not confident that the result matches the query.</p>',
            ),
          ),
        ]),
        FeedbackToken: v.intersect([
          FeedbackTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token that identifies a particular result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback </a>.',
            ),
          ),
        ]),
        TableExcerpt: v.intersect([
          TableExcerptSchema,
          v.pipe(v.any(), v.description('An excerpt from a table within a document.')),
        ]),
      }),
    ),
    v.description(
      '<p>A single query result.</p> <p>A query result contains information about a document returned by the query. This includes the original location of the document, a list of attributes assigned to the document, and relevant text from the document that satisfies the query.</p>',
    ),
  ),
  v.metadata({ ref: 'QueryResultItem' }),
)

export type QueryResultItem = v.InferOutput<typeof QueryResultItemSchema>

export const QueryResultItemListSchema = v.pipe(
  v.array(QueryResultItemSchema),
  v.metadata({ ref: 'QueryResultItemList' }),
)

export type QueryResultItemList = v.InferOutput<typeof QueryResultItemListSchema>

type FacetResultListType = v.InferOutput<typeof FacetResultSchema>[]

export const FacetResultListSchema: v.GenericSchema<FacetResultListType> = v.pipe(
  v.array(v.lazy(() => FacetResultSchema)),
  v.metadata({ ref: 'FacetResultList' }),
)

export type FacetResultList = v.InferOutput<typeof FacetResultListSchema>

type FacetResultType = {
  DocumentAttributeKey?:
    | (v.InferOutput<typeof DocumentAttributeKeySchema> & { [key: string]: unknown })
    | undefined
  DocumentAttributeValueType?:
    | (v.InferOutput<typeof DocumentAttributeValueTypeSchema> & { [key: string]: unknown })
    | undefined
  DocumentAttributeValueCountPairs?:
    | (v.InferOutput<typeof DocumentAttributeValueCountPairListSchema> & { [key: string]: unknown })
    | undefined
}

export const FacetResultSchema: v.GenericSchema<FacetResultType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentAttributeKey: v.intersect([
          DocumentAttributeKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
            ),
          ),
        ]),
        DocumentAttributeValueType: v.intersect([
          DocumentAttributeValueTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
            ),
          ),
        ]),
        DocumentAttributeValueCountPairs: v.intersect([
          v.lazy(() => DocumentAttributeValueCountPairListSchema),
          v.pipe(
            v.any(),
            v.description(
              'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The facet values for the documents in the response.'),
  ),
  v.metadata({ ref: 'FacetResult' }),
)

export type FacetResult = v.InferOutput<typeof FacetResultSchema>

type DocumentAttributeValueCountPairListType = v.InferOutput<
  typeof DocumentAttributeValueCountPairSchema
>[]

export const DocumentAttributeValueCountPairListSchema: v.GenericSchema<DocumentAttributeValueCountPairListType> =
  v.pipe(
    v.array(v.lazy(() => DocumentAttributeValueCountPairSchema)),
    v.metadata({ ref: 'DocumentAttributeValueCountPairList' }),
  )

export type DocumentAttributeValueCountPairList = v.InferOutput<
  typeof DocumentAttributeValueCountPairListSchema
>

type DocumentAttributeValueCountPairType = {
  DocumentAttributeValue?:
    | (v.InferOutput<typeof DocumentAttributeValueSchema> & { [key: string]: unknown })
    | undefined
  Count?: (v.InferOutput<typeof IntegerSchema> & { [key: string]: unknown }) | undefined
  FacetResults?:
    | (v.InferOutput<typeof FacetResultListSchema> & { [key: string]: unknown })
    | undefined
}

export const DocumentAttributeValueCountPairSchema: v.GenericSchema<DocumentAttributeValueCountPairType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          DocumentAttributeValue: v.intersect([
            DocumentAttributeValueSchema,
            v.pipe(v.any(), v.description('The value of the attribute. For example, "HR".')),
          ]),
          Count: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'The number of documents in the response that have the attribute value for the key.',
              ),
            ),
          ]),
          FacetResults: v.intersect([
            v.lazy(() => FacetResultListSchema),
            v.pipe(
              v.any(),
              v.description(
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Provides the count of documents that match a particular attribute when doing a faceted search.',
      ),
    ),
    v.metadata({ ref: 'DocumentAttributeValueCountPair' }),
  )

export type DocumentAttributeValueCountPair = v.InferOutput<
  typeof DocumentAttributeValueCountPairSchema
>

export const WarningMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'WarningMessage' }),
)

export type WarningMessage = v.InferOutput<typeof WarningMessageSchema>

export const WarningCodeSchema = v.pipe(
  v.literal('QUERY_LANGUAGE_INVALID_SYNTAX'),
  v.metadata({ ref: 'WarningCode' }),
)

export type WarningCode = v.InferOutput<typeof WarningCodeSchema>

export const WarningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          WarningMessageSchema,
          v.pipe(v.any(), v.description('The message that explains the problem with the query.')),
        ]),
        Code: v.intersect([
          WarningCodeSchema,
          v.pipe(
            v.any(),
            v.description('The code used to show the type of warning for the query.'),
          ),
        ]),
      }),
    ),
    v.description('The warning code and message that explains a problem with a query.'),
  ),
  v.metadata({ ref: 'Warning' }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const WarningListSchema = v.pipe(
  v.pipe(v.array(WarningSchema), v.length(1)),
  v.metadata({ ref: 'WarningList' }),
)

export type WarningList = v.InferOutput<typeof WarningListSchema>

export const SuggestedQueryTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SuggestedQueryText' }),
)

export type SuggestedQueryText = v.InferOutput<typeof SuggestedQueryTextSchema>

export const CorrectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BeginOffset: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The zero-based location in the response string or text where the corrected word starts.',
            ),
          ),
        ]),
        EndOffset: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The zero-based location in the response string or text where the corrected word ends.',
            ),
          ),
        ]),
        Term: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The string or text of a misspelled word in a query.')),
        ]),
        CorrectedTerm: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The string or text of a corrected misspelled word in a query.'),
          ),
        ]),
      }),
    ),
    v.description('A corrected misspelled word in a query.'),
  ),
  v.metadata({ ref: 'Correction' }),
)

export type Correction = v.InferOutput<typeof CorrectionSchema>

export const CorrectionListSchema = v.pipe(
  v.array(CorrectionSchema),
  v.metadata({ ref: 'CorrectionList' }),
)

export type CorrectionList = v.InferOutput<typeof CorrectionListSchema>

export const SpellCorrectedQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SuggestedQueryText: v.intersect([
          SuggestedQueryTextSchema,
          v.pipe(v.any(), v.description('The query with the suggested spell corrections.')),
        ]),
        Corrections: v.intersect([
          CorrectionListSchema,
          v.pipe(v.any(), v.description('The corrected misspelled word or words in a query.')),
        ]),
      }),
    ),
    v.description('A query with suggested spell corrections. '),
  ),
  v.metadata({ ref: 'SpellCorrectedQuery' }),
)

export type SpellCorrectedQuery = v.InferOutput<typeof SpellCorrectedQuerySchema>

export const SpellCorrectedQueryListSchema = v.pipe(
  v.array(SpellCorrectedQuerySchema),
  v.metadata({ ref: 'SpellCorrectedQueryList' }),
)

export type SpellCorrectedQueryList = v.InferOutput<typeof SpellCorrectedQueryListSchema>

export const FeaturedResultsItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResultIdSchema,
          v.pipe(v.any(), v.description('The identifier of the featured result.')),
        ]),
        Type: v.intersect([
          QueryResultTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The type of document within the featured result response. For example, a response could include a question-answer type that's relevant to the query.",
            ),
          ),
        ]),
        AdditionalAttributes: v.intersect([
          AdditionalResultAttributeListSchema,
          v.pipe(
            v.any(),
            v.description('One or more additional attributes associated with the featured result.'),
          ),
        ]),
        DocumentId: v.intersect([
          DocumentIdSchema,
          v.pipe(v.any(), v.description('The identifier of the featured document.')),
        ]),
        DocumentTitle: TextWithHighlightsSchema,
        DocumentExcerpt: TextWithHighlightsSchema,
        DocumentURI: v.intersect([
          UrlSchema,
          v.pipe(v.any(), v.description('The source URI location of the featured document.')),
        ]),
        DocumentAttributes: v.intersect([
          DocumentAttributeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of document attributes assigned to a featured document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
            ),
          ),
        ]),
        FeedbackToken: v.intersect([
          FeedbackTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token that identifies a particular featured result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A single featured result item. A featured result is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
    ),
  ),
  v.metadata({ ref: 'FeaturedResultsItem' }),
)

export type FeaturedResultsItem = v.InferOutput<typeof FeaturedResultsItemSchema>

export const FeaturedResultsItemListSchema = v.pipe(
  v.array(FeaturedResultsItemSchema),
  v.metadata({ ref: 'FeaturedResultsItemList' }),
)

export type FeaturedResultsItemList = v.InferOutput<typeof FeaturedResultsItemListSchema>

export const QueryResultSchema = v.pipe(
  v.partial(
    v.object({
      QueryId: v.intersect([
        QueryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the search. You use <code>QueryId</code> to identify the search when using the feedback API.',
          ),
        ),
      ]),
      ResultItems: v.intersect([
        QueryResultItemListSchema,
        v.pipe(v.any(), v.description('The results of the search.')),
      ]),
      FacetResults: v.intersect([
        FacetResultListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the facet results. A <code>FacetResult</code> contains the counts for each attribute key that was specified in the <code>Facets</code> input parameter.',
          ),
        ),
      ]),
      TotalNumberOfResults: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of items found by the search; however, you can only retrieve up to 100 items. For example, if the search found 192 items, you can only retrieve the first 100 of the items.',
          ),
        ),
      ]),
      Warnings: v.intersect([
        WarningListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of warning codes and their messages on problems with your query.</p> <p>Amazon Kendra currently only supports one type of warning, which is a warning on invalid syntax used in the query. For examples of invalid query syntax, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/searching-example.html#searching-index-query-syntax">Searching with advanced query syntax</a>.</p>',
          ),
        ),
      ]),
      SpellCorrectedQueries: v.intersect([
        SpellCorrectedQueryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of information related to suggested spell corrections for a query.',
          ),
        ),
      ]),
      FeaturedResultsItems: v.intersect([
        FeaturedResultsItemListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of featured result items. Featured results are displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'QueryResult' }),
)

export type QueryResult = v.InferOutput<typeof QueryResultSchema>

type AttributeFilterType = {
  AndAllFilters?:
    | (v.InferOutput<typeof AttributeFilterListSchema> & { [key: string]: unknown })
    | undefined
  OrAllFilters?:
    | (v.InferOutput<typeof AttributeFilterListSchema> & { [key: string]: unknown })
    | undefined
  NotFilter?: (AttributeFilterType & { [key: string]: unknown }) | undefined
  EqualsTo?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  ContainsAll?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  ContainsAny?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  GreaterThan?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  GreaterThanOrEquals?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  LessThan?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
  LessThanOrEquals?:
    | (v.InferOutput<typeof DocumentAttributeSchema> & { [key: string]: unknown })
    | undefined
}

export const AttributeFilterSchema: v.GenericSchema<AttributeFilterType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AndAllFilters: v.intersect([
          v.lazy(() => AttributeFilterListSchema),
          v.pipe(
            v.any(),
            v.description('Performs a logical <code>AND</code> operation on all supplied filters.'),
          ),
        ]),
        OrAllFilters: v.intersect([
          v.lazy(() => AttributeFilterListSchema),
          v.pipe(
            v.any(),
            v.description('Performs a logical <code>OR</code> operation on all supplied filters.'),
          ),
        ]),
        NotFilter: v.intersect([
          v.lazy(() => AttributeFilterSchema),
          v.pipe(
            v.any(),
            v.description('Performs a logical <code>NOT</code> operation on all supplied filters.'),
          ),
        ]),
        EqualsTo: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performs an equals operation on two document attributes or metadata fields.',
            ),
          ),
        ]),
        ContainsAll: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            ),
          ),
        ]),
        ContainsAny: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            ),
          ),
        ]),
        GreaterThan: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            ),
          ),
        ]),
        GreaterThanOrEquals: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            ),
          ),
        ]),
        LessThan: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            ),
          ),
        ]),
        LessThanOrEquals: v.intersect([
          DocumentAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
    ),
  ),
  v.metadata({ ref: 'AttributeFilter' }),
)

export type AttributeFilter = v.InferOutput<typeof AttributeFilterSchema>

type AttributeFilterListType = v.InferOutput<typeof AttributeFilterSchema>[]

export const AttributeFilterListSchema: v.GenericSchema<AttributeFilterListType> = v.pipe(
  v.array(v.lazy(() => AttributeFilterSchema)),
  v.metadata({ ref: 'AttributeFilterList' }),
)

export type AttributeFilterList = v.InferOutput<typeof AttributeFilterListSchema>

export const TopDocumentAttributeValueCountPairsSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000)),
  v.metadata({ ref: 'TopDocumentAttributeValueCountPairsSize' }),
)

export type TopDocumentAttributeValueCountPairsSize = v.InferOutput<
  typeof TopDocumentAttributeValueCountPairsSizeSchema
>

type FacetListType = v.InferOutput<typeof FacetSchema>[]

export const FacetListSchema: v.GenericSchema<FacetListType> = v.pipe(
  v.array(v.lazy(() => FacetSchema)),
  v.metadata({ ref: 'FacetList' }),
)

export type FacetList = v.InferOutput<typeof FacetListSchema>

type FacetType = {
  DocumentAttributeKey?:
    | (v.InferOutput<typeof DocumentAttributeKeySchema> & { [key: string]: unknown })
    | undefined
  Facets?: (v.InferOutput<typeof FacetListSchema> & { [key: string]: unknown }) | undefined
  MaxResults?:
    | (v.InferOutput<typeof TopDocumentAttributeValueCountPairsSizeSchema> & {
        [key: string]: unknown
      })
    | undefined
}

export const FacetSchema: v.GenericSchema<FacetType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DocumentAttributeKey: v.intersect([
          DocumentAttributeKeySchema,
          v.pipe(v.any(), v.description('The unique key for the document attribute.')),
        ]),
        Facets: v.intersect([
          v.lazy(() => FacetListSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
            ),
          ),
        ]),
        MaxResults: v.intersect([
          TopDocumentAttributeValueCountPairsSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'Facet' }),
)

export type Facet = v.InferOutput<typeof FacetSchema>

export const DocumentAttributeKeyListSchema = v.pipe(
  v.pipe(v.array(DocumentAttributeKeySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'DocumentAttributeKeyList' }),
)

export type DocumentAttributeKeyList = v.InferOutput<typeof DocumentAttributeKeyListSchema>

export const DocumentRelevanceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        DocumentMetadataConfigurationNameSchema,
        v.pipe(v.any(), v.description('The name of the index field.')),
      ]),
      Relevance: v.intersect([
        RelevanceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
          ),
        ),
      ]),
    }),
    v.description('Overrides the document relevance properties of a custom index field.'),
  ),
  v.metadata({ ref: 'DocumentRelevanceConfiguration' }),
)

export type DocumentRelevanceConfiguration = v.InferOutput<
  typeof DocumentRelevanceConfigurationSchema
>

export const DocumentRelevanceOverrideConfigurationListSchema = v.pipe(
  v.pipe(v.array(DocumentRelevanceConfigurationSchema), v.minLength(0), v.maxLength(500)),
  v.metadata({ ref: 'DocumentRelevanceOverrideConfigurationList' }),
)

export type DocumentRelevanceOverrideConfigurationList = v.InferOutput<
  typeof DocumentRelevanceOverrideConfigurationListSchema
>

export const SortOrderSchema = v.pipe(v.picklist(['DESC', 'ASC']), v.metadata({ ref: 'SortOrder' }))

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SortingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DocumentAttributeKey: v.intersect([
        DocumentAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the document attribute used to sort the response. You can use any field that has the <code>Sortable</code> flag set to true.</p> <p>You can also sort by any of the following built-in attributes:</p> <ul> <li> <p>_category</p> </li> <li> <p>_created_at</p> </li> <li> <p>_last_updated_at</p> </li> <li> <p>_version</p> </li> <li> <p>_view_count</p> </li> </ul>',
          ),
        ),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order that the results should be returned in. In case of ties, the relevance assigned to the result by Amazon Kendra is used as the tie-breaker.',
          ),
        ),
      ]),
    }),
    v.description(
      "<p>Specifies the document attribute to use to sort the response to a Amazon Kendra query. You can specify a single attribute for sorting. The attribute must have the <code>Sortable</code> flag set to <code>true</code>, otherwise Amazon Kendra returns an exception.</p> <p>You can sort attributes of the following types.</p> <ul> <li> <p>Date value</p> </li> <li> <p>Long value</p> </li> <li> <p>String value</p> </li> </ul> <p>You can't sort attributes of the following type.</p> <ul> <li> <p>String list value</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'SortingConfiguration' }),
)

export type SortingConfiguration = v.InferOutput<typeof SortingConfigurationSchema>

export const TokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\P{C}*$/u), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const GroupsSchema = v.pipe(
  v.pipe(v.array(PrincipalNameSchema), v.minLength(1), v.maxLength(2048)),
  v.metadata({ ref: 'Groups' }),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const DataSourceGroupSchema = v.pipe(
  v.pipe(
    v.object({
      GroupId: v.intersect([
        PrincipalNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the group you want to add to your list of groups. This is for filtering search results based on the groups' access to documents.",
          ),
        ),
      ]),
      DataSourceId: v.intersect([
        DataSourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the data source group you want to add to your list of data source groups. This is for filtering search results based on the groups' access to documents in that data source.",
          ),
        ),
      ]),
    }),
    v.description('Data source information for user context filtering.'),
  ),
  v.metadata({ ref: 'DataSourceGroup' }),
)

export type DataSourceGroup = v.InferOutput<typeof DataSourceGroupSchema>

export const DataSourceGroupsSchema = v.pipe(
  v.pipe(v.array(DataSourceGroupSchema), v.minLength(1), v.maxLength(2048)),
  v.metadata({ ref: 'DataSourceGroups' }),
)

export type DataSourceGroups = v.InferOutput<typeof DataSourceGroupsSchema>

export const UserContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Token: v.intersect([
          TokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user context token for filtering search results for a user. It must be a JWT or a JSON token.',
            ),
          ),
        ]),
        UserId: v.intersect([
          PrincipalNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the user you want to filter search results based on their access to documents.',
            ),
          ),
        ]),
        Groups: v.intersect([
          GroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The list of groups you want to filter search results based on the groups' access to documents.",
            ),
          ),
        ]),
        DataSourceGroups: v.intersect([
          DataSourceGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The list of data source groups you want to filter search results based on groups' access to documents in that data source.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides information about the user context for an Amazon Kendra index.</p> <p>User context filtering is a kind of personalized search with the benefit of controlling access to documents. For example, not all teams that search the company portal for information should access top-secret company documents, nor are these documents relevant to all users. Only specific users or groups of teams given access to top-secret documents should see these documents in their search results.</p> <p>You provide one of the following:</p> <ul> <li> <p>User token</p> </li> <li> <p>User ID, the groups the user belongs to, and any data sources the groups can access.</p> </li> </ul> <p>If you provide both, an exception is thrown.</p>',
    ),
  ),
  v.metadata({ ref: 'UserContext' }),
)

export type UserContext = v.InferOutput<typeof UserContextSchema>

export const VisitorIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'VisitorId' }),
)

export type VisitorId = v.InferOutput<typeof VisitorIdSchema>

export const SpellCorrectionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      IncludeQuerySpellCheckSuggestions: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' <code>TRUE</code> to suggest spell corrections for queries.'),
        ),
      ]),
    }),
    v.description(
      '<p>Provides the configuration information for suggested query spell corrections.</p> <p>Suggested spell corrections are based on words that appear in your indexed documents and how closely a corrected word matches a misspelled word.</p> <p>This feature is designed with certain defaults or limits. For information on the current limits and how to request more support for some limits, see the <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-spell-check.html">Spell Checker documentation</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'SpellCorrectionConfiguration' }),
)

export type SpellCorrectionConfiguration = v.InferOutput<typeof SpellCorrectionConfigurationSchema>

export const QueryRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the index to search. The identifier is returned in the response from the <code>CreateIndex</code> API.',
        ),
      ),
    ]),
    QueryText: v.optional(
      v.intersect([
        QueryTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input query text for the search. Amazon Kendra truncates queries at 30 token words, which excludes punctuation and stop words. Truncation still applies if you use Boolean or more advanced, complex queries. ',
          ),
        ),
      ]),
    ),
    AttributeFilter: v.optional(
      v.intersect([
        AttributeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Enables filtered searches based on document attributes. You can only provide one attribute filter; however, the <code>AndAllFilters</code>, <code>NotFilter</code>, and <code>OrAllFilters</code> parameters contain a list of other filters.</p> <p>The <code>AttributeFilter</code> parameter enables you to create a set of filtering rules that a document must satisfy to be included in the query results.</p>',
          ),
        ),
      ]),
    ),
    Facets: v.optional(
      v.intersect([
        FacetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of documents attributes. Amazon Kendra returns a count for each attribute key specified. This helps your users narrow their search.',
          ),
        ),
      ]),
    ),
    RequestedDocumentAttributes: v.optional(
      v.intersect([
        DocumentAttributeKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of document attributes to include in the response. You can limit the response to include certain document attributes. By default all document attributes are included in the response.',
          ),
        ),
      ]),
    ),
    QueryResultTypeFilter: v.optional(
      v.intersect([
        QueryResultTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the type of query. Only results for the specified query type are returned.',
          ),
        ),
      ]),
    ),
    DocumentRelevanceOverrideConfigurations: v.optional(
      v.intersect([
        DocumentRelevanceOverrideConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Overrides relevance tuning configurations of fields or attributes set at the index level.</p> <p>If you use this API to override the relevance tuning configured at the index level, but there is no relevance tuning configured at the index level, then Amazon Kendra does not apply any relevance tuning.</p> <p>If there is relevance tuning configured at the index level, but you do not use this API to override any relevance tuning in the index, then Amazon Kendra uses the relevance tuning that is configured at the index level.</p> <p>If there is relevance tuning configured for fields at the index level, but you use this API to override only some of these fields, then for the fields you did not override, the importance is set to 1.</p>',
          ),
        ),
      ]),
    ),
    PageNumber: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Query results are returned in pages the size of the <code>PageSize</code> parameter. By default, Amazon Kendra returns the first page of results. Use this parameter to get result pages after the first one.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the number of results that are returned in each page of results. The default page size is 10. The maximum number of results returned is 100. If you ask for more than 100 results, only 100 are returned.',
          ),
        ),
      ]),
    ),
    SortingConfiguration: v.optional(
      v.intersect([
        SortingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Provides information that determines how the results of the query are sorted. You can set the field that Amazon Kendra should sort the results on, and specify whether the results should be sorted in ascending or descending order. In the case of ties in sorting the results, the results are sorted by relevance.</p> <p>If you don't provide sorting configuration, the results are sorted by the relevance that Amazon Kendra determines for the result.</p>",
          ),
        ),
      ]),
    ),
    UserContext: v.optional(
      v.intersect([
        UserContextSchema,
        v.pipe(v.any(), v.description('The user context token or user and group information.')),
      ]),
    ),
    VisitorId: v.optional(
      v.intersect([
        VisitorIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "Provides an identifier for a specific user. The <code>VisitorId</code> should be a unique identifier, such as a GUID. Don't use personally identifiable information, such as the user's email address, as the <code>VisitorId</code>.",
          ),
        ),
      ]),
    ),
    SpellCorrectionConfiguration: v.optional(
      v.intersect([
        SpellCorrectionConfigurationSchema,
        v.pipe(v.any(), v.description('Enables suggested spell corrections for queries.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const StartDataSourceSyncJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Identifies a particular synchronization job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDataSourceSyncJobResponse' }),
)

export type StartDataSourceSyncJobResponse = v.InferOutput<
  typeof StartDataSourceSyncJobResponseSchema
>

export const StartDataSourceSyncJobRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the data source connector to synchronize.')),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartDataSourceSyncJobRequest' }),
)

export type StartDataSourceSyncJobRequest = v.InferOutput<
  typeof StartDataSourceSyncJobRequestSchema
>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const StopDataSourceSyncJobRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the data source connector for which to stop the synchronization jobs.',
        ),
      ),
    ]),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopDataSourceSyncJobRequest' }),
)

export type StopDataSourceSyncJobRequest = v.InferOutput<typeof StopDataSourceSyncJobRequestSchema>

export const ClickFeedbackSchema = v.pipe(
  v.pipe(
    v.object({
      ResultId: v.intersect([
        ResultIdSchema,
        v.pipe(v.any(), v.description('The identifier of the search result that was clicked.')),
      ]),
      ClickTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp when the result was clicked.')),
      ]),
    }),
    v.description(
      'Gathers information about when a particular result was clicked by a user. Your application uses the <code>SubmitFeedback</code> API to provide click information.',
    ),
  ),
  v.metadata({ ref: 'ClickFeedback' }),
)

export type ClickFeedback = v.InferOutput<typeof ClickFeedbackSchema>

export const ClickFeedbackListSchema = v.pipe(
  v.array(ClickFeedbackSchema),
  v.metadata({ ref: 'ClickFeedbackList' }),
)

export type ClickFeedbackList = v.InferOutput<typeof ClickFeedbackListSchema>

export const RelevanceTypeSchema = v.pipe(
  v.picklist(['RELEVANT', 'NOT_RELEVANT']),
  v.metadata({ ref: 'RelevanceType' }),
)

export type RelevanceType = v.InferOutput<typeof RelevanceTypeSchema>

export const RelevanceFeedbackSchema = v.pipe(
  v.pipe(
    v.object({
      ResultId: v.intersect([
        ResultIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the search result that the user provided relevance feedback for.',
          ),
        ),
      ]),
      RelevanceValue: v.intersect([
        RelevanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('Whether the document was relevant or not relevant to the search.'),
        ),
      ]),
    }),
    v.description(
      'Provides feedback on how relevant a document is to a search. Your application uses the <code>SubmitFeedback</code> API to provide relevance information.',
    ),
  ),
  v.metadata({ ref: 'RelevanceFeedback' }),
)

export type RelevanceFeedback = v.InferOutput<typeof RelevanceFeedbackSchema>

export const RelevanceFeedbackListSchema = v.pipe(
  v.array(RelevanceFeedbackSchema),
  v.metadata({ ref: 'RelevanceFeedbackList' }),
)

export type RelevanceFeedbackList = v.InferOutput<typeof RelevanceFeedbackListSchema>

export const SubmitFeedbackRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index that was queried.')),
    ]),
    QueryId: v.intersect([
      QueryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the specific query for which you are submitting feedback. The query ID is returned in the response to the <code>Query</code> API.',
        ),
      ),
    ]),
    ClickFeedbackItems: v.optional(
      v.intersect([
        ClickFeedbackListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tells Amazon Kendra that a particular search result link was chosen by the user. ',
          ),
        ),
      ]),
    ),
    RelevanceFeedbackItems: v.optional(
      v.intersect([
        RelevanceFeedbackListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides Amazon Kendra with relevant or not relevant feedback for whether a particular item was relevant to the search.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SubmitFeedbackRequest' }),
)

export type SubmitFeedbackRequest = v.InferOutput<typeof SubmitFeedbackRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the index, FAQ, or data source to tag.'),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tag keys to add to the index, FAQ, or data source. If a tag already exists, the existing value is replaced with the new value.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to remove the tag from.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tag keys to remove from the index, FAQ, or data source. If a tag key does not exist on the resource, it is ignored.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccessControlConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateAccessControlConfigurationResponse' }),
)

export type UpdateAccessControlConfigurationResponse = v.InferOutput<
  typeof UpdateAccessControlConfigurationResponseSchema
>

export const UpdateAccessControlConfigurationRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for an access control configuration.'),
      ),
    ]),
    Id: v.intersect([
      AccessControlConfigurationIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the access control configuration you want to update.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        AccessControlConfigurationNameSchema,
        v.pipe(v.any(), v.description('A new name for the access control configuration.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the access control configuration.')),
      ]),
    ),
    AccessControlList: v.optional(
      v.intersect([
        PrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information you want to update on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
          ),
        ),
      ]),
    ),
    HierarchicalAccessControlList: v.optional(
      v.intersect([
        HierarchicalPrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAccessControlConfigurationRequest' }),
)

export type UpdateAccessControlConfigurationRequest = v.InferOutput<
  typeof UpdateAccessControlConfigurationRequestSchema
>

export const UpdateDataSourceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      DataSourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the data source connector you want to update.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        DataSourceNameSchema,
        v.pipe(v.any(), v.description('A new name for the data source connector.')),
      ]),
    ),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index used with the data source connector.'),
      ),
    ]),
    Configuration: v.optional(
      v.intersect([
        DataSourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information you want to update for the data source connector.',
          ),
        ),
      ]),
    ),
    VpcConfiguration: v.optional(
      v.intersect([
        DataSourceVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the data source connector.')),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        ScanScheduleSchema,
        v.pipe(
          v.any(),
          v.description('The sync schedule you want to update for the data source connector.'),
        ),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
          ),
        ),
      ]),
    ),
    LanguageCode: v.optional(
      v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for a language you want to update for the data source connector. This allows you to support a language for all documents when updating the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          ),
        ),
      ]),
    ),
    CustomDocumentEnrichmentConfiguration: v.optional(
      v.intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configuration information you want to update for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDataSourceRequest' }),
)

export type UpdateDataSourceRequest = v.InferOutput<typeof UpdateDataSourceRequestSchema>

export const UpdateExperienceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ExperienceIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of your Amazon Kendra experience you want to update.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        ExperienceNameSchema,
        v.pipe(v.any(), v.description('A new name for your Amazon Kendra experience.')),
      ]),
    ),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the index for your Amazon Kendra experience.'),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
          ),
        ),
      ]),
    ),
    Configuration: v.optional(
      v.intersect([
        ExperienceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information you want to update for your Amazon Kendra experience.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for your Amazon Kendra experience.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateExperienceRequest' }),
)

export type UpdateExperienceRequest = v.InferOutput<typeof UpdateExperienceRequestSchema>

export const UpdateFeaturedResultsSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      FeaturedResultsSet: v.intersect([
        FeaturedResultsSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was last updated, and more.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFeaturedResultsSetResponse' }),
)

export type UpdateFeaturedResultsSetResponse = v.InferOutput<
  typeof UpdateFeaturedResultsSetResponseSchema
>

export const UpdateFeaturedResultsSetRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index used for featuring results.')),
    ]),
    FeaturedResultsSetId: v.intersect([
      FeaturedResultsSetIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index used for featuring results.')),
    ]),
    FeaturedResultsSetName: v.optional(
      v.intersect([
        FeaturedResultsSetNameSchema,
        v.pipe(v.any(), v.description('A new name for the set of featured results.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        FeaturedResultsSetDescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the set of featured results.')),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        FeaturedResultsSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code>. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
          ),
        ),
      ]),
    ),
    QueryTexts: v.optional(
      v.intersect([
        QueryTextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
    ),
    FeaturedDocuments: v.optional(
      v.intersect([
        FeaturedDocumentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateFeaturedResultsSetRequest' }),
)

export type UpdateFeaturedResultsSetRequest = v.InferOutput<
  typeof UpdateFeaturedResultsSetRequestSchema
>

export const UpdateIndexRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index you want to update.')),
    ]),
    Name: v.optional(
      v.intersect([
        IndexNameSchema,
        v.pipe(v.any(), v.description('The name of the index you want to update.')),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Identity and Access Management (IAM) role that gives Amazon Kendra permission to access Amazon CloudWatch logs and metrics.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the index.')),
      ]),
    ),
    DocumentMetadataConfigurationUpdates: v.optional(
      v.intersect([
        DocumentMetadataConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The document metadata configuration you want to update for the index. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
          ),
        ),
      ]),
    ),
    CapacityUnits: v.optional(
      v.intersect([
        CapacityUnitsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the number of additional document storage and query capacity units that should be used by the index. You can change the capacity of the index up to 5 times per day, or make 5 API calls.</p> <p>If you are using extra storage units, you can't reduce the storage capacity below what is required to meet the storage needs for your index.</p>",
          ),
        ),
      ]),
    ),
    UserTokenConfigurations: v.optional(
      v.intersect([
        UserTokenConfigurationListSchema,
        v.pipe(v.any(), v.description('The user token configuration.')),
      ]),
    ),
    UserContextPolicy: v.optional(
      v.intersect([
        UserContextPolicySchema,
        v.pipe(v.any(), v.description('The user context policy.')),
      ]),
    ),
    UserGroupResolutionConfiguration: v.optional(
      v.intersect([
        UserGroupResolutionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateIndexRequest' }),
)

export type UpdateIndexRequest = v.InferOutput<typeof UpdateIndexRequestSchema>

export const UpdateQuerySuggestionsBlockListRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the block list.')),
    ]),
    Id: v.intersect([
      QuerySuggestionsBlockListIdSchema,
      v.pipe(v.any(), v.description('The identifier of the block list you want to update.')),
    ]),
    Name: v.optional(
      v.intersect([
        QuerySuggestionsBlockListNameSchema,
        v.pipe(v.any(), v.description('A new name for the block list.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the block list.')),
      ]),
    ),
    SourceS3Path: v.optional(
      v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The S3 path where your block list text file sits in S3.</p> <p>If you update your block list and provide the same path to the block list text file in S3, then Amazon Kendra reloads the file to refresh the block list. Amazon Kendra does not automatically refresh your block list. You need to call the <code>UpdateQuerySuggestionsBlockList</code> API to refresh you block list.</p> <p>If you update your block list, then Amazon Kendra asynchronously refreshes all query suggestions with the latest content in the S3 file. This means changes might not take effect immediately.</p>',
          ),
        ),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM (Identity and Access Management) role used to access the block list text file in S3.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateQuerySuggestionsBlockListRequest' }),
)

export type UpdateQuerySuggestionsBlockListRequest = v.InferOutput<
  typeof UpdateQuerySuggestionsBlockListRequestSchema
>

export const UpdateQuerySuggestionsConfigRequestSchema = v.pipe(
  v.object({
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(
        v.any(),
        v.description(' The identifier of the index with query suggestions you want to update.'),
      ),
    ]),
    Mode: v.optional(
      v.intersect([
        ModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set the mode to <code>ENABLED</code> or <code>LEARN_ONLY</code>.</p> <p>By default, Amazon Kendra enables query suggestions. <code>LEARN_ONLY</code> mode allows you to turn off query suggestions. You can to update this at any time.</p> <p>In <code>LEARN_ONLY</code> mode, Amazon Kendra continues to learn from new queries to keep suggestions up to date for when you are ready to switch to ENABLED mode again.</p>',
          ),
        ),
      ]),
    ),
    QueryLogLookBackWindowInDays: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>How recent your queries are in your query log time window.</p> <p>The time window is the number of days from current day to past days.</p> <p>By default, Amazon Kendra sets this to 180.</p>',
          ),
        ),
      ]),
    ),
    IncludeQueriesWithoutUserInformation: v.optional(
      v.intersect([
        ObjectBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <code>TRUE</code> to include queries without user information (i.e. all queries, irrespective of the user), otherwise <code>FALSE</code> to only include queries with user information.</p> <p>If you pass user information to Amazon Kendra along with the queries, you can set this flag to <code>FALSE</code> and instruct Amazon Kendra to only consider queries with user information.</p> <p>If you set to <code>FALSE</code>, Amazon Kendra only considers queries searched at least <code>MinimumQueryCount</code> times across <code>MinimumNumberOfQueryingUsers</code> unique users for suggestions.</p> <p>If you set to <code>TRUE</code>, Amazon Kendra ignores all user information and learns from all queries.</p>',
          ),
        ),
      ]),
    ),
    MinimumNumberOfQueryingUsers: v.optional(
      v.intersect([
        MinimumNumberOfQueryingUsersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.</p> <p>Increasing this number might decrease the number of suggestions. However, this ensures a query is searched by many users and is truly popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
          ),
        ),
      ]),
    ),
    MinimumQueryCount: v.optional(
      v.intersect([
        MinimumQueryCountSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The the minimum number of times a query must be searched in order to be eligible to suggest to your users.</p> <p>Decreasing this number increases the number of suggestions. However, this affects the quality of suggestions as it sets a low bar for a query to be considered popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateQuerySuggestionsConfigRequest' }),
)

export type UpdateQuerySuggestionsConfigRequest = v.InferOutput<
  typeof UpdateQuerySuggestionsConfigRequestSchema
>

export const UpdateThesaurusRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ThesaurusIdSchema,
      v.pipe(v.any(), v.description('The identifier of the thesaurus you want to update.')),
    ]),
    Name: v.optional(
      v.intersect([
        ThesaurusNameSchema,
        v.pipe(v.any(), v.description('A new name for the thesaurus.')),
      ]),
    ),
    IndexId: v.intersect([
      IndexIdSchema,
      v.pipe(v.any(), v.description('The identifier of the index for the thesaurus.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description for the thesaurus.')),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>.',
          ),
        ),
      ]),
    ),
    SourceS3Path: v.optional(S3PathSchema),
  }),
  v.metadata({ ref: 'UpdateThesaurusRequest' }),
)

export type UpdateThesaurusRequest = v.InferOutput<typeof UpdateThesaurusRequestSchema>

export const ValueImportanceMapKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ValueImportanceMapKey' }),
)

export type ValueImportanceMapKey = v.InferOutput<typeof ValueImportanceMapKeySchema>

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
