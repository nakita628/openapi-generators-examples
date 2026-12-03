import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const EntityIdSchema = Type.String({
  ref: 'EntityId',
  pattern:
    '^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$',
  minLength: 1,
  maxLength: 47,
})

export type EntityId = Static<typeof EntityIdSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const FailedEntitySchema = Type.Object(
  {
    EntityId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The identifier of the user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The reason the user or group in your IAM Identity Center identity source failed to properly configure with your Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedEntity',
    description:
      'Information on the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
  },
)

export type FailedEntity = Static<typeof FailedEntitySchema>

export const AssociateEntitiesToExperienceFailedEntityListSchema = Type.Array(FailedEntitySchema, {
  ref: 'AssociateEntitiesToExperienceFailedEntityList',
  minItems: 1,
  maxItems: 20,
})

export type AssociateEntitiesToExperienceFailedEntityList = Static<
  typeof AssociateEntitiesToExperienceFailedEntityListSchema
>

export const AssociateEntitiesToExperienceResponseSchema = Type.Object(
  {
    FailedEntityList: Type.Optional(
      Type.Intersect([
        AssociateEntitiesToExperienceFailedEntityListSchema,
        Type.Any({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateEntitiesToExperienceResponse' },
)

export type AssociateEntitiesToExperienceResponse = Static<
  typeof AssociateEntitiesToExperienceResponseSchema
>

export const ExperienceIdSchema = Type.String({
  ref: 'ExperienceId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 36,
})

export type ExperienceId = Static<typeof ExperienceIdSchema>

export const IndexIdSchema = Type.String({
  ref: 'IndexId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 36,
  maxLength: 36,
})

export type IndexId = Static<typeof IndexIdSchema>

export const EntityTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')], {
  ref: 'EntityType',
})

export type EntityType = Static<typeof EntityTypeSchema>

export const EntityConfigurationSchema = Type.Object(
  {
    EntityId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
      }),
    ]),
    EntityType: Type.Intersect([
      EntityTypeSchema,
      Type.Any({
        description:
          'Specifies whether you are configuring a <code>User</code> or a <code>Group</code>.',
      }),
    ]),
  },
  {
    ref: 'EntityConfiguration',
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source to grant access your Amazon Kendra experience.',
  },
)

export type EntityConfiguration = Static<typeof EntityConfigurationSchema>

export const AssociateEntityListSchema = Type.Array(EntityConfigurationSchema, {
  ref: 'AssociateEntityList',
  minItems: 1,
  maxItems: 20,
})

export type AssociateEntityList = Static<typeof AssociateEntityListSchema>

export const AssociateEntitiesToExperienceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    EntityList: Type.Intersect([
      AssociateEntityListSchema,
      Type.Any({
        description: 'Lists users or groups in your IAM Identity Center identity source.',
      }),
    ]),
  },
  { ref: 'AssociateEntitiesToExperienceRequest' },
)

export type AssociateEntitiesToExperienceRequest = Static<
  typeof AssociateEntitiesToExperienceRequestSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistException',
})

export type ResourceAlreadyExistException = Static<typeof ResourceAlreadyExistExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const FailedEntityListSchema = Type.Array(FailedEntitySchema, {
  ref: 'FailedEntityList',
  minItems: 1,
  maxItems: 25,
})

export type FailedEntityList = Static<typeof FailedEntityListSchema>

export const AssociatePersonasToEntitiesResponseSchema = Type.Object(
  {
    FailedEntityList: Type.Optional(
      Type.Intersect([
        FailedEntityListSchema,
        Type.Any({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  { ref: 'AssociatePersonasToEntitiesResponse' },
)

export type AssociatePersonasToEntitiesResponse = Static<
  typeof AssociatePersonasToEntitiesResponseSchema
>

export const PersonaSchema = Type.Union([Type.Literal('OWNER'), Type.Literal('VIEWER')], {
  ref: 'Persona',
})

export type Persona = Static<typeof PersonaSchema>

export const EntityPersonaConfigurationSchema = Type.Object(
  {
    EntityId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
      }),
    ]),
    Persona: Type.Intersect([
      PersonaSchema,
      Type.Any({
        description:
          'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
      }),
    ]),
  },
  {
    ref: 'EntityPersonaConfiguration',
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source for access to your Amazon Kendra experience. Specific permissions are defined for each user or group once they are granted access to your Amazon Kendra experience.',
  },
)

export type EntityPersonaConfiguration = Static<typeof EntityPersonaConfigurationSchema>

export const EntityPersonaConfigurationListSchema = Type.Array(EntityPersonaConfigurationSchema, {
  ref: 'EntityPersonaConfigurationList',
  minItems: 1,
  maxItems: 25,
})

export type EntityPersonaConfigurationList = Static<typeof EntityPersonaConfigurationListSchema>

export const AssociatePersonasToEntitiesRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    Personas: Type.Intersect([
      EntityPersonaConfigurationListSchema,
      Type.Any({
        description:
          'The personas that define the specific permissions of users or groups in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
      }),
    ]),
  },
  { ref: 'AssociatePersonasToEntitiesRequest' },
)

export type AssociatePersonasToEntitiesRequest = Static<
  typeof AssociatePersonasToEntitiesRequestSchema
>

export const DocumentIdSchema = Type.String({ ref: 'DocumentId', minLength: 1, maxLength: 2048 })

export type DocumentId = Static<typeof DocumentIdSchema>

export const ErrorCodeSchema = Type.Union(
  [Type.Literal('InternalError'), Type.Literal('InvalidRequest')],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const BatchDeleteDocumentResponseFailedDocumentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({
          description: "The identifier of the document that couldn't be removed from the index.",
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description: "The error code for why the document couldn't be removed from the index.",
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: "An explanation for why the document couldn't be removed from the index.",
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDeleteDocumentResponseFailedDocument',
    description:
      'Provides information about documents that could not be removed from an index by the <code>BatchDeleteDocument</code> API.',
  },
)

export type BatchDeleteDocumentResponseFailedDocument = Static<
  typeof BatchDeleteDocumentResponseFailedDocumentSchema
>

export const BatchDeleteDocumentResponseFailedDocumentsSchema = Type.Array(
  BatchDeleteDocumentResponseFailedDocumentSchema,
  { ref: 'BatchDeleteDocumentResponseFailedDocuments' },
)

export type BatchDeleteDocumentResponseFailedDocuments = Static<
  typeof BatchDeleteDocumentResponseFailedDocumentsSchema
>

export const BatchDeleteDocumentResponseSchema = Type.Object(
  {
    FailedDocuments: Type.Optional(
      Type.Intersect([
        BatchDeleteDocumentResponseFailedDocumentsSchema,
        Type.Any({
          description:
            "A list of documents that could not be removed from the index. Each entry contains an error message that indicates why the document couldn't be removed from the index.",
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteDocumentResponse' },
)

export type BatchDeleteDocumentResponse = Static<typeof BatchDeleteDocumentResponseSchema>

export const DocumentIdListSchema = Type.Array(DocumentIdSchema, {
  ref: 'DocumentIdList',
  minItems: 1,
  maxItems: 10,
})

export type DocumentIdList = Static<typeof DocumentIdListSchema>

export const DataSourceIdSchema = Type.String({
  ref: 'DataSourceId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type DataSourceId = Static<typeof DataSourceIdSchema>

export const DataSourceSyncJobIdSchema = Type.String({
  ref: 'DataSourceSyncJobId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type DataSourceSyncJobId = Static<typeof DataSourceSyncJobIdSchema>

export const DataSourceSyncJobMetricTargetSchema = Type.Object(
  {
    DataSourceId: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The ID of the data source that is running the sync job.' }),
    ]),
    DataSourceSyncJobId: Type.Optional(
      Type.Intersect([
        DataSourceSyncJobIdSchema,
        Type.Any({
          description:
            '<p>The ID of the sync job that is running on the data source.</p> <p>If the ID of a sync job is not provided and there is a sync job running, then the ID of this sync job is used and metrics are generated for this sync job.</p> <p>If the ID of a sync job is not provided and there is no sync job running, then no metrics are generated and documents are indexed/deleted at the index level without sync job metrics included.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceSyncJobMetricTarget',
    description: 'Maps a particular data source sync job to a particular data source.',
  },
)

export type DataSourceSyncJobMetricTarget = Static<typeof DataSourceSyncJobMetricTargetSchema>

export const BatchDeleteDocumentRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index that contains the documents to delete.',
      }),
    ]),
    DocumentIdList: Type.Intersect([
      DocumentIdListSchema,
      Type.Any({ description: 'One or more identifiers for documents to delete from the index.' }),
    ]),
    DataSourceSyncJobMetricTarget: Type.Optional(DataSourceSyncJobMetricTargetSchema),
  },
  { ref: 'BatchDeleteDocumentRequest' },
)

export type BatchDeleteDocumentRequest = Static<typeof BatchDeleteDocumentRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const FeaturedResultsSetIdSchema = Type.String({
  ref: 'FeaturedResultsSetId',
  pattern: '^[a-zA-Z-0-9]*',
  minLength: 36,
  maxLength: 36,
})

export type FeaturedResultsSetId = Static<typeof FeaturedResultsSetIdSchema>

export const BatchDeleteFeaturedResultsSetErrorSchema = Type.Object(
  {
    Id: Type.Intersect([
      FeaturedResultsSetIdSchema,
      Type.Any({
        description:
          "The identifier of the set of featured results that couldn't be removed from the index.",
      }),
    ]),
    ErrorCode: Type.Intersect([
      ErrorCodeSchema,
      Type.Any({
        description:
          "The error code for why the set of featured results couldn't be removed from the index.",
      }),
    ]),
    ErrorMessage: Type.Intersect([
      ErrorMessageSchema,
      Type.Any({
        description:
          "An explanation for why the set of featured results couldn't be removed from the index.",
      }),
    ]),
  },
  {
    ref: 'BatchDeleteFeaturedResultsSetError',
    description:
      'Provides information about a set of featured results that couldn\'t be removed from an index by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteFeaturedResultsSet.html">BatchDeleteFeaturedResultsSet</a> API.',
  },
)

export type BatchDeleteFeaturedResultsSetError = Static<
  typeof BatchDeleteFeaturedResultsSetErrorSchema
>

export const BatchDeleteFeaturedResultsSetErrorsSchema = Type.Array(
  BatchDeleteFeaturedResultsSetErrorSchema,
  { ref: 'BatchDeleteFeaturedResultsSetErrors' },
)

export type BatchDeleteFeaturedResultsSetErrors = Static<
  typeof BatchDeleteFeaturedResultsSetErrorsSchema
>

export const BatchDeleteFeaturedResultsSetResponseSchema = Type.Object(
  {
    Errors: Type.Intersect([
      BatchDeleteFeaturedResultsSetErrorsSchema,
      Type.Any({
        description:
          "The list of errors for the featured results set IDs, explaining why they couldn't be removed from the index.",
      }),
    ]),
  },
  { ref: 'BatchDeleteFeaturedResultsSetResponse' },
)

export type BatchDeleteFeaturedResultsSetResponse = Static<
  typeof BatchDeleteFeaturedResultsSetResponseSchema
>

export const FeaturedResultsSetIdListSchema = Type.Array(FeaturedResultsSetIdSchema, {
  ref: 'FeaturedResultsSetIdList',
  minItems: 1,
  maxItems: 50,
})

export type FeaturedResultsSetIdList = Static<typeof FeaturedResultsSetIdListSchema>

export const BatchDeleteFeaturedResultsSetRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used for featuring results.' }),
    ]),
    FeaturedResultsSetIds: Type.Intersect([
      FeaturedResultsSetIdListSchema,
      Type.Any({
        description: 'The identifiers of the featured results sets that you want to delete.',
      }),
    ]),
  },
  { ref: 'BatchDeleteFeaturedResultsSetRequest' },
)

export type BatchDeleteFeaturedResultsSetRequest = Static<
  typeof BatchDeleteFeaturedResultsSetRequestSchema
>

export const BatchGetDocumentStatusResponseErrorSchema = Type.Object(
  {
    DocumentId: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({
          description: 'The identifier of the document whose status could not be retrieved.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'Indicates the source of the error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'States that the API could not get the status of a document. This could be because the request is not valid or there is a system error.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetDocumentStatusResponseError',
    description: 'Provides a response when the status of a document could not be retrieved.',
  },
)

export type BatchGetDocumentStatusResponseError = Static<
  typeof BatchGetDocumentStatusResponseErrorSchema
>

export const BatchGetDocumentStatusResponseErrorsSchema = Type.Array(
  BatchGetDocumentStatusResponseErrorSchema,
  { ref: 'BatchGetDocumentStatusResponseErrors' },
)

export type BatchGetDocumentStatusResponseErrors = Static<
  typeof BatchGetDocumentStatusResponseErrorsSchema
>

export const DocumentStatusSchema = Type.Union(
  [
    Type.Literal('NOT_FOUND'),
    Type.Literal('PROCESSING'),
    Type.Literal('INDEXED'),
    Type.Literal('UPDATED'),
    Type.Literal('FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'DocumentStatus' },
)

export type DocumentStatus = Static<typeof DocumentStatusSchema>

export const StringSchema = Type.String({ ref: 'String', minLength: 1, maxLength: 2048 })

export type String = Static<typeof StringSchema>

export const StatusSchema = Type.Object(
  {
    DocumentId: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({ description: 'The identifier of the document.' }),
      ]),
    ),
    DocumentStatus: Type.Optional(
      Type.Intersect([
        DocumentStatusSchema,
        Type.Any({
          description:
            '<p>The current status of a document.</p> <p>If the document was submitted for deletion, the status is <code>NOT_FOUND</code> after the document is deleted.</p>',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the source of the error.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Provides detailed information about why the document couldn't be indexed. Use this information to correct the error before you resubmit the document for indexing.",
        }),
      ]),
    ),
  },
  {
    ref: 'Status',
    description: 'Provides information about the status of documents submitted for indexing.',
  },
)

export type Status = Static<typeof StatusSchema>

export const DocumentStatusListSchema = Type.Array(StatusSchema, { ref: 'DocumentStatusList' })

export type DocumentStatusList = Static<typeof DocumentStatusListSchema>

export const BatchGetDocumentStatusResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        BatchGetDocumentStatusResponseErrorsSchema,
        Type.Any({
          description:
            "A list of documents that Amazon Kendra couldn't get the status for. The list includes the ID of the document and the reason that the status couldn't be found.",
        }),
      ]),
    ),
    DocumentStatusList: Type.Optional(
      Type.Intersect([
        DocumentStatusListSchema,
        Type.Any({
          description:
            'The status of documents. The status indicates if the document is waiting to be indexed, is in the process of indexing, has completed indexing, or failed indexing. If a document failed indexing, the status provides the reason why.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetDocumentStatusResponse' },
)

export type BatchGetDocumentStatusResponse = Static<typeof BatchGetDocumentStatusResponseSchema>

export const DocumentAttributeKeySchema = Type.String({
  ref: 'DocumentAttributeKey',
  pattern: '[a-zA-Z0-9_][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 200,
})

export type DocumentAttributeKey = Static<typeof DocumentAttributeKeySchema>

export const DocumentAttributeStringValueSchema = Type.String({
  ref: 'DocumentAttributeStringValue',
  minLength: 1,
  maxLength: 2048,
})

export type DocumentAttributeStringValue = Static<typeof DocumentAttributeStringValueSchema>

export const DocumentAttributeStringListValueSchema = Type.Array(StringSchema, {
  ref: 'DocumentAttributeStringListValue',
})

export type DocumentAttributeStringListValue = Static<typeof DocumentAttributeStringListValueSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DocumentAttributeValueSchema = Type.Object(
  {
    StringValue: Type.Optional(
      Type.Intersect([
        DocumentAttributeStringValueSchema,
        Type.Any({ description: 'A string, such as "department".' }),
      ]),
    ),
    StringListValue: Type.Optional(
      Type.Intersect([
        DocumentAttributeStringListValueSchema,
        Type.Any({
          description: 'A list of strings. The default maximum length or number of strings is 10.',
        }),
      ]),
    ),
    LongValue: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'A long integer value.' })]),
    ),
    DateValue: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>A date expressed as an ISO 8601 string.</p> <p>It is important for the time zone to be included in the ISO 8601 date-time format. For example, 2012-03-25T12:30:10+01:00 is the ISO 8601 date-time format for March 25th 2012 at 12:30PM (plus 10 seconds) in Central European Time.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentAttributeValue',
    description:
      'The value of a document attribute. You can only provide one value for a document attribute.',
  },
)

export type DocumentAttributeValue = Static<typeof DocumentAttributeValueSchema>

export const DocumentAttributeSchema = Type.Object(
  {
    Key: Type.Intersect([
      DocumentAttributeKeySchema,
      Type.Any({ description: 'The identifier for the attribute.' }),
    ]),
    Value: Type.Intersect([
      DocumentAttributeValueSchema,
      Type.Any({ description: 'The value of the attribute.' }),
    ]),
  },
  {
    ref: 'DocumentAttribute',
    description:
      'A document attribute or metadata field. To create custom document attributes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-attributes.html">Custom attributes</a>.',
  },
)

export type DocumentAttribute = Static<typeof DocumentAttributeSchema>

export const DocumentAttributeListSchema = Type.Array(DocumentAttributeSchema, {
  ref: 'DocumentAttributeList',
})

export type DocumentAttributeList = Static<typeof DocumentAttributeListSchema>

export const DocumentInfoSchema = Type.Object(
  {
    DocumentId: Type.Intersect([
      DocumentIdSchema,
      Type.Any({ description: 'The identifier of the document.' }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        DocumentAttributeListSchema,
        Type.Any({
          description:
            '<p>Attributes that identify a specific version of a document to check.</p> <p>The only valid attributes are:</p> <ul> <li> <p>version</p> </li> <li> <p>datasourceId</p> </li> <li> <p>jobExecutionId</p> </li> </ul> <p>The attributes follow these rules:</p> <ul> <li> <p> <code>dataSourceId</code> and <code>jobExecutionId</code> must be used together.</p> </li> <li> <p> <code>version</code> is ignored if <code>dataSourceId</code> and <code>jobExecutionId</code> are not provided.</p> </li> <li> <p>If <code>dataSourceId</code> and <code>jobExecutionId</code> are provided, but <code>version</code> is not, the version defaults to "0".</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentInfo',
    description: 'Identifies a document for which to retrieve status information',
  },
)

export type DocumentInfo = Static<typeof DocumentInfoSchema>

export const DocumentInfoListSchema = Type.Array(DocumentInfoSchema, {
  ref: 'DocumentInfoList',
  minItems: 1,
  maxItems: 10,
})

export type DocumentInfoList = Static<typeof DocumentInfoListSchema>

export const BatchGetDocumentStatusRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index to add documents to. The index ID is returned by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CreateIndex.html">CreateIndex </a> API.',
      }),
    ]),
    DocumentInfoList: Type.Intersect([
      DocumentInfoListSchema,
      Type.Any({
        description:
          'A list of <code>DocumentInfo</code> objects that identify the documents for which to get the status. You identify the documents by their document ID and optional attributes.',
      }),
    ]),
  },
  { ref: 'BatchGetDocumentStatusRequest' },
)

export type BatchGetDocumentStatusRequest = Static<typeof BatchGetDocumentStatusRequestSchema>

export const BatchPutDocumentResponseFailedDocumentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({ description: 'The identifier of the document.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description: 'The type of error that caused the document to fail to be indexed.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'A description of the reason why the document could not be indexed.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchPutDocumentResponseFailedDocument',
    description: 'Provides information about a document that could not be indexed.',
  },
)

export type BatchPutDocumentResponseFailedDocument = Static<
  typeof BatchPutDocumentResponseFailedDocumentSchema
>

export const BatchPutDocumentResponseFailedDocumentsSchema = Type.Array(
  BatchPutDocumentResponseFailedDocumentSchema,
  { ref: 'BatchPutDocumentResponseFailedDocuments' },
)

export type BatchPutDocumentResponseFailedDocuments = Static<
  typeof BatchPutDocumentResponseFailedDocumentsSchema
>

export const BatchPutDocumentResponseSchema = Type.Object(
  {
    FailedDocuments: Type.Optional(
      Type.Intersect([
        BatchPutDocumentResponseFailedDocumentsSchema,
        Type.Any({
          description:
            '<p>A list of documents that were not added to the index because the document failed a validation check. Each document contains an error message that indicates why the document couldn\'t be added to the index.</p> <p>If there was an error adding a document to an index the error is reported in your Amazon Web Services CloudWatch log. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/cloudwatch-logs.html">Monitoring Amazon Kendra with Amazon CloudWatch Logs</a> </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchPutDocumentResponse' },
)

export type BatchPutDocumentResponse = Static<typeof BatchPutDocumentResponseSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 0,
  maxLength: 1284,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const TitleSchema = Type.String({ ref: 'Title' })

export type Title = Static<typeof TitleSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({ ref: 'S3ObjectKey', minLength: 1, maxLength: 1024 })

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const S3PathSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket that contains the file.' }),
    ]),
    Key: Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'The name of the file.' })]),
  },
  {
    ref: 'S3Path',
    description: 'Information required to find a specific file in an Amazon S3 bucket.',
  },
)

export type S3Path = Static<typeof S3PathSchema>

export const PrincipalNameSchema = Type.String({
  ref: 'PrincipalName',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 200,
})

export type PrincipalName = Static<typeof PrincipalNameSchema>

export const PrincipalTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')], {
  ref: 'PrincipalType',
})

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const ReadAccessTypeSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
  ref: 'ReadAccessType',
})

export type ReadAccessType = Static<typeof ReadAccessTypeSchema>

export const PrincipalSchema = Type.Object(
  {
    Name: Type.Intersect([
      PrincipalNameSchema,
      Type.Any({ description: 'The name of the user or group.' }),
    ]),
    Type: Type.Intersect([
      PrincipalTypeSchema,
      Type.Any({ description: 'The type of principal.' }),
    ]),
    Access: Type.Intersect([
      ReadAccessTypeSchema,
      Type.Any({ description: 'Whether to allow or deny document access to the principal.' }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            'The identifier of the data source the principal should access documents from.',
        }),
      ]),
    ),
  },
  {
    ref: 'Principal',
    description:
      'Provides user and group information for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a>.',
  },
)

export type Principal = Static<typeof PrincipalSchema>

export const PrincipalListSchema = Type.Array(PrincipalSchema, { ref: 'PrincipalList' })

export type PrincipalList = Static<typeof PrincipalListSchema>

export const HierarchicalPrincipalSchema = Type.Object(
  {
    PrincipalList: Type.Intersect([
      PrincipalListSchema,
      Type.Any({
        description:
          'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
      }),
    ]),
  },
  {
    ref: 'HierarchicalPrincipal',
    description:
      ' Information to define the hierarchy for which documents users should have access to. ',
  },
)

export type HierarchicalPrincipal = Static<typeof HierarchicalPrincipalSchema>

export const HierarchicalPrincipalListSchema = Type.Array(HierarchicalPrincipalSchema, {
  ref: 'HierarchicalPrincipalList',
  minItems: 1,
  maxItems: 30,
  description:
    'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
})

export type HierarchicalPrincipalList = Static<typeof HierarchicalPrincipalListSchema>

export const ContentTypeSchema = Type.Union(
  [
    Type.Literal('PDF'),
    Type.Literal('HTML'),
    Type.Literal('MS_WORD'),
    Type.Literal('PLAIN_TEXT'),
    Type.Literal('PPT'),
    Type.Literal('RTF'),
    Type.Literal('XML'),
    Type.Literal('XSLT'),
    Type.Literal('MS_EXCEL'),
    Type.Literal('CSV'),
    Type.Literal('JSON'),
    Type.Literal('MD'),
  ],
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const AccessControlConfigurationIdSchema = Type.String({
  ref: 'AccessControlConfigurationId',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 36,
})

export type AccessControlConfigurationId = Static<typeof AccessControlConfigurationIdSchema>

export const DocumentSchema = Type.Object(
  {
    Id: Type.Intersect([
      DocumentIdSchema,
      Type.Any({
        description:
          '<p>A identifier of the document in the index.</p> <p>Note, each document ID must be unique per index. You cannot create a data source to index your documents with their unique IDs and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa. You can delete a data source and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa.</p>',
      }),
    ]),
    Title: Type.Optional(
      Type.Intersect([TitleSchema, Type.Any({ description: 'The title of the document.' })]),
    ),
    Blob: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            "<p>The contents of the document. </p> <p>Documents passed to the <code>Blob</code> parameter must be base64 encoded. Your code might not need to encode the document file bytes if you're using an Amazon Web Services SDK to call Amazon Kendra APIs. If you are calling the Amazon Kendra endpoint directly using REST, you must base64 encode the contents before sending.</p>",
        }),
      ]),
    ),
    S3Path: Type.Optional(S3PathSchema),
    Attributes: Type.Optional(
      Type.Intersect([
        DocumentAttributeListSchema,
        Type.Any({
          description:
            "<p>Custom attributes to apply to the document. Use the custom attributes to provide additional information for searching, to provide facets for refining searches, and to provide additional information in the query response.</p> <p>For example, 'DataSourceId' and 'DataSourceSyncJobId' are custom attributes that provide information on the synchronization of documents running on a data source. Note, 'DataSourceSyncJobId' could be an optional custom attribute as Amazon Kendra will use the ID of a running sync job.</p>",
        }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description:
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
      ]),
    ),
    HierarchicalAccessControlList: Type.Optional(
      Type.Intersect([
        HierarchicalPrincipalListSchema,
        Type.Any({
          description:
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({ description: 'The file type of the document in the <code>Blob</code> field.' }),
      ]),
    ),
    AccessControlConfigurationId: Type.Optional(
      Type.Intersect([
        AccessControlConfigurationIdSchema,
        Type.Any({
          description:
            'The identifier of the access control configuration that you want to apply to the document.',
        }),
      ]),
    ),
  },
  { ref: 'Document', description: 'A document in an index.' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentListSchema = Type.Array(DocumentSchema, {
  ref: 'DocumentList',
  minItems: 1,
  maxItems: 10,
})

export type DocumentList = Static<typeof DocumentListSchema>

export const ConditionOperatorSchema = Type.Union(
  [
    Type.Literal('GreaterThan'),
    Type.Literal('GreaterThanOrEquals'),
    Type.Literal('LessThan'),
    Type.Literal('LessThanOrEquals'),
    Type.Literal('Equals'),
    Type.Literal('NotEquals'),
    Type.Literal('Contains'),
    Type.Literal('NotContains'),
    Type.Literal('Exists'),
    Type.Literal('NotExists'),
    Type.Literal('BeginsWith'),
  ],
  { ref: 'ConditionOperator' },
)

export type ConditionOperator = Static<typeof ConditionOperatorSchema>

export const DocumentAttributeConditionSchema = Type.Object(
  {
    ConditionDocumentAttributeKey: Type.Intersect([
      DocumentAttributeKeySchema,
      Type.Any({
        description:
          "<p>The identifier of the document attribute used for the condition.</p> <p>For example, 'Source_URI' could be an identifier for the attribute or metadata field that contains source URIs associated with the documents.</p> <p>Amazon Kendra currently does not support <code>_document_body</code> as an attribute key used for the condition.</p>",
      }),
    ]),
    Operator: Type.Intersect([
      ConditionOperatorSchema,
      Type.Any({
        description:
          "<p>The condition operator.</p> <p>For example, you can use 'Contains' to partially match a string.</p>",
      }),
    ]),
    ConditionOnValue: Type.Optional(
      Type.Intersect([
        DocumentAttributeValueSchema,
        Type.Any({
          description:
            "<p>The value used by the operator.</p> <p>For example, you can specify the value 'financial' for strings in the 'Source_URI' field that partially match or contain this value.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentAttributeCondition',
    description:
      "<p>The condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra. You use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeTarget.html\">DocumentAttributeTarget to apply the condition</a>.</p> <p>For example, you can create the 'Department' target field and have it prefill department names associated with the documents based on information in the 'Source_URI' field. Set the condition that if the 'Source_URI' field contains 'financial' in its URI value, then prefill the target field 'Department' with the target value 'Finance' for the document.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p>",
  },
)

export type DocumentAttributeCondition = Static<typeof DocumentAttributeConditionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DocumentAttributeTargetSchema = Type.Object(
  {
    TargetDocumentAttributeKey: Type.Optional(
      Type.Intersect([
        DocumentAttributeKeySchema,
        Type.Any({
          description:
            "<p>The identifier of the target document attribute or metadata field.</p> <p>For example, 'Department' could be an identifier for the target attribute or metadata field that includes the department names associated with the documents.</p>",
        }),
      ]),
    ),
    TargetDocumentAttributeValueDeletion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to delete the existing target value for your specified target attribute key. You cannot create a target value and set this to <code>TRUE</code>. To create a target value (<code>TargetDocumentAttributeValue</code>), set this to <code>FALSE</code>.',
        }),
      ]),
    ),
    TargetDocumentAttributeValue: Type.Optional(
      Type.Intersect([
        DocumentAttributeValueSchema,
        Type.Any({
          description:
            "<p>The target value you want to create for the target attribute.</p> <p>For example, 'Finance' could be the target value for the target attribute key 'Department'.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentAttributeTarget',
    description:
      "<p>The target document attribute or metadata field you want to alter when ingesting documents into Amazon Kendra.</p> <p>For example, you can delete customer identification numbers associated with the documents, stored in the document metadata field called 'Customer_ID'. You set the target key as 'Customer_ID' and the deletion flag to <code>TRUE</code>. This removes all customer ID values in the field 'Customer_ID'. This would scrub personally identifiable information from each document's metadata.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p> <p>You can also use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeCondition.html\">DocumentAttributeCondition</a>.</p>",
  },
)

export type DocumentAttributeTarget = Static<typeof DocumentAttributeTargetSchema>

export const InlineCustomDocumentEnrichmentConfigurationSchema = Type.Object(
  {
    Condition: Type.Optional(
      Type.Intersect([
        DocumentAttributeConditionSchema,
        Type.Any({
          description:
            'Configuration of the condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        DocumentAttributeTargetSchema,
        Type.Any({
          description:
            'Configuration of the target document attribute or metadata field when ingesting documents into Amazon Kendra. You can also include a value.',
        }),
      ]),
    ),
    DocumentContentDeletion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to delete content if the condition used for the target attribute is met.',
        }),
      ]),
    ),
  },
  {
    ref: 'InlineCustomDocumentEnrichmentConfiguration',
    description:
      '<p>Provides the configuration information for applying basic logic to alter document metadata and content when ingesting documents into Amazon Kendra. To apply advanced logic, to go beyond what you can do with basic logic, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_HookConfiguration.html">HookConfiguration</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export type InlineCustomDocumentEnrichmentConfiguration = Static<
  typeof InlineCustomDocumentEnrichmentConfigurationSchema
>

export const InlineCustomDocumentEnrichmentConfigurationListSchema = Type.Array(
  InlineCustomDocumentEnrichmentConfigurationSchema,
  { ref: 'InlineCustomDocumentEnrichmentConfigurationList', minItems: 0, maxItems: 100 },
)

export type InlineCustomDocumentEnrichmentConfigurationList = Static<
  typeof InlineCustomDocumentEnrichmentConfigurationListSchema
>

export const LambdaArnSchema = Type.String({
  ref: 'LambdaArn',
  pattern:
    '/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/',
  minLength: 1,
  maxLength: 2048,
})

export type LambdaArn = Static<typeof LambdaArnSchema>

export const HookConfigurationSchema = Type.Object(
  {
    InvocationCondition: Type.Optional(
      Type.Intersect([
        DocumentAttributeConditionSchema,
        Type.Any({
          description:
            '<p>The condition used for when a Lambda function should be invoked.</p> <p>For example, you can specify a condition that if there are empty date-time values, then Amazon Kendra should invoke a function that inserts the current date-time.</p>',
        }),
      ]),
    ),
    LambdaArn: Type.Intersect([
      LambdaArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a role with permission to run a Lambda function during ingestion. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
      }),
    ]),
    S3Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description:
          'Stores the original, raw documents or the structured, parsed documents before and after altering them. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#cde-data-contracts-lambda">Data contracts for Lambda functions</a>.',
      }),
    ]),
  },
  {
    ref: 'HookConfiguration',
    description:
      '<p>Provides the configuration information for invoking a Lambda function in Lambda to alter document metadata and content when ingesting documents into Amazon Kendra. You can configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PreExtractionHookConfiguration</a> if you want to apply advanced alterations on the original or raw documents. If you want to apply advanced alterations on the Amazon Kendra structured documents, you must configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PostExtractionHookConfiguration</a>. You can only invoke one Lambda function. However, this function can invoke other functions it requires.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export type HookConfiguration = Static<typeof HookConfigurationSchema>

export const CustomDocumentEnrichmentConfigurationSchema = Type.Object(
  {
    InlineConfigurations: Type.Optional(
      Type.Intersect([
        InlineCustomDocumentEnrichmentConfigurationListSchema,
        Type.Any({
          description:
            'Configuration information to alter document attributes or metadata fields and content when ingesting documents into Amazon Kendra.',
        }),
      ]),
    ),
    PreExtractionHookConfiguration: Type.Optional(
      Type.Intersect([
        HookConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for invoking a Lambda function in Lambda on the original or raw documents before extracting their metadata and text. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
        }),
      ]),
    ),
    PostExtractionHookConfiguration: Type.Optional(
      Type.Intersect([
        HookConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for invoking a Lambda function in Lambda on the structured documents with their metadata and text extracted. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to run <code>PreExtractionHookConfiguration</code> and <code>PostExtractionHookConfiguration</code> for altering document metadata and content during the document ingestion process. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomDocumentEnrichmentConfiguration',
    description:
      '<p>Provides the configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  },
)

export type CustomDocumentEnrichmentConfiguration = Static<
  typeof CustomDocumentEnrichmentConfigurationSchema
>

export const BatchPutDocumentRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index to add the documents to. You need to create the index first using the <code>CreateIndex</code> API.',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        }),
      ]),
    ),
    Documents: Type.Intersect([
      DocumentListSchema,
      Type.Any({
        description:
          '<p>One or more documents to add to the index.</p> <p>Documents have the following file size limits.</p> <ul> <li> <p>50 MB total size for any file</p> </li> <li> <p>5 MB extracted text for any file</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
      }),
    ]),
    CustomDocumentEnrichmentConfiguration: Type.Optional(
      Type.Intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information for altering your document metadata and content during the document ingestion process when you use the <code>BatchPutDocument</code> API.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchPutDocumentRequest' },
)

export type BatchPutDocumentRequest = Static<typeof BatchPutDocumentRequestSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ClearQuerySuggestionsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index you want to clear query suggestions from.',
      }),
    ]),
  },
  { ref: 'ClearQuerySuggestionsRequest' },
)

export type ClearQuerySuggestionsRequest = Static<typeof ClearQuerySuggestionsRequestSchema>

export const CreateAccessControlConfigurationResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      AccessControlConfigurationIdSchema,
      Type.Any({
        description:
          'The identifier of the access control configuration for your documents in an index.',
      }),
    ]),
  },
  { ref: 'CreateAccessControlConfigurationResponse' },
)

export type CreateAccessControlConfigurationResponse = Static<
  typeof CreateAccessControlConfigurationResponseSchema
>

export const AccessControlConfigurationNameSchema = Type.String({
  ref: 'AccessControlConfigurationName',
  pattern: '[\\S\\s]*',
  minLength: 1,
  maxLength: 200,
})

export type AccessControlConfigurationName = Static<typeof AccessControlConfigurationNameSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^\\P{C}*$',
  minLength: 0,
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const ClientTokenNameSchema = Type.String({
  ref: 'ClientTokenName',
  minLength: 1,
  maxLength: 100,
})

export type ClientTokenName = Static<typeof ClientTokenNameSchema>

export const CreateAccessControlConfigurationRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index to create an access control configuration for your documents.',
      }),
    ]),
    Name: Type.Intersect([
      AccessControlConfigurationNameSchema,
      Type.Any({ description: 'A name for the access control configuration.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the access control configuration.' }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description:
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
      ]),
    ),
    HierarchicalAccessControlList: Type.Optional(
      Type.Intersect([
        HierarchicalPrincipalListSchema,
        Type.Any({
          description:
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create an access control configuration. Multiple calls to the <code>CreateAccessControlConfiguration</code> API with the same client token will create only one access control configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessControlConfigurationRequest' },
)

export type CreateAccessControlConfigurationRequest = Static<
  typeof CreateAccessControlConfigurationRequestSchema
>

export const CreateDataSourceResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector.' }),
    ]),
  },
  { ref: 'CreateDataSourceResponse' },
)

export type CreateDataSourceResponse = Static<typeof CreateDataSourceResponseSchema>

export const DataSourceNameSchema = Type.String({
  ref: 'DataSourceName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export type DataSourceName = Static<typeof DataSourceNameSchema>

export const DataSourceTypeSchema = Type.Union(
  [
    Type.Literal('S3'),
    Type.Literal('SHAREPOINT'),
    Type.Literal('DATABASE'),
    Type.Literal('SALESFORCE'),
    Type.Literal('ONEDRIVE'),
    Type.Literal('SERVICENOW'),
    Type.Literal('CUSTOM'),
    Type.Literal('CONFLUENCE'),
    Type.Literal('GOOGLEDRIVE'),
    Type.Literal('WEBCRAWLER'),
    Type.Literal('WORKDOCS'),
    Type.Literal('FSX'),
    Type.Literal('SLACK'),
    Type.Literal('BOX'),
    Type.Literal('QUIP'),
    Type.Literal('JIRA'),
    Type.Literal('GITHUB'),
    Type.Literal('ALFRESCO'),
    Type.Literal('TEMPLATE'),
  ],
  { ref: 'DataSourceType' },
)

export type DataSourceType = Static<typeof DataSourceTypeSchema>

export const DataSourceInclusionsExclusionsStringsMemberSchema = Type.String({
  ref: 'DataSourceInclusionsExclusionsStringsMember',
  minLength: 1,
  maxLength: 150,
})

export type DataSourceInclusionsExclusionsStringsMember = Static<
  typeof DataSourceInclusionsExclusionsStringsMemberSchema
>

export const DataSourceInclusionsExclusionsStringsSchema = Type.Array(
  DataSourceInclusionsExclusionsStringsMemberSchema,
  { ref: 'DataSourceInclusionsExclusionsStrings', minItems: 0, maxItems: 100 },
)

export type DataSourceInclusionsExclusionsStrings = Static<
  typeof DataSourceInclusionsExclusionsStringsSchema
>

export const DocumentsMetadataConfigurationSchema = Type.Object(
  {
    S3Prefix: Type.Optional(
      Type.Intersect([
        S3ObjectKeySchema,
        Type.Any({
          description:
            'A prefix used to filter metadata configuration files in the Amazon Web Services S3 bucket. The S3 bucket might contain multiple metadata files. Use <code>S3Prefix</code> to include only the desired metadata files.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentsMetadataConfiguration',
    description:
      'Document metadata files that contain information such as the document access control information, source URI, document author, and custom attributes. Each metadata file contains metadata about a single document.',
  },
)

export type DocumentsMetadataConfiguration = Static<typeof DocumentsMetadataConfigurationSchema>

export const AccessControlListConfigurationSchema = Type.Object(
  {
    KeyPath: Type.Optional(
      Type.Intersect([
        S3ObjectKeySchema,
        Type.Any({ description: 'Path to the Amazon S3 bucket that contains the ACL files.' }),
      ]),
    ),
  },
  {
    ref: 'AccessControlListConfiguration',
    description:
      'Access Control List files for the documents in a data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
  },
)

export type AccessControlListConfiguration = Static<typeof AccessControlListConfigurationSchema>

export const S3DataSourceConfigurationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the bucket that contains the documents.' }),
    ]),
    InclusionPrefixes: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            'A list of S3 prefixes for the documents that should be included in the index.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of glob patterns for documents that should be indexed. If a document that matches an inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.txt</i> will include all text files in a directory (files with the extension .txt).</p> </li> <li> <p> <i>**/*.txt</i> will include all text files in a directory and its subdirectories.</p> </li> <li> <p> <i>*tax*</i> will include all files in a directory that contain 'tax' in the file name, such as 'tax', 'taxes', 'income_tax'.</p> </li> </ul>",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of glob patterns for documents that should not be indexed. If a document that matches an inclusion prefix or inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.png , *.jpg</i> will exclude all PNG and JPEG image files in a directory (files with the extensions .png and .jpg).</p> </li> <li> <p> <i>*internal*</i> will exclude all files in a directory that contain 'internal' in the file name, such as 'internal', 'internal_only', 'company_internal'.</p> </li> <li> <p> <i>**/*internal*</i> will exclude all internal-related files in a directory and its subdirectories.</p> </li> </ul>",
        }),
      ]),
    ),
    DocumentsMetadataConfiguration: Type.Optional(DocumentsMetadataConfigurationSchema),
    AccessControlListConfiguration: Type.Optional(
      Type.Intersect([
        AccessControlListConfigurationSchema,
        Type.Any({
          description:
            'Provides the path to the S3 bucket that contains the user context filtering files for the data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DataSourceConfiguration',
    description: 'Provides the configuration information to connect to an Amazon S3 bucket.',
  },
)

export type S3DataSourceConfiguration = Static<typeof S3DataSourceConfigurationSchema>

export const SharePointVersionSchema = Type.Union(
  [
    Type.Literal('SHAREPOINT_2013'),
    Type.Literal('SHAREPOINT_2016'),
    Type.Literal('SHAREPOINT_ONLINE'),
    Type.Literal('SHAREPOINT_2019'),
  ],
  { ref: 'SharePointVersion' },
)

export type SharePointVersion = Static<typeof SharePointVersionSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  pattern: '^(https?|ftp|file):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export type Url = Static<typeof UrlSchema>

export const SharePointUrlListSchema = Type.Array(UrlSchema, {
  ref: 'SharePointUrlList',
  minItems: 1,
  maxItems: 100,
})

export type SharePointUrlList = Static<typeof SharePointUrlListSchema>

export const SecretArnSchema = Type.String({
  ref: 'SecretArn',
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1284,
})

export type SecretArn = Static<typeof SecretArnSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '[\\-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 200,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdListSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetIdList',
  minItems: 1,
  maxItems: 6,
})

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const VpcSecurityGroupIdSchema = Type.String({
  ref: 'VpcSecurityGroupId',
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 200,
})

export type VpcSecurityGroupId = Static<typeof VpcSecurityGroupIdSchema>

export const SecurityGroupIdListSchema = Type.Array(VpcSecurityGroupIdSchema, {
  ref: 'SecurityGroupIdList',
  minItems: 1,
  maxItems: 10,
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const DataSourceVpcConfigurationSchema = Type.Object(
  {
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({
        description:
          'A list of identifiers for subnets within your Amazon VPC. The subnets should be able to connect to each other in the VPC, and they should have outgoing access to the Internet through a NAT device.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({
        description:
          'A list of identifiers of security groups within your Amazon VPC. The security groups should enable Amazon Kendra to connect to the data source.',
      }),
    ]),
  },
  {
    ref: 'DataSourceVpcConfiguration',
    description: 'Provides the configuration information to connect to an Amazon VPC.',
  },
)

export type DataSourceVpcConfiguration = Static<typeof DataSourceVpcConfigurationSchema>

export const DataSourceFieldNameSchema = Type.String({
  ref: 'DataSourceFieldName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_.]*$',
  minLength: 1,
  maxLength: 100,
})

export type DataSourceFieldName = Static<typeof DataSourceFieldNameSchema>

export const DataSourceDateFieldFormatSchema = Type.String({
  ref: 'DataSourceDateFieldFormat',
  pattern: '^(?!\\s).*(?<!\\s)$',
  minLength: 4,
  maxLength: 40,
})

export type DataSourceDateFieldFormat = Static<typeof DataSourceDateFieldFormatSchema>

export const IndexFieldNameSchema = Type.String({
  ref: 'IndexFieldName',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 30,
})

export type IndexFieldName = Static<typeof IndexFieldNameSchema>

export const DataSourceToIndexFieldMappingSchema = Type.Object(
  {
    DataSourceFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({ description: 'The name of the column or attribute in the data source.' }),
    ]),
    DateFieldFormat: Type.Optional(
      Type.Intersect([
        DataSourceDateFieldFormatSchema,
        Type.Any({ description: 'The type of data stored in the column or attribute.' }),
      ]),
    ),
    IndexFieldName: Type.Intersect([
      IndexFieldNameSchema,
      Type.Any({ description: 'The name of the field in the index.' }),
    ]),
  },
  {
    ref: 'DataSourceToIndexFieldMapping',
    description:
      'Maps a column or attribute in the data source to an index field. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
  },
)

export type DataSourceToIndexFieldMapping = Static<typeof DataSourceToIndexFieldMappingSchema>

export const DataSourceToIndexFieldMappingListSchema = Type.Array(
  DataSourceToIndexFieldMappingSchema,
  { ref: 'DataSourceToIndexFieldMappingList', minItems: 1, maxItems: 100 },
)

export type DataSourceToIndexFieldMappingList = Static<
  typeof DataSourceToIndexFieldMappingListSchema
>

export const SharePointOnlineAuthenticationTypeSchema = Type.Union(
  [Type.Literal('HTTP_BASIC'), Type.Literal('OAUTH2')],
  { ref: 'SharePointOnlineAuthenticationType' },
)

export type SharePointOnlineAuthenticationType = Static<
  typeof SharePointOnlineAuthenticationTypeSchema
>

export const HostSchema = Type.String({
  ref: 'Host',
  pattern: '([^\\s]*)',
  minLength: 1,
  maxLength: 253,
})

export type Host = Static<typeof HostSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const ProxyConfigurationSchema = Type.Object(
  {
    Host: Type.Intersect([
      HostSchema,
      Type.Any({
        description:
          '<p>The name of the website host you want to connect to via a web proxy server.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
      }),
    ]),
    Port: Type.Intersect([
      PortSchema,
      Type.Any({
        description:
          '<p>The port number of the website host you want to connect to via a web proxy server. </p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
      }),
    ]),
    Credentials: Type.Optional(
      Type.Intersect([
        SecretArnSchema,
        Type.Any({
          description:
            '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>The credentials are optional. You use a secret if web proxy credentials are required to connect to a website host. Amazon Kendra currently support basic authentication to connect to a web proxy server. The secret stores your credentials.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ProxyConfiguration',
    description:
      'Provides the configuration information for a web proxy to connect to website hosts.',
  },
)

export type ProxyConfiguration = Static<typeof ProxyConfigurationSchema>

export const SharePointConfigurationSchema = Type.Object(
  {
    SharePointVersion: Type.Intersect([
      SharePointVersionSchema,
      Type.Any({ description: 'The version of Microsoft SharePoint that you use.' }),
    ]),
    Urls: Type.Intersect([
      SharePointUrlListSchema,
      Type.Any({
        description: 'The Microsoft SharePoint site URLs for the documents you want to index.',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the SharePoint instance. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-sharepoint.html">Microsoft SharePoint</a>.',
      }),
    ]),
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index document attachments.' }),
      ]),
    ),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the SharePoint change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in SharePoint.",
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to include certain documents in your SharePoint. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to exclude certain documents in your SharePoint. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Microsoft SharePoint. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map SharePoint data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to SharePoint fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The SharePoint data source field names must exist in your SharePoint custom metadata.',
        }),
      ]),
    ),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The Microsoft SharePoint attribute field that contains the title of the document.',
        }),
      ]),
    ),
    DisableLocalGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to disable local groups information.' }),
      ]),
    ),
    SslCertificateS3Path: Type.Optional(
      Type.Intersect([
        S3PathSchema,
        Type.Any({
          description:
            '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to SharePoint Server if you require a secure SSL connection.</p> <p>You can generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        SharePointOnlineAuthenticationTypeSchema,
        Type.Any({
          description:
            'Whether you want to connect to SharePoint Online using basic authentication of user name and password, or OAuth authentication of user name, password, client ID, and client secret, or AD App-only authentication of client secret.',
        }),
      ]),
    ),
    ProxyConfiguration: Type.Optional(
      Type.Intersect([
        ProxyConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information to connect to your Microsoft SharePoint site URLs via instance via a web proxy. You can use this option for SharePoint Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SharePointConfiguration',
    description:
      'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
  },
)

export type SharePointConfiguration = Static<typeof SharePointConfigurationSchema>

export const DatabaseEngineTypeSchema = Type.Union(
  [
    Type.Literal('RDS_AURORA_MYSQL'),
    Type.Literal('RDS_AURORA_POSTGRESQL'),
    Type.Literal('RDS_MYSQL'),
    Type.Literal('RDS_POSTGRESQL'),
  ],
  { ref: 'DatabaseEngineType' },
)

export type DatabaseEngineType = Static<typeof DatabaseEngineTypeSchema>

export const DatabaseHostSchema = Type.String({ ref: 'DatabaseHost', minLength: 1, maxLength: 253 })

export type DatabaseHost = Static<typeof DatabaseHostSchema>

export const DatabasePortSchema = Type.Integer({ ref: 'DatabasePort', minimum: 1, maximum: 65535 })

export type DatabasePort = Static<typeof DatabasePortSchema>

export const DatabaseNameSchema = Type.String({
  ref: 'DatabaseName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export type DatabaseName = Static<typeof DatabaseNameSchema>

export const TableNameSchema = Type.String({
  ref: 'TableName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export type TableName = Static<typeof TableNameSchema>

export const ConnectionConfigurationSchema = Type.Object(
  {
    DatabaseHost: Type.Intersect([
      DatabaseHostSchema,
      Type.Any({
        description:
          'The name of the host for the database. Can be either a string (host.subdomain.domain.tld) or an IPv4 or IPv6 address.',
      }),
    ]),
    DatabasePort: Type.Intersect([
      DatabasePortSchema,
      Type.Any({ description: 'The port that the database uses for connections.' }),
    ]),
    DatabaseName: Type.Intersect([
      DatabaseNameSchema,
      Type.Any({ description: 'The name of the database containing the document data.' }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the table that contains the document data.' }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of credentials stored in Secrets Manager. The credentials should be a user/password pair. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-database.html">Using a Database Data Source</a>. For more information about Secrets Manager, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"> What Is Secrets Manager</a> in the <i> Secrets Manager </i> user guide.',
      }),
    ]),
  },
  {
    ref: 'ConnectionConfiguration',
    description: "Provides the configuration information that's required to connect to a database.",
  },
)

export type ConnectionConfiguration = Static<typeof ConnectionConfigurationSchema>

export const ColumnNameSchema = Type.String({
  ref: 'ColumnName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export type ColumnName = Static<typeof ColumnNameSchema>

export const ChangeDetectingColumnsSchema = Type.Array(ColumnNameSchema, {
  ref: 'ChangeDetectingColumns',
  minItems: 1,
  maxItems: 5,
})

export type ChangeDetectingColumns = Static<typeof ChangeDetectingColumnsSchema>

export const ColumnConfigurationSchema = Type.Object(
  {
    DocumentIdColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: "The column that provides the document's identifier." }),
    ]),
    DocumentDataColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The column that contains the contents of the document.' }),
    ]),
    DocumentTitleColumnName: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'The column that contains the title of the document.' }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'An array of objects that map database column names to the corresponding fields in an index. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
        }),
      ]),
    ),
    ChangeDetectingColumns: Type.Intersect([
      ChangeDetectingColumnsSchema,
      Type.Any({
        description:
          'One to five columns that indicate when a document in the database has changed.',
      }),
    ]),
  },
  {
    ref: 'ColumnConfiguration',
    description:
      'Provides information about how Amazon Kendra should use the columns of a database in an index.',
  },
)

export type ColumnConfiguration = Static<typeof ColumnConfigurationSchema>

export const AclConfigurationSchema = Type.Object(
  {
    AllowedGroupsColumnName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({
        description:
          'A list of groups, separated by semi-colons, that filters a query response based on user context. The document is only returned to users that are in one of the groups specified in the <code>UserContext</code> field of the <code>Query</code> API.',
      }),
    ]),
  },
  {
    ref: 'AclConfiguration',
    description:
      'Provides information about the column that should be used for filtering the query response by groups.',
  },
)

export type AclConfiguration = Static<typeof AclConfigurationSchema>

export const QueryIdentifiersEnclosingOptionSchema = Type.Union(
  [Type.Literal('DOUBLE_QUOTES'), Type.Literal('NONE')],
  { ref: 'QueryIdentifiersEnclosingOption' },
)

export type QueryIdentifiersEnclosingOption = Static<typeof QueryIdentifiersEnclosingOptionSchema>

export const SqlConfigurationSchema = Type.Object(
  {
    QueryIdentifiersEnclosingOption: Type.Optional(
      Type.Intersect([
        QueryIdentifiersEnclosingOptionSchema,
        Type.Any({
          description:
            '<p>Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double quotes (") when making a database query.</p> <p>By default, Amazon Kendra passes SQL identifiers the way that they are entered into the data source configuration. It does not change the case of identifiers or enclose them in quotes.</p> <p>PostgreSQL internally converts uppercase characters to lower case characters in identifiers unless they are quoted. Choosing this option encloses identifiers in quotes so that PostgreSQL does not convert the character\'s case.</p> <p>For MySQL databases, you must enable the <code>ansi_quotes</code> option when you set this field to <code>DOUBLE_QUOTES</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SqlConfiguration',
    description: 'Provides the configuration information to use a SQL database.',
  },
)

export type SqlConfiguration = Static<typeof SqlConfigurationSchema>

export const DatabaseConfigurationSchema = Type.Object(
  {
    DatabaseEngineType: Type.Intersect([
      DatabaseEngineTypeSchema,
      Type.Any({ description: 'The type of database engine that runs the database.' }),
    ]),
    ConnectionConfiguration: Type.Intersect([
      ConnectionConfigurationSchema,
      Type.Any({
        description: "Configuration information that's required to connect to a database.",
      }),
    ]),
    VpcConfiguration: Type.Optional(DataSourceVpcConfigurationSchema),
    ColumnConfiguration: Type.Intersect([
      ColumnConfigurationSchema,
      Type.Any({
        description:
          'Information about where the index should get the document information from the database.',
      }),
    ]),
    AclConfiguration: Type.Optional(
      Type.Intersect([
        AclConfigurationSchema,
        Type.Any({
          description:
            'Information about the database column that provides information for user context filtering.',
        }),
      ]),
    ),
    SqlConfiguration: Type.Optional(
      Type.Intersect([
        SqlConfigurationSchema,
        Type.Any({
          description:
            'Provides information about how Amazon Kendra uses quote marks around SQL identifiers when querying a database data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatabaseConfiguration',
    description: 'Provides the configuration information to connect to a index. ',
  },
)

export type DatabaseConfiguration = Static<typeof DatabaseConfigurationSchema>

export const SalesforceStandardObjectNameSchema = Type.Union(
  [
    Type.Literal('ACCOUNT'),
    Type.Literal('CAMPAIGN'),
    Type.Literal('CASE'),
    Type.Literal('CONTACT'),
    Type.Literal('CONTRACT'),
    Type.Literal('DOCUMENT'),
    Type.Literal('GROUP'),
    Type.Literal('IDEA'),
    Type.Literal('LEAD'),
    Type.Literal('OPPORTUNITY'),
    Type.Literal('PARTNER'),
    Type.Literal('PRICEBOOK'),
    Type.Literal('PRODUCT'),
    Type.Literal('PROFILE'),
    Type.Literal('SOLUTION'),
    Type.Literal('TASK'),
    Type.Literal('USER'),
  ],
  { ref: 'SalesforceStandardObjectName' },
)

export type SalesforceStandardObjectName = Static<typeof SalesforceStandardObjectNameSchema>

export const SalesforceStandardObjectConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      SalesforceStandardObjectNameSchema,
      Type.Any({ description: 'The name of the standard object.' }),
    ]),
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({
        description:
          'The name of the field in the standard object table that contains the document contents.',
      }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The name of the field in the standard object table that contains the document title.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps attributes or field names of the standard object to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceStandardObjectConfiguration',
    description: 'Provides the configuration information for indexing a single standard object.',
  },
)

export type SalesforceStandardObjectConfiguration = Static<
  typeof SalesforceStandardObjectConfigurationSchema
>

export const SalesforceStandardObjectConfigurationListSchema = Type.Array(
  SalesforceStandardObjectConfigurationSchema,
  { ref: 'SalesforceStandardObjectConfigurationList', minItems: 1, maxItems: 17 },
)

export type SalesforceStandardObjectConfigurationList = Static<
  typeof SalesforceStandardObjectConfigurationListSchema
>

export const SalesforceKnowledgeArticleStateSchema = Type.Union(
  [Type.Literal('DRAFT'), Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')],
  { ref: 'SalesforceKnowledgeArticleState' },
)

export type SalesforceKnowledgeArticleState = Static<typeof SalesforceKnowledgeArticleStateSchema>

export const SalesforceKnowledgeArticleStateListSchema = Type.Array(
  SalesforceKnowledgeArticleStateSchema,
  { ref: 'SalesforceKnowledgeArticleStateList', minItems: 1, maxItems: 3 },
)

export type SalesforceKnowledgeArticleStateList = Static<
  typeof SalesforceKnowledgeArticleStateListSchema
>

export const SalesforceStandardKnowledgeArticleTypeConfigurationSchema = Type.Object(
  {
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({ description: 'The name of the field that contains the document data to index.' }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({ description: 'The name of the field that contains the document title.' }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps attributes or field names of the knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceStandardKnowledgeArticleTypeConfiguration',
    description:
      'Provides the configuration information for standard Salesforce knowledge articles.',
  },
)

export type SalesforceStandardKnowledgeArticleTypeConfiguration = Static<
  typeof SalesforceStandardKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeNameSchema = Type.String({
  ref: 'SalesforceCustomKnowledgeArticleTypeName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 100,
})

export type SalesforceCustomKnowledgeArticleTypeName = Static<
  typeof SalesforceCustomKnowledgeArticleTypeNameSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      SalesforceCustomKnowledgeArticleTypeNameSchema,
      Type.Any({ description: 'The name of the configuration.' }),
    ]),
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({
        description:
          'The name of the field in the custom knowledge article that contains the document data to index.',
      }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The name of the field in the custom knowledge article that contains the document title.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps attributes or field names of the custom knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceCustomKnowledgeArticleTypeConfiguration',
    description: 'Provides the configuration information for indexing Salesforce custom articles.',
  },
)

export type SalesforceCustomKnowledgeArticleTypeConfiguration = Static<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationListSchema = Type.Array(
  SalesforceCustomKnowledgeArticleTypeConfigurationSchema,
  { ref: 'SalesforceCustomKnowledgeArticleTypeConfigurationList', minItems: 1, maxItems: 10 },
)

export type SalesforceCustomKnowledgeArticleTypeConfigurationList = Static<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationListSchema
>

export const SalesforceKnowledgeArticleConfigurationSchema = Type.Object(
  {
    IncludedStates: Type.Intersect([
      SalesforceKnowledgeArticleStateListSchema,
      Type.Any({
        description:
          'Specifies the document states that should be included when Amazon Kendra indexes knowledge articles. You must specify at least one state.',
      }),
    ]),
    StandardKnowledgeArticleTypeConfiguration: Type.Optional(
      Type.Intersect([
        SalesforceStandardKnowledgeArticleTypeConfigurationSchema,
        Type.Any({
          description: 'Configuration information for standard Salesforce knowledge articles.',
        }),
      ]),
    ),
    CustomKnowledgeArticleTypeConfigurations: Type.Optional(
      Type.Intersect([
        SalesforceCustomKnowledgeArticleTypeConfigurationListSchema,
        Type.Any({
          description: 'Configuration information for custom Salesforce knowledge articles.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceKnowledgeArticleConfiguration',
    description:
      'Provides the configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both ',
  },
)

export type SalesforceKnowledgeArticleConfiguration = Static<
  typeof SalesforceKnowledgeArticleConfigurationSchema
>

export const SalesforceChatterFeedIncludeFilterTypeSchema = Type.Union(
  [Type.Literal('ACTIVE_USER'), Type.Literal('STANDARD_USER')],
  { ref: 'SalesforceChatterFeedIncludeFilterType' },
)

export type SalesforceChatterFeedIncludeFilterType = Static<
  typeof SalesforceChatterFeedIncludeFilterTypeSchema
>

export const SalesforceChatterFeedIncludeFilterTypesSchema = Type.Array(
  SalesforceChatterFeedIncludeFilterTypeSchema,
  { ref: 'SalesforceChatterFeedIncludeFilterTypes', minItems: 1, maxItems: 2 },
)

export type SalesforceChatterFeedIncludeFilterTypes = Static<
  typeof SalesforceChatterFeedIncludeFilterTypesSchema
>

export const SalesforceChatterFeedConfigurationSchema = Type.Object(
  {
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({
        description:
          'The name of the column in the Salesforce FeedItem table that contains the content to index. Typically this is the <code>Body</code> column.',
      }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The name of the column in the Salesforce FeedItem table that contains the title of the document. This is typically the <code>Title</code> column.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps fields from a Salesforce chatter feed into Amazon Kendra index fields.',
        }),
      ]),
    ),
    IncludeFilterTypes: Type.Optional(
      Type.Intersect([
        SalesforceChatterFeedIncludeFilterTypesSchema,
        Type.Any({
          description:
            'Filters the documents in the feed based on status of the user. When you specify <code>ACTIVE_USERS</code> only documents from users who have an active account are indexed. When you specify <code>STANDARD_USER</code> only documents for Salesforce standard users are documented. You can specify both.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceChatterFeedConfiguration',
    description:
      'The configuration information for syncing a Salesforce chatter feed. The contents of the object comes from the Salesforce FeedItem table.',
  },
)

export type SalesforceChatterFeedConfiguration = Static<
  typeof SalesforceChatterFeedConfigurationSchema
>

export const SalesforceStandardObjectAttachmentConfigurationSchema = Type.Object(
  {
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({ description: 'The name of the field used for the document title.' }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'One or more objects that map fields in attachments to Amazon Kendra index fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceStandardObjectAttachmentConfiguration',
    description:
      'Provides the configuration information for processing attachments to Salesforce standard objects.',
  },
)

export type SalesforceStandardObjectAttachmentConfiguration = Static<
  typeof SalesforceStandardObjectAttachmentConfigurationSchema
>

export const SalesforceConfigurationSchema = Type.Object(
  {
    ServerUrl: Type.Intersect([
      UrlSchema,
      Type.Any({ description: 'The instance URL for the Salesforce site that you want to index.' }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the key/value pairs required to connect to your Salesforce instance. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>authenticationUrl - The OAUTH endpoint that Amazon Kendra connects to get an OAUTH token. </p> </li> <li> <p>consumerKey - The application public key generated when you created your Salesforce application.</p> </li> <li> <p>consumerSecret - The application private key generated when you created your Salesforce application.</p> </li> <li> <p>password - The password associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>securityToken - The token associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>username - The user name of the user logging in to the Salesforce instance.</p> </li> </ul>',
      }),
    ]),
    StandardObjectConfigurations: Type.Optional(
      Type.Intersect([
        SalesforceStandardObjectConfigurationListSchema,
        Type.Any({
          description:
            'Configuration of the Salesforce standard objects that Amazon Kendra indexes.',
        }),
      ]),
    ),
    KnowledgeArticleConfiguration: Type.Optional(
      Type.Intersect([
        SalesforceKnowledgeArticleConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both.',
        }),
      ]),
    ),
    ChatterFeedConfiguration: Type.Optional(
      Type.Intersect([
        SalesforceChatterFeedConfigurationSchema,
        Type.Any({ description: 'Configuration information for Salesforce chatter feeds.' }),
      ]),
    ),
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether Amazon Kendra should index attachments to Salesforce objects.',
        }),
      ]),
    ),
    StandardObjectAttachmentConfiguration: Type.Optional(
      Type.Intersect([
        SalesforceStandardObjectAttachmentConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for processing attachments to Salesforce standard objects. ',
        }),
      ]),
    ),
    IncludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to include certain documents in your Salesforce. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
        }),
      ]),
    ),
    ExcludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to exclude certain documents in your Salesforce. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceConfiguration',
    description:
      'Provides the configuration information to connect to Salesforce as your data source.',
  },
)

export type SalesforceConfiguration = Static<typeof SalesforceConfigurationSchema>

export const TenantDomainSchema = Type.String({
  ref: 'TenantDomain',
  pattern: '^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\\.)+[a-z]{2,}$',
  minLength: 1,
  maxLength: 256,
})

export type TenantDomain = Static<typeof TenantDomainSchema>

export const OneDriveUserSchema = Type.String({
  ref: 'OneDriveUser',
  pattern: '^(?!\\s).+@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  minLength: 1,
  maxLength: 256,
})

export type OneDriveUser = Static<typeof OneDriveUserSchema>

export const OneDriveUserListSchema = Type.Array(OneDriveUserSchema, {
  ref: 'OneDriveUserList',
  minItems: 1,
  maxItems: 100,
})

export type OneDriveUserList = Static<typeof OneDriveUserListSchema>

export const OneDriveUsersSchema = Type.Object(
  {
    OneDriveUserList: Type.Optional(
      Type.Intersect([
        OneDriveUserListSchema,
        Type.Any({
          description:
            'A list of users whose documents should be indexed. Specify the user names in email format, for example, <code>username@tenantdomain</code>. If you need to index the documents of more than 100 users, use the <code>OneDriveUserS3Path</code> field to specify the location of a file containing a list of users.',
        }),
      ]),
    ),
    OneDriveUserS3Path: Type.Optional(
      Type.Intersect([
        S3PathSchema,
        Type.Any({
          description:
            'The S3 bucket location of a file containing a list of users whose documents should be indexed.',
        }),
      ]),
    ),
  },
  { ref: 'OneDriveUsers', description: 'User accounts whose documents should be indexed.' },
)

export type OneDriveUsers = Static<typeof OneDriveUsersSchema>

export const OneDriveConfigurationSchema = Type.Object(
  {
    TenantDomain: Type.Intersect([
      TenantDomainSchema,
      Type.Any({ description: 'The Azure Active Directory domain of the organization. ' }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the user name and password to connect to OneDrive. The user name should be the application ID for the OneDrive application, and the password is the application key for the OneDrive application.',
      }),
    ]),
    OneDriveUsers: Type.Intersect([
      OneDriveUsersSchema,
      Type.Any({ description: 'A list of user accounts whose documents should be indexed.' }),
    ]),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to include certain documents in your OneDrive. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to exclude certain documents in your OneDrive. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map OneDrive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to OneDrive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The OneDrive data source field names must exist in your OneDrive custom metadata.',
        }),
      ]),
    ),
    DisableLocalGroups: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to disable local groups information.' }),
      ]),
    ),
  },
  {
    ref: 'OneDriveConfiguration',
    description:
      'Provides the configuration information to connect to OneDrive as your data source.',
  },
)

export type OneDriveConfiguration = Static<typeof OneDriveConfigurationSchema>

export const ServiceNowHostUrlSchema = Type.String({
  ref: 'ServiceNowHostUrl',
  pattern: '^(?!(^(https?|ftp|file):\\/\\/))[a-z0-9-]+(\\.service-now\\.com)$',
  minLength: 1,
  maxLength: 2048,
})

export type ServiceNowHostUrl = Static<typeof ServiceNowHostUrlSchema>

export const ServiceNowBuildVersionTypeSchema = Type.Union(
  [Type.Literal('LONDON'), Type.Literal('OTHERS')],
  { ref: 'ServiceNowBuildVersionType' },
)

export type ServiceNowBuildVersionType = Static<typeof ServiceNowBuildVersionTypeSchema>

export const ServiceNowKnowledgeArticleFilterQuerySchema = Type.String({
  ref: 'ServiceNowKnowledgeArticleFilterQuery',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type ServiceNowKnowledgeArticleFilterQuery = Static<
  typeof ServiceNowKnowledgeArticleFilterQuerySchema
>

export const ServiceNowKnowledgeArticleConfigurationSchema = Type.Object(
  {
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index attachments to knowledge articles.' }),
      ]),
    ),
    IncludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to include certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
        }),
      ]),
    ),
    ExcludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to exclude certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
        }),
      ]),
    ),
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({
        description:
          'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
      }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The name of the ServiceNow field that is mapped to the index document title field.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps attributes or field names of knoweldge articles to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
        }),
      ]),
    ),
    FilterQuery: Type.Optional(
      Type.Intersect([
        ServiceNowKnowledgeArticleFilterQuerySchema,
        Type.Any({
          description:
            '<p>A query that selects the knowledge articles to index. The query can return articles from multiple knowledge bases, and the knowledge bases can be public or private.</p> <p>The query string must be one generated by the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/servicenow-query.html">Specifying documents to index with a query</a>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceNowKnowledgeArticleConfiguration',
    description:
      'Provides the configuration information for crawling knowledge articles in the ServiceNow site.',
  },
)

export type ServiceNowKnowledgeArticleConfiguration = Static<
  typeof ServiceNowKnowledgeArticleConfigurationSchema
>

export const ServiceNowServiceCatalogConfigurationSchema = Type.Object(
  {
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to index attachments to service catalog items.',
        }),
      ]),
    ),
    IncludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to include certain attachments of catalogs in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
        }),
      ]),
    ),
    ExcludeAttachmentFilePatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "<p>A list of regular expression patterns to exclude certain attachments of catalogs in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
        }),
      ]),
    ),
    DocumentDataFieldName: Type.Intersect([
      DataSourceFieldNameSchema,
      Type.Any({
        description:
          'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
      }),
    ]),
    DocumentTitleFieldName: Type.Optional(
      Type.Intersect([
        DataSourceFieldNameSchema,
        Type.Any({
          description:
            'The name of the ServiceNow field that is mapped to the index document title field.',
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps attributes or field names of catalogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceNowServiceCatalogConfiguration',
    description:
      'Provides the configuration information for crawling service catalog items in the ServiceNow site',
  },
)

export type ServiceNowServiceCatalogConfiguration = Static<
  typeof ServiceNowServiceCatalogConfigurationSchema
>

export const ServiceNowAuthenticationTypeSchema = Type.Union(
  [Type.Literal('HTTP_BASIC'), Type.Literal('OAUTH2')],
  { ref: 'ServiceNowAuthenticationType' },
)

export type ServiceNowAuthenticationType = Static<typeof ServiceNowAuthenticationTypeSchema>

export const ServiceNowConfigurationSchema = Type.Object(
  {
    HostUrl: Type.Intersect([
      ServiceNowHostUrlSchema,
      Type.Any({
        description:
          'The ServiceNow instance that the data source connects to. The host endpoint should look like the following: <i>{instance}.service-now.com.</i> ',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Secrets Manager secret that contains the user name and password required to connect to the ServiceNow instance. You can also provide OAuth authentication credentials of user name, password, client ID, and client secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.',
      }),
    ]),
    ServiceNowBuildVersion: Type.Intersect([
      ServiceNowBuildVersionTypeSchema,
      Type.Any({
        description:
          'The identifier of the release that the ServiceNow host is running. If the host is not running the <code>LONDON</code> release, use <code>OTHERS</code>.',
      }),
    ]),
    KnowledgeArticleConfiguration: Type.Optional(
      Type.Intersect([
        ServiceNowKnowledgeArticleConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for crawling knowledge articles in the ServiceNow site.',
        }),
      ]),
    ),
    ServiceCatalogConfiguration: Type.Optional(
      Type.Intersect([
        ServiceNowServiceCatalogConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for crawling service catalogs in the ServiceNow site.',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        ServiceNowAuthenticationTypeSchema,
        Type.Any({
          description:
            '<p>The type of authentication used to connect to the ServiceNow instance. If you choose <code>HTTP_BASIC</code>, Amazon Kendra is authenticated using the user name and password provided in the Secrets Manager secret in the <code>SecretArn</code> field. If you choose <code>OAUTH2</code>, Amazon Kendra is authenticated using the credentials of client ID, client secret, user name and password.</p> <p>When you use <code>OAUTH2</code> authentication, you must generate a token and a client secret using the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceNowConfiguration',
    description:
      'Provides the configuration information to connect to ServiceNow as your data source.',
  },
)

export type ServiceNowConfiguration = Static<typeof ServiceNowConfigurationSchema>

export const ConfluenceVersionSchema = Type.Union([Type.Literal('CLOUD'), Type.Literal('SERVER')], {
  ref: 'ConfluenceVersion',
})

export type ConfluenceVersion = Static<typeof ConfluenceVersionSchema>

export const ConfluenceSpaceIdentifierSchema = Type.String({
  ref: 'ConfluenceSpaceIdentifier',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 255,
})

export type ConfluenceSpaceIdentifier = Static<typeof ConfluenceSpaceIdentifierSchema>

export const ConfluenceSpaceListSchema = Type.Array(ConfluenceSpaceIdentifierSchema, {
  ref: 'ConfluenceSpaceList',
  minItems: 1,
})

export type ConfluenceSpaceList = Static<typeof ConfluenceSpaceListSchema>

export const ConfluenceSpaceFieldNameSchema = Type.Union(
  [
    Type.Literal('DISPLAY_URL'),
    Type.Literal('ITEM_TYPE'),
    Type.Literal('SPACE_KEY'),
    Type.Literal('URL'),
  ],
  { ref: 'ConfluenceSpaceFieldName' },
)

export type ConfluenceSpaceFieldName = Static<typeof ConfluenceSpaceFieldNameSchema>

export const ConfluenceSpaceToIndexFieldMappingSchema = Type.Object(
  {
    DataSourceFieldName: Type.Optional(
      Type.Intersect([
        ConfluenceSpaceFieldNameSchema,
        Type.Any({ description: 'The name of the field in the data source. ' }),
      ]),
    ),
    DateFieldFormat: Type.Optional(
      Type.Intersect([
        DataSourceDateFieldFormatSchema,
        Type.Any({
          description:
            'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
        }),
      ]),
    ),
    IndexFieldName: Type.Optional(
      Type.Intersect([
        IndexFieldNameSchema,
        Type.Any({
          description:
            'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceSpaceToIndexFieldMapping',
    description:
      'Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export type ConfluenceSpaceToIndexFieldMapping = Static<
  typeof ConfluenceSpaceToIndexFieldMappingSchema
>

export const ConfluenceSpaceFieldMappingsListSchema = Type.Array(
  ConfluenceSpaceToIndexFieldMappingSchema,
  { ref: 'ConfluenceSpaceFieldMappingsList', minItems: 1, maxItems: 4 },
)

export type ConfluenceSpaceFieldMappingsList = Static<typeof ConfluenceSpaceFieldMappingsListSchema>

export const ConfluenceSpaceConfigurationSchema = Type.Object(
  {
    CrawlPersonalSpaces: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to index personal spaces. You can add restrictions to items in personal spaces. If personal spaces are indexed, queries without user context information may return restricted items from a personal space in their results. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">Filtering on user context</a>.',
        }),
      ]),
    ),
    CrawlArchivedSpaces: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index archived spaces.' }),
      ]),
    ),
    IncludeSpaces: Type.Optional(
      Type.Intersect([
        ConfluenceSpaceListSchema,
        Type.Any({
          description:
            "A list of space keys for Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are indexed. Spaces that aren't in the list aren't indexed. A space in the list must exist. Otherwise, Amazon Kendra logs an error when the data source is synchronized. If a space is in both the <code>IncludeSpaces</code> and the <code>ExcludeSpaces</code> list, the space is excluded.",
        }),
      ]),
    ),
    ExcludeSpaces: Type.Optional(
      Type.Intersect([
        ConfluenceSpaceListSchema,
        Type.Any({
          description:
            'A list of space keys of Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are not indexed. If a space is in both the <code>ExcludeSpaces</code> and the <code>IncludeSpaces</code> list, the space is excluded.',
        }),
      ]),
    ),
    SpaceFieldMappings: Type.Optional(
      Type.Intersect([
        ConfluenceSpaceFieldMappingsListSchema,
        Type.Any({
          description:
            '<p>Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>SpaceFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceSpaceConfiguration',
    description: 'Configuration information for indexing Confluence spaces.',
  },
)

export type ConfluenceSpaceConfiguration = Static<typeof ConfluenceSpaceConfigurationSchema>

export const ConfluencePageFieldNameSchema = Type.Union(
  [
    Type.Literal('AUTHOR'),
    Type.Literal('CONTENT_STATUS'),
    Type.Literal('CREATED_DATE'),
    Type.Literal('DISPLAY_URL'),
    Type.Literal('ITEM_TYPE'),
    Type.Literal('LABELS'),
    Type.Literal('MODIFIED_DATE'),
    Type.Literal('PARENT_ID'),
    Type.Literal('SPACE_KEY'),
    Type.Literal('SPACE_NAME'),
    Type.Literal('URL'),
    Type.Literal('VERSION'),
  ],
  { ref: 'ConfluencePageFieldName' },
)

export type ConfluencePageFieldName = Static<typeof ConfluencePageFieldNameSchema>

export const ConfluencePageToIndexFieldMappingSchema = Type.Object(
  {
    DataSourceFieldName: Type.Optional(
      Type.Intersect([
        ConfluencePageFieldNameSchema,
        Type.Any({ description: 'The name of the field in the data source.' }),
      ]),
    ),
    DateFieldFormat: Type.Optional(
      Type.Intersect([
        DataSourceDateFieldFormatSchema,
        Type.Any({
          description:
            'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
        }),
      ]),
    ),
    IndexFieldName: Type.Optional(
      Type.Intersect([
        IndexFieldNameSchema,
        Type.Any({
          description:
            'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluencePageToIndexFieldMapping',
    description:
      'Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export type ConfluencePageToIndexFieldMapping = Static<
  typeof ConfluencePageToIndexFieldMappingSchema
>

export const ConfluencePageFieldMappingsListSchema = Type.Array(
  ConfluencePageToIndexFieldMappingSchema,
  { ref: 'ConfluencePageFieldMappingsList', minItems: 1, maxItems: 12 },
)

export type ConfluencePageFieldMappingsList = Static<typeof ConfluencePageFieldMappingsListSchema>

export const ConfluencePageConfigurationSchema = Type.Object(
  {
    PageFieldMappings: Type.Optional(
      Type.Intersect([
        ConfluencePageFieldMappingsListSchema,
        Type.Any({
          description:
            '<p>Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>PageFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluencePageConfiguration',
    description: 'Configuration of the page settings for the Confluence data source.',
  },
)

export type ConfluencePageConfiguration = Static<typeof ConfluencePageConfigurationSchema>

export const ConfluenceBlogFieldNameSchema = Type.Union(
  [
    Type.Literal('AUTHOR'),
    Type.Literal('DISPLAY_URL'),
    Type.Literal('ITEM_TYPE'),
    Type.Literal('LABELS'),
    Type.Literal('PUBLISH_DATE'),
    Type.Literal('SPACE_KEY'),
    Type.Literal('SPACE_NAME'),
    Type.Literal('URL'),
    Type.Literal('VERSION'),
  ],
  { ref: 'ConfluenceBlogFieldName' },
)

export type ConfluenceBlogFieldName = Static<typeof ConfluenceBlogFieldNameSchema>

export const ConfluenceBlogToIndexFieldMappingSchema = Type.Object(
  {
    DataSourceFieldName: Type.Optional(
      Type.Intersect([
        ConfluenceBlogFieldNameSchema,
        Type.Any({ description: 'The name of the field in the data source. ' }),
      ]),
    ),
    DateFieldFormat: Type.Optional(
      Type.Intersect([
        DataSourceDateFieldFormatSchema,
        Type.Any({
          description:
            'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
        }),
      ]),
    ),
    IndexFieldName: Type.Optional(
      Type.Intersect([
        IndexFieldNameSchema,
        Type.Any({
          description:
            'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceBlogToIndexFieldMapping',
    description:
      'Maps attributes or field names of Confluence blog to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  },
)

export type ConfluenceBlogToIndexFieldMapping = Static<
  typeof ConfluenceBlogToIndexFieldMappingSchema
>

export const ConfluenceBlogFieldMappingsListSchema = Type.Array(
  ConfluenceBlogToIndexFieldMappingSchema,
  { ref: 'ConfluenceBlogFieldMappingsList', minItems: 1, maxItems: 9 },
)

export type ConfluenceBlogFieldMappingsList = Static<typeof ConfluenceBlogFieldMappingsListSchema>

export const ConfluenceBlogConfigurationSchema = Type.Object(
  {
    BlogFieldMappings: Type.Optional(
      Type.Intersect([
        ConfluenceBlogFieldMappingsListSchema,
        Type.Any({
          description:
            '<p>Maps attributes or field names of Confluence blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>BlogFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceBlogConfiguration',
    description:
      'Configuration of blog settings for the Confluence data source. Blogs are always indexed unless filtered from the index by the <code>ExclusionPatterns</code> or <code>InclusionPatterns</code> fields in the <code>ConfluenceConfiguration</code> object.',
  },
)

export type ConfluenceBlogConfiguration = Static<typeof ConfluenceBlogConfigurationSchema>

export const ConfluenceAttachmentFieldNameSchema = Type.Union(
  [
    Type.Literal('AUTHOR'),
    Type.Literal('CONTENT_TYPE'),
    Type.Literal('CREATED_DATE'),
    Type.Literal('DISPLAY_URL'),
    Type.Literal('FILE_SIZE'),
    Type.Literal('ITEM_TYPE'),
    Type.Literal('PARENT_ID'),
    Type.Literal('SPACE_KEY'),
    Type.Literal('SPACE_NAME'),
    Type.Literal('URL'),
    Type.Literal('VERSION'),
  ],
  { ref: 'ConfluenceAttachmentFieldName' },
)

export type ConfluenceAttachmentFieldName = Static<typeof ConfluenceAttachmentFieldNameSchema>

export const ConfluenceAttachmentToIndexFieldMappingSchema = Type.Object(
  {
    DataSourceFieldName: Type.Optional(
      Type.Intersect([
        ConfluenceAttachmentFieldNameSchema,
        Type.Any({
          description:
            '<p>The name of the field in the data source. </p> <p>You must first create the index field using the <code>UpdateIndex</code> API. </p>',
        }),
      ]),
    ),
    DateFieldFormat: Type.Optional(
      Type.Intersect([
        DataSourceDateFieldFormatSchema,
        Type.Any({
          description:
            'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
        }),
      ]),
    ),
    IndexFieldName: Type.Optional(
      Type.Intersect([
        IndexFieldNameSchema,
        Type.Any({
          description:
            'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceAttachmentToIndexFieldMapping',
    description:
      'Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confuence data source field names must exist in your Confluence custom metadata.',
  },
)

export type ConfluenceAttachmentToIndexFieldMapping = Static<
  typeof ConfluenceAttachmentToIndexFieldMappingSchema
>

export const ConfluenceAttachmentFieldMappingsListSchema = Type.Array(
  ConfluenceAttachmentToIndexFieldMappingSchema,
  { ref: 'ConfluenceAttachmentFieldMappingsList', minItems: 1, maxItems: 11 },
)

export type ConfluenceAttachmentFieldMappingsList = Static<
  typeof ConfluenceAttachmentFieldMappingsListSchema
>

export const ConfluenceAttachmentConfigurationSchema = Type.Object(
  {
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to index attachments of pages and blogs in Confluence.',
        }),
      ]),
    ),
    AttachmentFieldMappings: Type.Optional(
      Type.Intersect([
        ConfluenceAttachmentFieldMappingsListSchema,
        Type.Any({
          description:
            '<p>Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>AttachentFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceAttachmentConfiguration',
    description:
      "Configuration of attachment settings for the Confluence data source. Attachment settings are optional, if you don't specify settings attachments, Amazon Kendra won't index them.",
  },
)

export type ConfluenceAttachmentConfiguration = Static<
  typeof ConfluenceAttachmentConfigurationSchema
>

export const ConfluenceAuthenticationTypeSchema = Type.Union(
  [Type.Literal('HTTP_BASIC'), Type.Literal('PAT')],
  { ref: 'ConfluenceAuthenticationType' },
)

export type ConfluenceAuthenticationType = Static<typeof ConfluenceAuthenticationTypeSchema>

export const ConfluenceConfigurationSchema = Type.Object(
  {
    ServerUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL of your Confluence instance. Use the full URL of the server. For example, <i>https://server.example.com:port/</i>. You can also use an IP address, for example, <i>https://192.168.1.113/</i>.',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the Confluence instance. If you use Confluence Cloud, you use a generated API token as the password.</p> <p>You can also provide authentication credentials in the form of a personal access token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-confluence.html">Using a Confluence data source</a>.</p>',
      }),
    ]),
    Version: Type.Intersect([
      ConfluenceVersionSchema,
      Type.Any({
        description: 'The version or the type of Confluence installation to connect to.',
      }),
    ]),
    SpaceConfiguration: Type.Optional(
      Type.Intersect([
        ConfluenceSpaceConfigurationSchema,
        Type.Any({ description: 'Configuration information for indexing Confluence spaces.' }),
      ]),
    ),
    PageConfiguration: Type.Optional(
      Type.Intersect([
        ConfluencePageConfigurationSchema,
        Type.Any({ description: 'Configuration information for indexing Confluence pages.' }),
      ]),
    ),
    BlogConfiguration: Type.Optional(
      Type.Intersect([
        ConfluenceBlogConfigurationSchema,
        Type.Any({ description: 'Configuration information for indexing Confluence blogs.' }),
      ]),
    ),
    AttachmentConfiguration: Type.Optional(
      Type.Intersect([
        ConfluenceAttachmentConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for indexing attachments to Confluence blogs and pages.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Confluence. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are included in the index. Content that doesn't match the patterns is excluded from the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are excluded from the index. Content that doesn't match the patterns is included in the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
        }),
      ]),
    ),
    ProxyConfiguration: Type.Optional(
      Type.Intersect([
        ProxyConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information to connect to your Confluence URL instance via a web proxy. You can use this option for Confluence Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        ConfluenceAuthenticationTypeSchema,
        Type.Any({
          description:
            'Whether you want to connect to Confluence using basic authentication of user name and password, or a personal access token. You can use a personal access token for Confluence Server.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfluenceConfiguration',
    description:
      'Provides the configuration information to connect to Confluence as your data source.',
  },
)

export type ConfluenceConfiguration = Static<typeof ConfluenceConfigurationSchema>

export const MimeTypeSchema = Type.String({
  ref: 'MimeType',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 256,
})

export type MimeType = Static<typeof MimeTypeSchema>

export const ExcludeMimeTypesListSchema = Type.Array(MimeTypeSchema, {
  ref: 'ExcludeMimeTypesList',
  minItems: 0,
  maxItems: 30,
})

export type ExcludeMimeTypesList = Static<typeof ExcludeMimeTypesListSchema>

export const UserAccountSchema = Type.String({
  ref: 'UserAccount',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 256,
})

export type UserAccount = Static<typeof UserAccountSchema>

export const ExcludeUserAccountsListSchema = Type.Array(UserAccountSchema, {
  ref: 'ExcludeUserAccountsList',
  minItems: 0,
  maxItems: 100,
})

export type ExcludeUserAccountsList = Static<typeof ExcludeUserAccountsListSchema>

export const SharedDriveIdSchema = Type.String({
  ref: 'SharedDriveId',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 256,
})

export type SharedDriveId = Static<typeof SharedDriveIdSchema>

export const ExcludeSharedDrivesListSchema = Type.Array(SharedDriveIdSchema, {
  ref: 'ExcludeSharedDrivesList',
  minItems: 0,
  maxItems: 100,
})

export type ExcludeSharedDrivesList = Static<typeof ExcludeSharedDrivesListSchema>

export const GoogleDriveConfigurationSchema = Type.Object(
  {
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a Secrets Managersecret that contains the credentials required to connect to Google Drive. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.',
      }),
    ]),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'Maps Google Drive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Google Drive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Google Drive data source field names must exist in your Google Drive custom metadata.',
        }),
      ]),
    ),
    ExcludeMimeTypes: Type.Optional(
      Type.Intersect([
        ExcludeMimeTypesListSchema,
        Type.Any({
          description:
            '<p>A list of MIME types to exclude from the index. All documents matching the specified MIME type are excluded. </p> <p>For a list of MIME types, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.</p>',
        }),
      ]),
    ),
    ExcludeUserAccounts: Type.Optional(
      Type.Intersect([
        ExcludeUserAccountsListSchema,
        Type.Any({
          description:
            'A list of email addresses of the users. Documents owned by these users are excluded from the index. Documents shared with excluded users are indexed unless they are excluded in another way.',
        }),
      ]),
    ),
    ExcludeSharedDrives: Type.Optional(
      Type.Intersect([
        ExcludeSharedDrivesListSchema,
        Type.Any({
          description:
            'A list of identifiers or shared drives to exclude from the index. All files and folders stored on the shared drive are excluded.',
        }),
      ]),
    ),
  },
  {
    ref: 'GoogleDriveConfiguration',
    description:
      'Provides the configuration information to connect to Google Drive as your data source.',
  },
)

export type GoogleDriveConfiguration = Static<typeof GoogleDriveConfigurationSchema>

export const SeedUrlSchema = Type.String({
  ref: 'SeedUrl',
  pattern: '^(https?):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export type SeedUrl = Static<typeof SeedUrlSchema>

export const SeedUrlListSchema = Type.Array(SeedUrlSchema, {
  ref: 'SeedUrlList',
  minItems: 0,
  maxItems: 100,
})

export type SeedUrlList = Static<typeof SeedUrlListSchema>

export const WebCrawlerModeSchema = Type.Union(
  [Type.Literal('HOST_ONLY'), Type.Literal('SUBDOMAINS'), Type.Literal('EVERYTHING')],
  { ref: 'WebCrawlerMode' },
)

export type WebCrawlerMode = Static<typeof WebCrawlerModeSchema>

export const SeedUrlConfigurationSchema = Type.Object(
  {
    SeedUrls: Type.Intersect([
      SeedUrlListSchema,
      Type.Any({
        description:
          '<p>The list of seed or starting point URLs of the websites you want to crawl.</p> <p>The list can include a maximum of 100 seed URLs.</p>',
      }),
    ]),
    WebCrawlerMode: Type.Optional(
      Type.Intersect([
        WebCrawlerModeSchema,
        Type.Any({
          description:
            '<p>You can choose one of the following modes:</p> <ul> <li> <p> <code>HOST_ONLY</code> – crawl only the website host names. For example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com" are crawled.</p> </li> <li> <p> <code>SUBDOMAINS</code> – crawl the website host names with subdomains. For example, if the seed URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.</p> </li> <li> <p> <code>EVERYTHING</code> – crawl the website host names with subdomains and other domains that the web pages link to.</p> </li> </ul> <p>The default mode is set to <code>HOST_ONLY</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SeedUrlConfiguration',
    description:
      '<p>Provides the configuration information for the seed or starting point URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export type SeedUrlConfiguration = Static<typeof SeedUrlConfigurationSchema>

export const SiteMapSchema = Type.String({
  ref: 'SiteMap',
  pattern: '^(https?):\\/\\/([^\\s]*)',
  minLength: 1,
  maxLength: 2048,
})

export type SiteMap = Static<typeof SiteMapSchema>

export const SiteMapsListSchema = Type.Array(SiteMapSchema, {
  ref: 'SiteMapsList',
  minItems: 0,
  maxItems: 3,
})

export type SiteMapsList = Static<typeof SiteMapsListSchema>

export const SiteMapsConfigurationSchema = Type.Object(
  {
    SiteMaps: Type.Intersect([
      SiteMapsListSchema,
      Type.Any({
        description:
          '<p>The list of sitemap URLs of the websites you want to crawl.</p> <p>The list can include a maximum of three sitemap URLs.</p>',
      }),
    ]),
  },
  {
    ref: 'SiteMapsConfiguration',
    description:
      '<p>Provides the configuration information for the sitemap URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export type SiteMapsConfiguration = Static<typeof SiteMapsConfigurationSchema>

export const UrlsSchema = Type.Object(
  {
    SeedUrlConfiguration: Type.Optional(
      Type.Intersect([
        SeedUrlConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration of the seed or starting point URLs of the websites you want to crawl.</p> <p>You can choose to crawl only the website host names, or the website host names with subdomains, or the website host names with subdomains and other domains that the web pages link to.</p> <p>You can list up to 100 seed URLs.</p>',
        }),
      ]),
    ),
    SiteMapsConfiguration: Type.Optional(
      Type.Intersect([
        SiteMapsConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration of the sitemap URLs of the websites you want to crawl.</p> <p>Only URLs belonging to the same website host names are crawled. You can list up to three sitemap URLs.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Urls',
    description:
      '<p>Provides the configuration information of the URLs to crawl.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  },
)

export type Urls = Static<typeof UrlsSchema>

export const CrawlDepthSchema = Type.Integer({ ref: 'CrawlDepth', minimum: 0, maximum: 10 })

export type CrawlDepth = Static<typeof CrawlDepthSchema>

export const MaxLinksPerPageSchema = Type.Integer({
  ref: 'MaxLinksPerPage',
  minimum: 1,
  maximum: 1000,
})

export type MaxLinksPerPage = Static<typeof MaxLinksPerPageSchema>

export const MaxContentSizePerPageInMegaBytesSchema = Type.Number({
  ref: 'MaxContentSizePerPageInMegaBytes',
  minimum: 0.000001,
  maximum: 50,
})

export type MaxContentSizePerPageInMegaBytes = Static<typeof MaxContentSizePerPageInMegaBytesSchema>

export const MaxUrlsPerMinuteCrawlRateSchema = Type.Integer({
  ref: 'MaxUrlsPerMinuteCrawlRate',
  minimum: 1,
  maximum: 300,
})

export type MaxUrlsPerMinuteCrawlRate = Static<typeof MaxUrlsPerMinuteCrawlRateSchema>

export const BasicAuthenticationConfigurationSchema = Type.Object(
  {
    Host: Type.Intersect([
      HostSchema,
      Type.Any({
        description:
          '<p>The name of the website host you want to connect to using authentication credentials.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
      }),
    ]),
    Port: Type.Intersect([
      PortSchema,
      Type.Any({
        description:
          '<p>The port number of the website host you want to connect to using authentication credentials.</p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
      }),
    ]),
    Credentials: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>You use a secret if basic authentication credentials are required to connect to a website. The secret stores your credentials of user name and password.</p>',
      }),
    ]),
  },
  {
    ref: 'BasicAuthenticationConfiguration',
    description:
      'Provides the configuration information to connect to websites that require basic user authentication.',
  },
)

export type BasicAuthenticationConfiguration = Static<typeof BasicAuthenticationConfigurationSchema>

export const BasicAuthenticationConfigurationListSchema = Type.Array(
  BasicAuthenticationConfigurationSchema,
  { ref: 'BasicAuthenticationConfigurationList', minItems: 0, maxItems: 10 },
)

export type BasicAuthenticationConfigurationList = Static<
  typeof BasicAuthenticationConfigurationListSchema
>

export const AuthenticationConfigurationSchema = Type.Object(
  {
    BasicAuthentication: Type.Optional(
      Type.Intersect([
        BasicAuthenticationConfigurationListSchema,
        Type.Any({
          description:
            "<p>The list of configuration information that's required to connect to and crawl a website host using basic authentication credentials.</p> <p>The list includes the name and port number of the website host.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'AuthenticationConfiguration',
    description:
      'Provides the configuration information to connect to websites that require user authentication.',
  },
)

export type AuthenticationConfiguration = Static<typeof AuthenticationConfigurationSchema>

export const WebCrawlerConfigurationSchema = Type.Object(
  {
    Urls: Type.Intersect([
      UrlsSchema,
      Type.Any({
        description:
          '<p>Specifies the seed or starting point URLs of the websites or the sitemap URLs of the websites you want to crawl.</p> <p>You can include website subdomains. You can list up to 100 seed URLs and up to three sitemap URLs.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
      }),
    ]),
    CrawlDepth: Type.Optional(
      Type.Intersect([
        CrawlDepthSchema,
        Type.Any({
          description:
            '<p>Specifies the number of levels in a website that you want to crawl.</p> <p>The first level begins from the website seed or starting point URL. For example, if a website has three levels—index level (the seed in this example), sections level, and subsections level—and you are only interested in crawling information up to the sections level (levels 0-1), you can set your depth to 1.</p> <p>The default crawl depth is set to 2.</p>',
        }),
      ]),
    ),
    MaxLinksPerPage: Type.Optional(
      Type.Intersect([
        MaxLinksPerPageSchema,
        Type.Any({
          description:
            '<p>The maximum number of URLs on a web page to include when crawling a website. This number is per web page.</p> <p>As a website’s web pages are crawled, any URLs the web pages link to are also crawled. URLs on a web page are crawled in order of appearance.</p> <p>The default maximum links per page is 100.</p>',
        }),
      ]),
    ),
    MaxContentSizePerPageInMegaBytes: Type.Optional(
      Type.Intersect([
        MaxContentSizePerPageInMegaBytesSchema,
        Type.Any({
          description:
            '<p>The maximum size (in MB) of a web page or attachment to crawl.</p> <p>Files larger than this size (in MB) are skipped/not crawled.</p> <p>The default maximum size of a web page or attachment is set to 50 MB.</p>',
        }),
      ]),
    ),
    MaxUrlsPerMinuteCrawlRate: Type.Optional(
      Type.Intersect([
        MaxUrlsPerMinuteCrawlRateSchema,
        Type.Any({
          description:
            '<p>The maximum number of URLs crawled per website host per minute.</p> <p>A minimum of one URL is required.</p> <p>The default maximum number of URLs crawled per website host per minute is 300.</p>',
        }),
      ]),
    ),
    UrlInclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain URLs to crawl. URLs that match the patterns are included in the index. URLs that don't match the patterns are excluded from the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
        }),
      ]),
    ),
    UrlExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain URLs to crawl. URLs that match the patterns are excluded from the index. URLs that don't match the patterns are included in the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
        }),
      ]),
    ),
    ProxyConfiguration: Type.Optional(
      Type.Intersect([
        ProxyConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information required to connect to your internal websites via a web proxy.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication. To store web proxy credentials, you use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a>.</p>',
        }),
      ]),
    ),
    AuthenticationConfiguration: Type.Optional(
      Type.Intersect([
        AuthenticationConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information required to connect to websites using authentication.</p> <p>You can connect to websites using basic authentication of user name and password. You use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> to store your authentication credentials.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WebCrawlerConfiguration',
    description: 'Provides the configuration information required for Amazon Kendra Web Crawler.',
  },
)

export type WebCrawlerConfiguration = Static<typeof WebCrawlerConfigurationSchema>

export const OrganizationIdSchema = Type.String({
  ref: 'OrganizationId',
  pattern: 'd-[0-9a-fA-F]{10}',
  minLength: 12,
  maxLength: 12,
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const WorkDocsConfigurationSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the directory corresponding to your Amazon WorkDocs site repository.</p> <p>You can find the organization ID in the <a href="https://console.aws.amazon.com/directoryservicev2/">Directory Service</a> by going to <b>Active Directory</b>, then <b>Directories</b>. Your Amazon WorkDocs site directory has an ID, which is the organization ID. You can also set up a new Amazon WorkDocs directory in the Directory Service console and enable a Amazon WorkDocs site for the directory in the Amazon WorkDocs console.</p>',
      }),
    ]),
    CrawlComments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> <code>TRUE</code> to include comments on documents in your index. Including comments in your index means each comment is a document that can be searched on.</p> <p>The default is set to <code>FALSE</code>.</p>',
        }),
      ]),
    ),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the Amazon WorkDocs change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Amazon WorkDocs.",
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain files in your Amazon WorkDocs site repository. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain files in your Amazon WorkDocs site repository. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon WorkDocs data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon WorkDocs fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon WorkDocs data source field names must exist in your Amazon WorkDocs custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkDocsConfiguration',
    description:
      '<p>Provides the configuration information to connect to Amazon WorkDocs as your data source.</p> <p>Amazon WorkDocs connector is available in Oregon, North Virginia, Sydney, Singapore and Ireland regions.</p>',
  },
)

export type WorkDocsConfiguration = Static<typeof WorkDocsConfigurationSchema>

export const FileSystemIdSchema = Type.String({
  ref: 'FileSystemId',
  pattern: '^(fs-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
})

export type FileSystemId = Static<typeof FileSystemIdSchema>

export const FsxFileSystemTypeSchema = Type.Literal('WINDOWS', { ref: 'FsxFileSystemType' })

export type FsxFileSystemType = Static<typeof FsxFileSystemTypeSchema>

export const FsxConfigurationSchema = Type.Object(
  {
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the Amazon FSx file system.</p> <p>You can find your file system ID on the file system dashboard in the Amazon FSx console. For information on how to create a file system in Amazon FSx console, using Windows File Server as an example, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html">Amazon FSx Getting started guide</a>.</p>',
      }),
    ]),
    FileSystemType: Type.Intersect([
      FsxFileSystemTypeSchema,
      Type.Any({
        description:
          'The Amazon FSx file system type. Windows is currently the only supported type.',
      }),
    ]),
    VpcConfiguration: Type.Intersect([
      DataSourceVpcConfigurationSchema,
      Type.Any({
        description:
          'Configuration information for an Amazon Virtual Private Cloud to connect to your Amazon FSx. Your Amazon FSx instance must reside inside your VPC.',
      }),
    ]),
    SecretArn: Type.Optional(
      Type.Intersect([
        SecretArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Amazon FSx file system. Windows is currently the only supported type. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The Active Directory user name, along with the Domain Name System (DNS) domain name. For example, <i>user@corp.example.com</i>. The Active Directory user account must have read and mounting access to the Amazon FSx file system for Windows.</p> </li> <li> <p>password—The password of the Active Directory user account with read and mounting access to the Amazon FSx Windows file system.</p> </li> </ul>',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain files in your Amazon FSx file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain files in your Amazon FSx file system. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon FSx data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon FSx fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon FSx data source field names must exist in your Amazon FSx custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'FsxConfiguration',
    description:
      'Provides the configuration information to connect to Amazon FSx as your data source.',
  },
)

export type FsxConfiguration = Static<typeof FsxConfigurationSchema>

export const TeamIdSchema = Type.String({
  ref: 'TeamId',
  pattern: '[A-Z0-9]*',
  minLength: 1,
  maxLength: 64,
})

export type TeamId = Static<typeof TeamIdSchema>

export const SlackEntitySchema = Type.Union(
  [
    Type.Literal('PUBLIC_CHANNEL'),
    Type.Literal('PRIVATE_CHANNEL'),
    Type.Literal('GROUP_MESSAGE'),
    Type.Literal('DIRECT_MESSAGE'),
  ],
  { ref: 'SlackEntity' },
)

export type SlackEntity = Static<typeof SlackEntitySchema>

export const SlackEntityListSchema = Type.Array(SlackEntitySchema, {
  ref: 'SlackEntityList',
  minItems: 1,
  maxItems: 4,
})

export type SlackEntityList = Static<typeof SlackEntityListSchema>

export const SinceCrawlDateSchema = Type.String({
  ref: 'SinceCrawlDate',
  pattern: '(20\\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\\d|2\\d|3[01])',
  minLength: 10,
  maxLength: 10,
})

export type SinceCrawlDate = Static<typeof SinceCrawlDateSchema>

export const LookBackPeriodSchema = Type.Integer({
  ref: 'LookBackPeriod',
  minimum: 0,
  maximum: 168,
})

export type LookBackPeriod = Static<typeof LookBackPeriodSchema>

export const PrivateChannelFilterSchema = Type.Array(StringSchema, { ref: 'PrivateChannelFilter' })

export type PrivateChannelFilter = Static<typeof PrivateChannelFilterSchema>

export const PublicChannelFilterSchema = Type.Array(StringSchema, { ref: 'PublicChannelFilter' })

export type PublicChannelFilter = Static<typeof PublicChannelFilterSchema>

export const SlackConfigurationSchema = Type.Object(
  {
    TeamId: Type.Intersect([
      TeamIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the team in the Slack workspace. For example, <i>T0123456789</i>.</p> <p>You can find your team ID in the URL of the main page of your Slack workspace. When you log in to Slack via a browser, you are directed to the URL of the main page. For example, <i>https://app.slack.com/client/<b>T0123456789</b>/...</i>.</p>',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Slack workspace team. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>slackToken—The user or bot token created in Slack. For more information on creating a token in Slack, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html#slack-authentication">Authentication for a Slack data source</a>.</p> </li> </ul>',
      }),
    ]),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Slack. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    SlackEntityList: Type.Intersect([
      SlackEntityListSchema,
      Type.Any({
        description:
          'Specify whether to index public channels, private channels, group messages, and direct messages. You can specify one or more of these options.',
      }),
    ]),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the Slack change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Slack.",
        }),
      ]),
    ),
    CrawlBotMessage: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to index bot messages from your Slack workspace team.',
        }),
      ]),
    ),
    ExcludeArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to exclude archived messages to index from your Slack workspace team.',
        }),
      ]),
    ),
    SinceCrawlDate: Type.Intersect([
      SinceCrawlDateSchema,
      Type.Any({
        description:
          'The date to start crawling your data from your Slack workspace team. The date must follow this format: <code>yyyy-mm-dd</code>.',
      }),
    ]),
    LookBackPeriod: Type.Optional(
      Type.Intersect([
        LookBackPeriodSchema,
        Type.Any({
          description:
            '<p>The number of hours for change log to look back from when you last synchronized your data. You can look back up to 7 days or 168 hours.</p> <p>Change log updates your index only if new content was added since you last synced your data. Updated or deleted content from before you last synced does not get updated in your index. To capture updated or deleted content before you last synced, set the <code>LookBackPeriod</code> to the number of hours you want change log to look back.</p>',
        }),
      ]),
    ),
    PrivateChannelFilter: Type.Optional(
      Type.Intersect([
        PrivateChannelFilterSchema,
        Type.Any({
          description:
            'The list of private channel names from your Slack workspace team. You use this if you want to index specific private channels, not all private channels. You can also use regular expression patterns to filter private channels.',
        }),
      ]),
    ),
    PublicChannelFilter: Type.Optional(
      Type.Intersect([
        PublicChannelFilterSchema,
        Type.Any({
          description:
            'The list of public channel names to index from your Slack workspace team. You use this if you want to index specific public channels, not all public channels. You can also use regular expression patterns to filter public channels.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain attached files in your Slack workspace team. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain attached files in your Slack workspace team. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    FieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Slack data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Slack fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Slack data source field names must exist in your Slack custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'SlackConfiguration',
    description: 'Provides the configuration information to connect to Slack as your data source.',
  },
)

export type SlackConfiguration = Static<typeof SlackConfigurationSchema>

export const EnterpriseIdSchema = Type.String({
  ref: 'EnterpriseId',
  pattern: '^[A-Z0-9]*$',
  minLength: 1,
  maxLength: 64,
})

export type EnterpriseId = Static<typeof EnterpriseIdSchema>

export const BoxConfigurationSchema = Type.Object(
  {
    EnterpriseId: Type.Intersect([
      EnterpriseIdSchema,
      Type.Any({
        description:
          'The identifier of the Box Enterprise platform. You can find the enterprise ID in the Box Developer Console settings or when you create an app in Box and download your authentication credentials. For example, <i>801234567</i>.',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Box platform. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>clientID—The identifier of the client OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>clientSecret—A set of characters known only to the OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>publicKeyId—The identifier of the public key contained within an identity certificate.</p> </li> <li> <p>privateKey—A set of characters that make up an encryption key.</p> </li> <li> <p>passphrase—A set of characters that act like a password.</p> </li> </ul> <p>You create an application in Box to generate the keys or credentials required for the secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-box.html">Using a Box data source</a>.</p>',
      }),
    ]),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the data source change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents.",
        }),
      ]),
    ),
    CrawlComments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index comments.' }),
      ]),
    ),
    CrawlTasks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index the contents of tasks.' }),
      ]),
    ),
    CrawlWebLinks: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index web links.' }),
      ]),
    ),
    FileFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box files to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
        }),
      ]),
    ),
    TaskFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box tasks to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
        }),
      ]),
    ),
    CommentFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
        }),
      ]),
    ),
    WebLinkFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box web links to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain files and folders in your Box platform. Files and folders that match the patterns are included in the index. Files and folders that don't match the patterns are excluded from the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain files and folders from your Box platform. Files and folders that match the patterns are excluded from the index.Files and folders that don't match the patterns are included in the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon VPC to connect to your Box. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BoxConfiguration',
    description: 'Provides the configuration information to connect to Box as your data source.',
  },
)

export type BoxConfiguration = Static<typeof BoxConfigurationSchema>

export const DomainSchema = Type.String({
  ref: 'Domain',
  pattern: '^(?!-)[A-Za-z0-9-].*(?<!-)$',
  minLength: 1,
  maxLength: 63,
})

export type Domain = Static<typeof DomainSchema>

export const FolderIdSchema = Type.String({ ref: 'FolderId', minLength: 1, maxLength: 500 })

export type FolderId = Static<typeof FolderIdSchema>

export const FolderIdListSchema = Type.Array(FolderIdSchema, { ref: 'FolderIdList' })

export type FolderIdList = Static<typeof FolderIdListSchema>

export const QuipConfigurationSchema = Type.Object(
  {
    Domain: Type.Intersect([
      DomainSchema,
      Type.Any({
        description:
          'The Quip site domain. For example, <i>https://quip-company.quipdomain.com/browse</i>. The domain in this example is "quipdomain".',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs that are required to connect to your Quip. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>accessToken—The token created in Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html">Using a Quip data source</a>.</p> </li> </ul>',
      }),
    ]),
    CrawlFileComments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index file comments.' }),
      ]),
    ),
    CrawlChatRooms: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index the contents of chat rooms.' }),
      ]),
    ),
    CrawlAttachments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index attachments.' }),
      ]),
    ),
    FolderIds: Type.Optional(
      Type.Intersect([
        FolderIdListSchema,
        Type.Any({
          description:
            'The identifiers of the Quip folders you want to index. You can find the folder ID in your browser URL when you access your folder in Quip. For example, <i>https://quip-company.quipdomain.com/zlLuOVNSarTL/folder-name</i>. The folder ID in this example is "zlLuOVNSarTL".',
        }),
      ]),
    ),
    ThreadFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip threads to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
        }),
      ]),
    ),
    MessageFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip messages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
        }),
      ]),
    ),
    AttachmentFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain files in your Quip file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain files in your Quip file system. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud (VPC) to connect to your Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'QuipConfiguration',
    description: 'Provides the configuration information to connect to Quip as your data source.',
  },
)

export type QuipConfiguration = Static<typeof QuipConfigurationSchema>

export const JiraAccountUrlSchema = Type.String({
  ref: 'JiraAccountUrl',
  pattern: '^https:\\/\\/[a-zA-Z0-9_\\-\\.]+(\\.atlassian\\.net\\/)$',
  minLength: 1,
  maxLength: 2048,
})

export type JiraAccountUrl = Static<typeof JiraAccountUrlSchema>

export const ProjectSchema = Type.Array(StringSchema, { ref: 'Project' })

export type Project = Static<typeof ProjectSchema>

export const IssueTypeSchema = Type.Array(StringSchema, { ref: 'IssueType' })

export type IssueType = Static<typeof IssueTypeSchema>

export const JiraStatusSchema = Type.Array(StringSchema, { ref: 'JiraStatus' })

export type JiraStatus = Static<typeof JiraStatusSchema>

export const IssueSubEntitySchema = Type.Union(
  [Type.Literal('COMMENTS'), Type.Literal('ATTACHMENTS'), Type.Literal('WORKLOGS')],
  { ref: 'IssueSubEntity' },
)

export type IssueSubEntity = Static<typeof IssueSubEntitySchema>

export const IssueSubEntityFilterSchema = Type.Array(IssueSubEntitySchema, {
  ref: 'IssueSubEntityFilter',
  minItems: 0,
  maxItems: 3,
})

export type IssueSubEntityFilter = Static<typeof IssueSubEntityFilterSchema>

export const JiraConfigurationSchema = Type.Object(
  {
    JiraAccountUrl: Type.Intersect([
      JiraAccountUrlSchema,
      Type.Any({
        description: 'The URL of the Jira account. For example, <i>company.atlassian.net</i>.',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of a secret in Secrets Manager contains the key-value pairs required to connect to your Jira data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>jiraId—The Jira user name or email.</p> </li> <li> <p>jiraCredentials—The Jira API token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-jira.html">Using a Jira data source</a>.</p> </li> </ul>',
      }),
    ]),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the Jira change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Jira.",
        }),
      ]),
    ),
    Project: Type.Optional(
      Type.Intersect([
        ProjectSchema,
        Type.Any({
          description:
            'Specify which projects to crawl in your Jira data source. You can specify one or more Jira project IDs.',
        }),
      ]),
    ),
    IssueType: Type.Optional(
      Type.Intersect([
        IssueTypeSchema,
        Type.Any({
          description:
            'Specify which issue types to crawl in your Jira data source. You can specify one or more of these options to crawl.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        JiraStatusSchema,
        Type.Any({
          description:
            'Specify which statuses to crawl in your Jira data source. You can specify one or more of these options to crawl.',
        }),
      ]),
    ),
    IssueSubEntityFilter: Type.Optional(
      Type.Intersect([
        IssueSubEntityFilterSchema,
        Type.Any({
          description:
            'Specify whether to crawl comments, attachments, and work logs. You can specify one or more of these options.',
        }),
      ]),
    ),
    AttachmentFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
        }),
      ]),
    ),
    CommentFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
        }),
      ]),
    ),
    IssueFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
        }),
      ]),
    ),
    ProjectFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira projects to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
        }),
      ]),
    ),
    WorkLogFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira work logs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain file paths, file names, and file types in your Jira data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain file paths, file names, and file types in your Jira data source. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Jira. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'JiraConfiguration',
    description: 'Provides the configuration information to connect to Jira as your data source.',
  },
)

export type JiraConfiguration = Static<typeof JiraConfigurationSchema>

export const OrganizationNameSchema = Type.String({
  ref: 'OrganizationName',
  pattern: '^[A-Za-z0-9_.-]+$',
  minLength: 1,
  maxLength: 60,
})

export type OrganizationName = Static<typeof OrganizationNameSchema>

export const SaaSConfigurationSchema = Type.Object(
  {
    OrganizationName: Type.Intersect([
      OrganizationNameSchema,
      Type.Any({
        description:
          'The name of the organization of the GitHub Enterprise Cloud (SaaS) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
      }),
    ]),
    HostUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The GitHub host URL or API endpoint URL. For example, <i>https://api.github.com</i>.',
      }),
    ]),
  },
  {
    ref: 'SaaSConfiguration',
    description:
      'Provides the configuration information to connect to GitHub Enterprise Cloud (SaaS).',
  },
)

export type SaaSConfiguration = Static<typeof SaaSConfigurationSchema>

export const OnPremiseConfigurationSchema = Type.Object(
  {
    HostUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The GitHub host URL or API endpoint URL. For example, <i>https://on-prem-host-url/api/v3/</i> ',
      }),
    ]),
    OrganizationName: Type.Intersect([
      OrganizationNameSchema,
      Type.Any({
        description:
          'The name of the organization of the GitHub Enterprise Server (in-premise) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
      }),
    ]),
    SslCertificateS3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to GitHub if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'OnPremiseConfiguration',
    description:
      'Provides the configuration information to connect to GitHub Enterprise Server (on premises).',
  },
)

export type OnPremiseConfiguration = Static<typeof OnPremiseConfigurationSchema>

export const TypeSchema = Type.Union([Type.Literal('SAAS'), Type.Literal('ON_PREMISE')], {
  ref: 'Type',
})

export type TypeType = Static<typeof TypeSchema>

export const GitHubDocumentCrawlPropertiesSchema = Type.Object(
  {
    CrawlRepositoryDocuments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index all files with a repository.' }),
      ]),
    ),
    CrawlIssue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index all issues within a repository.' }),
      ]),
    ),
    CrawlIssueComment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index all comments on issues.' }),
      ]),
    ),
    CrawlIssueCommentAttachment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to include all comment attachments for issues.',
        }),
      ]),
    ),
    CrawlPullRequest: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to index all pull requests within a repository.',
        }),
      ]),
    ),
    CrawlPullRequestComment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index all comments on pull requests.' }),
      ]),
    ),
    CrawlPullRequestCommentAttachment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to include all comment attachments for pull requests.',
        }),
      ]),
    ),
  },
  {
    ref: 'GitHubDocumentCrawlProperties',
    description:
      'Provides the configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
  },
)

export type GitHubDocumentCrawlProperties = Static<typeof GitHubDocumentCrawlPropertiesSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '^[A-Za-z0-9_.-]+$',
  minLength: 1,
  maxLength: 64,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const RepositoryNamesSchema = Type.Array(RepositoryNameSchema, { ref: 'RepositoryNames' })

export type RepositoryNames = Static<typeof RepositoryNamesSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const GitHubConfigurationSchema = Type.Object(
  {
    SaaSConfiguration: Type.Optional(
      Type.Intersect([
        SaaSConfigurationSchema,
        Type.Any({
          description: 'Configuration information to connect to GitHub Enterprise Cloud (SaaS).',
        }),
      ]),
    ),
    OnPremiseConfiguration: Type.Optional(
      Type.Intersect([
        OnPremiseConfigurationSchema,
        Type.Any({
          description:
            'Configuration information to connect to GitHub Enterprise Server (on premises).',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            'The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub Enterprise Server (on premises).',
        }),
      ]),
    ),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your GitHub. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>personalToken—The access token created in GitHub. For more information on creating a token in GitHub, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-github.html">Using a GitHub data source</a>.</p> </li> </ul>',
      }),
    ]),
    UseChangeLog: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>TRUE</code> to use the GitHub change log to determine which documents require updating in the index. Depending on the GitHub change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in GitHub.",
        }),
      ]),
    ),
    GitHubDocumentCrawlProperties: Type.Optional(
      Type.Intersect([
        GitHubDocumentCrawlPropertiesSchema,
        Type.Any({
          description:
            'Configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
        }),
      ]),
    ),
    RepositoryFilter: Type.Optional(
      Type.Intersect([
        RepositoryNamesSchema,
        Type.Any({
          description: 'A list of names of the specific repositories you want to index.',
        }),
      ]),
    ),
    InclusionFolderNamePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain folder names in your GitHub repository or repositories. Folder names that match the patterns are included in the index. Folder names that don't match the patterns are excluded from the index. If a folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
        }),
      ]),
    ),
    InclusionFileTypePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain file types in your GitHub repository or repositories. File types that match the patterns are included in the index. File types that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    InclusionFileNamePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain file names in your GitHub repository or repositories. File names that match the patterns are included in the index. File names that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionFolderNamePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain folder names in your GitHub repository or repositories. Folder names that match the patterns are excluded from the index. Folder names that don't match the patterns are included in the index. If a folder matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
        }),
      ]),
    ),
    ExclusionFileTypePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain file types in your GitHub repository or repositories. File types that match the patterns are excluded from the index. File types that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionFileNamePatterns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain file names in your GitHub repository or repositories. File names that match the patterns are excluded from the index. File names that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information of an Amazon Virtual Private Cloud to connect to your GitHub. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    GitHubRepositoryConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map GitHub repository attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubCommitConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub commits to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubIssueDocumentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubIssueCommentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubIssueAttachmentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubPullRequestCommentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubPullRequestDocumentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull requests to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
    GitHubPullRequestDocumentAttachmentConfigurationFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'GitHubConfiguration',
    description: 'Provides the configuration information to connect to GitHub as your data source.',
  },
)

export type GitHubConfiguration = Static<typeof GitHubConfigurationSchema>

export const SiteUrlSchema = Type.String({
  ref: 'SiteUrl',
  pattern: '^https:\\/\\/[a-zA-Z0-9_\\-\\.]+$',
  minLength: 1,
  maxLength: 2048,
})

export type SiteUrl = Static<typeof SiteUrlSchema>

export const SiteIdSchema = Type.String({
  ref: 'SiteId',
  pattern: '^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type SiteId = Static<typeof SiteIdSchema>

export const AlfrescoEntitySchema = Type.Union(
  [Type.Literal('wiki'), Type.Literal('blog'), Type.Literal('documentLibrary')],
  { ref: 'AlfrescoEntity' },
)

export type AlfrescoEntity = Static<typeof AlfrescoEntitySchema>

export const EntityFilterSchema = Type.Array(AlfrescoEntitySchema, {
  ref: 'EntityFilter',
  minItems: 1,
  maxItems: 3,
})

export type EntityFilter = Static<typeof EntityFilterSchema>

export const AlfrescoConfigurationSchema = Type.Object(
  {
    SiteUrl: Type.Intersect([
      SiteUrlSchema,
      Type.Any({
        description: 'The URL of the Alfresco site. For example, <i>https://hostname:8080</i>.',
      }),
    ]),
    SiteId: Type.Intersect([
      SiteIdSchema,
      Type.Any({
        description: 'The identifier of the Alfresco site. For example, <i>my-site</i>.',
      }),
    ]),
    SecretArn: Type.Intersect([
      SecretArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Alfresco data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The user name of the Alfresco account.</p> </li> <li> <p>password—The password of the Alfresco account.</p> </li> </ul>',
      }),
    ]),
    SslCertificateS3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to Alfresco if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
      }),
    ]),
    CrawlSystemFolders: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <code>TRUE</code> to index shared files.' }),
      ]),
    ),
    CrawlComments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>TRUE</code> to index comments of blogs and other content.',
        }),
      ]),
    ),
    EntityFilter: Type.Optional(
      Type.Intersect([
        EntityFilterSchema,
        Type.Any({
          description:
            'Specify whether to index document libraries, wikis, or blogs. You can specify one or more of these options.',
        }),
      ]),
    ),
    DocumentLibraryFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco document libraries to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
        }),
      ]),
    ),
    BlogFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
        }),
      ]),
    ),
    WikiFieldMappings: Type.Optional(
      Type.Intersect([
        DataSourceToIndexFieldMappingListSchema,
        Type.Any({
          description:
            'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco wikis to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
        }),
      ]),
    ),
    InclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to include certain files in your Alfresco data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    ExclusionPatterns: Type.Optional(
      Type.Intersect([
        DataSourceInclusionsExclusionsStringsSchema,
        Type.Any({
          description:
            "A list of regular expression patterns to exclude certain files in your Alfresco data source. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Alfresco. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlfrescoConfiguration',
    description:
      '<p>Provides the configuration information to connect to Alfresco as your data source.</p> <note> <p>Alfresco data source connector is currently in preview mode. Basic authentication is currently supported. If you would like to use Alfresco connector in production, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> </note>',
  },
)

export type AlfrescoConfiguration = Static<typeof AlfrescoConfigurationSchema>

export const TemplateSchema = Type.Object(
  {},
  {
    ref: 'Template',
    description:
      '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
  },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateConfigurationSchema = Type.Object(
  {
    Template: Type.Optional(
      Type.Intersect([
        TemplateSchema,
        Type.Any({
          description:
            '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateConfiguration',
    description:
      'Provides a template for the configuration information to connect to your data source.',
  },
)

export type TemplateConfiguration = Static<typeof TemplateConfigurationSchema>

export const DataSourceConfigurationSchema = Type.Object(
  {
    S3Configuration: Type.Optional(
      Type.Intersect([
        S3DataSourceConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to an Amazon S3 bucket as your data source.',
        }),
      ]),
    ),
    SharePointConfiguration: Type.Optional(
      Type.Intersect([
        SharePointConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
        }),
      ]),
    ),
    DatabaseConfiguration: Type.Optional(
      Type.Intersect([
        DatabaseConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to a database as your data source.',
        }),
      ]),
    ),
    SalesforceConfiguration: Type.Optional(
      Type.Intersect([
        SalesforceConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Salesforce as your data source.',
        }),
      ]),
    ),
    OneDriveConfiguration: Type.Optional(
      Type.Intersect([
        OneDriveConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Microsoft OneDrive as your data source.',
        }),
      ]),
    ),
    ServiceNowConfiguration: Type.Optional(
      Type.Intersect([
        ServiceNowConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to ServiceNow as your data source.',
        }),
      ]),
    ),
    ConfluenceConfiguration: Type.Optional(
      Type.Intersect([
        ConfluenceConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Confluence as your data source.',
        }),
      ]),
    ),
    GoogleDriveConfiguration: Type.Optional(
      Type.Intersect([
        GoogleDriveConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Google Drive as your data source.',
        }),
      ]),
    ),
    WebCrawlerConfiguration: Type.Optional(WebCrawlerConfigurationSchema),
    WorkDocsConfiguration: Type.Optional(
      Type.Intersect([
        WorkDocsConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Amazon WorkDocs as your data source.',
        }),
      ]),
    ),
    FsxConfiguration: Type.Optional(
      Type.Intersect([
        FsxConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Amazon FSx as your data source.',
        }),
      ]),
    ),
    SlackConfiguration: Type.Optional(
      Type.Intersect([
        SlackConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Slack as your data source.',
        }),
      ]),
    ),
    BoxConfiguration: Type.Optional(
      Type.Intersect([
        BoxConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Box as your data source.',
        }),
      ]),
    ),
    QuipConfiguration: Type.Optional(
      Type.Intersect([
        QuipConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Quip as your data source.',
        }),
      ]),
    ),
    JiraConfiguration: Type.Optional(
      Type.Intersect([
        JiraConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Jira as your data source.',
        }),
      ]),
    ),
    GitHubConfiguration: Type.Optional(
      Type.Intersect([
        GitHubConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to GitHub as your data source.',
        }),
      ]),
    ),
    AlfrescoConfiguration: Type.Optional(
      Type.Intersect([
        AlfrescoConfigurationSchema,
        Type.Any({
          description:
            'Provides the configuration information to connect to Alfresco as your data source.',
        }),
      ]),
    ),
    TemplateConfiguration: Type.Optional(
      Type.Intersect([
        TemplateConfigurationSchema,
        Type.Any({
          description:
            'Provides a template for the configuration information to connect to your data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceConfiguration',
    description: 'Provides the configuration information for an Amazon Kendra data source.',
  },
)

export type DataSourceConfiguration = Static<typeof DataSourceConfigurationSchema>

export const ScanScheduleSchema = Type.String({ ref: 'ScanSchedule' })

export type ScanSchedule = Static<typeof ScanScheduleSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The key for the tag. Keys are not case sensitive and must be unique for the index, FAQ, or data source.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The value associated with the tag. The value may be an empty string but it can't be null.",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A list of key/value pairs that identify an index, FAQ, or data source. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const LanguageCodeSchema = Type.String({
  ref: 'LanguageCode',
  pattern: '[a-zA-Z-]*',
  minLength: 2,
  maxLength: 10,
  description:
    'The code for a language. The default language is English. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
})

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const CreateDataSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DataSourceNameSchema,
      Type.Any({ description: 'A name for the data source connector.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index you want to use with the data source connector.',
      }),
    ]),
    Type: Type.Intersect([
      DataSourceTypeSchema,
      Type.Any({
        description: 'The type of data source repository. For example, <code>SHAREPOINT</code>.',
      }),
    ]),
    Configuration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({
          description:
            "<p>Configuration information to connect to your data source repository.</p> <p>You can't specify the <code>Configuration</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>Configuration</code> parameter is required for all other data sources.</p>",
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the data source connector.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScanScheduleSchema,
        Type.Any({
          description:
            "<p>Sets the frequency for Amazon Kendra to check the documents in your data source repository and update the index. If you don't set a schedule Amazon Kendra will not periodically update the index. You can call the <code>StartDataSourceSyncJob</code> API to update the index.</p> <p>Specify a <code>cron-</code> format schedule string or an empty string to indicate that the index is updated on demand.</p> <p>You can't specify the <code>Schedule</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p>",
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra.</a>.</p> <p>You can\'t specify the <code>RoleArn</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>RoleArn</code> parameter is required for all other data sources.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify or categorize the data source connector. You can also use tags to help control access to the data source connector. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create a data source connector. Multiple calls to the <code>CreateDataSource</code> API with the same client token will create only one data source connector.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This allows you to support a language for all documents when creating the data source connector. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
    CustomDocumentEnrichmentConfiguration: Type.Optional(
      Type.Intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceRequest' },
)

export type CreateDataSourceRequest = Static<typeof CreateDataSourceRequestSchema>

export const CreateExperienceResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
  },
  { ref: 'CreateExperienceResponse' },
)

export type CreateExperienceResponse = Static<typeof CreateExperienceResponseSchema>

export const ExperienceNameSchema = Type.String({
  ref: 'ExperienceName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export type ExperienceName = Static<typeof ExperienceNameSchema>

export const DataSourceIdListSchema = Type.Array(DataSourceIdSchema, {
  ref: 'DataSourceIdList',
  minItems: 1,
  maxItems: 100,
})

export type DataSourceIdList = Static<typeof DataSourceIdListSchema>

export const FaqIdSchema = Type.String({
  ref: 'FaqId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type FaqId = Static<typeof FaqIdSchema>

export const FaqIdsListSchema = Type.Array(FaqIdSchema, {
  ref: 'FaqIdsList',
  minItems: 1,
  maxItems: 100,
})

export type FaqIdsList = Static<typeof FaqIdsListSchema>

export const ContentSourceConfigurationSchema = Type.Object(
  {
    DataSourceIds: Type.Optional(
      Type.Intersect([
        DataSourceIdListSchema,
        Type.Any({
          description:
            'The identifier of the data sources you want to use for your Amazon Kendra experience.',
        }),
      ]),
    ),
    FaqIds: Type.Optional(
      Type.Intersect([
        FaqIdsListSchema,
        Type.Any({
          description:
            'The identifier of the FAQs that you want to use for your Amazon Kendra experience.',
        }),
      ]),
    ),
    DirectPutContent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to use documents you indexed directly using the <code>BatchPutDocument</code> API.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContentSourceConfiguration',
    description:
      'Provides the configuration information for your content sources, such as data sources, FAQs, and content indexed directly via <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html">BatchPutDocument</a>.',
  },
)

export type ContentSourceConfiguration = Static<typeof ContentSourceConfigurationSchema>

export const IdentityAttributeNameSchema = Type.String({
  ref: 'IdentityAttributeName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export type IdentityAttributeName = Static<typeof IdentityAttributeNameSchema>

export const UserIdentityConfigurationSchema = Type.Object(
  {
    IdentityAttributeName: Type.Optional(
      Type.Intersect([
        IdentityAttributeNameSchema,
        Type.Any({
          description:
            'The IAM Identity Center field name that contains the identifiers of your users, such as their emails. This is used for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a> and for granting access to your Amazon Kendra experience. You must set up IAM Identity Center with Amazon Kendra. You must include your users and groups in your Access Control List when you ingest documents into your index. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserIdentityConfiguration',
    description: 'Provides the configuration information for the identifiers of your users.',
  },
)

export type UserIdentityConfiguration = Static<typeof UserIdentityConfigurationSchema>

export const ExperienceConfigurationSchema = Type.Object(
  {
    ContentSourceConfiguration: Type.Optional(
      Type.Intersect([
        ContentSourceConfigurationSchema,
        Type.Any({
          description:
            'The identifiers of your data sources and FAQs. Or, you can specify that you want to use documents indexed via the <code>BatchPutDocument</code> API. This is the content you want to use for your Amazon Kendra experience.',
        }),
      ]),
    ),
    UserIdentityConfiguration: Type.Optional(
      Type.Intersect([
        UserIdentityConfigurationSchema,
        Type.Any({
          description:
            'The IAM Identity Center field name that contains the identifiers of your users, such as their emails.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperienceConfiguration',
    description:
      'Provides the configuration information for your Amazon Kendra experience. This includes the data source IDs and/or FAQ IDs, and user or group information to grant access to your Amazon Kendra experience.',
  },
)

export type ExperienceConfiguration = Static<typeof ExperienceConfigurationSchema>

export const CreateExperienceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ExperienceNameSchema,
      Type.Any({ description: 'A name for your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to access <code>Query</code> API, <code>GetQuerySuggestions</code> API, and other required APIs. The role also must include permission to access IAM Identity Center (successor to Single Sign-On) that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ExperienceConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for your Amazon Kendra experience.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create your Amazon Kendra experience. Multiple calls to the <code>CreateExperience</code> API with the same client token creates only one Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  { ref: 'CreateExperienceRequest' },
)

export type CreateExperienceRequest = Static<typeof CreateExperienceRequestSchema>

export const CreateFaqResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([FaqIdSchema, Type.Any({ description: 'The identifier of the FAQ.' })]),
    ),
  },
  { ref: 'CreateFaqResponse' },
)

export type CreateFaqResponse = Static<typeof CreateFaqResponseSchema>

export const FaqNameSchema = Type.String({
  ref: 'FaqName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type FaqName = Static<typeof FaqNameSchema>

export const FaqFileFormatSchema = Type.Union(
  [Type.Literal('CSV'), Type.Literal('CSV_WITH_HEADER'), Type.Literal('JSON')],
  { ref: 'FaqFileFormat' },
)

export type FaqFileFormat = Static<typeof FaqFileFormatSchema>

export const CreateFaqRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the FAQ.' }),
    ]),
    Name: Type.Intersect([FaqNameSchema, Type.Any({ description: 'A name for the FAQ.' })]),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description for the FAQ.' })]),
    ),
    S3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({ description: 'The path to the FAQ file in S3.' }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access the S3 bucket that contains the FAQs. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify the FAQ. You can use the tags to identify and organize your resources and to control access to resources.',
        }),
      ]),
    ),
    FileFormat: Type.Optional(
      Type.Intersect([
        FaqFileFormatSchema,
        Type.Any({
          description:
            '<p>The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that includes customs attributes in a header, and a JSON format that includes custom attributes.</p> <p>The format must match the format of the file stored in the S3 bucket identified in the <code>S3Path</code> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-creating-faq.html">Adding questions and answers</a>.</p>',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create a FAQ. Multiple calls to the <code>CreateFaqRequest</code> API with the same client token will create only one FAQ. ',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This allows you to support a language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFaqRequest' },
)

export type CreateFaqRequest = Static<typeof CreateFaqRequestSchema>

export const FeaturedResultsSetNameSchema = Type.String({
  ref: 'FeaturedResultsSetName',
  pattern: '[a-zA-Z0-9][ a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export type FeaturedResultsSetName = Static<typeof FeaturedResultsSetNameSchema>

export const FeaturedResultsSetDescriptionSchema = Type.String({
  ref: 'FeaturedResultsSetDescription',
  pattern: '^\\P{C}*$',
  minLength: 0,
  maxLength: 1000,
})

export type FeaturedResultsSetDescription = Static<typeof FeaturedResultsSetDescriptionSchema>

export const FeaturedResultsSetStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'FeaturedResultsSetStatus' },
)

export type FeaturedResultsSetStatus = Static<typeof FeaturedResultsSetStatusSchema>

export const QueryTextSchema = Type.String({ ref: 'QueryText', minLength: 1, maxLength: 1000 })

export type QueryText = Static<typeof QueryTextSchema>

export const QueryTextListSchema = Type.Array(QueryTextSchema, {
  ref: 'QueryTextList',
  minItems: 0,
  maxItems: 49,
})

export type QueryTextList = Static<typeof QueryTextListSchema>

export const FeaturedDocumentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({
          description:
            'The identifier of the document to feature in the search results. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturedDocument',
    description:
      "A featured document. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  },
)

export type FeaturedDocument = Static<typeof FeaturedDocumentSchema>

export const FeaturedDocumentListSchema = Type.Array(FeaturedDocumentSchema, {
  ref: 'FeaturedDocumentList',
})

export type FeaturedDocumentList = Static<typeof FeaturedDocumentListSchema>

export const FeaturedResultsSetSchema = Type.Object(
  {
    FeaturedResultsSetId: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetIdSchema,
        Type.Any({ description: 'The identifier of the set of featured results.' }),
      ]),
    ),
    FeaturedResultsSetName: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetNameSchema,
        Type.Any({ description: 'The name for the set of featured results.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetDescriptionSchema,
        Type.Any({ description: 'The description for the set of featured results.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetStatusSchema,
        Type.Any({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    QueryTexts: Type.Optional(
      Type.Intersect([
        QueryTextListSchema,
        Type.Any({
          description:
            "<p>The list of queries for featuring results.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify 'Kendra', queries such as 'How does kendra semantically rank results?' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>",
        }),
      ]),
    ),
    FeaturedDocuments: Type.Optional(
      Type.Intersect([
        FeaturedDocumentListSchema,
        Type.Any({
          description:
            '<p>The list of document IDs for the documents you want to feature at the top of the search results page. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.</p> <p>You can add up to four featured documents. You can request to increase this limit by contacting <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify \'Kendra\', queries such as \'How does kendra semantically rank results?\' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The Unix timestamp when the set of featured results was last updated.',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The Unix timestamp when the set of featured results was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturedResultsSet',
    description:
      "A set of featured results that are displayed at the top of your search results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  },
)

export type FeaturedResultsSet = Static<typeof FeaturedResultsSetSchema>

export const CreateFeaturedResultsSetResponseSchema = Type.Object(
  {
    FeaturedResultsSet: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetSchema,
        Type.Any({
          description:
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was created, and more.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFeaturedResultsSetResponse' },
)

export type CreateFeaturedResultsSetResponse = Static<typeof CreateFeaturedResultsSetResponseSchema>

export const CreateFeaturedResultsSetRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index that you want to use for featuring results.',
      }),
    ]),
    FeaturedResultsSetName: Type.Intersect([
      FeaturedResultsSetNameSchema,
      Type.Any({ description: 'A name for the set of featured results.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetDescriptionSchema,
        Type.Any({ description: 'A description for the set of featured results.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create a set of featured results. Multiple calls to the <code>CreateFeaturedResultsSet</code> API with the same client token will create only one featured results set.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetStatusSchema,
        Type.Any({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    QueryTexts: Type.Optional(
      Type.Intersect([
        QueryTextListSchema,
        Type.Any({
          description:
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
    FeaturedDocuments: Type.Optional(
      Type.Intersect([
        FeaturedDocumentListSchema,
        Type.Any({
          description:
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify or categorize the featured results set. You can also use tags to help control access to the featured results set. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols:_ . : / = + - @.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFeaturedResultsSetRequest' },
)

export type CreateFeaturedResultsSetRequest = Static<typeof CreateFeaturedResultsSetRequestSchema>

export const FeaturedResultsConflictExceptionSchema = Type.Any({
  ref: 'FeaturedResultsConflictException',
})

export type FeaturedResultsConflictException = Static<typeof FeaturedResultsConflictExceptionSchema>

export const CreateIndexResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({
          description:
            'The identifier of the index. Use this identifier when you query an index, set up a data source, or index a document.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIndexResponse' },
)

export type CreateIndexResponse = Static<typeof CreateIndexResponseSchema>

export const IndexNameSchema = Type.String({
  ref: 'IndexName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 1000,
})

export type IndexName = Static<typeof IndexNameSchema>

export const IndexEditionSchema = Type.Union(
  [Type.Literal('DEVELOPER_EDITION'), Type.Literal('ENTERPRISE_EDITION')],
  { ref: 'IndexEdition' },
)

export type IndexEdition = Static<typeof IndexEditionSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId', minLength: 1, maxLength: 2048 })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const ServerSideEncryptionConfigurationSchema = Type.Object(
  {
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "The identifier of the KMS key. Amazon Kendra doesn't support asymmetric keys.",
        }),
      ]),
    ),
  },
  {
    ref: 'ServerSideEncryptionConfiguration',
    description:
      "Provides the identifier of the KMS key used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric keys.",
  },
)

export type ServerSideEncryptionConfiguration = Static<
  typeof ServerSideEncryptionConfigurationSchema
>

export const KeyLocationSchema = Type.Union([Type.Literal('URL'), Type.Literal('SECRET_MANAGER')], {
  ref: 'KeyLocation',
})

export type KeyLocation = Static<typeof KeyLocationSchema>

export const UserNameAttributeFieldSchema = Type.String({
  ref: 'UserNameAttributeField',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100,
})

export type UserNameAttributeField = Static<typeof UserNameAttributeFieldSchema>

export const GroupAttributeFieldSchema = Type.String({
  ref: 'GroupAttributeField',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100,
})

export type GroupAttributeField = Static<typeof GroupAttributeFieldSchema>

export const IssuerSchema = Type.String({
  ref: 'Issuer',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 65,
})

export type Issuer = Static<typeof IssuerSchema>

export const ClaimRegexSchema = Type.String({
  ref: 'ClaimRegex',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100,
})

export type ClaimRegex = Static<typeof ClaimRegexSchema>

export const JwtTokenTypeConfigurationSchema = Type.Object(
  {
    KeyLocation: Type.Intersect([
      KeyLocationSchema,
      Type.Any({ description: 'The location of the key.' }),
    ]),
    URL: Type.Optional(
      Type.Intersect([UrlSchema, Type.Any({ description: 'The signing key URL.' })]),
    ),
    SecretManagerArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the secret.' }),
      ]),
    ),
    UserNameAttributeField: Type.Optional(
      Type.Intersect([
        UserNameAttributeFieldSchema,
        Type.Any({ description: 'The user name attribute field.' }),
      ]),
    ),
    GroupAttributeField: Type.Optional(
      Type.Intersect([
        GroupAttributeFieldSchema,
        Type.Any({ description: 'The group attribute field.' }),
      ]),
    ),
    Issuer: Type.Optional(
      Type.Intersect([IssuerSchema, Type.Any({ description: 'The issuer of the token.' })]),
    ),
    ClaimRegex: Type.Optional(
      Type.Intersect([
        ClaimRegexSchema,
        Type.Any({ description: 'The regular expression that identifies the claim.' }),
      ]),
    ),
  },
  {
    ref: 'JwtTokenTypeConfiguration',
    description: 'Provides the configuration information for the JWT token type.',
  },
)

export type JwtTokenTypeConfiguration = Static<typeof JwtTokenTypeConfigurationSchema>

export const JsonTokenTypeConfigurationSchema = Type.Object(
  {
    UserNameAttributeField: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The user name attribute field.' }),
    ]),
    GroupAttributeField: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The group attribute field.' }),
    ]),
  },
  {
    ref: 'JsonTokenTypeConfiguration',
    description: 'Provides the configuration information for the JSON token type.',
  },
)

export type JsonTokenTypeConfiguration = Static<typeof JsonTokenTypeConfigurationSchema>

export const UserTokenConfigurationSchema = Type.Object(
  {
    JwtTokenTypeConfiguration: Type.Optional(
      Type.Intersect([
        JwtTokenTypeConfigurationSchema,
        Type.Any({ description: 'Information about the JWT token type configuration.' }),
      ]),
    ),
    JsonTokenTypeConfiguration: Type.Optional(
      Type.Intersect([
        JsonTokenTypeConfigurationSchema,
        Type.Any({ description: 'Information about the JSON token type configuration.' }),
      ]),
    ),
  },
  {
    ref: 'UserTokenConfiguration',
    description: 'Provides the configuration information for a token.',
  },
)

export type UserTokenConfiguration = Static<typeof UserTokenConfigurationSchema>

export const UserTokenConfigurationListSchema = Type.Array(UserTokenConfigurationSchema, {
  ref: 'UserTokenConfigurationList',
  maxItems: 1,
})

export type UserTokenConfigurationList = Static<typeof UserTokenConfigurationListSchema>

export const UserContextPolicySchema = Type.Union(
  [Type.Literal('ATTRIBUTE_FILTER'), Type.Literal('USER_TOKEN')],
  { ref: 'UserContextPolicy' },
)

export type UserContextPolicy = Static<typeof UserContextPolicySchema>

export const UserGroupResolutionModeSchema = Type.Union(
  [Type.Literal('AWS_SSO'), Type.Literal('NONE')],
  { ref: 'UserGroupResolutionMode' },
)

export type UserGroupResolutionMode = Static<typeof UserGroupResolutionModeSchema>

export const UserGroupResolutionConfigurationSchema = Type.Object(
  {
    UserGroupResolutionMode: Type.Intersect([
      UserGroupResolutionModeSchema,
      Type.Any({
        description:
          'The identity store provider (mode) you want to use to get users and groups. IAM Identity Center (successor to Single Sign-On) is currently the only available mode. Your users and groups must exist in an IAM Identity Center identity source in order to use this mode.',
      }),
    ]),
  },
  {
    ref: 'UserGroupResolutionConfiguration',
    description:
      '<p>Provides the configuration information to get users and groups from an IAM Identity Center (successor to Single Sign-On) identity source. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can also use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_PutPrincipalMapping.html">PutPrincipalMapping</a> API to map users to their groups so that you only need to provide the user ID when you issue the query.</p> <p>To set up an IAM Identity Center identity source in the console to use with Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>. You must also grant the required permissions to use IAM Identity Center with Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-aws-sso">IAM roles for IAM Identity Center</a>.</p> <p>Amazon Kendra currently does not support using <code>UserGroupResolutionConfiguration</code> with an Amazon Web Services organization member account for your IAM Identity Center identify source. You must create your index in the management account for the organization in order to use <code>UserGroupResolutionConfiguration</code>.</p>',
  },
)

export type UserGroupResolutionConfiguration = Static<typeof UserGroupResolutionConfigurationSchema>

export const CreateIndexRequestSchema = Type.Object(
  {
    Name: Type.Intersect([IndexNameSchema, Type.Any({ description: 'A name for the index.' })]),
    Edition: Type.Optional(
      Type.Intersect([
        IndexEditionSchema,
        Type.Any({
          description:
            '<p>The Amazon Kendra edition to use for the index. Choose <code>DEVELOPER_EDITION</code> for indexes intended for development, testing, or proof of concept. Use <code>ENTERPRISE_EDITION</code> for production. Once you set the edition for an index, it can\'t be changed.</p> <p>The <code>Edition</code> parameter is optional. If you don\'t supply a value, the default is <code>ENTERPRISE_EDITION</code>.</p> <p>For more information on quota limits for Enterprise and Developer editions, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your Amazon CloudWatch logs and metrics. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
    ]),
    ServerSideEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        ServerSideEncryptionConfigurationSchema,
        Type.Any({
          description:
            "The identifier of the KMS customer managed key (CMK) that's used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric CMKs.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the index.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create an index. Multiple calls to the <code>CreateIndex</code> API with the same client token will create only one index.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify or categorize the index. You can also use tags to help control access to the index. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
      ]),
    ),
    UserTokenConfigurations: Type.Optional(
      Type.Intersect([
        UserTokenConfigurationListSchema,
        Type.Any({ description: 'The user token configuration.' }),
      ]),
    ),
    UserContextPolicy: Type.Optional(
      Type.Intersect([
        UserContextPolicySchema,
        Type.Any({
          description:
            '<p>The user context policy.</p> <dl> <dt>ATTRIBUTE_FILTER</dt> <dd> <p>All indexed content is searchable and displayable for all users. If you want to filter search results on user context, you can use the attribute filters of <code>_user_id</code> and <code>_group_ids</code> or you can provide user and group information in <code>UserContext</code>. </p> </dd> <dt>USER_TOKEN</dt> <dd> <p>Enables token-based user access control to filter search results on user context. All documents with no access control and all documents accessible to the user will be searchable and displayable. </p> </dd> </dl>',
        }),
      ]),
    ),
    UserGroupResolutionConfiguration: Type.Optional(
      Type.Intersect([
        UserGroupResolutionConfigurationSchema,
        Type.Any({
          description:
            'Gets users and groups from IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIndexRequest' },
)

export type CreateIndexRequest = Static<typeof CreateIndexRequestSchema>

export const QuerySuggestionsBlockListIdSchema = Type.String({
  ref: 'QuerySuggestionsBlockListId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 36,
  maxLength: 36,
})

export type QuerySuggestionsBlockListId = Static<typeof QuerySuggestionsBlockListIdSchema>

export const CreateQuerySuggestionsBlockListResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListIdSchema,
        Type.Any({ description: 'The identifier of the block list.' }),
      ]),
    ),
  },
  { ref: 'CreateQuerySuggestionsBlockListResponse' },
)

export type CreateQuerySuggestionsBlockListResponse = Static<
  typeof CreateQuerySuggestionsBlockListResponseSchema
>

export const QuerySuggestionsBlockListNameSchema = Type.String({
  ref: 'QuerySuggestionsBlockListName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 100,
})

export type QuerySuggestionsBlockListName = Static<typeof QuerySuggestionsBlockListNameSchema>

export const CreateQuerySuggestionsBlockListRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index you want to create a query suggestions block list for.',
      }),
    ]),
    Name: Type.Intersect([
      QuerySuggestionsBlockListNameSchema,
      Type.Any({
        description:
          "<p>A name for the block list.</p> <p>For example, the name 'offensive-words', which includes all offensive words that could appear in user queries and need to be blocked from suggestions.</p>",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            '<p>A description for the block list.</p> <p>For example, the description "List of all offensive words that can appear in user queries and need to be blocked from suggestions."</p>',
        }),
      ]),
    ),
    SourceS3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          '<p>The S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create a query suggestions block list.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the block list text file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify or categorize the block list. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQuerySuggestionsBlockListRequest' },
)

export type CreateQuerySuggestionsBlockListRequest = Static<
  typeof CreateQuerySuggestionsBlockListRequestSchema
>

export const ThesaurusIdSchema = Type.String({
  ref: 'ThesaurusId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type ThesaurusId = Static<typeof ThesaurusIdSchema>

export const CreateThesaurusResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ThesaurusIdSchema,
        Type.Any({ description: 'The identifier of the thesaurus. ' }),
      ]),
    ),
  },
  { ref: 'CreateThesaurusResponse' },
)

export type CreateThesaurusResponse = Static<typeof CreateThesaurusResponseSchema>

export const ThesaurusNameSchema = Type.String({
  ref: 'ThesaurusName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 100,
})

export type ThesaurusName = Static<typeof ThesaurusNameSchema>

export const CreateThesaurusRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the thesaurus.' }),
    ]),
    Name: Type.Intersect([
      ThesaurusNameSchema,
      Type.Any({ description: 'A name for the thesaurus.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the thesaurus.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the thesaurus file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of key-value pairs that identify or categorize the thesaurus. You can also use tags to help control access to the thesaurus. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
      ]),
    ),
    SourceS3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({ description: 'The path to the thesaurus file in S3.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenNameSchema,
        Type.Any({
          description:
            'A token that you provide to identify the request to create a thesaurus. Multiple calls to the <code>CreateThesaurus</code> API with the same client token will create only one thesaurus. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateThesaurusRequest' },
)

export type CreateThesaurusRequest = Static<typeof CreateThesaurusRequestSchema>

export const DeleteAccessControlConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAccessControlConfigurationResponse' },
)

export type DeleteAccessControlConfigurationResponse = Static<
  typeof DeleteAccessControlConfigurationResponseSchema
>

export const DeleteAccessControlConfigurationRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for an access control configuration.' }),
    ]),
    Id: Type.Intersect([
      AccessControlConfigurationIdSchema,
      Type.Any({
        description: 'The identifier of the access control configuration you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteAccessControlConfigurationRequest' },
)

export type DeleteAccessControlConfigurationRequest = Static<
  typeof DeleteAccessControlConfigurationRequestSchema
>

export const DeleteDataSourceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector you want to delete.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
  },
  { ref: 'DeleteDataSourceRequest' },
)

export type DeleteDataSourceRequest = Static<typeof DeleteDataSourceRequestSchema>

export const DeleteExperienceResponseSchema = Type.Object({}, { ref: 'DeleteExperienceResponse' })

export type DeleteExperienceResponse = Static<typeof DeleteExperienceResponseSchema>

export const DeleteExperienceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({
        description: 'The identifier of your Amazon Kendra experience you want to delete.',
      }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
  },
  { ref: 'DeleteExperienceRequest' },
)

export type DeleteExperienceRequest = Static<typeof DeleteExperienceRequestSchema>

export const DeleteFaqRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      FaqIdSchema,
      Type.Any({ description: 'The identifier of the FAQ you want to remove.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the FAQ.' }),
    ]),
  },
  { ref: 'DeleteFaqRequest' },
)

export type DeleteFaqRequest = Static<typeof DeleteFaqRequestSchema>

export const DeleteIndexRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index you want to delete.' }),
    ]),
  },
  { ref: 'DeleteIndexRequest' },
)

export type DeleteIndexRequest = Static<typeof DeleteIndexRequestSchema>

export const GroupIdSchema = Type.String({
  ref: 'GroupId',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 1024,
})

export type GroupId = Static<typeof GroupIdSchema>

export const PrincipalOrderingIdSchema = Type.Integer({
  ref: 'PrincipalOrderingId',
  minimum: 0,
  maximum: 32535158400000,
})

export type PrincipalOrderingId = Static<typeof PrincipalOrderingIdSchema>

export const DeletePrincipalMappingRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index you want to delete a group from.' }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            '<p>The identifier of the data source you want to delete a group from.</p> <p>A group can be tied to multiple data sources. You can delete a group from accessing documents in a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. You want to delete "Research" and "Engineering" groups from Salesforce, so that these groups cannot access customer-related documents stored in Salesforce. Only "Sales and Marketing" should access documents in the Salesforce data source.</p>',
        }),
      ]),
    ),
    GroupId: Type.Intersect([
      GroupIdSchema,
      Type.Any({ description: 'The identifier of the group you want to delete.' }),
    ]),
    OrderingId: Type.Optional(
      Type.Intersect([
        PrincipalOrderingIdSchema,
        Type.Any({
          description:
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>DELETE</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>DELETE</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>DELETE</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DeletePrincipalMappingRequest' },
)

export type DeletePrincipalMappingRequest = Static<typeof DeletePrincipalMappingRequestSchema>

export const DeleteQuerySuggestionsBlockListRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the block list.' }),
    ]),
    Id: Type.Intersect([
      QuerySuggestionsBlockListIdSchema,
      Type.Any({ description: 'The identifier of the block list you want to delete.' }),
    ]),
  },
  { ref: 'DeleteQuerySuggestionsBlockListRequest' },
)

export type DeleteQuerySuggestionsBlockListRequest = Static<
  typeof DeleteQuerySuggestionsBlockListRequestSchema
>

export const DeleteThesaurusRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ThesaurusIdSchema,
      Type.Any({ description: 'The identifier of the thesaurus you want to delete.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the thesaurus.' }),
    ]),
  },
  { ref: 'DeleteThesaurusRequest' },
)

export type DeleteThesaurusRequest = Static<typeof DeleteThesaurusRequestSchema>

export const DescribeAccessControlConfigurationResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      AccessControlConfigurationNameSchema,
      Type.Any({ description: 'The name for the access control configuration.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the access control configuration.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message containing details if there are issues processing the access control configuration.',
        }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description:
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
      ]),
    ),
    HierarchicalAccessControlList: Type.Optional(
      Type.Intersect([
        HierarchicalPrincipalListSchema,
        Type.Any({
          description:
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccessControlConfigurationResponse' },
)

export type DescribeAccessControlConfigurationResponse = Static<
  typeof DescribeAccessControlConfigurationResponseSchema
>

export const DescribeAccessControlConfigurationRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for an access control configuration.' }),
    ]),
    Id: Type.Intersect([
      AccessControlConfigurationIdSchema,
      Type.Any({
        description:
          'The identifier of the access control configuration you want to get information on.',
      }),
    ]),
  },
  { ref: 'DescribeAccessControlConfigurationRequest' },
)

export type DescribeAccessControlConfigurationRequest = Static<
  typeof DescribeAccessControlConfigurationRequestSchema
>

export const DataSourceStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE'),
  ],
  { ref: 'DataSourceStatus' },
)

export type DataSourceStatus = Static<typeof DataSourceStatusSchema>

export const DescribeDataSourceResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({ description: 'The identifier of the data source connector.' }),
      ]),
    ),
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({
          description: 'The identifier of the index used with the data source connector.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DataSourceNameSchema,
        Type.Any({ description: 'The name for the data source connector.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({
          description: 'The type of the data source. For example, <code>SHAREPOINT</code>.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({
          description:
            'Configuration details for the data source connector. This shows how the data source is configured. The configuration options for a data source depend on the data source provider.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the data source connector was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when the data source connector was last updated.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the data source connector.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataSourceStatusSchema,
        Type.Any({
          description:
            'The current status of the data source connector. When the status is <code>ACTIVE</code> the data source is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that the data source failed.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScanScheduleSchema,
        Type.Any({ description: 'The schedule for Amazon Kendra to update the index.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role with permission to access the data source and required resources.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the data source to fail.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
    CustomDocumentEnrichmentConfiguration: Type.Optional(
      Type.Intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information for altering document metadata and content during the document ingestion process when you describe a data source.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSourceResponse' },
)

export type DescribeDataSourceResponse = Static<typeof DescribeDataSourceResponseSchema>

export const DescribeDataSourceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
  },
  { ref: 'DescribeDataSourceRequest' },
)

export type DescribeDataSourceRequest = Static<typeof DescribeDataSourceRequestSchema>

export const EndpointTypeSchema = Type.Literal('HOME', { ref: 'EndpointType' })

export type EndpointType = Static<typeof EndpointTypeSchema>

export const EndpointSchema = Type.String({
  ref: 'Endpoint',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type Endpoint = Static<typeof EndpointSchema>

export const ExperienceEndpointSchema = Type.Object(
  {
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            'The type of endpoint for your Amazon Kendra experience. The type currently available is <code>HOME</code>, which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The endpoint of your Amazon Kendra experience.' }),
      ]),
    ),
  },
  {
    ref: 'ExperienceEndpoint',
    description:
      'Provides the configuration information for the endpoint for your Amazon Kendra experience.',
  },
)

export type ExperienceEndpoint = Static<typeof ExperienceEndpointSchema>

export const ExperienceEndpointsSchema = Type.Array(ExperienceEndpointSchema, {
  ref: 'ExperienceEndpoints',
  minItems: 1,
  maxItems: 2,
})

export type ExperienceEndpoints = Static<typeof ExperienceEndpointsSchema>

export const ExperienceStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ExperienceStatus' },
)

export type ExperienceStatus = Static<typeof ExperienceStatusSchema>

export const DescribeExperienceResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ExperienceIdSchema,
        Type.Any({ description: 'Shows the identifier of your Amazon Kendra experience.' }),
      ]),
    ),
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({
          description: 'Shows the identifier of the index for your Amazon Kendra experience.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ExperienceNameSchema,
        Type.Any({ description: 'Shows the name of your Amazon Kendra experience.' }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        ExperienceEndpointsSchema,
        Type.Any({
          description:
            'Shows the endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ExperienceConfigurationSchema,
        Type.Any({
          description:
            'Shows the configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when your Amazon Kendra experience was created.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when your Amazon Kendra experience was last updated.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Shows the description for your Amazon Kendra experience.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ExperienceStatusSchema,
        Type.Any({
          description:
            'The current processing status of your Amazon Kendra experience. When the status is <code>ACTIVE</code>, your Amazon Kendra experience is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that this failed.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'Shows the Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'The reason your Amazon Kendra experience could not properly process.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeExperienceResponse' },
)

export type DescribeExperienceResponse = Static<typeof DescribeExperienceResponseSchema>

export const DescribeExperienceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({
        description:
          'The identifier of your Amazon Kendra experience you want to get information on.',
      }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
  },
  { ref: 'DescribeExperienceRequest' },
)

export type DescribeExperienceRequest = Static<typeof DescribeExperienceRequestSchema>

export const FaqStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'FaqStatus' },
)

export type FaqStatus = Static<typeof FaqStatusSchema>

export const DescribeFaqResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([FaqIdSchema, Type.Any({ description: 'The identifier of the FAQ.' })]),
    ),
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({ description: 'The identifier of the index for the FAQ.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FaqNameSchema,
        Type.Any({ description: 'The name that you gave the FAQ when it was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'The description of the FAQ that you provided when it was created.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the FAQ was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the FAQ was last updated.' }),
      ]),
    ),
    S3Path: Type.Optional(S3PathSchema),
    Status: Type.Optional(
      Type.Intersect([
        FaqStatusSchema,
        Type.Any({
          description:
            'The status of the FAQ. It is ready to use when the status is <code>ACTIVE</code>.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role that provides access to the S3 bucket containing the input files for the FAQ.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'If the <code>Status</code> field is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason why the FAQ failed.',
        }),
      ]),
    ),
    FileFormat: Type.Optional(
      Type.Intersect([
        FaqFileFormatSchema,
        Type.Any({ description: 'The file format used by the input files for the FAQ.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This shows a supported language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFaqResponse' },
)

export type DescribeFaqResponse = Static<typeof DescribeFaqResponseSchema>

export const DescribeFaqRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      FaqIdSchema,
      Type.Any({ description: 'The identifier of the FAQ you want to get information on.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the FAQ.' }),
    ]),
  },
  { ref: 'DescribeFaqRequest' },
)

export type DescribeFaqRequest = Static<typeof DescribeFaqRequestSchema>

export const FeaturedDocumentWithMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({
          description:
            'The identifier of the featured document with its metadata. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The main title of the featured document.' }),
      ]),
    ),
    URI: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The source URI location of the featured document.' }),
      ]),
    ),
  },
  {
    ref: 'FeaturedDocumentWithMetadata',
    description:
      "A featured document with its metadata information. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  },
)

export type FeaturedDocumentWithMetadata = Static<typeof FeaturedDocumentWithMetadataSchema>

export const FeaturedDocumentWithMetadataListSchema = Type.Array(
  FeaturedDocumentWithMetadataSchema,
  { ref: 'FeaturedDocumentWithMetadataList' },
)

export type FeaturedDocumentWithMetadataList = Static<typeof FeaturedDocumentWithMetadataListSchema>

export const FeaturedDocumentMissingSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({
          description:
            "The identifier of the document that doesn't exist but you have specified as a featured document.",
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturedDocumentMissing',
    description:
      'A document ID doesn\'t exist but you have specified as a featured document. Amazon Kendra cannot feature the document if it doesn\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
  },
)

export type FeaturedDocumentMissing = Static<typeof FeaturedDocumentMissingSchema>

export const FeaturedDocumentMissingListSchema = Type.Array(FeaturedDocumentMissingSchema, {
  ref: 'FeaturedDocumentMissingList',
})

export type FeaturedDocumentMissingList = Static<typeof FeaturedDocumentMissingListSchema>

export const DescribeFeaturedResultsSetResponseSchema = Type.Object(
  {
    FeaturedResultsSetId: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetIdSchema,
        Type.Any({ description: 'The identifier of the set of featured results.' }),
      ]),
    ),
    FeaturedResultsSetName: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetNameSchema,
        Type.Any({ description: 'The name for the set of featured results.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetDescriptionSchema,
        Type.Any({ description: 'The description for the set of featured results.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetStatusSchema,
        Type.Any({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    QueryTexts: Type.Optional(
      Type.Intersect([
        QueryTextListSchema,
        Type.Any({
          description:
            'The list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
    FeaturedDocumentsWithMetadata: Type.Optional(
      Type.Intersect([
        FeaturedDocumentWithMetadataListSchema,
        Type.Any({
          description:
            'The list of document IDs for the documents you want to feature with their metadata information. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
    FeaturedDocumentsMissing: Type.Optional(
      Type.Intersect([
        FeaturedDocumentMissingListSchema,
        Type.Any({
          description:
            'The list of document IDs that don\'t exist but you have specified as featured documents. Amazon Kendra cannot feature these documents if they don\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The timestamp when the set of featured results was last updated.',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The Unix timestamp when the set of the featured results was created.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFeaturedResultsSetResponse' },
)

export type DescribeFeaturedResultsSetResponse = Static<
  typeof DescribeFeaturedResultsSetResponseSchema
>

export const DescribeFeaturedResultsSetRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used for featuring results.' }),
    ]),
    FeaturedResultsSetId: Type.Intersect([
      FeaturedResultsSetIdSchema,
      Type.Any({
        description:
          'The identifier of the set of featured results that you want to get information on.',
      }),
    ]),
  },
  { ref: 'DescribeFeaturedResultsSetRequest' },
)

export type DescribeFeaturedResultsSetRequest = Static<
  typeof DescribeFeaturedResultsSetRequestSchema
>

export const IndexStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('SYSTEM_UPDATING'),
  ],
  { ref: 'IndexStatus' },
)

export type IndexStatus = Static<typeof IndexStatusSchema>

export const DocumentMetadataConfigurationNameSchema = Type.String({
  ref: 'DocumentMetadataConfigurationName',
  minLength: 1,
  maxLength: 30,
})

export type DocumentMetadataConfigurationName = Static<
  typeof DocumentMetadataConfigurationNameSchema
>

export const DocumentAttributeValueTypeSchema = Type.Union(
  [
    Type.Literal('STRING_VALUE'),
    Type.Literal('STRING_LIST_VALUE'),
    Type.Literal('LONG_VALUE'),
    Type.Literal('DATE_VALUE'),
  ],
  { ref: 'DocumentAttributeValueType' },
)

export type DocumentAttributeValueType = Static<typeof DocumentAttributeValueTypeSchema>

export const DocumentMetadataBooleanSchema = Type.Boolean({ ref: 'DocumentMetadataBoolean' })

export type DocumentMetadataBoolean = Static<typeof DocumentMetadataBooleanSchema>

export const ImportanceSchema = Type.Integer({ ref: 'Importance', minimum: 1, maximum: 10 })

export type Importance = Static<typeof ImportanceSchema>

export const DurationSchema = Type.String({
  ref: 'Duration',
  pattern: '[0-9]+[s]',
  minLength: 1,
  maxLength: 10,
})

export type Duration = Static<typeof DurationSchema>

export const OrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'Order',
})

export type Order = Static<typeof OrderSchema>

export const ValueImportanceMapSchema = Type.Record(Type.String(), ImportanceSchema, {
  ref: 'ValueImportanceMap',
})

export type ValueImportanceMap = Static<typeof ValueImportanceMapSchema>

export const RelevanceSchema = Type.Object(
  {
    Freshness: Type.Optional(
      Type.Intersect([
        DocumentMetadataBooleanSchema,
        Type.Any({
          description:
            'Indicates that this field determines how "fresh" a document is. For example, if document 1 was created on November 5, and document 2 was created on October 31, document 1 is "fresher" than document 2. You can only set the <code>Freshness</code> field on one <code>DATE</code> type field. Only applies to <code>DATE</code> fields.',
        }),
      ]),
    ),
    Importance: Type.Optional(
      Type.Intersect([
        ImportanceSchema,
        Type.Any({
          description:
            'The relative importance of the field in the search. Larger numbers provide more of a boost than smaller numbers.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            '<p>Specifies the time period that the boost applies to. For example, to make the boost apply to documents with the field value within the last month, you would use "2628000s". Once the field value is beyond the specified range, the effect of the boost drops off. The higher the importance, the faster the effect drops off. If you don\'t specify a value, the default is 3 months. The value of the field is a numeric string followed by the character "s", for example "86400s" for one day, or "604800s" for one week. </p> <p>Only applies to <code>DATE</code> fields.</p>',
        }),
      ]),
    ),
    RankOrder: Type.Optional(
      Type.Intersect([
        OrderSchema,
        Type.Any({
          description:
            '<p>Determines how values should be interpreted.</p> <p>When the <code>RankOrder</code> field is <code>ASCENDING</code>, higher numbers are better. For example, a document with a rating score of 10 is higher ranking than a document with a rating score of 1.</p> <p>When the <code>RankOrder</code> field is <code>DESCENDING</code>, lower numbers are better. For example, in a task tracking application, a priority 1 task is more important than a priority 5 task.</p> <p>Only applies to <code>LONG</code> and <code>DOUBLE</code> fields.</p>',
        }),
      ]),
    ),
    ValueImportanceMap: Type.Optional(
      Type.Intersect([
        ValueImportanceMapSchema,
        Type.Any({
          description:
            '<p>A list of values that should be given a different boost when they appear in the result list. For example, if you are boosting a field called "department," query terms that match the department field are boosted in the result. However, you can add entries from the department field to boost documents with those values higher. </p> <p>For example, you can add entries to the map with names of departments. If you add "HR",5 and "Legal",3 those departments are given special attention when they appear in the metadata of a document. When those terms appear they are given the specified importance instead of the regular importance for the boost.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Relevance',
    description:
      'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
  },
)

export type Relevance = Static<typeof RelevanceSchema>

export const SearchSchema = Type.Object(
  {
    Facetable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates that the field can be used to create search facets, a count of results for each value in the field. The default is <code>false</code> .',
        }),
      ]),
    ),
    Searchable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the field is used in the search. If the <code>Searchable</code> field is <code>true</code>, you can use relevance tuning to manually tune how Amazon Kendra weights the field in the search. The default is <code>true</code> for string fields and <code>false</code> for number and date fields.',
        }),
      ]),
    ),
    Displayable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the field is returned in the query response. The default is <code>true</code>.',
        }),
      ]),
    ),
    Sortable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the field can be used to sort the results of a query. If you specify sorting on a field that does not have <code>Sortable</code> set to <code>true</code>, Amazon Kendra returns an exception. The default is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Search',
    description: 'Provides information about how a custom index field is used during a search.',
  },
)

export type Search = Static<typeof SearchSchema>

export const DocumentMetadataConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentMetadataConfigurationNameSchema,
      Type.Any({ description: 'The name of the index field.' }),
    ]),
    Type: Type.Intersect([
      DocumentAttributeValueTypeSchema,
      Type.Any({ description: 'The data type of the index field. ' }),
    ]),
    Relevance: Type.Optional(
      Type.Intersect([
        RelevanceSchema,
        Type.Any({
          description:
            'Provides tuning parameters to determine how the field affects the search results.',
        }),
      ]),
    ),
    Search: Type.Optional(
      Type.Intersect([
        SearchSchema,
        Type.Any({
          description: 'Provides information about how the field is used during a search.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentMetadataConfiguration',
    description:
      'Specifies the properties, such as relevance tuning and searchability, of an index field.',
  },
)

export type DocumentMetadataConfiguration = Static<typeof DocumentMetadataConfigurationSchema>

export const DocumentMetadataConfigurationListSchema = Type.Array(
  DocumentMetadataConfigurationSchema,
  { ref: 'DocumentMetadataConfigurationList', minItems: 0, maxItems: 500 },
)

export type DocumentMetadataConfigurationList = Static<
  typeof DocumentMetadataConfigurationListSchema
>

export const IndexedQuestionAnswersCountSchema = Type.Integer({
  ref: 'IndexedQuestionAnswersCount',
  minimum: 0,
})

export type IndexedQuestionAnswersCount = Static<typeof IndexedQuestionAnswersCountSchema>

export const FaqStatisticsSchema = Type.Object(
  {
    IndexedQuestionAnswersCount: Type.Intersect([
      IndexedQuestionAnswersCountSchema,
      Type.Any({
        description: 'The total number of FAQ questions and answers contained in the index.',
      }),
    ]),
  },
  {
    ref: 'FaqStatistics',
    description:
      'Provides statistical information about the FAQ questions and answers contained in an index.',
  },
)

export type FaqStatistics = Static<typeof FaqStatisticsSchema>

export const IndexedTextDocumentsCountSchema = Type.Integer({
  ref: 'IndexedTextDocumentsCount',
  minimum: 0,
})

export type IndexedTextDocumentsCount = Static<typeof IndexedTextDocumentsCountSchema>

export const IndexedTextBytesSchema = Type.Integer({ ref: 'IndexedTextBytes', minimum: 0 })

export type IndexedTextBytes = Static<typeof IndexedTextBytesSchema>

export const TextDocumentStatisticsSchema = Type.Object(
  {
    IndexedTextDocumentsCount: Type.Intersect([
      IndexedTextDocumentsCountSchema,
      Type.Any({ description: 'The number of text documents indexed.' }),
    ]),
    IndexedTextBytes: Type.Intersect([
      IndexedTextBytesSchema,
      Type.Any({ description: 'The total size, in bytes, of the indexed documents.' }),
    ]),
  },
  {
    ref: 'TextDocumentStatistics',
    description: 'Provides information about text documents indexed in an index.',
  },
)

export type TextDocumentStatistics = Static<typeof TextDocumentStatisticsSchema>

export const IndexStatisticsSchema = Type.Object(
  {
    FaqStatistics: Type.Intersect([
      FaqStatisticsSchema,
      Type.Any({ description: 'The number of question and answer topics in the index.' }),
    ]),
    TextDocumentStatistics: Type.Intersect([
      TextDocumentStatisticsSchema,
      Type.Any({ description: 'The number of text documents indexed.' }),
    ]),
  },
  {
    ref: 'IndexStatistics',
    description:
      'Provides information about the number of documents and the number of questions and answers in an index.',
  },
)

export type IndexStatistics = Static<typeof IndexStatisticsSchema>

export const StorageCapacityUnitSchema = Type.Integer({ ref: 'StorageCapacityUnit', minimum: 0 })

export type StorageCapacityUnit = Static<typeof StorageCapacityUnitSchema>

export const QueryCapacityUnitSchema = Type.Integer({ ref: 'QueryCapacityUnit', minimum: 0 })

export type QueryCapacityUnit = Static<typeof QueryCapacityUnitSchema>

export const CapacityUnitsConfigurationSchema = Type.Object(
  {
    StorageCapacityUnits: Type.Intersect([
      StorageCapacityUnitSchema,
      Type.Any({
        description:
          'The amount of extra storage capacity for an index. A single capacity unit provides 30 GB of storage space or 100,000 documents, whichever is reached first. You can add up to 100 extra capacity units.',
      }),
    ]),
    QueryCapacityUnits: Type.Intersect([
      QueryCapacityUnitSchema,
      Type.Any({
        description:
          '<p>The amount of extra query capacity for an index and <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_GetQuerySuggestions.html">GetQuerySuggestions</a> capacity.</p> <p>A single extra capacity unit for an index provides 0.1 queries per second or approximately 8,000 queries per day. You can add up to 100 extra capacity units.</p> <p> <code>GetQuerySuggestions</code> capacity is five times the provisioned query capacity for an index, or the base capacity of 2.5 calls per second, whichever is higher. For example, the base capacity for an index is 0.1 queries per second, and <code>GetQuerySuggestions</code> capacity has a base of 2.5 calls per second. If you add another 0.1 queries per second to total 0.2 queries per second for an index, the <code>GetQuerySuggestions</code> capacity is 2.5 calls per second (higher than five times 0.2 queries per second).</p>',
      }),
    ]),
  },
  {
    ref: 'CapacityUnitsConfiguration',
    description:
      'Specifies additional capacity units configured for your Enterprise Edition index. You can add and remove capacity units to fit your usage requirements.',
  },
)

export type CapacityUnitsConfiguration = Static<typeof CapacityUnitsConfigurationSchema>

export const DescribeIndexResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([IndexNameSchema, Type.Any({ description: 'The name of the index.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([IndexIdSchema, Type.Any({ description: 'The identifier of the index.' })]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        IndexEditionSchema,
        Type.Any({
          description:
            'The Amazon Kendra edition used for the index. You decide the edition when you create the index.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that gives Amazon Kendra permission to write to your Amazon Cloudwatch logs.',
        }),
      ]),
    ),
    ServerSideEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        ServerSideEncryptionConfigurationSchema,
        Type.Any({
          description:
            "The identifier of the KMScustomer master key (CMK) that is used to encrypt your data. Amazon Kendra doesn't support asymmetric CMKs.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IndexStatusSchema,
        Type.Any({
          description:
            'The current status of the index. When the value is <code>ACTIVE</code>, the index is ready for use. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the index.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the index was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix when the index was last updated.' }),
      ]),
    ),
    DocumentMetadataConfigurations: Type.Optional(
      Type.Intersect([
        DocumentMetadataConfigurationListSchema,
        Type.Any({
          description:
            'Configuration information for document metadata or fields. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
        }),
      ]),
    ),
    IndexStatistics: Type.Optional(
      Type.Intersect([
        IndexStatisticsSchema,
        Type.Any({
          description:
            'Provides information about the number of FAQ questions and answers and the number of text documents indexed.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
        }),
      ]),
    ),
    CapacityUnits: Type.Optional(
      Type.Intersect([
        CapacityUnitsConfigurationSchema,
        Type.Any({
          description:
            'For Enterprise Edition indexes, you can choose to use additional capacity to meet the needs of your application. This contains the capacity units used for the index. A query or document storage capacity of zero indicates that the index is using the default capacity. For more information on the default capacity for an index and adjusting this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/adjusting-capacity.html">Adjusting capacity</a>.',
        }),
      ]),
    ),
    UserTokenConfigurations: Type.Optional(
      Type.Intersect([
        UserTokenConfigurationListSchema,
        Type.Any({ description: 'The user token configuration for the Amazon Kendra index.' }),
      ]),
    ),
    UserContextPolicy: Type.Optional(
      Type.Intersect([
        UserContextPolicySchema,
        Type.Any({ description: 'The user context policy for the Amazon Kendra index.' }),
      ]),
    ),
    UserGroupResolutionConfiguration: Type.Optional(
      Type.Intersect([
        UserGroupResolutionConfigurationSchema,
        Type.Any({
          description:
            'Whether you have enabled the configuration for fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeIndexResponse' },
)

export type DescribeIndexResponse = Static<typeof DescribeIndexResponseSchema>

export const DescribeIndexRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index you want to get information on.' }),
    ]),
  },
  { ref: 'DescribeIndexRequest' },
)

export type DescribeIndexRequest = Static<typeof DescribeIndexRequestSchema>

export const PrincipalMappingStatusSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('PROCESSING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'PrincipalMappingStatus' },
)

export type PrincipalMappingStatus = Static<typeof PrincipalMappingStatusSchema>

export const FailureReasonSchema = Type.String({
  ref: 'FailureReason',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type FailureReason = Static<typeof FailureReasonSchema>

export const GroupOrderingIdSummarySchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        PrincipalMappingStatusSchema,
        Type.Any({
          description:
            'The current processing status of actions for mapping users to their groups. The status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp when an action was last updated. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        }),
      ]),
    ),
    ReceivedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp when an action was received by Amazon Kendra. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        }),
      ]),
    ),
    OrderingId: Type.Optional(
      Type.Intersect([
        PrincipalOrderingIdSchema,
        Type.Any({
          description:
            'The order in which actions should complete processing. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'The reason an action could not be processed. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupOrderingIdSummary',
    description:
      'Summary information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
  },
)

export type GroupOrderingIdSummary = Static<typeof GroupOrderingIdSummarySchema>

export const GroupOrderingIdSummariesSchema = Type.Array(GroupOrderingIdSummarySchema, {
  ref: 'GroupOrderingIdSummaries',
  maxItems: 10,
})

export type GroupOrderingIdSummaries = Static<typeof GroupOrderingIdSummariesSchema>

export const DescribePrincipalMappingResponseSchema = Type.Object(
  {
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({
          description:
            'Shows the identifier of the index to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
      ]),
    ),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            'Shows the identifier of the data source to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
      ]),
    ),
    GroupId: Type.Optional(
      Type.Intersect([
        GroupIdSchema,
        Type.Any({
          description:
            'Shows the identifier of the group to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
      ]),
    ),
    GroupOrderingIdSummaries: Type.Optional(
      Type.Intersect([
        GroupOrderingIdSummariesSchema,
        Type.Any({
          description:
            '<p>Shows the following information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups:</p> <ul> <li> <p>Status—the status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.</p> </li> <li> <p>Last updated—the last date-time an action was updated.</p> </li> <li> <p>Received—the last date-time an action was received or submitted.</p> </li> <li> <p>Ordering ID—the latest action that should process and apply after other actions.</p> </li> <li> <p>Failure reason—the reason an action could not be processed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribePrincipalMappingResponse' },
)

export type DescribePrincipalMappingResponse = Static<typeof DescribePrincipalMappingResponseSchema>

export const DescribePrincipalMappingRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
      }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            'The identifier of the data source to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
      ]),
    ),
    GroupId: Type.Intersect([
      GroupIdSchema,
      Type.Any({
        description:
          'The identifier of the group required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
      }),
    ]),
  },
  { ref: 'DescribePrincipalMappingRequest' },
)

export type DescribePrincipalMappingRequest = Static<typeof DescribePrincipalMappingRequestSchema>

export const QuerySuggestionsBlockListStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE_BUT_UPDATE_FAILED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'QuerySuggestionsBlockListStatus' },
)

export type QuerySuggestionsBlockListStatus = Static<typeof QuerySuggestionsBlockListStatusSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DescribeQuerySuggestionsBlockListResponseSchema = Type.Object(
  {
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({ description: 'The identifier of the index for the block list.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListIdSchema,
        Type.Any({ description: 'The identifier of the block list.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListNameSchema,
        Type.Any({ description: 'The name of the block list.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the block list.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListStatusSchema,
        Type.Any({
          description:
            'The current status of the block list. When the value is <code>ACTIVE</code>, the block list is ready for use.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message containing details if there are issues processing the block list.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when a block list for query suggestions was created.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix timestamp when a block list for query suggestions was last updated.',
        }),
      ]),
    ),
    SourceS3Path: Type.Optional(
      Type.Intersect([
        S3PathSchema,
        Type.Any({
          description:
            '<p>Shows the current S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The current number of valid, non-empty words or phrases in the block list text file.',
        }),
      ]),
    ),
    FileSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The current size of the block list text file in S3.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The IAM (Identity and Access Management) role used by Amazon Kendra to access the block list text file in S3.</p> <p>The role needs S3 read permissions to your file in S3 and needs to give STS (Security Token Service) assume role permissions to Amazon Kendra.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeQuerySuggestionsBlockListResponse' },
)

export type DescribeQuerySuggestionsBlockListResponse = Static<
  typeof DescribeQuerySuggestionsBlockListResponseSchema
>

export const DescribeQuerySuggestionsBlockListRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the block list.' }),
    ]),
    Id: Type.Intersect([
      QuerySuggestionsBlockListIdSchema,
      Type.Any({ description: 'The identifier of the block list you want to get information on.' }),
    ]),
  },
  { ref: 'DescribeQuerySuggestionsBlockListRequest' },
)

export type DescribeQuerySuggestionsBlockListRequest = Static<
  typeof DescribeQuerySuggestionsBlockListRequestSchema
>

export const ModeSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('LEARN_ONLY')], {
  ref: 'Mode',
})

export type Mode = Static<typeof ModeSchema>

export const QuerySuggestionsStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('UPDATING')],
  { ref: 'QuerySuggestionsStatus' },
)

export type QuerySuggestionsStatus = Static<typeof QuerySuggestionsStatusSchema>

export const ObjectBooleanSchema = Type.Boolean({ ref: 'ObjectBoolean' })

export type ObjectBoolean = Static<typeof ObjectBooleanSchema>

export const MinimumNumberOfQueryingUsersSchema = Type.Integer({
  ref: 'MinimumNumberOfQueryingUsers',
  minimum: 1,
  maximum: 10000,
})

export type MinimumNumberOfQueryingUsers = Static<typeof MinimumNumberOfQueryingUsersSchema>

export const MinimumQueryCountSchema = Type.Integer({
  ref: 'MinimumQueryCount',
  minimum: 1,
  maximum: 10000,
})

export type MinimumQueryCount = Static<typeof MinimumQueryCountSchema>

export const DescribeQuerySuggestionsConfigResponseSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({
          description:
            '<p>Whether query suggestions are currently in <code>ENABLED</code> mode or <code>LEARN_ONLY</code> mode.</p> <p>By default, Amazon Kendra enables query suggestions.<code>LEARN_ONLY</code> turns off query suggestions for your users. You can change the mode using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateQuerySuggestionsConfig.html">UpdateQuerySuggestionsConfig</a> API.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QuerySuggestionsStatusSchema,
        Type.Any({
          description:
            '<p>Whether the status of query suggestions settings is currently <code>ACTIVE</code> or <code>UPDATING</code>.</p> <p>Active means the current settings apply and Updating means your changed settings are in the process of applying.</p>',
        }),
      ]),
    ),
    QueryLogLookBackWindowInDays: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'How recent your queries are in your query log time window (in days).',
        }),
      ]),
    ),
    IncludeQueriesWithoutUserInformation: Type.Optional(
      Type.Intersect([
        ObjectBooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> to use all queries, otherwise use only queries that include user information to generate the query suggestions.',
        }),
      ]),
    ),
    MinimumNumberOfQueryingUsers: Type.Optional(
      Type.Intersect([
        MinimumNumberOfQueryingUsersSchema,
        Type.Any({
          description:
            'The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.',
        }),
      ]),
    ),
    MinimumQueryCount: Type.Optional(
      Type.Intersect([
        MinimumQueryCountSchema,
        Type.Any({
          description:
            'The minimum number of times a query must be searched in order for the query to be eligible to suggest to your users.',
        }),
      ]),
    ),
    LastSuggestionsBuildTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when query suggestions for an index was last updated.',
        }),
      ]),
    ),
    LastClearTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The Unix timestamp when query suggestions for an index was last cleared.</p> <p>After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. Amazon Kendra only considers re-occurences of a query from the time you cleared suggestions. </p>',
        }),
      ]),
    ),
    TotalSuggestionsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The current total count of query suggestions for an index.</p> <p>This count can change when you update your query suggestions settings, if you filter out certain queries from suggestions using a block list, and as the query log accumulates more queries for Amazon Kendra to learn from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeQuerySuggestionsConfigResponse' },
)

export type DescribeQuerySuggestionsConfigResponse = Static<
  typeof DescribeQuerySuggestionsConfigResponseSchema
>

export const DescribeQuerySuggestionsConfigRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index with query suggestions that you want to get information on.',
      }),
    ]),
  },
  { ref: 'DescribeQuerySuggestionsConfigRequest' },
)

export type DescribeQuerySuggestionsConfigRequest = Static<
  typeof DescribeQuerySuggestionsConfigRequestSchema
>

export const ThesaurusStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE_BUT_UPDATE_FAILED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ThesaurusStatus' },
)

export type ThesaurusStatus = Static<typeof ThesaurusStatusSchema>

export const DescribeThesaurusResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ThesaurusIdSchema,
        Type.Any({ description: 'The identifier of the thesaurus.' }),
      ]),
    ),
    IndexId: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({ description: 'The identifier of the index for the thesaurus.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([ThesaurusNameSchema, Type.Any({ description: 'The thesaurus name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The thesaurus description.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ThesaurusStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the thesaurus. When the value is <code>ACTIVE</code>, queries are able to use the thesaurus. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. </p> <p>If the status is <code>ACTIVE_BUT_UPDATE_FAILED</code>, it means that Amazon Kendra could not ingest the new thesaurus file. The old thesaurus file is still active. </p>',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the thesaurus was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the thesaurus was last updated.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>. ',
        }),
      ]),
    ),
    SourceS3Path: Type.Optional(S3PathSchema),
    FileSizeBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size of the thesaurus file in bytes.' }),
      ]),
    ),
    TermCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of unique terms in the thesaurus file. For example, the synonyms <code>a,b,c</code> and <code>a=&gt;d</code>, the term count would be 4. ',
        }),
      ]),
    ),
    SynonymRuleCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of synonym rules in the thesaurus file.' }),
      ]),
    ),
  },
  { ref: 'DescribeThesaurusResponse' },
)

export type DescribeThesaurusResponse = Static<typeof DescribeThesaurusResponseSchema>

export const DescribeThesaurusRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ThesaurusIdSchema,
      Type.Any({ description: 'The identifier of the thesaurus you want to get information on.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the thesaurus.' }),
    ]),
  },
  { ref: 'DescribeThesaurusRequest' },
)

export type DescribeThesaurusRequest = Static<typeof DescribeThesaurusRequestSchema>

export const DisassociateEntitiesFromExperienceResponseSchema = Type.Object(
  {
    FailedEntityList: Type.Optional(
      Type.Intersect([
        FailedEntityListSchema,
        Type.Any({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateEntitiesFromExperienceResponse' },
)

export type DisassociateEntitiesFromExperienceResponse = Static<
  typeof DisassociateEntitiesFromExperienceResponseSchema
>

export const DisassociateEntityListSchema = Type.Array(EntityConfigurationSchema, {
  ref: 'DisassociateEntityList',
  minItems: 1,
  maxItems: 40,
})

export type DisassociateEntityList = Static<typeof DisassociateEntityListSchema>

export const DisassociateEntitiesFromExperienceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    EntityList: Type.Intersect([
      DisassociateEntityListSchema,
      Type.Any({
        description: 'Lists users or groups in your IAM Identity Center identity source.',
      }),
    ]),
  },
  { ref: 'DisassociateEntitiesFromExperienceRequest' },
)

export type DisassociateEntitiesFromExperienceRequest = Static<
  typeof DisassociateEntitiesFromExperienceRequestSchema
>

export const DisassociatePersonasFromEntitiesResponseSchema = Type.Object(
  {
    FailedEntityList: Type.Optional(
      Type.Intersect([
        FailedEntityListSchema,
        Type.Any({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociatePersonasFromEntitiesResponse' },
)

export type DisassociatePersonasFromEntitiesResponse = Static<
  typeof DisassociatePersonasFromEntitiesResponseSchema
>

export const EntityIdsListSchema = Type.Array(EntityIdSchema, {
  ref: 'EntityIdsList',
  minItems: 1,
  maxItems: 25,
})

export type EntityIdsList = Static<typeof EntityIdsListSchema>

export const DisassociatePersonasFromEntitiesRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    EntityIds: Type.Intersect([
      EntityIdsListSchema,
      Type.Any({
        description:
          'The identifiers of users or groups in your IAM Identity Center identity source. For example, user IDs could be user emails.',
      }),
    ]),
  },
  { ref: 'DisassociatePersonasFromEntitiesRequest' },
)

export type DisassociatePersonasFromEntitiesRequest = Static<
  typeof DisassociatePersonasFromEntitiesRequestSchema
>

export const QuerySuggestionsIdSchema = Type.String({
  ref: 'QuerySuggestionsId',
  minLength: 1,
  maxLength: 36,
})

export type QuerySuggestionsId = Static<typeof QuerySuggestionsIdSchema>

export const ResultIdSchema = Type.String({ ref: 'ResultId', minLength: 1, maxLength: 73 })

export type ResultId = Static<typeof ResultIdSchema>

export const SuggestionHighlightSchema = Type.Object(
  {
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The zero-based location in the response string where the highlight starts.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The zero-based location in the response string where the highlight ends.',
        }),
      ]),
    ),
  },
  { ref: 'SuggestionHighlight', description: 'The text highlights for a single query suggestion.' },
)

export type SuggestionHighlight = Static<typeof SuggestionHighlightSchema>

export const SuggestionHighlightListSchema = Type.Array(SuggestionHighlightSchema, {
  ref: 'SuggestionHighlightList',
})

export type SuggestionHighlightList = Static<typeof SuggestionHighlightListSchema>

export const SuggestionTextWithHighlightsSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The query suggestion text to display to the user.' }),
      ]),
    ),
    Highlights: Type.Optional(
      Type.Intersect([
        SuggestionHighlightListSchema,
        Type.Any({
          description:
            'The beginning and end of the query suggestion text that should be highlighted.',
        }),
      ]),
    ),
  },
  {
    ref: 'SuggestionTextWithHighlights',
    description:
      'Provides text and information about where to highlight the query suggestion text.',
  },
)

export type SuggestionTextWithHighlights = Static<typeof SuggestionTextWithHighlightsSchema>

export const SuggestionValueSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([
        SuggestionTextWithHighlightsSchema,
        Type.Any({
          description:
            'The <code>SuggestionTextWithHighlights</code> structure that contains the query suggestion text and highlights.',
        }),
      ]),
    ),
  },
  {
    ref: 'SuggestionValue',
    description: 'The <code>SuggestionTextWithHighlights</code> structure information.',
  },
)

export type SuggestionValue = Static<typeof SuggestionValueSchema>

export const SuggestionSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResultIdSchema,
        Type.Any({
          description: 'The UUID (universally unique identifier) of a single query suggestion.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        SuggestionValueSchema,
        Type.Any({
          description:
            '<p>The value for the UUID (universally unique identifier) of a single query suggestion.</p> <p>The value is the text string of a suggestion.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Suggestion', description: 'A single query suggestion.' },
)

export type Suggestion = Static<typeof SuggestionSchema>

export const SuggestionListSchema = Type.Array(SuggestionSchema, { ref: 'SuggestionList' })

export type SuggestionList = Static<typeof SuggestionListSchema>

export const GetQuerySuggestionsResponseSchema = Type.Object(
  {
    QuerySuggestionsId: Type.Optional(
      Type.Intersect([
        QuerySuggestionsIdSchema,
        Type.Any({ description: 'The identifier for a list of query suggestions for an index.' }),
      ]),
    ),
    Suggestions: Type.Optional(
      Type.Intersect([
        SuggestionListSchema,
        Type.Any({ description: 'A list of query suggestions for an index.' }),
      ]),
    ),
  },
  { ref: 'GetQuerySuggestionsResponse' },
)

export type GetQuerySuggestionsResponse = Static<typeof GetQuerySuggestionsResponseSchema>

export const SuggestionQueryTextSchema = Type.String({
  ref: 'SuggestionQueryText',
  pattern: '^\\P{C}*$',
})

export type SuggestionQueryText = Static<typeof SuggestionQueryTextSchema>

export const GetQuerySuggestionsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index you want to get query suggestions from.',
      }),
    ]),
    QueryText: Type.Intersect([
      SuggestionQueryTextSchema,
      Type.Any({
        description:
          "<p>The text of a user's query to generate query suggestions.</p> <p>A query is suggested if the query prefix matches what a user starts to type as their query.</p> <p>Amazon Kendra does not show any suggestions if a user types fewer than two characters or more than 60 characters. A query must also have at least one search result and contain at least one word of more than four characters.</p>",
      }),
    ]),
    MaxSuggestionsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of query suggestions you want to show to your users.',
        }),
      ]),
    ),
  },
  { ref: 'GetQuerySuggestionsRequest' },
)

export type GetQuerySuggestionsRequest = Static<typeof GetQuerySuggestionsRequestSchema>

export const TimeRangeSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the beginning of the time range.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the end of the time range.' }),
      ]),
    ),
  },
  { ref: 'TimeRange', description: 'Provides a range of time.' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const SnapshotsDataHeaderFieldsSchema = Type.Array(StringSchema, {
  ref: 'SnapshotsDataHeaderFields',
})

export type SnapshotsDataHeaderFields = Static<typeof SnapshotsDataHeaderFieldsSchema>

export const SnapshotsDataRecordSchema = Type.Array(StringSchema, { ref: 'SnapshotsDataRecord' })

export type SnapshotsDataRecord = Static<typeof SnapshotsDataRecordSchema>

export const SnapshotsDataRecordsSchema = Type.Array(SnapshotsDataRecordSchema, {
  ref: 'SnapshotsDataRecords',
})

export type SnapshotsDataRecords = Static<typeof SnapshotsDataRecordsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 800 })

export type NextToken = Static<typeof NextTokenSchema>

export const GetSnapshotsResponseSchema = Type.Object(
  {
    SnapShotTimeFilter: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'The Unix timestamp for the beginning and end of the time window for the search metrics data.',
        }),
      ]),
    ),
    SnapshotsDataHeader: Type.Optional(
      Type.Intersect([
        SnapshotsDataHeaderFieldsSchema,
        Type.Any({ description: 'The column headers for the search metrics data.' }),
      ]),
    ),
    SnapshotsData: Type.Optional(
      Type.Intersect([
        SnapshotsDataRecordsSchema,
        Type.Any({
          description:
            'The search metrics data. The data returned depends on the metric type you requested.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of search metrics data.',
        }),
      ]),
    ),
  },
  { ref: 'GetSnapshotsResponse' },
)

export type GetSnapshotsResponse = Static<typeof GetSnapshotsResponseSchema>

export const IntervalSchema = Type.Union(
  [
    Type.Literal('THIS_MONTH'),
    Type.Literal('THIS_WEEK'),
    Type.Literal('ONE_WEEK_AGO'),
    Type.Literal('TWO_WEEKS_AGO'),
    Type.Literal('ONE_MONTH_AGO'),
    Type.Literal('TWO_MONTHS_AGO'),
  ],
  { ref: 'Interval' },
)

export type Interval = Static<typeof IntervalSchema>

export const MetricTypeSchema = Type.Union(
  [
    Type.Literal('QUERIES_BY_COUNT'),
    Type.Literal('QUERIES_BY_ZERO_CLICK_RATE'),
    Type.Literal('QUERIES_BY_ZERO_RESULT_RATE'),
    Type.Literal('DOCS_BY_CLICK_COUNT'),
    Type.Literal('AGG_QUERY_DOC_METRICS'),
    Type.Literal('TREND_QUERY_DOC_METRICS'),
  ],
  { ref: 'MetricType' },
)

export type MetricType = Static<typeof MetricTypeSchema>

export const GetSnapshotsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index to get search metrics data.' }),
    ]),
    Interval: Type.Intersect([
      IntervalSchema,
      Type.Any({
        description:
          '<p>The time interval or time window to get search metrics data. The time interval uses the time zone of your index. You can view data in the following time windows:</p> <ul> <li> <p> <code>THIS_WEEK</code>: The current week, starting on the Sunday and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_WEEK_AGO</code>: The previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>TWO_WEEKS_AGO</code>: The week before the previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>THIS_MONTH</code>: The current month, starting on the first day of the month and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_MONTH_AGO</code>: The previous month, starting on the first day of the month and ending on the last day of the month.</p> </li> <li> <p> <code>TWO_MONTHS_AGO</code>: The month before the previous month, starting on the first day of the month and ending on last day of the month.</p> </li> </ul>',
      }),
    ]),
    MetricType: Type.Intersect([
      MetricTypeSchema,
      Type.Any({
        description:
          '<p>The metric you want to retrieve. You can specify only one metric per call.</p> <p>For more information about the metrics you can view, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/search-analytics.html">Gaining insights with search analytics</a>.</p>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of search metrics data.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of returned data for the metric.' }),
      ]),
    ),
  },
  { ref: 'GetSnapshotsRequest' },
)

export type GetSnapshotsRequest = Static<typeof GetSnapshotsRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const AccessControlConfigurationSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      AccessControlConfigurationIdSchema,
      Type.Any({ description: 'The identifier of the access control configuration.' }),
    ]),
  },
  {
    ref: 'AccessControlConfigurationSummary',
    description:
      'Summary information on an access control configuration that you created for your documents in an index.',
  },
)

export type AccessControlConfigurationSummary = Static<
  typeof AccessControlConfigurationSummarySchema
>

export const AccessControlConfigurationSummaryListSchema = Type.Array(
  AccessControlConfigurationSummarySchema,
  { ref: 'AccessControlConfigurationSummaryList' },
)

export type AccessControlConfigurationSummaryList = Static<
  typeof AccessControlConfigurationSummaryListSchema
>

export const ListAccessControlConfigurationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in the subsequent request to retrieve the next set of access control configurations.',
        }),
      ]),
    ),
    AccessControlConfigurations: Type.Intersect([
      AccessControlConfigurationSummaryListSchema,
      Type.Any({ description: 'The details of your access control configurations.' }),
    ]),
  },
  { ref: 'ListAccessControlConfigurationsResponse' },
)

export type ListAccessControlConfigurationsResponse = Static<
  typeof ListAccessControlConfigurationsResponseSchema
>

export const MaxResultsIntegerForListAccessControlConfigurationsRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListAccessControlConfigurationsRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListAccessControlConfigurationsRequest = Static<
  typeof MaxResultsIntegerForListAccessControlConfigurationsRequestSchema
>

export const ListAccessControlConfigurationsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index for the access control configuration.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If the previous response was incomplete (because there's more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of access control configurations.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListAccessControlConfigurationsRequestSchema,
        Type.Any({ description: 'The maximum number of access control configurations to return.' }),
      ]),
    ),
  },
  { ref: 'ListAccessControlConfigurationsRequest' },
)

export type ListAccessControlConfigurationsRequest = Static<
  typeof ListAccessControlConfigurationsRequestSchema
>

export const DataSourceSyncJobStatusSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('SYNCING'),
    Type.Literal('INCOMPLETE'),
    Type.Literal('STOPPING'),
    Type.Literal('ABORTED'),
    Type.Literal('SYNCING_INDEXING'),
  ],
  { ref: 'DataSourceSyncJobStatus' },
)

export type DataSourceSyncJobStatus = Static<typeof DataSourceSyncJobStatusSchema>

export const MetricValueSchema = Type.String({ ref: 'MetricValue', pattern: '(([1-9][0-9]*)|0)' })

export type MetricValue = Static<typeof MetricValueSchema>

export const DataSourceSyncJobMetricsSchema = Type.Object(
  {
    DocumentsAdded: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The number of documents added from the data source up to now in the data source sync.',
        }),
      ]),
    ),
    DocumentsModified: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The number of documents modified in the data source up to now in the data source sync run.',
        }),
      ]),
    ),
    DocumentsDeleted: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The number of documents deleted from the data source up to now in the data source sync run.',
        }),
      ]),
    ),
    DocumentsFailed: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The number of documents that failed to sync from the data source up to now in the data source sync run.',
        }),
      ]),
    ),
    DocumentsScanned: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The current number of documents crawled by the current sync job in the data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceSyncJobMetrics',
    description:
      'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
  },
)

export type DataSourceSyncJobMetrics = Static<typeof DataSourceSyncJobMetricsSchema>

export const DataSourceSyncJobSchema = Type.Object(
  {
    ExecutionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A identifier for the synchronization job.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the synchronization job started.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the synchronization job completed.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataSourceSyncJobStatusSchema,
        Type.Any({
          description:
            'The execution status of the synchronization job. When the <code>Status</code> field is set to <code>SUCCEEDED</code>, the synchronization job is done. If the status code is set to <code>FAILED</code>, the <code>ErrorCode</code> and <code>ErrorMessage</code> fields give you the reason for the failure.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'If the <code>Status</code> field is set to <code>ERROR</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the synchronization to fail.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'If the <code>Status</code> field is set to <code>FAILED</code>, the <code>ErrorCode</code> field indicates the reason the synchronization failed.',
        }),
      ]),
    ),
    DataSourceErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the reason that the synchronization failed is due to an error with the underlying data source, this field contains a code that identifies the error.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        DataSourceSyncJobMetricsSchema,
        Type.Any({
          description:
            'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceSyncJob',
    description: 'Provides information about a data source synchronization job.',
  },
)

export type DataSourceSyncJob = Static<typeof DataSourceSyncJobSchema>

export const DataSourceSyncJobHistoryListSchema = Type.Array(DataSourceSyncJobSchema, {
  ref: 'DataSourceSyncJobHistoryList',
})

export type DataSourceSyncJobHistoryList = Static<typeof DataSourceSyncJobHistoryListSchema>

export const ListDataSourceSyncJobsResponseSchema = Type.Object(
  {
    History: Type.Optional(
      Type.Intersect([
        DataSourceSyncJobHistoryListSchema,
        Type.Any({
          description: 'A history of synchronization jobs for the data source connector.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of jobs.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataSourceSyncJobsResponse' },
)

export type ListDataSourceSyncJobsResponse = Static<typeof ListDataSourceSyncJobsResponseSchema>

export const MaxResultsIntegerForListDataSourceSyncJobsRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListDataSourceSyncJobsRequest',
  minimum: 1,
  maximum: 10,
})

export type MaxResultsIntegerForListDataSourceSyncJobsRequest = Static<
  typeof MaxResultsIntegerForListDataSourceSyncJobsRequestSchema
>

export const ListDataSourceSyncJobsRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of jobs.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListDataSourceSyncJobsRequestSchema,
        Type.Any({
          description:
            'The maximum number of synchronization jobs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
        }),
      ]),
    ),
    StartTimeFilter: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
        }),
      ]),
    ),
    StatusFilter: Type.Optional(
      Type.Intersect([
        DataSourceSyncJobStatusSchema,
        Type.Any({
          description:
            'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataSourceSyncJobsRequest' },
)

export type ListDataSourceSyncJobsRequest = Static<typeof ListDataSourceSyncJobsRequestSchema>

export const DataSourceSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DataSourceNameSchema,
        Type.Any({ description: 'The name of the data source.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({ description: 'The identifier for the data source.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({ description: 'The type of the data source.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the data source connector was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when the data source connector was last updated.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataSourceStatusSchema,
        Type.Any({
          description:
            'The status of the data source. When the status is <code>ACTIVE</code> the data source is ready to use.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DataSourceSummary', description: 'Summary information for a Amazon Kendra data source.' },
)

export type DataSourceSummary = Static<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = Type.Array(DataSourceSummarySchema, {
  ref: 'DataSourceSummaryList',
})

export type DataSourceSummaryList = Static<typeof DataSourceSummaryListSchema>

export const ListDataSourcesResponseSchema = Type.Object(
  {
    SummaryItems: Type.Optional(
      Type.Intersect([
        DataSourceSummaryListSchema,
        Type.Any({
          description: 'An array of summary information for one or more data source connector.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of data source connectors.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataSourcesResponse' },
)

export type ListDataSourcesResponse = Static<typeof ListDataSourcesResponseSchema>

export const MaxResultsIntegerForListDataSourcesRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListDataSourcesRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListDataSourcesRequest = Static<
  typeof MaxResultsIntegerForListDataSourcesRequestSchema
>

export const ListDataSourcesRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index used with one or more data source connectors.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of data source connectors. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListDataSourcesRequestSchema,
        Type.Any({ description: 'The maximum number of data source connectors to return.' }),
      ]),
    ),
  },
  { ref: 'ListDataSourcesRequest' },
)

export type ListDataSourcesRequest = Static<typeof ListDataSourcesRequestSchema>

export const PersonasSummarySchema = Type.Object(
  {
    EntityId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
        }),
      ]),
    ),
    Persona: Type.Optional(
      Type.Intersect([
        PersonaSchema,
        Type.Any({
          description:
            'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the summary information was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when the summary information was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'PersonasSummary',
    description:
      'Summary information for users or groups in your IAM Identity Center identity source. This applies to users and groups with specific permissions that define their level of access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export type PersonasSummary = Static<typeof PersonasSummarySchema>

export const PersonasSummaryListSchema = Type.Array(PersonasSummarySchema, {
  ref: 'PersonasSummaryList',
})

export type PersonasSummaryList = Static<typeof PersonasSummaryListSchema>

export const ListEntityPersonasResponseSchema = Type.Object(
  {
    SummaryItems: Type.Optional(
      Type.Intersect([
        PersonasSummaryListSchema,
        Type.Any({
          description: 'An array of summary information for one or more users or groups.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntityPersonasResponse' },
)

export type ListEntityPersonasResponse = Static<typeof ListEntityPersonasResponseSchema>

export const MaxResultsIntegerForListEntityPersonasRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListEntityPersonasRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListEntityPersonasRequest = Static<
  typeof MaxResultsIntegerForListEntityPersonasRequestSchema
>

export const ListEntityPersonasRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListEntityPersonasRequestSchema,
        Type.Any({ description: 'The maximum number of returned users or groups.' }),
      ]),
    ),
  },
  { ref: 'ListEntityPersonasRequest' },
)

export type ListEntityPersonasRequest = Static<typeof ListEntityPersonasRequestSchema>

export const NameTypeSchema = Type.String({
  ref: 'NameType',
  pattern: '^[\\S\\s]*$',
  minLength: 1,
  maxLength: 100,
})

export type NameType = Static<typeof NameTypeSchema>

export const EntityDisplayDataSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    IdentifiedUserName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The user name of the user.' })]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The first name of the user.' })]),
    ),
    LastName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The last name of the user.' })]),
    ),
  },
  { ref: 'EntityDisplayData', description: 'Information about the user entity.' },
)

export type EntityDisplayData = Static<typeof EntityDisplayDataSchema>

export const ExperienceEntitiesSummarySchema = Type.Object(
  {
    EntityId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
        }),
      ]),
    ),
    EntityType: Type.Optional(
      Type.Intersect([
        EntityTypeSchema,
        Type.Any({ description: 'Shows the type as <code>User</code> or <code>Group</code>.' }),
      ]),
    ),
    DisplayData: Type.Optional(
      Type.Intersect([
        EntityDisplayDataSchema,
        Type.Any({ description: 'Information about the user entity.' }),
      ]),
    ),
  },
  {
    ref: 'ExperienceEntitiesSummary',
    description:
      'Summary information for users or groups in your IAM Identity Center identity source with granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export type ExperienceEntitiesSummary = Static<typeof ExperienceEntitiesSummarySchema>

export const ExperienceEntitiesSummaryListSchema = Type.Array(ExperienceEntitiesSummarySchema, {
  ref: 'ExperienceEntitiesSummaryList',
})

export type ExperienceEntitiesSummaryList = Static<typeof ExperienceEntitiesSummaryListSchema>

export const ListExperienceEntitiesResponseSchema = Type.Object(
  {
    SummaryItems: Type.Optional(
      Type.Intersect([
        ExperienceEntitiesSummaryListSchema,
        Type.Any({
          description: 'An array of summary information for one or more users or groups.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
        }),
      ]),
    ),
  },
  { ref: 'ListExperienceEntitiesResponse' },
)

export type ListExperienceEntitiesResponse = Static<typeof ListExperienceEntitiesResponseSchema>

export const ListExperienceEntitiesRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
        }),
      ]),
    ),
  },
  { ref: 'ListExperienceEntitiesRequest' },
)

export type ListExperienceEntitiesRequest = Static<typeof ListExperienceEntitiesRequestSchema>

export const ExperiencesSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ExperienceNameSchema,
        Type.Any({ description: 'The name of your Amazon Kendra experience.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ExperienceIdSchema,
        Type.Any({ description: 'The identifier of your Amazon Kendra experience.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix timestamp when your Amazon Kendra experience was created.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ExperienceStatusSchema,
        Type.Any({ description: 'The processing status of your Amazon Kendra experience.' }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        ExperienceEndpointsSchema,
        Type.Any({
          description:
            'The endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperiencesSummary',
    description:
      'Summary information for your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  },
)

export type ExperiencesSummary = Static<typeof ExperiencesSummarySchema>

export const ExperiencesSummaryListSchema = Type.Array(ExperiencesSummarySchema, {
  ref: 'ExperiencesSummaryList',
})

export type ExperiencesSummaryList = Static<typeof ExperiencesSummaryListSchema>

export const ListExperiencesResponseSchema = Type.Object(
  {
    SummaryItems: Type.Optional(
      Type.Intersect([
        ExperiencesSummaryListSchema,
        Type.Any({
          description: 'An array of summary information for one or more Amazon Kendra experiences.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of Amazon Kendra experiences.',
        }),
      ]),
    ),
  },
  { ref: 'ListExperiencesResponse' },
)

export type ListExperiencesResponse = Static<typeof ListExperiencesResponseSchema>

export const MaxResultsIntegerForListExperiencesRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListExperiencesRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListExperiencesRequest = Static<
  typeof MaxResultsIntegerForListExperiencesRequestSchema
>

export const ListExperiencesRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of Amazon Kendra experiences.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListExperiencesRequestSchema,
        Type.Any({ description: 'The maximum number of returned Amazon Kendra experiences.' }),
      ]),
    ),
  },
  { ref: 'ListExperiencesRequest' },
)

export type ListExperiencesRequest = Static<typeof ListExperiencesRequestSchema>

export const FaqSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([FaqIdSchema, Type.Any({ description: 'The identifier of the FAQ.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FaqNameSchema,
        Type.Any({
          description: 'The name that you assigned the FAQ when you created or updated the FAQ.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FaqStatusSchema,
        Type.Any({
          description:
            'The current status of the FAQ. When the status is <code>ACTIVE</code> the FAQ is ready for use.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the FAQ was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the FAQ was last updated.' }),
      ]),
    ),
    FileFormat: Type.Optional(
      Type.Intersect([
        FaqFileFormatSchema,
        Type.Any({ description: 'The file type used to create the FAQ. ' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language. This shows a supported language for the FAQ document as part of the summary information for FAQs. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaqSummary',
    description:
      'Summary information for frequently asked questions and answers included in an index.',
  },
)

export type FaqSummary = Static<typeof FaqSummarySchema>

export const FaqSummaryItemsSchema = Type.Array(FaqSummarySchema, { ref: 'FaqSummaryItems' })

export type FaqSummaryItems = Static<typeof FaqSummaryItemsSchema>

export const ListFaqsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of FAQs.',
        }),
      ]),
    ),
    FaqSummaryItems: Type.Optional(
      Type.Intersect([
        FaqSummaryItemsSchema,
        Type.Any({
          description: 'information about the FAQs associated with the specified index.',
        }),
      ]),
    ),
  },
  { ref: 'ListFaqsResponse' },
)

export type ListFaqsResponse = Static<typeof ListFaqsResponseSchema>

export const MaxResultsIntegerForListFaqsRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListFaqsRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListFaqsRequest = Static<
  typeof MaxResultsIntegerForListFaqsRequestSchema
>

export const ListFaqsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The index that contains the FAQ lists.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of FAQs.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListFaqsRequestSchema,
        Type.Any({
          description:
            'The maximum number of FAQs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
        }),
      ]),
    ),
  },
  { ref: 'ListFaqsRequest' },
)

export type ListFaqsRequest = Static<typeof ListFaqsRequestSchema>

export const FeaturedResultsSetSummarySchema = Type.Object(
  {
    FeaturedResultsSetId: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetIdSchema,
        Type.Any({ description: 'The identifier of the set of featured results.' }),
      ]),
    ),
    FeaturedResultsSetName: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetNameSchema,
        Type.Any({ description: 'The name for the set of featured results.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetStatusSchema,
        Type.Any({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The Unix timestamp when the set of featured results was last updated.',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The Unix timestamp when the set of featured results was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturedResultsSetSummary',
    description:
      "Summary information for a set of featured results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  },
)

export type FeaturedResultsSetSummary = Static<typeof FeaturedResultsSetSummarySchema>

export const FeaturedResultsSetSummaryItemsSchema = Type.Array(FeaturedResultsSetSummarySchema, {
  ref: 'FeaturedResultsSetSummaryItems',
})

export type FeaturedResultsSetSummaryItems = Static<typeof FeaturedResultsSetSummaryItemsSchema>

export const ListFeaturedResultsSetsResponseSchema = Type.Object(
  {
    FeaturedResultsSetSummaryItems: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetSummaryItemsSchema,
        Type.Any({
          description: 'An array of summary information for one or more featured results sets.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns a pagination token in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListFeaturedResultsSetsResponse' },
)

export type ListFeaturedResultsSetsResponse = Static<typeof ListFeaturedResultsSetsResponseSchema>

export const MaxResultsIntegerForListFeaturedResultsSetsRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListFeaturedResultsSetsRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListFeaturedResultsSetsRequest = Static<
  typeof MaxResultsIntegerForListFeaturedResultsSetsRequestSchema
>

export const ListFeaturedResultsSetsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used for featuring results.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of featured results sets.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListFeaturedResultsSetsRequestSchema,
        Type.Any({ description: 'The maximum number of featured results sets to return.' }),
      ]),
    ),
  },
  { ref: 'ListFeaturedResultsSetsRequest' },
)

export type ListFeaturedResultsSetsRequest = Static<typeof ListFeaturedResultsSetsRequestSchema>

export const GroupSummarySchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([
        GroupIdSchema,
        Type.Any({
          description: 'The identifier of the group you want group summary information on.',
        }),
      ]),
    ),
    OrderingId: Type.Optional(
      Type.Intersect([
        PrincipalOrderingIdSchema,
        Type.Any({
          description:
            'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action.',
        }),
      ]),
    ),
  },
  { ref: 'GroupSummary', description: 'Summary information for groups.' },
)

export type GroupSummary = Static<typeof GroupSummarySchema>

export const ListOfGroupSummariesSchema = Type.Array(GroupSummarySchema, {
  ref: 'ListOfGroupSummaries',
})

export type ListOfGroupSummaries = Static<typeof ListOfGroupSummariesSchema>

export const ListGroupsOlderThanOrderingIdResponseSchema = Type.Object(
  {
    GroupsSummaries: Type.Optional(
      Type.Intersect([
        ListOfGroupSummariesSchema,
        Type.Any({
          description:
            ' Summary information for list of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsOlderThanOrderingIdResponse' },
)

export type ListGroupsOlderThanOrderingIdResponse = Static<
  typeof ListGroupsOlderThanOrderingIdResponseSchema
>

export const MaxResultsIntegerForListPrincipalsRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListPrincipalsRequest',
  minimum: 1,
  maximum: 10,
})

export type MaxResultsIntegerForListPrincipalsRequest = Static<
  typeof MaxResultsIntegerForListPrincipalsRequestSchema
>

export const ListGroupsOlderThanOrderingIdRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
      }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
        }),
      ]),
    ),
    OrderingId: Type.Intersect([
      PrincipalOrderingIdSchema,
      Type.Any({
        description:
          'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListPrincipalsRequestSchema,
        Type.Any({
          description:
            ' The maximum number of returned groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsOlderThanOrderingIdRequest' },
)

export type ListGroupsOlderThanOrderingIdRequest = Static<
  typeof ListGroupsOlderThanOrderingIdRequestSchema
>

export const IndexConfigurationSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([IndexNameSchema, Type.Any({ description: 'The name of the index.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IndexIdSchema,
        Type.Any({
          description:
            'A identifier for the index. Use this to identify the index when you are using APIs such as <code>Query</code>, <code>DescribeIndex</code>, <code>UpdateIndex</code>, and <code>DeleteIndex</code>.',
        }),
      ]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        IndexEditionSchema,
        Type.Any({
          description:
            'Indicates whether the index is a Enterprise Edition index or a Developer Edition index. ',
        }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The Unix timestamp when the index was created.' }),
    ]),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The Unix timestamp when the index was last updated.' }),
    ]),
    Status: Type.Intersect([
      IndexStatusSchema,
      Type.Any({
        description:
          'The current status of the index. When the status is <code>ACTIVE</code>, the index is ready to search.',
      }),
    ]),
  },
  {
    ref: 'IndexConfigurationSummary',
    description: 'Summary information on the configuration of an index.',
  },
)

export type IndexConfigurationSummary = Static<typeof IndexConfigurationSummarySchema>

export const IndexConfigurationSummaryListSchema = Type.Array(IndexConfigurationSummarySchema, {
  ref: 'IndexConfigurationSummaryList',
})

export type IndexConfigurationSummaryList = Static<typeof IndexConfigurationSummaryListSchema>

export const ListIndicesResponseSchema = Type.Object(
  {
    IndexConfigurationSummaryItems: Type.Optional(
      Type.Intersect([
        IndexConfigurationSummaryListSchema,
        Type.Any({
          description:
            'An array of summary information on the configuration of one or more indexes.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of indexes.',
        }),
      ]),
    ),
  },
  { ref: 'ListIndicesResponse' },
)

export type ListIndicesResponse = Static<typeof ListIndicesResponseSchema>

export const MaxResultsIntegerForListIndicesRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListIndicesRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListIndicesRequest = Static<
  typeof MaxResultsIntegerForListIndicesRequestSchema
>

export const ListIndicesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of indexes. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListIndicesRequestSchema,
        Type.Any({ description: 'The maximum number of indices to return.' }),
      ]),
    ),
  },
  { ref: 'ListIndicesRequest' },
)

export type ListIndicesRequest = Static<typeof ListIndicesRequestSchema>

export const QuerySuggestionsBlockListSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListIdSchema,
        Type.Any({ description: 'The identifier of a block list.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListNameSchema,
        Type.Any({ description: 'The name of the block list.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListStatusSchema,
        Type.Any({ description: 'The status of the block list.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the block list was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the block list was last updated.' }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of items in the block list file.' }),
      ]),
    ),
  },
  {
    ref: 'QuerySuggestionsBlockListSummary',
    description:
      '<p>Summary information on a query suggestions block list.</p> <p>This includes information on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
  },
)

export type QuerySuggestionsBlockListSummary = Static<typeof QuerySuggestionsBlockListSummarySchema>

export const QuerySuggestionsBlockListSummaryItemsSchema = Type.Array(
  QuerySuggestionsBlockListSummarySchema,
  { ref: 'QuerySuggestionsBlockListSummaryItems' },
)

export type QuerySuggestionsBlockListSummaryItems = Static<
  typeof QuerySuggestionsBlockListSummaryItemsSchema
>

export const ListQuerySuggestionsBlockListsResponseSchema = Type.Object(
  {
    BlockListSummaryItems: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListSummaryItemsSchema,
        Type.Any({
          description:
            '<p>Summary items for a block list.</p> <p>This includes summary items on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of block lists.',
        }),
      ]),
    ),
  },
  { ref: 'ListQuerySuggestionsBlockListsResponse' },
)

export type ListQuerySuggestionsBlockListsResponse = Static<
  typeof ListQuerySuggestionsBlockListsResponseSchema
>

export const MaxResultsIntegerForListQuerySuggestionsBlockListsSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListQuerySuggestionsBlockLists',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListQuerySuggestionsBlockLists = Static<
  typeof MaxResultsIntegerForListQuerySuggestionsBlockListsSchema
>

export const ListQuerySuggestionsBlockListsRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of block lists (<code>BlockListSummaryItems</code>).',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListQuerySuggestionsBlockListsSchema,
        Type.Any({ description: 'The maximum number of block lists to return.' }),
      ]),
    ),
  },
  { ref: 'ListQuerySuggestionsBlockListsRequest' },
)

export type ListQuerySuggestionsBlockListsRequest = Static<
  typeof ListQuerySuggestionsBlockListsRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with the index, FAQ, or data source.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to get a list of tags for.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const ThesaurusSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ThesaurusIdSchema,
        Type.Any({ description: 'The identifier of the thesaurus.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ThesaurusNameSchema,
        Type.Any({ description: 'The name of the thesaurus.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ThesaurusStatusSchema,
        Type.Any({ description: 'The status of the thesaurus.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the thesaurus was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp when the thesaurus was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'ThesaurusSummary',
    description: 'An array of summary information for a thesaurus or multiple thesauri.',
  },
)

export type ThesaurusSummary = Static<typeof ThesaurusSummarySchema>

export const ThesaurusSummaryItemsSchema = Type.Array(ThesaurusSummarySchema, {
  ref: 'ThesaurusSummaryItems',
})

export type ThesaurusSummaryItems = Static<typeof ThesaurusSummaryItemsSchema>

export const ListThesauriResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of thesauri. ',
        }),
      ]),
    ),
    ThesaurusSummaryItems: Type.Optional(
      Type.Intersect([
        ThesaurusSummaryItemsSchema,
        Type.Any({
          description: 'An array of summary information for a thesaurus or multiple thesauri.',
        }),
      ]),
    ),
  },
  { ref: 'ListThesauriResponse' },
)

export type ListThesauriResponse = Static<typeof ListThesauriResponseSchema>

export const MaxResultsIntegerForListThesauriRequestSchema = Type.Integer({
  ref: 'MaxResultsIntegerForListThesauriRequest',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsIntegerForListThesauriRequest = Static<
  typeof MaxResultsIntegerForListThesauriRequestSchema
>

export const ListThesauriRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index with one or more thesauri.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of thesauri (<code>ThesaurusSummaryItems</code>). ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerForListThesauriRequestSchema,
        Type.Any({ description: 'The maximum number of thesauri to return.' }),
      ]),
    ),
  },
  { ref: 'ListThesauriRequest' },
)

export type ListThesauriRequest = Static<typeof ListThesauriRequestSchema>

export const MemberGroupSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      GroupIdSchema,
      Type.Any({ description: 'The identifier of the sub group you want to map to a group.' }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            'The identifier of the data source for the sub group you want to map to a group.',
        }),
      ]),
    ),
  },
  { ref: 'MemberGroup', description: 'The sub groups that belong to a group.' },
)

export type MemberGroup = Static<typeof MemberGroupSchema>

export const MemberGroupsSchema = Type.Array(MemberGroupSchema, {
  ref: 'MemberGroups',
  minItems: 1,
  maxItems: 1000,
})

export type MemberGroups = Static<typeof MemberGroupsSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 1024,
})

export type UserId = Static<typeof UserIdSchema>

export const MemberUserSchema = Type.Object(
  {
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The identifier of the user you want to map to a group.' }),
    ]),
  },
  { ref: 'MemberUser', description: 'The users that belong to a group.' },
)

export type MemberUser = Static<typeof MemberUserSchema>

export const MemberUsersSchema = Type.Array(MemberUserSchema, {
  ref: 'MemberUsers',
  minItems: 1,
  maxItems: 1000,
})

export type MemberUsers = Static<typeof MemberUsersSchema>

export const GroupMembersSchema = Type.Object(
  {
    MemberGroups: Type.Optional(
      Type.Intersect([
        MemberGroupsSchema,
        Type.Any({
          description:
            'A list of sub groups that belong to a group. For example, the sub groups "Research", "Engineering", and "Sales and Marketing" all belong to the group "Company".',
        }),
      ]),
    ),
    MemberUsers: Type.Optional(
      Type.Intersect([
        MemberUsersSchema,
        Type.Any({
          description:
            'A list of users that belong to a group. For example, a list of interns all belong to the "Interns" group.',
        }),
      ]),
    ),
    S3PathforGroupMembers: Type.Optional(
      Type.Intersect([
        S3PathSchema,
        Type.Any({
          description:
            '<p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p> <p>You can download this <a href="https://docs.aws.amazon.com/kendra/latest/dg/samples/group_members.zip">example S3 file</a> that uses the correct format for listing group members. Note, <code>dataSourceId</code> is optional. The value of <code>type</code> for a group is always <code>GROUP</code> and for a user it is always <code>USER</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupMembers',
    description:
      'A list of users or sub groups that belong to a group. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
  },
)

export type GroupMembers = Static<typeof GroupMembersSchema>

export const PutPrincipalMappingRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: 'The identifier of the index you want to map users to their groups.',
      }),
    ]),
    DataSourceId: Type.Optional(
      Type.Intersect([
        DataSourceIdSchema,
        Type.Any({
          description:
            '<p>The identifier of the data source you want to map users to their groups.</p> <p>This is useful if a group is tied to multiple data sources, but you only want the group to access documents of a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. However, "Sales and Marketing" team only needs access to customer-related documents stored in Salesforce.</p>',
        }),
      ]),
    ),
    GroupId: Type.Intersect([
      GroupIdSchema,
      Type.Any({ description: 'The identifier of the group you want to map its users to.' }),
    ]),
    GroupMembers: Type.Intersect([
      GroupMembersSchema,
      Type.Any({
        description:
          '<p>The list that contains your users or sub groups that belong the same group.</p> <p>For example, the group "Company" includes the user "CEO" and the sub groups "Research", "Engineering", and "Sales and Marketing".</p> <p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p>',
      }),
    ]),
    OrderingId: Type.Optional(
      Type.Intersect([
        PrincipalOrderingIdSchema,
        Type.Any({
          description:
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>PUT</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>PUT</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>PUT</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra.</p>",
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of a role that has access to the S3 file that contains your list of users or sub groups that belong to a group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-ds">IAM roles for Amazon Kendra</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutPrincipalMappingRequest' },
)

export type PutPrincipalMappingRequest = Static<typeof PutPrincipalMappingRequestSchema>

export const QueryIdSchema = Type.String({
  ref: 'QueryId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9-]*',
  minLength: 1,
  maxLength: 36,
})

export type QueryId = Static<typeof QueryIdSchema>

export const QueryResultTypeSchema = Type.Union(
  [Type.Literal('DOCUMENT'), Type.Literal('QUESTION_ANSWER'), Type.Literal('ANSWER')],
  { ref: 'QueryResultType' },
)

export type QueryResultType = Static<typeof QueryResultTypeSchema>

export const QueryResultFormatSchema = Type.Union([Type.Literal('TABLE'), Type.Literal('TEXT')], {
  ref: 'QueryResultFormat',
})

export type QueryResultFormat = Static<typeof QueryResultFormatSchema>

export const AdditionalResultAttributeValueTypeSchema = Type.Literal('TEXT_WITH_HIGHLIGHTS_VALUE', {
  ref: 'AdditionalResultAttributeValueType',
})

export type AdditionalResultAttributeValueType = Static<
  typeof AdditionalResultAttributeValueTypeSchema
>

export const HighlightTypeSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('THESAURUS_SYNONYM')],
  { ref: 'HighlightType' },
)

export type HighlightType = Static<typeof HighlightTypeSchema>

export const HighlightSchema = Type.Object(
  {
    BeginOffset: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The zero-based location in the response string where the highlight starts.',
      }),
    ]),
    EndOffset: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The zero-based location in the response string where the highlight ends.',
      }),
    ]),
    TopAnswer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the response is the best response. True if this is the best response; otherwise, false.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([HighlightTypeSchema, Type.Any({ description: 'The highlight type. ' })]),
    ),
  },
  {
    ref: 'Highlight',
    description:
      'Provides information that you can use to highlight a search result so that your users can quickly identify terms in the response.',
  },
)

export type Highlight = Static<typeof HighlightSchema>

export const HighlightListSchema = Type.Array(HighlightSchema, { ref: 'HighlightList' })

export type HighlightList = Static<typeof HighlightListSchema>

export const TextWithHighlightsSchema = Type.Object(
  {
    Text: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text to display to the user.' })]),
    ),
    Highlights: Type.Optional(
      Type.Intersect([
        HighlightListSchema,
        Type.Any({ description: 'The beginning and end of the text that should be highlighted.' }),
      ]),
    ),
  },
  {
    ref: 'TextWithHighlights',
    description: 'Provides text and information about where to highlight the text.',
  },
)

export type TextWithHighlights = Static<typeof TextWithHighlightsSchema>

export const AdditionalResultAttributeValueSchema = Type.Object(
  {
    TextWithHighlightsValue: Type.Optional(
      Type.Intersect([
        TextWithHighlightsSchema,
        Type.Any({
          description:
            'The text associated with the attribute and information about the highlight to apply to the text.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdditionalResultAttributeValue',
    description: 'An attribute returned with a document from a search.',
  },
)

export type AdditionalResultAttributeValue = Static<typeof AdditionalResultAttributeValueSchema>

export const AdditionalResultAttributeSchema = Type.Object(
  {
    Key: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The key that identifies the attribute.' }),
    ]),
    ValueType: Type.Intersect([
      AdditionalResultAttributeValueTypeSchema,
      Type.Any({ description: 'The data type of the <code>Value</code> property.' }),
    ]),
    Value: Type.Intersect([
      AdditionalResultAttributeValueSchema,
      Type.Any({ description: 'An object that contains the attribute value.' }),
    ]),
  },
  { ref: 'AdditionalResultAttribute', description: 'An attribute returned from an index query.' },
)

export type AdditionalResultAttribute = Static<typeof AdditionalResultAttributeSchema>

export const AdditionalResultAttributeListSchema = Type.Array(AdditionalResultAttributeSchema, {
  ref: 'AdditionalResultAttributeList',
})

export type AdditionalResultAttributeList = Static<typeof AdditionalResultAttributeListSchema>

export const ScoreConfidenceSchema = Type.Union(
  [
    Type.Literal('VERY_HIGH'),
    Type.Literal('HIGH'),
    Type.Literal('MEDIUM'),
    Type.Literal('LOW'),
    Type.Literal('NOT_AVAILABLE'),
  ],
  { ref: 'ScoreConfidence', description: 'Enumeration for query score confidence.' },
)

export type ScoreConfidence = Static<typeof ScoreConfidenceSchema>

export const ScoreAttributesSchema = Type.Object(
  {
    ScoreConfidence: Type.Optional(
      Type.Intersect([
        ScoreConfidenceSchema,
        Type.Any({
          description: 'A relative ranking for how well the response matches the query.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScoreAttributes',
    description:
      'Provides a relative ranking that indicates how confident Amazon Kendra is that the response matches the query.',
  },
)

export type ScoreAttributes = Static<typeof ScoreAttributesSchema>

export const FeedbackTokenSchema = Type.String({
  ref: 'FeedbackToken',
  pattern: '^\\P{C}*.\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type FeedbackToken = Static<typeof FeedbackTokenSchema>

export const TableCellSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The actual value or content within a table cell. A table cell could contain a date value of a year, or a string value of text, for example.',
        }),
      ]),
    ),
    TopAnswer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> if the response of the table cell is the top answer. This is the cell value or content with the highest confidence score or is the most relevant to the query.',
        }),
      ]),
    ),
    Highlighted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> means that the table cell has a high enough confidence and is relevant to the query, so the value or content should be highlighted.',
        }),
      ]),
    ),
    Header: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>TRUE</code> means that the table cell should be treated as a header.',
        }),
      ]),
    ),
  },
  { ref: 'TableCell', description: 'Provides information about a table cell in a table excerpt.' },
)

export type TableCell = Static<typeof TableCellSchema>

export const TableCellListSchema = Type.Array(TableCellSchema, { ref: 'TableCellList' })

export type TableCellList = Static<typeof TableCellListSchema>

export const TableRowSchema = Type.Object(
  {
    Cells: Type.Optional(
      Type.Intersect([
        TableCellListSchema,
        Type.Any({ description: 'A list of table cells in a row.' }),
      ]),
    ),
  },
  { ref: 'TableRow', description: 'Information about a row in a table excerpt.' },
)

export type TableRow = Static<typeof TableRowSchema>

export const TableRowListSchema = Type.Array(TableRowSchema, { ref: 'TableRowList' })

export type TableRowList = Static<typeof TableRowListSchema>

export const TableExcerptSchema = Type.Object(
  {
    Rows: Type.Optional(
      Type.Intersect([
        TableRowListSchema,
        Type.Any({ description: 'A list of rows in the table excerpt.' }),
      ]),
    ),
    TotalNumberOfRows: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'A count of the number of rows in the original table within the document.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableExcerpt',
    description:
      'An excerpt from a table within a document. The table excerpt displays up to five columns and three rows, depending on how many table cells are relevant to the query and how many columns are available in the original table. The top most relevant cell is displayed in the table excerpt, along with the next most relevant cells.',
  },
)

export type TableExcerpt = Static<typeof TableExcerptSchema>

export const QueryResultItemSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResultIdSchema,
        Type.Any({ description: 'The identifier for the query result.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        QueryResultTypeSchema,
        Type.Any({
          description:
            "The type of document within the response. For example, a response could include a question-answer that's relevant to the query.",
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        QueryResultFormatSchema,
        Type.Any({
          description:
            "If the <code>Type</code> of document within the response is <code>ANSWER</code>, then it is either a <code>TABLE</code> answer or <code>TEXT</code> answer. If it's a table answer, a table excerpt is returned in <code>TableExcerpt</code>. If it's a text answer, a text excerpt is returned in <code>DocumentExcerpt</code>.",
        }),
      ]),
    ),
    AdditionalAttributes: Type.Optional(
      Type.Intersect([
        AdditionalResultAttributeListSchema,
        Type.Any({
          description: 'One or more additional attributes associated with the query result.',
        }),
      ]),
    ),
    DocumentId: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({ description: 'The identifier for the document.' }),
      ]),
    ),
    DocumentTitle: Type.Optional(
      Type.Intersect([
        TextWithHighlightsSchema,
        Type.Any({
          description:
            'The title of the document. Contains the text of the title and information for highlighting the relevant terms in the title.',
        }),
      ]),
    ),
    DocumentExcerpt: Type.Optional(
      Type.Intersect([
        TextWithHighlightsSchema,
        Type.Any({
          description:
            'An extract of the text in the document. Contains information about highlighting the relevant terms in the excerpt.',
        }),
      ]),
    ),
    DocumentURI: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The URI of the original location of the document.' }),
      ]),
    ),
    DocumentAttributes: Type.Optional(
      Type.Intersect([
        DocumentAttributeListSchema,
        Type.Any({
          description:
            'An array of document attributes assigned to a document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
        }),
      ]),
    ),
    ScoreAttributes: Type.Optional(
      Type.Intersect([
        ScoreAttributesSchema,
        Type.Any({
          description:
            '<p>Indicates the confidence that Amazon Kendra has that a result matches the query that you provided. Each result is placed into a bin that indicates the confidence, <code>VERY_HIGH</code>, <code>HIGH</code>, <code>MEDIUM</code> and <code>LOW</code>. You can use the score to determine if a response meets the confidence needed for your application.</p> <p>The field is only set to <code>LOW</code> when the <code>Type</code> field is set to <code>DOCUMENT</code> and Amazon Kendra is not confident that the result matches the query.</p>',
        }),
      ]),
    ),
    FeedbackToken: Type.Optional(
      Type.Intersect([
        FeedbackTokenSchema,
        Type.Any({
          description:
            'A token that identifies a particular result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback </a>.',
        }),
      ]),
    ),
    TableExcerpt: Type.Optional(
      Type.Intersect([
        TableExcerptSchema,
        Type.Any({ description: 'An excerpt from a table within a document.' }),
      ]),
    ),
  },
  {
    ref: 'QueryResultItem',
    description:
      '<p>A single query result.</p> <p>A query result contains information about a document returned by the query. This includes the original location of the document, a list of attributes assigned to the document, and relevant text from the document that satisfies the query.</p>',
  },
)

export type QueryResultItem = Static<typeof QueryResultItemSchema>

export const QueryResultItemListSchema = Type.Array(QueryResultItemSchema, {
  ref: 'QueryResultItemList',
})

export type QueryResultItemList = Static<typeof QueryResultItemListSchema>

export const FacetResultListSchema = Type.Cyclic(
  {
    FacetResultSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({
              description:
                'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
            }),
          ]),
        ),
        DocumentAttributeValueType: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueTypeSchema,
            Type.Any({
              description:
                'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
            }),
          ]),
        ),
        DocumentAttributeValueCountPairs: Type.Optional(
          Type.Intersect([
            Type.Ref('DocumentAttributeValueCountPairListSchema'),
            Type.Any({
              description:
                'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
            }),
          ]),
        ),
      },
      { description: 'The facet values for the documents in the response.' },
    ),
    DocumentAttributeValueCountPairSchema: Type.Object(
      {
        DocumentAttributeValue: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueSchema,
            Type.Any({ description: 'The value of the attribute. For example, "HR".' }),
          ]),
        ),
        Count: Type.Optional(
          Type.Intersect([
            IntegerSchema,
            Type.Any({
              description:
                'The number of documents in the response that have the attribute value for the key.',
            }),
          ]),
        ),
        FacetResults: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetResultListSchema'),
            Type.Any({
              description:
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides the count of documents that match a particular attribute when doing a faceted search.',
      },
    ),
    DocumentAttributeValueCountPairListSchema: Type.Array(
      Type.Ref('DocumentAttributeValueCountPairSchema'),
    ),
    FacetResultListSchema: Type.Array(Type.Ref('FacetResultSchema')),
  },
  'FacetResultListSchema',
  { ref: 'FacetResultList' },
)

export type FacetResultList = Static<typeof FacetResultListSchema>

export const FacetResultSchema = Type.Cyclic(
  {
    FacetResultListSchema: Type.Array(Type.Ref('FacetResultSchema')),
    DocumentAttributeValueCountPairSchema: Type.Object(
      {
        DocumentAttributeValue: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueSchema,
            Type.Any({ description: 'The value of the attribute. For example, "HR".' }),
          ]),
        ),
        Count: Type.Optional(
          Type.Intersect([
            IntegerSchema,
            Type.Any({
              description:
                'The number of documents in the response that have the attribute value for the key.',
            }),
          ]),
        ),
        FacetResults: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetResultListSchema'),
            Type.Any({
              description:
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides the count of documents that match a particular attribute when doing a faceted search.',
      },
    ),
    DocumentAttributeValueCountPairListSchema: Type.Array(
      Type.Ref('DocumentAttributeValueCountPairSchema'),
    ),
    FacetResultSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({
              description:
                'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
            }),
          ]),
        ),
        DocumentAttributeValueType: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueTypeSchema,
            Type.Any({
              description:
                'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
            }),
          ]),
        ),
        DocumentAttributeValueCountPairs: Type.Optional(
          Type.Intersect([
            Type.Ref('DocumentAttributeValueCountPairListSchema'),
            Type.Any({
              description:
                'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
            }),
          ]),
        ),
      },
      { description: 'The facet values for the documents in the response.' },
    ),
  },
  'FacetResultSchema',
  { ref: 'FacetResult' },
)

export type FacetResult = Static<typeof FacetResultSchema>

export const DocumentAttributeValueCountPairListSchema = Type.Cyclic(
  {
    FacetResultSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({
              description:
                'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
            }),
          ]),
        ),
        DocumentAttributeValueType: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueTypeSchema,
            Type.Any({
              description:
                'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
            }),
          ]),
        ),
        DocumentAttributeValueCountPairs: Type.Optional(
          Type.Intersect([
            Type.Ref('DocumentAttributeValueCountPairListSchema'),
            Type.Any({
              description:
                'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
            }),
          ]),
        ),
      },
      { description: 'The facet values for the documents in the response.' },
    ),
    FacetResultListSchema: Type.Array(Type.Ref('FacetResultSchema')),
    DocumentAttributeValueCountPairSchema: Type.Object(
      {
        DocumentAttributeValue: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueSchema,
            Type.Any({ description: 'The value of the attribute. For example, "HR".' }),
          ]),
        ),
        Count: Type.Optional(
          Type.Intersect([
            IntegerSchema,
            Type.Any({
              description:
                'The number of documents in the response that have the attribute value for the key.',
            }),
          ]),
        ),
        FacetResults: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetResultListSchema'),
            Type.Any({
              description:
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides the count of documents that match a particular attribute when doing a faceted search.',
      },
    ),
    DocumentAttributeValueCountPairListSchema: Type.Array(
      Type.Ref('DocumentAttributeValueCountPairSchema'),
    ),
  },
  'DocumentAttributeValueCountPairListSchema',
  { ref: 'DocumentAttributeValueCountPairList' },
)

export type DocumentAttributeValueCountPairList = Static<
  typeof DocumentAttributeValueCountPairListSchema
>

export const DocumentAttributeValueCountPairSchema = Type.Cyclic(
  {
    FacetResultSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({
              description:
                'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
            }),
          ]),
        ),
        DocumentAttributeValueType: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueTypeSchema,
            Type.Any({
              description:
                'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
            }),
          ]),
        ),
        DocumentAttributeValueCountPairs: Type.Optional(
          Type.Intersect([
            Type.Ref('DocumentAttributeValueCountPairListSchema'),
            Type.Any({
              description:
                'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
            }),
          ]),
        ),
      },
      { description: 'The facet values for the documents in the response.' },
    ),
    FacetResultListSchema: Type.Array(Type.Ref('FacetResultSchema')),
    DocumentAttributeValueCountPairListSchema: Type.Array(
      Type.Ref('DocumentAttributeValueCountPairSchema'),
    ),
    DocumentAttributeValueCountPairSchema: Type.Object(
      {
        DocumentAttributeValue: Type.Optional(
          Type.Intersect([
            DocumentAttributeValueSchema,
            Type.Any({ description: 'The value of the attribute. For example, "HR".' }),
          ]),
        ),
        Count: Type.Optional(
          Type.Intersect([
            IntegerSchema,
            Type.Any({
              description:
                'The number of documents in the response that have the attribute value for the key.',
            }),
          ]),
        ),
        FacetResults: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetResultListSchema'),
            Type.Any({
              description:
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides the count of documents that match a particular attribute when doing a faceted search.',
      },
    ),
  },
  'DocumentAttributeValueCountPairSchema',
  { ref: 'DocumentAttributeValueCountPair' },
)

export type DocumentAttributeValueCountPair = Static<typeof DocumentAttributeValueCountPairSchema>

export const WarningMessageSchema = Type.String({
  ref: 'WarningMessage',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 2048,
})

export type WarningMessage = Static<typeof WarningMessageSchema>

export const WarningCodeSchema = Type.Literal('QUERY_LANGUAGE_INVALID_SYNTAX', {
  ref: 'WarningCode',
})

export type WarningCode = Static<typeof WarningCodeSchema>

export const WarningSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        WarningMessageSchema,
        Type.Any({ description: 'The message that explains the problem with the query.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        WarningCodeSchema,
        Type.Any({ description: 'The code used to show the type of warning for the query.' }),
      ]),
    ),
  },
  {
    ref: 'Warning',
    description: 'The warning code and message that explains a problem with a query.',
  },
)

export type Warning = Static<typeof WarningSchema>

export const WarningListSchema = Type.Array(WarningSchema, {
  ref: 'WarningList',
  minItems: 1,
  maxItems: 1,
})

export type WarningList = Static<typeof WarningListSchema>

export const SuggestedQueryTextSchema = Type.String({
  ref: 'SuggestedQueryText',
  minLength: 1,
  maxLength: 1000,
})

export type SuggestedQueryText = Static<typeof SuggestedQueryTextSchema>

export const CorrectionSchema = Type.Object(
  {
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based location in the response string or text where the corrected word starts.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The zero-based location in the response string or text where the corrected word ends.',
        }),
      ]),
    ),
    Term: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The string or text of a misspelled word in a query.' }),
      ]),
    ),
    CorrectedTerm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The string or text of a corrected misspelled word in a query.' }),
      ]),
    ),
  },
  { ref: 'Correction', description: 'A corrected misspelled word in a query.' },
)

export type Correction = Static<typeof CorrectionSchema>

export const CorrectionListSchema = Type.Array(CorrectionSchema, { ref: 'CorrectionList' })

export type CorrectionList = Static<typeof CorrectionListSchema>

export const SpellCorrectedQuerySchema = Type.Object(
  {
    SuggestedQueryText: Type.Optional(
      Type.Intersect([
        SuggestedQueryTextSchema,
        Type.Any({ description: 'The query with the suggested spell corrections.' }),
      ]),
    ),
    Corrections: Type.Optional(
      Type.Intersect([
        CorrectionListSchema,
        Type.Any({ description: 'The corrected misspelled word or words in a query.' }),
      ]),
    ),
  },
  { ref: 'SpellCorrectedQuery', description: 'A query with suggested spell corrections. ' },
)

export type SpellCorrectedQuery = Static<typeof SpellCorrectedQuerySchema>

export const SpellCorrectedQueryListSchema = Type.Array(SpellCorrectedQuerySchema, {
  ref: 'SpellCorrectedQueryList',
})

export type SpellCorrectedQueryList = Static<typeof SpellCorrectedQueryListSchema>

export const FeaturedResultsItemSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResultIdSchema,
        Type.Any({ description: 'The identifier of the featured result.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        QueryResultTypeSchema,
        Type.Any({
          description:
            "The type of document within the featured result response. For example, a response could include a question-answer type that's relevant to the query.",
        }),
      ]),
    ),
    AdditionalAttributes: Type.Optional(
      Type.Intersect([
        AdditionalResultAttributeListSchema,
        Type.Any({
          description: 'One or more additional attributes associated with the featured result.',
        }),
      ]),
    ),
    DocumentId: Type.Optional(
      Type.Intersect([
        DocumentIdSchema,
        Type.Any({ description: 'The identifier of the featured document.' }),
      ]),
    ),
    DocumentTitle: Type.Optional(TextWithHighlightsSchema),
    DocumentExcerpt: Type.Optional(TextWithHighlightsSchema),
    DocumentURI: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The source URI location of the featured document.' }),
      ]),
    ),
    DocumentAttributes: Type.Optional(
      Type.Intersect([
        DocumentAttributeListSchema,
        Type.Any({
          description:
            'An array of document attributes assigned to a featured document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
        }),
      ]),
    ),
    FeedbackToken: Type.Optional(
      Type.Intersect([
        FeedbackTokenSchema,
        Type.Any({
          description:
            'A token that identifies a particular featured result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturedResultsItem',
    description:
      "A single featured result item. A featured result is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
  },
)

export type FeaturedResultsItem = Static<typeof FeaturedResultsItemSchema>

export const FeaturedResultsItemListSchema = Type.Array(FeaturedResultsItemSchema, {
  ref: 'FeaturedResultsItemList',
})

export type FeaturedResultsItemList = Static<typeof FeaturedResultsItemListSchema>

export const QueryResultSchema = Type.Object(
  {
    QueryId: Type.Optional(
      Type.Intersect([
        QueryIdSchema,
        Type.Any({
          description:
            'The identifier for the search. You use <code>QueryId</code> to identify the search when using the feedback API.',
        }),
      ]),
    ),
    ResultItems: Type.Optional(
      Type.Intersect([
        QueryResultItemListSchema,
        Type.Any({ description: 'The results of the search.' }),
      ]),
    ),
    FacetResults: Type.Optional(
      Type.Intersect([
        FacetResultListSchema,
        Type.Any({
          description:
            'Contains the facet results. A <code>FacetResult</code> contains the counts for each attribute key that was specified in the <code>Facets</code> input parameter.',
        }),
      ]),
    ),
    TotalNumberOfResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of items found by the search; however, you can only retrieve up to 100 items. For example, if the search found 192 items, you can only retrieve the first 100 of the items.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningListSchema,
        Type.Any({
          description:
            '<p>A list of warning codes and their messages on problems with your query.</p> <p>Amazon Kendra currently only supports one type of warning, which is a warning on invalid syntax used in the query. For examples of invalid query syntax, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/searching-example.html#searching-index-query-syntax">Searching with advanced query syntax</a>.</p>',
        }),
      ]),
    ),
    SpellCorrectedQueries: Type.Optional(
      Type.Intersect([
        SpellCorrectedQueryListSchema,
        Type.Any({
          description: 'A list of information related to suggested spell corrections for a query.',
        }),
      ]),
    ),
    FeaturedResultsItems: Type.Optional(
      Type.Intersect([
        FeaturedResultsItemListSchema,
        Type.Any({
          description:
            "The list of featured result items. Featured results are displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
        }),
      ]),
    ),
  },
  { ref: 'QueryResult' },
)

export type QueryResult = Static<typeof QueryResultSchema>

export const AttributeFilterSchema = Type.Cyclic(
  {
    AttributeFilterListSchema: Type.Array(Type.Ref('AttributeFilterSchema')),
    AttributeFilterSchema: Type.Object(
      {
        AndAllFilters: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterListSchema'),
            Type.Any({
              description: 'Performs a logical <code>AND</code> operation on all supplied filters.',
            }),
          ]),
        ),
        OrAllFilters: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterListSchema'),
            Type.Any({
              description: 'Performs a logical <code>OR</code> operation on all supplied filters.',
            }),
          ]),
        ),
        NotFilter: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterSchema'),
            Type.Any({
              description: 'Performs a logical <code>NOT</code> operation on all supplied filters.',
            }),
          ]),
        ),
        EqualsTo: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs an equals operation on two document attributes or metadata fields.',
            }),
          ]),
        ),
        ContainsAll: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            }),
          ]),
        ),
        ContainsAny: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            }),
          ]),
        ),
        GreaterThan: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        GreaterThanOrEquals: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        LessThan: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        LessThanOrEquals: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
      },
    ),
  },
  'AttributeFilterSchema',
  { ref: 'AttributeFilter' },
)

export type AttributeFilter = Static<typeof AttributeFilterSchema>

export const AttributeFilterListSchema = Type.Cyclic(
  {
    AttributeFilterSchema: Type.Object(
      {
        AndAllFilters: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterListSchema'),
            Type.Any({
              description: 'Performs a logical <code>AND</code> operation on all supplied filters.',
            }),
          ]),
        ),
        OrAllFilters: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterListSchema'),
            Type.Any({
              description: 'Performs a logical <code>OR</code> operation on all supplied filters.',
            }),
          ]),
        ),
        NotFilter: Type.Optional(
          Type.Intersect([
            Type.Ref('AttributeFilterSchema'),
            Type.Any({
              description: 'Performs a logical <code>NOT</code> operation on all supplied filters.',
            }),
          ]),
        ),
        EqualsTo: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs an equals operation on two document attributes or metadata fields.',
            }),
          ]),
        ),
        ContainsAll: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            }),
          ]),
        ),
        ContainsAny: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
            }),
          ]),
        ),
        GreaterThan: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        GreaterThanOrEquals: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        LessThan: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
        LessThanOrEquals: Type.Optional(
          Type.Intersect([
            DocumentAttributeSchema,
            Type.Any({
              description:
                'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
      },
    ),
    AttributeFilterListSchema: Type.Array(Type.Ref('AttributeFilterSchema')),
  },
  'AttributeFilterListSchema',
  { ref: 'AttributeFilterList' },
)

export type AttributeFilterList = Static<typeof AttributeFilterListSchema>

export const TopDocumentAttributeValueCountPairsSizeSchema = Type.Integer({
  ref: 'TopDocumentAttributeValueCountPairsSize',
  minimum: 0,
  maximum: 5000,
})

export type TopDocumentAttributeValueCountPairsSize = Static<
  typeof TopDocumentAttributeValueCountPairsSizeSchema
>

export const FacetListSchema = Type.Cyclic(
  {
    FacetSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({ description: 'The unique key for the document attribute.' }),
          ]),
        ),
        Facets: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetListSchema'),
            Type.Any({
              description:
                '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
            }),
          ]),
        ),
        MaxResults: Type.Optional(
          Type.Intersect([
            TopDocumentAttributeValueCountPairsSizeSchema,
            Type.Any({
              description:
                'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
      },
    ),
    FacetListSchema: Type.Array(Type.Ref('FacetSchema')),
  },
  'FacetListSchema',
  { ref: 'FacetList' },
)

export type FacetList = Static<typeof FacetListSchema>

export const FacetSchema = Type.Cyclic(
  {
    FacetListSchema: Type.Array(Type.Ref('FacetSchema')),
    FacetSchema: Type.Object(
      {
        DocumentAttributeKey: Type.Optional(
          Type.Intersect([
            DocumentAttributeKeySchema,
            Type.Any({ description: 'The unique key for the document attribute.' }),
          ]),
        ),
        Facets: Type.Optional(
          Type.Intersect([
            Type.Ref('FacetListSchema'),
            Type.Any({
              description:
                '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
            }),
          ]),
        ),
        MaxResults: Type.Optional(
          Type.Intersect([
            TopDocumentAttributeValueCountPairsSizeSchema,
            Type.Any({
              description:
                'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
      },
    ),
  },
  'FacetSchema',
  { ref: 'Facet' },
)

export type Facet = Static<typeof FacetSchema>

export const DocumentAttributeKeyListSchema = Type.Array(DocumentAttributeKeySchema, {
  ref: 'DocumentAttributeKeyList',
  minItems: 1,
  maxItems: 100,
})

export type DocumentAttributeKeyList = Static<typeof DocumentAttributeKeyListSchema>

export const DocumentRelevanceConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([
      DocumentMetadataConfigurationNameSchema,
      Type.Any({ description: 'The name of the index field.' }),
    ]),
    Relevance: Type.Intersect([
      RelevanceSchema,
      Type.Any({
        description:
          'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
      }),
    ]),
  },
  {
    ref: 'DocumentRelevanceConfiguration',
    description: 'Overrides the document relevance properties of a custom index field.',
  },
)

export type DocumentRelevanceConfiguration = Static<typeof DocumentRelevanceConfigurationSchema>

export const DocumentRelevanceOverrideConfigurationListSchema = Type.Array(
  DocumentRelevanceConfigurationSchema,
  { ref: 'DocumentRelevanceOverrideConfigurationList', minItems: 0, maxItems: 500 },
)

export type DocumentRelevanceOverrideConfigurationList = Static<
  typeof DocumentRelevanceOverrideConfigurationListSchema
>

export const SortOrderSchema = Type.Union([Type.Literal('DESC'), Type.Literal('ASC')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SortingConfigurationSchema = Type.Object(
  {
    DocumentAttributeKey: Type.Intersect([
      DocumentAttributeKeySchema,
      Type.Any({
        description:
          '<p>The name of the document attribute used to sort the response. You can use any field that has the <code>Sortable</code> flag set to true.</p> <p>You can also sort by any of the following built-in attributes:</p> <ul> <li> <p>_category</p> </li> <li> <p>_created_at</p> </li> <li> <p>_last_updated_at</p> </li> <li> <p>_version</p> </li> <li> <p>_view_count</p> </li> </ul>',
      }),
    ]),
    SortOrder: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description:
          'The order that the results should be returned in. In case of ties, the relevance assigned to the result by Amazon Kendra is used as the tie-breaker.',
      }),
    ]),
  },
  {
    ref: 'SortingConfiguration',
    description:
      "<p>Specifies the document attribute to use to sort the response to a Amazon Kendra query. You can specify a single attribute for sorting. The attribute must have the <code>Sortable</code> flag set to <code>true</code>, otherwise Amazon Kendra returns an exception.</p> <p>You can sort attributes of the following types.</p> <ul> <li> <p>Date value</p> </li> <li> <p>Long value</p> </li> <li> <p>String value</p> </li> </ul> <p>You can't sort attributes of the following type.</p> <ul> <li> <p>String list value</p> </li> </ul>",
  },
)

export type SortingConfiguration = Static<typeof SortingConfigurationSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^\\P{C}*$',
  minLength: 1,
  maxLength: 100000,
})

export type Token = Static<typeof TokenSchema>

export const GroupsSchema = Type.Array(PrincipalNameSchema, {
  ref: 'Groups',
  minItems: 1,
  maxItems: 2048,
})

export type Groups = Static<typeof GroupsSchema>

export const DataSourceGroupSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      PrincipalNameSchema,
      Type.Any({
        description:
          "The identifier of the group you want to add to your list of groups. This is for filtering search results based on the groups' access to documents.",
      }),
    ]),
    DataSourceId: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({
        description:
          "The identifier of the data source group you want to add to your list of data source groups. This is for filtering search results based on the groups' access to documents in that data source.",
      }),
    ]),
  },
  { ref: 'DataSourceGroup', description: 'Data source information for user context filtering.' },
)

export type DataSourceGroup = Static<typeof DataSourceGroupSchema>

export const DataSourceGroupsSchema = Type.Array(DataSourceGroupSchema, {
  ref: 'DataSourceGroups',
  minItems: 1,
  maxItems: 2048,
})

export type DataSourceGroups = Static<typeof DataSourceGroupsSchema>

export const UserContextSchema = Type.Object(
  {
    Token: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The user context token for filtering search results for a user. It must be a JWT or a JSON token.',
        }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        PrincipalNameSchema,
        Type.Any({
          description:
            'The identifier of the user you want to filter search results based on their access to documents.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupsSchema,
        Type.Any({
          description:
            "The list of groups you want to filter search results based on the groups' access to documents.",
        }),
      ]),
    ),
    DataSourceGroups: Type.Optional(
      Type.Intersect([
        DataSourceGroupsSchema,
        Type.Any({
          description:
            "The list of data source groups you want to filter search results based on groups' access to documents in that data source.",
        }),
      ]),
    ),
  },
  {
    ref: 'UserContext',
    description:
      '<p>Provides information about the user context for an Amazon Kendra index.</p> <p>User context filtering is a kind of personalized search with the benefit of controlling access to documents. For example, not all teams that search the company portal for information should access top-secret company documents, nor are these documents relevant to all users. Only specific users or groups of teams given access to top-secret documents should see these documents in their search results.</p> <p>You provide one of the following:</p> <ul> <li> <p>User token</p> </li> <li> <p>User ID, the groups the user belongs to, and any data sources the groups can access.</p> </li> </ul> <p>If you provide both, an exception is thrown.</p>',
  },
)

export type UserContext = Static<typeof UserContextSchema>

export const VisitorIdSchema = Type.String({
  ref: 'VisitorId',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 256,
})

export type VisitorId = Static<typeof VisitorIdSchema>

export const SpellCorrectionConfigurationSchema = Type.Object(
  {
    IncludeQuerySpellCheckSuggestions: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: ' <code>TRUE</code> to suggest spell corrections for queries.' }),
    ]),
  },
  {
    ref: 'SpellCorrectionConfiguration',
    description:
      '<p>Provides the configuration information for suggested query spell corrections.</p> <p>Suggested spell corrections are based on words that appear in your indexed documents and how closely a corrected word matches a misspelled word.</p> <p>This feature is designed with certain defaults or limits. For information on the current limits and how to request more support for some limits, see the <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-spell-check.html">Spell Checker documentation</a>.</p>',
  },
)

export type SpellCorrectionConfiguration = Static<typeof SpellCorrectionConfigurationSchema>

export const QueryRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description:
          'The identifier of the index to search. The identifier is returned in the response from the <code>CreateIndex</code> API.',
      }),
    ]),
    QueryText: Type.Optional(
      Type.Intersect([
        QueryTextSchema,
        Type.Any({
          description:
            'The input query text for the search. Amazon Kendra truncates queries at 30 token words, which excludes punctuation and stop words. Truncation still applies if you use Boolean or more advanced, complex queries. ',
        }),
      ]),
    ),
    AttributeFilter: Type.Optional(
      Type.Intersect([
        AttributeFilterSchema,
        Type.Any({
          description:
            '<p>Enables filtered searches based on document attributes. You can only provide one attribute filter; however, the <code>AndAllFilters</code>, <code>NotFilter</code>, and <code>OrAllFilters</code> parameters contain a list of other filters.</p> <p>The <code>AttributeFilter</code> parameter enables you to create a set of filtering rules that a document must satisfy to be included in the query results.</p>',
        }),
      ]),
    ),
    Facets: Type.Optional(
      Type.Intersect([
        FacetListSchema,
        Type.Any({
          description:
            'An array of documents attributes. Amazon Kendra returns a count for each attribute key specified. This helps your users narrow their search.',
        }),
      ]),
    ),
    RequestedDocumentAttributes: Type.Optional(
      Type.Intersect([
        DocumentAttributeKeyListSchema,
        Type.Any({
          description:
            'An array of document attributes to include in the response. You can limit the response to include certain document attributes. By default all document attributes are included in the response.',
        }),
      ]),
    ),
    QueryResultTypeFilter: Type.Optional(
      Type.Intersect([
        QueryResultTypeSchema,
        Type.Any({
          description:
            'Sets the type of query. Only results for the specified query type are returned.',
        }),
      ]),
    ),
    DocumentRelevanceOverrideConfigurations: Type.Optional(
      Type.Intersect([
        DocumentRelevanceOverrideConfigurationListSchema,
        Type.Any({
          description:
            '<p>Overrides relevance tuning configurations of fields or attributes set at the index level.</p> <p>If you use this API to override the relevance tuning configured at the index level, but there is no relevance tuning configured at the index level, then Amazon Kendra does not apply any relevance tuning.</p> <p>If there is relevance tuning configured at the index level, but you do not use this API to override any relevance tuning in the index, then Amazon Kendra uses the relevance tuning that is configured at the index level.</p> <p>If there is relevance tuning configured for fields at the index level, but you use this API to override only some of these fields, then for the fields you did not override, the importance is set to 1.</p>',
        }),
      ]),
    ),
    PageNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Query results are returned in pages the size of the <code>PageSize</code> parameter. By default, Amazon Kendra returns the first page of results. Use this parameter to get result pages after the first one.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Sets the number of results that are returned in each page of results. The default page size is 10. The maximum number of results returned is 100. If you ask for more than 100 results, only 100 are returned.',
        }),
      ]),
    ),
    SortingConfiguration: Type.Optional(
      Type.Intersect([
        SortingConfigurationSchema,
        Type.Any({
          description:
            "<p>Provides information that determines how the results of the query are sorted. You can set the field that Amazon Kendra should sort the results on, and specify whether the results should be sorted in ascending or descending order. In the case of ties in sorting the results, the results are sorted by relevance.</p> <p>If you don't provide sorting configuration, the results are sorted by the relevance that Amazon Kendra determines for the result.</p>",
        }),
      ]),
    ),
    UserContext: Type.Optional(
      Type.Intersect([
        UserContextSchema,
        Type.Any({ description: 'The user context token or user and group information.' }),
      ]),
    ),
    VisitorId: Type.Optional(
      Type.Intersect([
        VisitorIdSchema,
        Type.Any({
          description:
            "Provides an identifier for a specific user. The <code>VisitorId</code> should be a unique identifier, such as a GUID. Don't use personally identifiable information, such as the user's email address, as the <code>VisitorId</code>.",
        }),
      ]),
    ),
    SpellCorrectionConfiguration: Type.Optional(
      Type.Intersect([
        SpellCorrectionConfigurationSchema,
        Type.Any({ description: 'Enables suggested spell corrections for queries.' }),
      ]),
    ),
  },
  { ref: 'QueryRequest' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const StartDataSourceSyncJobResponseSchema = Type.Object(
  {
    ExecutionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies a particular synchronization job.' }),
      ]),
    ),
  },
  { ref: 'StartDataSourceSyncJobResponse' },
)

export type StartDataSourceSyncJobResponse = Static<typeof StartDataSourceSyncJobResponseSchema>

export const StartDataSourceSyncJobRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector to synchronize.' }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
  },
  { ref: 'StartDataSourceSyncJobRequest' },
)

export type StartDataSourceSyncJobRequest = Static<typeof StartDataSourceSyncJobRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const StopDataSourceSyncJobRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({
        description:
          'The identifier of the data source connector for which to stop the synchronization jobs.',
      }),
    ]),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
  },
  { ref: 'StopDataSourceSyncJobRequest' },
)

export type StopDataSourceSyncJobRequest = Static<typeof StopDataSourceSyncJobRequestSchema>

export const ClickFeedbackSchema = Type.Object(
  {
    ResultId: Type.Intersect([
      ResultIdSchema,
      Type.Any({ description: 'The identifier of the search result that was clicked.' }),
    ]),
    ClickTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The Unix timestamp when the result was clicked.' }),
    ]),
  },
  {
    ref: 'ClickFeedback',
    description:
      'Gathers information about when a particular result was clicked by a user. Your application uses the <code>SubmitFeedback</code> API to provide click information.',
  },
)

export type ClickFeedback = Static<typeof ClickFeedbackSchema>

export const ClickFeedbackListSchema = Type.Array(ClickFeedbackSchema, { ref: 'ClickFeedbackList' })

export type ClickFeedbackList = Static<typeof ClickFeedbackListSchema>

export const RelevanceTypeSchema = Type.Union(
  [Type.Literal('RELEVANT'), Type.Literal('NOT_RELEVANT')],
  { ref: 'RelevanceType' },
)

export type RelevanceType = Static<typeof RelevanceTypeSchema>

export const RelevanceFeedbackSchema = Type.Object(
  {
    ResultId: Type.Intersect([
      ResultIdSchema,
      Type.Any({
        description:
          'The identifier of the search result that the user provided relevance feedback for.',
      }),
    ]),
    RelevanceValue: Type.Intersect([
      RelevanceTypeSchema,
      Type.Any({ description: 'Whether the document was relevant or not relevant to the search.' }),
    ]),
  },
  {
    ref: 'RelevanceFeedback',
    description:
      'Provides feedback on how relevant a document is to a search. Your application uses the <code>SubmitFeedback</code> API to provide relevance information.',
  },
)

export type RelevanceFeedback = Static<typeof RelevanceFeedbackSchema>

export const RelevanceFeedbackListSchema = Type.Array(RelevanceFeedbackSchema, {
  ref: 'RelevanceFeedbackList',
})

export type RelevanceFeedbackList = Static<typeof RelevanceFeedbackListSchema>

export const SubmitFeedbackRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index that was queried.' }),
    ]),
    QueryId: Type.Intersect([
      QueryIdSchema,
      Type.Any({
        description:
          'The identifier of the specific query for which you are submitting feedback. The query ID is returned in the response to the <code>Query</code> API.',
      }),
    ]),
    ClickFeedbackItems: Type.Optional(
      Type.Intersect([
        ClickFeedbackListSchema,
        Type.Any({
          description:
            'Tells Amazon Kendra that a particular search result link was chosen by the user. ',
        }),
      ]),
    ),
    RelevanceFeedbackItems: Type.Optional(
      Type.Intersect([
        RelevanceFeedbackListSchema,
        Type.Any({
          description:
            'Provides Amazon Kendra with relevant or not relevant feedback for whether a particular item was relevant to the search.',
        }),
      ]),
    ),
  },
  { ref: 'SubmitFeedbackRequest' },
)

export type SubmitFeedbackRequest = Static<typeof SubmitFeedbackRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the index, FAQ, or data source to tag.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tag keys to add to the index, FAQ, or data source. If a tag already exists, the existing value is replaced with the new value.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to remove the tag from.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of tag keys to remove from the index, FAQ, or data source. If a tag key does not exist on the resource, it is ignored.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccessControlConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAccessControlConfigurationResponse' },
)

export type UpdateAccessControlConfigurationResponse = Static<
  typeof UpdateAccessControlConfigurationResponseSchema
>

export const UpdateAccessControlConfigurationRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for an access control configuration.' }),
    ]),
    Id: Type.Intersect([
      AccessControlConfigurationIdSchema,
      Type.Any({
        description: 'The identifier of the access control configuration you want to update.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        AccessControlConfigurationNameSchema,
        Type.Any({ description: 'A new name for the access control configuration.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the access control configuration.' }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description:
            'Information you want to update on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
      ]),
    ),
    HierarchicalAccessControlList: Type.Optional(
      Type.Intersect([
        HierarchicalPrincipalListSchema,
        Type.Any({
          description:
            'The updated list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccessControlConfigurationRequest' },
)

export type UpdateAccessControlConfigurationRequest = Static<
  typeof UpdateAccessControlConfigurationRequestSchema
>

export const UpdateDataSourceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      DataSourceIdSchema,
      Type.Any({ description: 'The identifier of the data source connector you want to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        DataSourceNameSchema,
        Type.Any({ description: 'A new name for the data source connector.' }),
      ]),
    ),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used with the data source connector.' }),
    ]),
    Configuration: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationSchema,
        Type.Any({
          description:
            'Configuration information you want to update for the data source connector.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        DataSourceVpcConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the data source connector.' }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        ScanScheduleSchema,
        Type.Any({
          description: 'The sync schedule you want to update for the data source connector.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The code for a language you want to update for the data source connector. This allows you to support a language for all documents when updating the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
      ]),
    ),
    CustomDocumentEnrichmentConfiguration: Type.Optional(
      Type.Intersect([
        CustomDocumentEnrichmentConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration information you want to update for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourceRequest' },
)

export type UpdateDataSourceRequest = Static<typeof UpdateDataSourceRequestSchema>

export const UpdateExperienceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ExperienceIdSchema,
      Type.Any({
        description: 'The identifier of your Amazon Kendra experience you want to update.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ExperienceNameSchema,
        Type.Any({ description: 'A new name for your Amazon Kendra experience.' }),
      ]),
    ),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ExperienceConfigurationSchema,
        Type.Any({
          description:
            'Configuration information you want to update for your Amazon Kendra experience.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for your Amazon Kendra experience.' }),
      ]),
    ),
  },
  { ref: 'UpdateExperienceRequest' },
)

export type UpdateExperienceRequest = Static<typeof UpdateExperienceRequestSchema>

export const UpdateFeaturedResultsSetResponseSchema = Type.Object(
  {
    FeaturedResultsSet: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetSchema,
        Type.Any({
          description:
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was last updated, and more.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFeaturedResultsSetResponse' },
)

export type UpdateFeaturedResultsSetResponse = Static<typeof UpdateFeaturedResultsSetResponseSchema>

export const UpdateFeaturedResultsSetRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index used for featuring results.' }),
    ]),
    FeaturedResultsSetId: Type.Intersect([
      FeaturedResultsSetIdSchema,
      Type.Any({ description: 'The identifier of the index used for featuring results.' }),
    ]),
    FeaturedResultsSetName: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetNameSchema,
        Type.Any({ description: 'A new name for the set of featured results.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetDescriptionSchema,
        Type.Any({ description: 'A new description for the set of featured results.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeaturedResultsSetStatusSchema,
        Type.Any({
          description:
            'You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code>. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    QueryTexts: Type.Optional(
      Type.Intersect([
        QueryTextListSchema,
        Type.Any({
          description:
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
    FeaturedDocuments: Type.Optional(
      Type.Intersect([
        FeaturedDocumentListSchema,
        Type.Any({
          description:
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFeaturedResultsSetRequest' },
)

export type UpdateFeaturedResultsSetRequest = Static<typeof UpdateFeaturedResultsSetRequestSchema>

export const UpdateIndexRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index you want to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index you want to update.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An Identity and Access Management (IAM) role that gives Amazon Kendra permission to access Amazon CloudWatch logs and metrics.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the index.' }),
      ]),
    ),
    DocumentMetadataConfigurationUpdates: Type.Optional(
      Type.Intersect([
        DocumentMetadataConfigurationListSchema,
        Type.Any({
          description:
            'The document metadata configuration you want to update for the index. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
        }),
      ]),
    ),
    CapacityUnits: Type.Optional(
      Type.Intersect([
        CapacityUnitsConfigurationSchema,
        Type.Any({
          description:
            "<p>Sets the number of additional document storage and query capacity units that should be used by the index. You can change the capacity of the index up to 5 times per day, or make 5 API calls.</p> <p>If you are using extra storage units, you can't reduce the storage capacity below what is required to meet the storage needs for your index.</p>",
        }),
      ]),
    ),
    UserTokenConfigurations: Type.Optional(
      Type.Intersect([
        UserTokenConfigurationListSchema,
        Type.Any({ description: 'The user token configuration.' }),
      ]),
    ),
    UserContextPolicy: Type.Optional(
      Type.Intersect([
        UserContextPolicySchema,
        Type.Any({ description: 'The user context policy.' }),
      ]),
    ),
    UserGroupResolutionConfiguration: Type.Optional(
      Type.Intersect([
        UserGroupResolutionConfigurationSchema,
        Type.Any({
          description:
            'Enables fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIndexRequest' },
)

export type UpdateIndexRequest = Static<typeof UpdateIndexRequestSchema>

export const UpdateQuerySuggestionsBlockListRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the block list.' }),
    ]),
    Id: Type.Intersect([
      QuerySuggestionsBlockListIdSchema,
      Type.Any({ description: 'The identifier of the block list you want to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        QuerySuggestionsBlockListNameSchema,
        Type.Any({ description: 'A new name for the block list.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the block list.' }),
      ]),
    ),
    SourceS3Path: Type.Optional(
      Type.Intersect([
        S3PathSchema,
        Type.Any({
          description:
            '<p>The S3 path where your block list text file sits in S3.</p> <p>If you update your block list and provide the same path to the block list text file in S3, then Amazon Kendra reloads the file to refresh the block list. Amazon Kendra does not automatically refresh your block list. You need to call the <code>UpdateQuerySuggestionsBlockList</code> API to refresh you block list.</p> <p>If you update your block list, then Amazon Kendra asynchronously refreshes all query suggestions with the latest content in the S3 file. This means changes might not take effect immediately.</p>',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The IAM (Identity and Access Management) role used to access the block list text file in S3.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateQuerySuggestionsBlockListRequest' },
)

export type UpdateQuerySuggestionsBlockListRequest = Static<
  typeof UpdateQuerySuggestionsBlockListRequestSchema
>

export const UpdateQuerySuggestionsConfigRequestSchema = Type.Object(
  {
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({
        description: ' The identifier of the index with query suggestions you want to update.',
      }),
    ]),
    Mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({
          description:
            '<p>Set the mode to <code>ENABLED</code> or <code>LEARN_ONLY</code>.</p> <p>By default, Amazon Kendra enables query suggestions. <code>LEARN_ONLY</code> mode allows you to turn off query suggestions. You can to update this at any time.</p> <p>In <code>LEARN_ONLY</code> mode, Amazon Kendra continues to learn from new queries to keep suggestions up to date for when you are ready to switch to ENABLED mode again.</p>',
        }),
      ]),
    ),
    QueryLogLookBackWindowInDays: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>How recent your queries are in your query log time window.</p> <p>The time window is the number of days from current day to past days.</p> <p>By default, Amazon Kendra sets this to 180.</p>',
        }),
      ]),
    ),
    IncludeQueriesWithoutUserInformation: Type.Optional(
      Type.Intersect([
        ObjectBooleanSchema,
        Type.Any({
          description:
            '<p> <code>TRUE</code> to include queries without user information (i.e. all queries, irrespective of the user), otherwise <code>FALSE</code> to only include queries with user information.</p> <p>If you pass user information to Amazon Kendra along with the queries, you can set this flag to <code>FALSE</code> and instruct Amazon Kendra to only consider queries with user information.</p> <p>If you set to <code>FALSE</code>, Amazon Kendra only considers queries searched at least <code>MinimumQueryCount</code> times across <code>MinimumNumberOfQueryingUsers</code> unique users for suggestions.</p> <p>If you set to <code>TRUE</code>, Amazon Kendra ignores all user information and learns from all queries.</p>',
        }),
      ]),
    ),
    MinimumNumberOfQueryingUsers: Type.Optional(
      Type.Intersect([
        MinimumNumberOfQueryingUsersSchema,
        Type.Any({
          description:
            '<p>The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.</p> <p>Increasing this number might decrease the number of suggestions. However, this ensures a query is searched by many users and is truly popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
        }),
      ]),
    ),
    MinimumQueryCount: Type.Optional(
      Type.Intersect([
        MinimumQueryCountSchema,
        Type.Any({
          description:
            '<p>The the minimum number of times a query must be searched in order to be eligible to suggest to your users.</p> <p>Decreasing this number increases the number of suggestions. However, this affects the quality of suggestions as it sets a low bar for a query to be considered popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateQuerySuggestionsConfigRequest' },
)

export type UpdateQuerySuggestionsConfigRequest = Static<
  typeof UpdateQuerySuggestionsConfigRequestSchema
>

export const UpdateThesaurusRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ThesaurusIdSchema,
      Type.Any({ description: 'The identifier of the thesaurus you want to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ThesaurusNameSchema,
        Type.Any({ description: 'A new name for the thesaurus.' }),
      ]),
    ),
    IndexId: Type.Intersect([
      IndexIdSchema,
      Type.Any({ description: 'The identifier of the index for the thesaurus.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the thesaurus.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>.',
        }),
      ]),
    ),
    SourceS3Path: Type.Optional(S3PathSchema),
  },
  { ref: 'UpdateThesaurusRequest' },
)

export type UpdateThesaurusRequest = Static<typeof UpdateThesaurusRequestSchema>

export const ValueImportanceMapKeySchema = Type.String({
  ref: 'ValueImportanceMapKey',
  minLength: 1,
  maxLength: 50,
})

export type ValueImportanceMapKey = Static<typeof ValueImportanceMapKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
