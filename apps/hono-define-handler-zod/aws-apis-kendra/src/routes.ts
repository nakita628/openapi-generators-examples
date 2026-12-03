import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EntityIdSchema = z
  .string()
  .regex(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  )
  .min(1)
  .max(47)

export type EntityId = z.infer<typeof EntityIdSchema>

export const ErrorMessageSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(2048)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const FailedEntitySchema = z
  .object({
    EntityId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The reason the user or group in your IAM Identity Center identity source failed to properly configure with your Amazon Kendra experience.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information on the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
  })

export type FailedEntity = z.infer<typeof FailedEntitySchema>

export const AssociateEntitiesToExperienceFailedEntityListSchema = z
  .array(FailedEntitySchema)
  .min(1)
  .max(20)

export type AssociateEntitiesToExperienceFailedEntityList = z.infer<
  typeof AssociateEntitiesToExperienceFailedEntityListSchema
>

export const AssociateEntitiesToExperienceResponseSchema = z.object({
  FailedEntityList: z
    .intersection(
      AssociateEntitiesToExperienceFailedEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
})

export type AssociateEntitiesToExperienceResponse = z.infer<
  typeof AssociateEntitiesToExperienceResponseSchema
>

export const ExperienceIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(36)

export type ExperienceId = z.infer<typeof ExperienceIdSchema>

export const IndexIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .length(36)

export type IndexId = z.infer<typeof IndexIdSchema>

export const EntityTypeSchema = z.enum(['USER', 'GROUP'])

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntityConfigurationSchema = z
  .object({
    EntityId: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
        }),
    ),
    EntityType: z.intersection(
      EntityTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether you are configuring a <code>User</code> or a <code>Group</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source to grant access your Amazon Kendra experience.',
  })

export type EntityConfiguration = z.infer<typeof EntityConfigurationSchema>

export const AssociateEntityListSchema = z.array(EntityConfigurationSchema).min(1).max(20)

export type AssociateEntityList = z.infer<typeof AssociateEntityListSchema>

export const AssociateEntitiesToExperienceRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  EntityList: z.intersection(
    AssociateEntityListSchema,
    z
      .any()
      .meta({ description: 'Lists users or groups in your IAM Identity Center identity source.' }),
  ),
})

export type AssociateEntitiesToExperienceRequest = z.infer<
  typeof AssociateEntitiesToExperienceRequestSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistExceptionSchema = z.any()

export type ResourceAlreadyExistException = z.infer<typeof ResourceAlreadyExistExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const FailedEntityListSchema = z.array(FailedEntitySchema).min(1).max(25)

export type FailedEntityList = z.infer<typeof FailedEntityListSchema>

export const AssociatePersonasToEntitiesResponseSchema = z.object({
  FailedEntityList: z
    .intersection(
      FailedEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly configure with your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
})

export type AssociatePersonasToEntitiesResponse = z.infer<
  typeof AssociatePersonasToEntitiesResponseSchema
>

export const PersonaSchema = z.enum(['OWNER', 'VIEWER'])

export type Persona = z.infer<typeof PersonaSchema>

export const EntityPersonaConfigurationSchema = z
  .object({
    EntityId: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
        }),
    ),
    Persona: z.intersection(
      PersonaSchema,
      z
        .any()
        .meta({
          description:
            'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the configuration information for users or groups in your IAM Identity Center identity source for access to your Amazon Kendra experience. Specific permissions are defined for each user or group once they are granted access to your Amazon Kendra experience.',
  })

export type EntityPersonaConfiguration = z.infer<typeof EntityPersonaConfigurationSchema>

export const EntityPersonaConfigurationListSchema = z
  .array(EntityPersonaConfigurationSchema)
  .min(1)
  .max(25)

export type EntityPersonaConfigurationList = z.infer<typeof EntityPersonaConfigurationListSchema>

export const AssociatePersonasToEntitiesRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  Personas: z.intersection(
    EntityPersonaConfigurationListSchema,
    z
      .any()
      .meta({
        description:
          'The personas that define the specific permissions of users or groups in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
      }),
  ),
})

export type AssociatePersonasToEntitiesRequest = z.infer<
  typeof AssociatePersonasToEntitiesRequestSchema
>

export const DocumentIdSchema = z.string().min(1).max(2048)

export type DocumentId = z.infer<typeof DocumentIdSchema>

export const ErrorCodeSchema = z.enum(['InternalError', 'InvalidRequest'])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const BatchDeleteDocumentResponseFailedDocumentSchema = z
  .object({
    Id: z
      .intersection(
        DocumentIdSchema,
        z
          .any()
          .meta({
            description: "The identifier of the document that couldn't be removed from the index.",
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description: "The error code for why the document couldn't be removed from the index.",
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: "An explanation for why the document couldn't be removed from the index.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about documents that could not be removed from an index by the <code>BatchDeleteDocument</code> API.',
  })

export type BatchDeleteDocumentResponseFailedDocument = z.infer<
  typeof BatchDeleteDocumentResponseFailedDocumentSchema
>

export const BatchDeleteDocumentResponseFailedDocumentsSchema = z.array(
  BatchDeleteDocumentResponseFailedDocumentSchema,
)

export type BatchDeleteDocumentResponseFailedDocuments = z.infer<
  typeof BatchDeleteDocumentResponseFailedDocumentsSchema
>

export const BatchDeleteDocumentResponseSchema = z.object({
  FailedDocuments: z
    .intersection(
      BatchDeleteDocumentResponseFailedDocumentsSchema,
      z
        .any()
        .meta({
          description:
            "A list of documents that could not be removed from the index. Each entry contains an error message that indicates why the document couldn't be removed from the index.",
        }),
    )
    .exactOptional(),
})

export type BatchDeleteDocumentResponse = z.infer<typeof BatchDeleteDocumentResponseSchema>

export const DocumentIdListSchema = z.array(DocumentIdSchema).min(1).max(10)

export type DocumentIdList = z.infer<typeof DocumentIdListSchema>

export const DataSourceIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type DataSourceId = z.infer<typeof DataSourceIdSchema>

export const DataSourceSyncJobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type DataSourceSyncJobId = z.infer<typeof DataSourceSyncJobIdSchema>

export const DataSourceSyncJobMetricTargetSchema = z
  .object({
    DataSourceId: z.intersection(
      DataSourceIdSchema,
      z.any().meta({ description: 'The ID of the data source that is running the sync job.' }),
    ),
    DataSourceSyncJobId: z
      .intersection(
        DataSourceSyncJobIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the sync job that is running on the data source.</p> <p>If the ID of a sync job is not provided and there is a sync job running, then the ID of this sync job is used and metrics are generated for this sync job.</p> <p>If the ID of a sync job is not provided and there is no sync job running, then no metrics are generated and documents are indexed/deleted at the index level without sync job metrics included.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Maps a particular data source sync job to a particular data source.' })

export type DataSourceSyncJobMetricTarget = z.infer<typeof DataSourceSyncJobMetricTargetSchema>

export const BatchDeleteDocumentRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index that contains the documents to delete.' }),
  ),
  DocumentIdList: z.intersection(
    DocumentIdListSchema,
    z
      .any()
      .meta({ description: 'One or more identifiers for documents to delete from the index.' }),
  ),
  DataSourceSyncJobMetricTarget: DataSourceSyncJobMetricTargetSchema.exactOptional(),
})

export type BatchDeleteDocumentRequest = z.infer<typeof BatchDeleteDocumentRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const FeaturedResultsSetIdSchema = z
  .string()
  .regex(/^[a-zA-Z-0-9]*/)
  .length(36)

export type FeaturedResultsSetId = z.infer<typeof FeaturedResultsSetIdSchema>

export const BatchDeleteFeaturedResultsSetErrorSchema = z
  .object({
    Id: z.intersection(
      FeaturedResultsSetIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the set of featured results that couldn't be removed from the index.",
        }),
    ),
    ErrorCode: z.intersection(
      ErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            "The error code for why the set of featured results couldn't be removed from the index.",
        }),
    ),
    ErrorMessage: z.intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            "An explanation for why the set of featured results couldn't be removed from the index.",
        }),
    ),
  })
  .meta({
    description:
      'Provides information about a set of featured results that couldn\'t be removed from an index by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchDeleteFeaturedResultsSet.html">BatchDeleteFeaturedResultsSet</a> API.',
  })

export type BatchDeleteFeaturedResultsSetError = z.infer<
  typeof BatchDeleteFeaturedResultsSetErrorSchema
>

export const BatchDeleteFeaturedResultsSetErrorsSchema = z.array(
  BatchDeleteFeaturedResultsSetErrorSchema,
)

export type BatchDeleteFeaturedResultsSetErrors = z.infer<
  typeof BatchDeleteFeaturedResultsSetErrorsSchema
>

export const BatchDeleteFeaturedResultsSetResponseSchema = z.object({
  Errors: z.intersection(
    BatchDeleteFeaturedResultsSetErrorsSchema,
    z
      .any()
      .meta({
        description:
          "The list of errors for the featured results set IDs, explaining why they couldn't be removed from the index.",
      }),
  ),
})

export type BatchDeleteFeaturedResultsSetResponse = z.infer<
  typeof BatchDeleteFeaturedResultsSetResponseSchema
>

export const FeaturedResultsSetIdListSchema = z.array(FeaturedResultsSetIdSchema).min(1).max(50)

export type FeaturedResultsSetIdList = z.infer<typeof FeaturedResultsSetIdListSchema>

export const BatchDeleteFeaturedResultsSetRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index used for featuring results.' }),
  ),
  FeaturedResultsSetIds: z.intersection(
    FeaturedResultsSetIdListSchema,
    z
      .any()
      .meta({
        description: 'The identifiers of the featured results sets that you want to delete.',
      }),
  ),
})

export type BatchDeleteFeaturedResultsSetRequest = z.infer<
  typeof BatchDeleteFeaturedResultsSetRequestSchema
>

export const BatchGetDocumentStatusResponseErrorSchema = z
  .object({
    DocumentId: z
      .intersection(
        DocumentIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the document whose status could not be retrieved.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'Indicates the source of the error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'States that the API could not get the status of a document. This could be because the request is not valid or there is a system error.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides a response when the status of a document could not be retrieved.',
  })

export type BatchGetDocumentStatusResponseError = z.infer<
  typeof BatchGetDocumentStatusResponseErrorSchema
>

export const BatchGetDocumentStatusResponseErrorsSchema = z.array(
  BatchGetDocumentStatusResponseErrorSchema,
)

export type BatchGetDocumentStatusResponseErrors = z.infer<
  typeof BatchGetDocumentStatusResponseErrorsSchema
>

export const DocumentStatusSchema = z.enum([
  'NOT_FOUND',
  'PROCESSING',
  'INDEXED',
  'UPDATED',
  'FAILED',
  'UPDATE_FAILED',
])

export type DocumentStatus = z.infer<typeof DocumentStatusSchema>

export const StringSchema = z.string().min(1).max(2048)

export type String = z.infer<typeof StringSchema>

export const StatusSchema = z
  .object({
    DocumentId: z
      .intersection(
        DocumentIdSchema,
        z.any().meta({ description: 'The identifier of the document.' }),
      )
      .exactOptional(),
    DocumentStatus: z
      .intersection(
        DocumentStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of a document.</p> <p>If the document was submitted for deletion, the status is <code>NOT_FOUND</code> after the document is deleted.</p>',
          }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the source of the error.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Provides detailed information about why the document couldn't be indexed. Use this information to correct the error before you resubmit the document for indexing.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the status of documents submitted for indexing.',
  })

export type Status = z.infer<typeof StatusSchema>

export const DocumentStatusListSchema = z.array(StatusSchema)

export type DocumentStatusList = z.infer<typeof DocumentStatusListSchema>

export const BatchGetDocumentStatusResponseSchema = z.object({
  Errors: z
    .intersection(
      BatchGetDocumentStatusResponseErrorsSchema,
      z
        .any()
        .meta({
          description:
            "A list of documents that Amazon Kendra couldn't get the status for. The list includes the ID of the document and the reason that the status couldn't be found.",
        }),
    )
    .exactOptional(),
  DocumentStatusList: z
    .intersection(
      DocumentStatusListSchema,
      z
        .any()
        .meta({
          description:
            'The status of documents. The status indicates if the document is waiting to be indexed, is in the process of indexing, has completed indexing, or failed indexing. If a document failed indexing, the status provides the reason why.',
        }),
    )
    .exactOptional(),
})

export type BatchGetDocumentStatusResponse = z.infer<typeof BatchGetDocumentStatusResponseSchema>

export const DocumentAttributeKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9_][a-zA-Z0-9_-]*/)
  .min(1)
  .max(200)

export type DocumentAttributeKey = z.infer<typeof DocumentAttributeKeySchema>

export const DocumentAttributeStringValueSchema = z.string().min(1).max(2048)

export type DocumentAttributeStringValue = z.infer<typeof DocumentAttributeStringValueSchema>

export const DocumentAttributeStringListValueSchema = z.array(StringSchema)

export type DocumentAttributeStringListValue = z.infer<
  typeof DocumentAttributeStringListValueSchema
>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DocumentAttributeValueSchema = z
  .object({
    StringValue: z
      .intersection(
        DocumentAttributeStringValueSchema,
        z.any().meta({ description: 'A string, such as "department".' }),
      )
      .exactOptional(),
    StringListValue: z
      .intersection(
        DocumentAttributeStringListValueSchema,
        z
          .any()
          .meta({
            description:
              'A list of strings. The default maximum length or number of strings is 10.',
          }),
      )
      .exactOptional(),
    LongValue: z
      .intersection(LongSchema, z.any().meta({ description: 'A long integer value.' }))
      .exactOptional(),
    DateValue: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>A date expressed as an ISO 8601 string.</p> <p>It is important for the time zone to be included in the ISO 8601 date-time format. For example, 2012-03-25T12:30:10+01:00 is the ISO 8601 date-time format for March 25th 2012 at 12:30PM (plus 10 seconds) in Central European Time.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The value of a document attribute. You can only provide one value for a document attribute.',
  })

export type DocumentAttributeValue = z.infer<typeof DocumentAttributeValueSchema>

export const DocumentAttributeSchema = z
  .object({
    Key: z.intersection(
      DocumentAttributeKeySchema,
      z.any().meta({ description: 'The identifier for the attribute.' }),
    ),
    Value: z.intersection(
      DocumentAttributeValueSchema,
      z.any().meta({ description: 'The value of the attribute.' }),
    ),
  })
  .meta({
    description:
      'A document attribute or metadata field. To create custom document attributes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-attributes.html">Custom attributes</a>.',
  })

export type DocumentAttribute = z.infer<typeof DocumentAttributeSchema>

export const DocumentAttributeListSchema = z.array(DocumentAttributeSchema)

export type DocumentAttributeList = z.infer<typeof DocumentAttributeListSchema>

export const DocumentInfoSchema = z
  .object({
    DocumentId: z.intersection(
      DocumentIdSchema,
      z.any().meta({ description: 'The identifier of the document.' }),
    ),
    Attributes: z
      .intersection(
        DocumentAttributeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Attributes that identify a specific version of a document to check.</p> <p>The only valid attributes are:</p> <ul> <li> <p>version</p> </li> <li> <p>datasourceId</p> </li> <li> <p>jobExecutionId</p> </li> </ul> <p>The attributes follow these rules:</p> <ul> <li> <p> <code>dataSourceId</code> and <code>jobExecutionId</code> must be used together.</p> </li> <li> <p> <code>version</code> is ignored if <code>dataSourceId</code> and <code>jobExecutionId</code> are not provided.</p> </li> <li> <p>If <code>dataSourceId</code> and <code>jobExecutionId</code> are provided, but <code>version</code> is not, the version defaults to "0".</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies a document for which to retrieve status information' })

export type DocumentInfo = z.infer<typeof DocumentInfoSchema>

export const DocumentInfoListSchema = z.array(DocumentInfoSchema).min(1).max(10)

export type DocumentInfoList = z.infer<typeof DocumentInfoListSchema>

export const BatchGetDocumentStatusRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index to add documents to. The index ID is returned by the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CreateIndex.html">CreateIndex </a> API.',
      }),
  ),
  DocumentInfoList: z.intersection(
    DocumentInfoListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>DocumentInfo</code> objects that identify the documents for which to get the status. You identify the documents by their document ID and optional attributes.',
      }),
  ),
})

export type BatchGetDocumentStatusRequest = z.infer<typeof BatchGetDocumentStatusRequestSchema>

export const BatchPutDocumentResponseFailedDocumentSchema = z
  .object({
    Id: z
      .intersection(
        DocumentIdSchema,
        z.any().meta({ description: 'The identifier of the document.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'The type of error that caused the document to fail to be indexed.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'A description of the reason why the document could not be indexed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a document that could not be indexed.' })

export type BatchPutDocumentResponseFailedDocument = z.infer<
  typeof BatchPutDocumentResponseFailedDocumentSchema
>

export const BatchPutDocumentResponseFailedDocumentsSchema = z.array(
  BatchPutDocumentResponseFailedDocumentSchema,
)

export type BatchPutDocumentResponseFailedDocuments = z.infer<
  typeof BatchPutDocumentResponseFailedDocumentsSchema
>

export const BatchPutDocumentResponseSchema = z.object({
  FailedDocuments: z
    .intersection(
      BatchPutDocumentResponseFailedDocumentsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of documents that were not added to the index because the document failed a validation check. Each document contains an error message that indicates why the document couldn\'t be added to the index.</p> <p>If there was an error adding a document to an index the error is reported in your Amazon Web Services CloudWatch log. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/cloudwatch-logs.html">Monitoring Amazon Kendra with Amazon CloudWatch Logs</a> </p>',
        }),
    )
    .exactOptional(),
})

export type BatchPutDocumentResponse = z.infer<typeof BatchPutDocumentResponseSchema>

export const RoleArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(0)
  .max(1284)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const TitleSchema = z.string()

export type Title = z.infer<typeof TitleSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z.string().min(1).max(1024)

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const S3PathSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the S3 bucket that contains the file.' }),
    ),
    Key: z.intersection(S3ObjectKeySchema, z.any().meta({ description: 'The name of the file.' })),
  })
  .meta({ description: 'Information required to find a specific file in an Amazon S3 bucket.' })

export type S3Path = z.infer<typeof S3PathSchema>

export const PrincipalNameSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(200)

export type PrincipalName = z.infer<typeof PrincipalNameSchema>

export const PrincipalTypeSchema = z.enum(['USER', 'GROUP'])

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const ReadAccessTypeSchema = z.enum(['ALLOW', 'DENY'])

export type ReadAccessType = z.infer<typeof ReadAccessTypeSchema>

export const PrincipalSchema = z
  .object({
    Name: z.intersection(
      PrincipalNameSchema,
      z.any().meta({ description: 'The name of the user or group.' }),
    ),
    Type: z.intersection(
      PrincipalTypeSchema,
      z.any().meta({ description: 'The type of principal.' }),
    ),
    Access: z.intersection(
      ReadAccessTypeSchema,
      z.any().meta({ description: 'Whether to allow or deny document access to the principal.' }),
    ),
    DataSourceId: z
      .intersection(
        DataSourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the data source the principal should access documents from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides user and group information for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a>.',
  })

export type Principal = z.infer<typeof PrincipalSchema>

export const PrincipalListSchema = z.array(PrincipalSchema)

export type PrincipalList = z.infer<typeof PrincipalListSchema>

export const HierarchicalPrincipalSchema = z
  .object({
    PrincipalList: z.intersection(
      PrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
        }),
    ),
  })
  .meta({
    description:
      ' Information to define the hierarchy for which documents users should have access to. ',
  })

export type HierarchicalPrincipal = z.infer<typeof HierarchicalPrincipalSchema>

export const HierarchicalPrincipalListSchema = z
  .array(HierarchicalPrincipalSchema)
  .min(1)
  .max(30)
  .meta({
    description:
      'A list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to. Each hierarchical list specifies which user or group has allow or deny access for each document.',
  })

export type HierarchicalPrincipalList = z.infer<typeof HierarchicalPrincipalListSchema>

export const ContentTypeSchema = z.enum([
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
])

export type ContentType = z.infer<typeof ContentTypeSchema>

export const AccessControlConfigurationIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(36)

export type AccessControlConfigurationId = z.infer<typeof AccessControlConfigurationIdSchema>

export const DocumentSchema = z
  .object({
    Id: z.intersection(
      DocumentIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A identifier of the document in the index.</p> <p>Note, each document ID must be unique per index. You cannot create a data source to index your documents with their unique IDs and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa. You can delete a data source and then use the <code>BatchPutDocument</code> API to index the same documents, or vice versa.</p>',
        }),
    ),
    Title: z
      .intersection(TitleSchema, z.any().meta({ description: 'The title of the document.' }))
      .exactOptional(),
    Blob: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              "<p>The contents of the document. </p> <p>Documents passed to the <code>Blob</code> parameter must be base64 encoded. Your code might not need to encode the document file bytes if you're using an Amazon Web Services SDK to call Amazon Kendra APIs. If you are calling the Amazon Kendra endpoint directly using REST, you must base64 encode the contents before sending.</p>",
          }),
      )
      .exactOptional(),
    S3Path: S3PathSchema.exactOptional(),
    Attributes: z
      .intersection(
        DocumentAttributeListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Custom attributes to apply to the document. Use the custom attributes to provide additional information for searching, to provide facets for refining searches, and to provide additional information in the query response.</p> <p>For example, 'DataSourceId' and 'DataSourceSyncJobId' are custom attributes that provide information on the synchronization of documents running on a data source. Note, 'DataSourceSyncJobId' could be an optional custom attribute as Amazon Kendra will use the ID of a running sync job.</p>",
          }),
      )
      .exactOptional(),
    AccessControlList: z
      .intersection(
        PrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
          }),
      )
      .exactOptional(),
    HierarchicalAccessControlList: z
      .intersection(
        HierarchicalPrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
          }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({ description: 'The file type of the document in the <code>Blob</code> field.' }),
      )
      .exactOptional(),
    AccessControlConfigurationId: z
      .intersection(
        AccessControlConfigurationIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the access control configuration that you want to apply to the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A document in an index.' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentListSchema = z.array(DocumentSchema).min(1).max(10)

export type DocumentList = z.infer<typeof DocumentListSchema>

export const ConditionOperatorSchema = z.enum([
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
])

export type ConditionOperator = z.infer<typeof ConditionOperatorSchema>

export const DocumentAttributeConditionSchema = z
  .object({
    ConditionDocumentAttributeKey: z.intersection(
      DocumentAttributeKeySchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier of the document attribute used for the condition.</p> <p>For example, 'Source_URI' could be an identifier for the attribute or metadata field that contains source URIs associated with the documents.</p> <p>Amazon Kendra currently does not support <code>_document_body</code> as an attribute key used for the condition.</p>",
        }),
    ),
    Operator: z.intersection(
      ConditionOperatorSchema,
      z
        .any()
        .meta({
          description:
            "<p>The condition operator.</p> <p>For example, you can use 'Contains' to partially match a string.</p>",
        }),
    ),
    ConditionOnValue: z
      .intersection(
        DocumentAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value used by the operator.</p> <p>For example, you can specify the value 'financial' for strings in the 'Source_URI' field that partially match or contain this value.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra. You use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeTarget.html\">DocumentAttributeTarget to apply the condition</a>.</p> <p>For example, you can create the 'Department' target field and have it prefill department names associated with the documents based on information in the 'Source_URI' field. Set the condition that if the 'Source_URI' field contains 'financial' in its URI value, then prefill the target field 'Department' with the target value 'Finance' for the document.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p>",
  })

export type DocumentAttributeCondition = z.infer<typeof DocumentAttributeConditionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DocumentAttributeTargetSchema = z
  .object({
    TargetDocumentAttributeKey: z
      .intersection(
        DocumentAttributeKeySchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of the target document attribute or metadata field.</p> <p>For example, 'Department' could be an identifier for the target attribute or metadata field that includes the department names associated with the documents.</p>",
          }),
      )
      .exactOptional(),
    TargetDocumentAttributeValueDeletion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to delete the existing target value for your specified target attribute key. You cannot create a target value and set this to <code>TRUE</code>. To create a target value (<code>TargetDocumentAttributeValue</code>), set this to <code>FALSE</code>.',
          }),
      )
      .exactOptional(),
    TargetDocumentAttributeValue: z
      .intersection(
        DocumentAttributeValueSchema,
        z
          .any()
          .meta({
            description:
              "<p>The target value you want to create for the target attribute.</p> <p>For example, 'Finance' could be the target value for the target attribute key 'Department'.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The target document attribute or metadata field you want to alter when ingesting documents into Amazon Kendra.</p> <p>For example, you can delete customer identification numbers associated with the documents, stored in the document metadata field called 'Customer_ID'. You set the target key as 'Customer_ID' and the deletion flag to <code>TRUE</code>. This removes all customer ID values in the field 'Customer_ID'. This would scrub personally identifiable information from each document's metadata.</p> <p>Amazon Kendra cannot create a target field if it has not already been created as an index field. After you create your index field, you can create a document metadata field using <code>DocumentAttributeTarget</code>. Amazon Kendra then will map your newly created metadata field to your index field.</p> <p>You can also use this with <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_DocumentAttributeCondition.html\">DocumentAttributeCondition</a>.</p>",
  })

export type DocumentAttributeTarget = z.infer<typeof DocumentAttributeTargetSchema>

export const InlineCustomDocumentEnrichmentConfigurationSchema = z
  .object({
    Condition: z
      .intersection(
        DocumentAttributeConditionSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of the condition used for the target document attribute or metadata field when ingesting documents into Amazon Kendra.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        DocumentAttributeTargetSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of the target document attribute or metadata field when ingesting documents into Amazon Kendra. You can also include a value.',
          }),
      )
      .exactOptional(),
    DocumentContentDeletion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to delete content if the condition used for the target attribute is met.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information for applying basic logic to alter document metadata and content when ingesting documents into Amazon Kendra. To apply advanced logic, to go beyond what you can do with basic logic, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_HookConfiguration.html">HookConfiguration</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  })

export type InlineCustomDocumentEnrichmentConfiguration = z.infer<
  typeof InlineCustomDocumentEnrichmentConfigurationSchema
>

export const InlineCustomDocumentEnrichmentConfigurationListSchema = z
  .array(InlineCustomDocumentEnrichmentConfigurationSchema)
  .min(0)
  .max(100)

export type InlineCustomDocumentEnrichmentConfigurationList = z.infer<
  typeof InlineCustomDocumentEnrichmentConfigurationListSchema
>

export const LambdaArnSchema = z
  .string()
  .regex(
    /\/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?\//,
  )
  .min(1)
  .max(2048)

export type LambdaArn = z.infer<typeof LambdaArnSchema>

export const HookConfigurationSchema = z
  .object({
    InvocationCondition: z
      .intersection(
        DocumentAttributeConditionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The condition used for when a Lambda function should be invoked.</p> <p>For example, you can specify a condition that if there are empty date-time values, then Amazon Kendra should invoke a function that inserts the current date-time.</p>',
          }),
      )
      .exactOptional(),
    LambdaArn: z.intersection(
      LambdaArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to run a Lambda function during ingestion. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
    ),
    S3Bucket: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'Stores the original, raw documents or the structured, parsed documents before and after altering them. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#cde-data-contracts-lambda">Data contracts for Lambda functions</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Provides the configuration information for invoking a Lambda function in Lambda to alter document metadata and content when ingesting documents into Amazon Kendra. You can configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PreExtractionHookConfiguration</a> if you want to apply advanced alterations on the original or raw documents. If you want to apply advanced alterations on the Amazon Kendra structured documents, you must configure your Lambda function using <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_CustomDocumentEnrichmentConfiguration.html">PostExtractionHookConfiguration</a>. You can only invoke one Lambda function. However, this function can invoke other functions it requires.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  })

export type HookConfiguration = z.infer<typeof HookConfigurationSchema>

export const CustomDocumentEnrichmentConfigurationSchema = z
  .object({
    InlineConfigurations: z
      .intersection(
        InlineCustomDocumentEnrichmentConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information to alter document attributes or metadata fields and content when ingesting documents into Amazon Kendra.',
          }),
      )
      .exactOptional(),
    PreExtractionHookConfiguration: z
      .intersection(
        HookConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for invoking a Lambda function in Lambda on the original or raw documents before extracting their metadata and text. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
          }),
      )
      .exactOptional(),
    PostExtractionHookConfiguration: z
      .intersection(
        HookConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for invoking a Lambda function in Lambda on the structured documents with their metadata and text extracted. You can use a Lambda function to apply advanced logic for creating, modifying, or deleting document metadata and content. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html#advanced-data-manipulation">Advanced data manipulation</a>.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a role with permission to run <code>PreExtractionHookConfiguration</code> and <code>PostExtractionHookConfiguration</code> for altering document metadata and content during the document ingestion process. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
  })

export type CustomDocumentEnrichmentConfiguration = z.infer<
  typeof CustomDocumentEnrichmentConfigurationSchema
>

export const BatchPutDocumentRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index to add the documents to. You need to create the index first using the <code>CreateIndex</code> API.',
      }),
  ),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        }),
    )
    .exactOptional(),
  Documents: z.intersection(
    DocumentListSchema,
    z
      .any()
      .meta({
        description:
          '<p>One or more documents to add to the index.</p> <p>Documents have the following file size limits.</p> <ul> <li> <p>50 MB total size for any file</p> </li> <li> <p>5 MB extracted text for any file</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
      }),
  ),
  CustomDocumentEnrichmentConfiguration: z
    .intersection(
      CustomDocumentEnrichmentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Configuration information for altering your document metadata and content during the document ingestion process when you use the <code>BatchPutDocument</code> API.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type BatchPutDocumentRequest = z.infer<typeof BatchPutDocumentRequestSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ClearQuerySuggestionsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the index you want to clear query suggestions from.',
      }),
  ),
})

export type ClearQuerySuggestionsRequest = z.infer<typeof ClearQuerySuggestionsRequestSchema>

export const CreateAccessControlConfigurationResponseSchema = z.object({
  Id: z.intersection(
    AccessControlConfigurationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the access control configuration for your documents in an index.',
      }),
  ),
})

export type CreateAccessControlConfigurationResponse = z.infer<
  typeof CreateAccessControlConfigurationResponseSchema
>

export const AccessControlConfigurationNameSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(1)
  .max(200)

export type AccessControlConfigurationName = z.infer<typeof AccessControlConfigurationNameSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(0)
  .max(1000)

export type Description = z.infer<typeof DescriptionSchema>

export const ClientTokenNameSchema = z.string().min(1).max(100)

export type ClientTokenName = z.infer<typeof ClientTokenNameSchema>

export const CreateAccessControlConfigurationRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index to create an access control configuration for your documents.',
      }),
  ),
  Name: z.intersection(
    AccessControlConfigurationNameSchema,
    z.any().meta({ description: 'A name for the access control configuration.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the access control configuration.' }),
    )
    .exactOptional(),
  AccessControlList: z
    .intersection(
      PrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
    )
    .exactOptional(),
  HierarchicalAccessControlList: z
    .intersection(
      HierarchicalPrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create an access control configuration. Multiple calls to the <code>CreateAccessControlConfiguration</code> API with the same client token will create only one access control configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateAccessControlConfigurationRequest = z.infer<
  typeof CreateAccessControlConfigurationRequestSchema
>

export const CreateDataSourceResponseSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z.any().meta({ description: 'The identifier of the data source connector.' }),
  ),
})

export type CreateDataSourceResponse = z.infer<typeof CreateDataSourceResponseSchema>

export const DataSourceNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(1000)

export type DataSourceName = z.infer<typeof DataSourceNameSchema>

export const DataSourceTypeSchema = z.enum([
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
])

export type DataSourceType = z.infer<typeof DataSourceTypeSchema>

export const DataSourceInclusionsExclusionsStringsMemberSchema = z.string().min(1).max(150)

export type DataSourceInclusionsExclusionsStringsMember = z.infer<
  typeof DataSourceInclusionsExclusionsStringsMemberSchema
>

export const DataSourceInclusionsExclusionsStringsSchema = z
  .array(DataSourceInclusionsExclusionsStringsMemberSchema)
  .min(0)
  .max(100)

export type DataSourceInclusionsExclusionsStrings = z.infer<
  typeof DataSourceInclusionsExclusionsStringsSchema
>

export const DocumentsMetadataConfigurationSchema = z
  .object({
    S3Prefix: z
      .intersection(
        S3ObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'A prefix used to filter metadata configuration files in the Amazon Web Services S3 bucket. The S3 bucket might contain multiple metadata files. Use <code>S3Prefix</code> to include only the desired metadata files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Document metadata files that contain information such as the document access control information, source URI, document author, and custom attributes. Each metadata file contains metadata about a single document.',
  })

export type DocumentsMetadataConfiguration = z.infer<typeof DocumentsMetadataConfigurationSchema>

export const AccessControlListConfigurationSchema = z
  .object({
    KeyPath: z
      .intersection(
        S3ObjectKeySchema,
        z.any().meta({ description: 'Path to the Amazon S3 bucket that contains the ACL files.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Access Control List files for the documents in a data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
  })

export type AccessControlListConfiguration = z.infer<typeof AccessControlListConfigurationSchema>

export const S3DataSourceConfigurationSchema = z
  .object({
    BucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the bucket that contains the documents.' }),
    ),
    InclusionPrefixes: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              'A list of S3 prefixes for the documents that should be included in the index.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of glob patterns for documents that should be indexed. If a document that matches an inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.txt</i> will include all text files in a directory (files with the extension .txt).</p> </li> <li> <p> <i>**/*.txt</i> will include all text files in a directory and its subdirectories.</p> </li> <li> <p> <i>*tax*</i> will include all files in a directory that contain 'tax' in the file name, such as 'tax', 'taxes', 'income_tax'.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of glob patterns for documents that should not be indexed. If a document that matches an inclusion prefix or inclusion pattern also matches an exclusion pattern, the document is not indexed.</p> <p>Some <a href=\"https://docs.aws.amazon.com/cli/latest/reference/s3/#use-of-exclude-and-include-filters\">examples</a> are:</p> <ul> <li> <p> <i>*.png , *.jpg</i> will exclude all PNG and JPEG image files in a directory (files with the extensions .png and .jpg).</p> </li> <li> <p> <i>*internal*</i> will exclude all files in a directory that contain 'internal' in the file name, such as 'internal', 'internal_only', 'company_internal'.</p> </li> <li> <p> <i>**/*internal*</i> will exclude all internal-related files in a directory and its subdirectories.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DocumentsMetadataConfiguration: DocumentsMetadataConfigurationSchema.exactOptional(),
    AccessControlListConfiguration: z
      .intersection(
        AccessControlListConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the path to the S3 bucket that contains the user context filtering files for the data source. For the format of the file, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/s3-acl.html">Access control for S3 data sources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to an Amazon S3 bucket.',
  })

export type S3DataSourceConfiguration = z.infer<typeof S3DataSourceConfigurationSchema>

export const SharePointVersionSchema = z.enum([
  'SHAREPOINT_2013',
  'SHAREPOINT_2016',
  'SHAREPOINT_ONLINE',
  'SHAREPOINT_2019',
])

export type SharePointVersion = z.infer<typeof SharePointVersionSchema>

export const UrlSchema = z
  .string()
  .regex(/^(https?|ftp|file):\/\/([^\s]*)/)
  .min(1)
  .max(2048)

export type Url = z.infer<typeof UrlSchema>

export const SharePointUrlListSchema = z.array(UrlSchema).min(1).max(100)

export type SharePointUrlList = z.infer<typeof SharePointUrlListSchema>

export const SecretArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(1)
  .max(1284)

export type SecretArn = z.infer<typeof SecretArnSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/[\-0-9a-zA-Z]+/)
  .min(1)
  .max(200)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdListSchema = z.array(SubnetIdSchema).min(1).max(6)

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const VpcSecurityGroupIdSchema = z
  .string()
  .regex(/[-0-9a-zA-Z]+/)
  .min(1)
  .max(200)

export type VpcSecurityGroupId = z.infer<typeof VpcSecurityGroupIdSchema>

export const SecurityGroupIdListSchema = z.array(VpcSecurityGroupIdSchema).min(1).max(10)

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const DataSourceVpcConfigurationSchema = z
  .object({
    SubnetIds: z.intersection(
      SubnetIdListSchema,
      z
        .any()
        .meta({
          description:
            'A list of identifiers for subnets within your Amazon VPC. The subnets should be able to connect to each other in the VPC, and they should have outgoing access to the Internet through a NAT device.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'A list of identifiers of security groups within your Amazon VPC. The security groups should enable Amazon Kendra to connect to the data source.',
        }),
    ),
  })
  .meta({ description: 'Provides the configuration information to connect to an Amazon VPC.' })

export type DataSourceVpcConfiguration = z.infer<typeof DataSourceVpcConfigurationSchema>

export const DataSourceFieldNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_.]*$/)
  .min(1)
  .max(100)

export type DataSourceFieldName = z.infer<typeof DataSourceFieldNameSchema>

export const DataSourceDateFieldFormatSchema = z
  .string()
  .regex(/^(?!\s).*(?<!\s)$/)
  .min(4)
  .max(40)

export type DataSourceDateFieldFormat = z.infer<typeof DataSourceDateFieldFormatSchema>

export const IndexFieldNameSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(30)

export type IndexFieldName = z.infer<typeof IndexFieldNameSchema>

export const DataSourceToIndexFieldMappingSchema = z
  .object({
    DataSourceFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z.any().meta({ description: 'The name of the column or attribute in the data source.' }),
    ),
    DateFieldFormat: z
      .intersection(
        DataSourceDateFieldFormatSchema,
        z.any().meta({ description: 'The type of data stored in the column or attribute.' }),
      )
      .exactOptional(),
    IndexFieldName: z.intersection(
      IndexFieldNameSchema,
      z.any().meta({ description: 'The name of the field in the index.' }),
    ),
  })
  .meta({
    description:
      'Maps a column or attribute in the data source to an index field. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
  })

export type DataSourceToIndexFieldMapping = z.infer<typeof DataSourceToIndexFieldMappingSchema>

export const DataSourceToIndexFieldMappingListSchema = z
  .array(DataSourceToIndexFieldMappingSchema)
  .min(1)
  .max(100)

export type DataSourceToIndexFieldMappingList = z.infer<
  typeof DataSourceToIndexFieldMappingListSchema
>

export const SharePointOnlineAuthenticationTypeSchema = z.enum(['HTTP_BASIC', 'OAUTH2'])

export type SharePointOnlineAuthenticationType = z.infer<
  typeof SharePointOnlineAuthenticationTypeSchema
>

export const HostSchema = z
  .string()
  .regex(/([^\s]*)/)
  .min(1)
  .max(253)

export type Host = z.infer<typeof HostSchema>

export const PortSchema = z.int().min(1).max(65535)

export type Port = z.infer<typeof PortSchema>

export const ProxyConfigurationSchema = z
  .object({
    Host: z.intersection(
      HostSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the website host you want to connect to via a web proxy server.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
        }),
    ),
    Port: z.intersection(
      PortSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port number of the website host you want to connect to via a web proxy server. </p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
        }),
    ),
    Credentials: z
      .intersection(
        SecretArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>The credentials are optional. You use a secret if web proxy credentials are required to connect to a website host. Amazon Kendra currently support basic authentication to connect to a web proxy server. The secret stores your credentials.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for a web proxy to connect to website hosts.',
  })

export type ProxyConfiguration = z.infer<typeof ProxyConfigurationSchema>

export const SharePointConfigurationSchema = z
  .object({
    SharePointVersion: z.intersection(
      SharePointVersionSchema,
      z.any().meta({ description: 'The version of Microsoft SharePoint that you use.' }),
    ),
    Urls: z.intersection(
      SharePointUrlListSchema,
      z
        .any()
        .meta({
          description: 'The Microsoft SharePoint site URLs for the documents you want to index.',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the SharePoint instance. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-sharepoint.html">Microsoft SharePoint</a>.',
        }),
    ),
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index document attachments.' }),
      )
      .exactOptional(),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the SharePoint change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in SharePoint.",
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to include certain documents in your SharePoint. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to exclude certain documents in your SharePoint. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The regex applies to the display URL of the SharePoint document.</p>",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Microsoft SharePoint. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map SharePoint data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to SharePoint fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The SharePoint data source field names must exist in your SharePoint custom metadata.',
          }),
      )
      .exactOptional(),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The Microsoft SharePoint attribute field that contains the title of the document.',
          }),
      )
      .exactOptional(),
    DisableLocalGroups: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to disable local groups information.' }),
      )
      .exactOptional(),
    SslCertificateS3Path: z
      .intersection(
        S3PathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to SharePoint Server if you require a secure SSL connection.</p> <p>You can generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        SharePointOnlineAuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want to connect to SharePoint Online using basic authentication of user name and password, or OAuth authentication of user name, password, client ID, and client secret, or AD App-only authentication of client secret.',
          }),
      )
      .exactOptional(),
    ProxyConfiguration: z
      .intersection(
        ProxyConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration information to connect to your Microsoft SharePoint site URLs via instance via a web proxy. You can use this option for SharePoint Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
  })

export type SharePointConfiguration = z.infer<typeof SharePointConfigurationSchema>

export const DatabaseEngineTypeSchema = z.enum([
  'RDS_AURORA_MYSQL',
  'RDS_AURORA_POSTGRESQL',
  'RDS_MYSQL',
  'RDS_POSTGRESQL',
])

export type DatabaseEngineType = z.infer<typeof DatabaseEngineTypeSchema>

export const DatabaseHostSchema = z.string().min(1).max(253)

export type DatabaseHost = z.infer<typeof DatabaseHostSchema>

export const DatabasePortSchema = z.int().min(1).max(65535)

export type DatabasePort = z.infer<typeof DatabasePortSchema>

export const DatabaseNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(100)

export type DatabaseName = z.infer<typeof DatabaseNameSchema>

export const TableNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(100)

export type TableName = z.infer<typeof TableNameSchema>

export const ConnectionConfigurationSchema = z
  .object({
    DatabaseHost: z.intersection(
      DatabaseHostSchema,
      z
        .any()
        .meta({
          description:
            'The name of the host for the database. Can be either a string (host.subdomain.domain.tld) or an IPv4 or IPv6 address.',
        }),
    ),
    DatabasePort: z.intersection(
      DatabasePortSchema,
      z.any().meta({ description: 'The port that the database uses for connections.' }),
    ),
    DatabaseName: z.intersection(
      DatabaseNameSchema,
      z.any().meta({ description: 'The name of the database containing the document data.' }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the table that contains the document data.' }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of credentials stored in Secrets Manager. The credentials should be a user/password pair. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-database.html">Using a Database Data Source</a>. For more information about Secrets Manager, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"> What Is Secrets Manager</a> in the <i> Secrets Manager </i> user guide.',
        }),
    ),
  })
  .meta({
    description: "Provides the configuration information that's required to connect to a database.",
  })

export type ConnectionConfiguration = z.infer<typeof ConnectionConfigurationSchema>

export const ColumnNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(100)

export type ColumnName = z.infer<typeof ColumnNameSchema>

export const ChangeDetectingColumnsSchema = z.array(ColumnNameSchema).min(1).max(5)

export type ChangeDetectingColumns = z.infer<typeof ChangeDetectingColumnsSchema>

export const ColumnConfigurationSchema = z
  .object({
    DocumentIdColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: "The column that provides the document's identifier." }),
    ),
    DocumentDataColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The column that contains the contents of the document.' }),
    ),
    DocumentTitleColumnName: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'The column that contains the title of the document.' }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that map database column names to the corresponding fields in an index. You must first create the fields in the index using the <code>UpdateIndex</code> API.',
          }),
      )
      .exactOptional(),
    ChangeDetectingColumns: z.intersection(
      ChangeDetectingColumnsSchema,
      z
        .any()
        .meta({
          description:
            'One to five columns that indicate when a document in the database has changed.',
        }),
    ),
  })
  .meta({
    description:
      'Provides information about how Amazon Kendra should use the columns of a database in an index.',
  })

export type ColumnConfiguration = z.infer<typeof ColumnConfigurationSchema>

export const AclConfigurationSchema = z
  .object({
    AllowedGroupsColumnName: z.intersection(
      ColumnNameSchema,
      z
        .any()
        .meta({
          description:
            'A list of groups, separated by semi-colons, that filters a query response based on user context. The document is only returned to users that are in one of the groups specified in the <code>UserContext</code> field of the <code>Query</code> API.',
        }),
    ),
  })
  .meta({
    description:
      'Provides information about the column that should be used for filtering the query response by groups.',
  })

export type AclConfiguration = z.infer<typeof AclConfigurationSchema>

export const QueryIdentifiersEnclosingOptionSchema = z.enum(['DOUBLE_QUOTES', 'NONE'])

export type QueryIdentifiersEnclosingOption = z.infer<typeof QueryIdentifiersEnclosingOptionSchema>

export const SqlConfigurationSchema = z
  .object({
    QueryIdentifiersEnclosingOption: z
      .intersection(
        QueryIdentifiersEnclosingOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether Amazon Kendra encloses SQL identifiers for tables and column names in double quotes (") when making a database query.</p> <p>By default, Amazon Kendra passes SQL identifiers the way that they are entered into the data source configuration. It does not change the case of identifiers or enclose them in quotes.</p> <p>PostgreSQL internally converts uppercase characters to lower case characters in identifiers unless they are quoted. Choosing this option encloses identifiers in quotes so that PostgreSQL does not convert the character\'s case.</p> <p>For MySQL databases, you must enable the <code>ansi_quotes</code> option when you set this field to <code>DOUBLE_QUOTES</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the configuration information to use a SQL database.' })

export type SqlConfiguration = z.infer<typeof SqlConfigurationSchema>

export const DatabaseConfigurationSchema = z
  .object({
    DatabaseEngineType: z.intersection(
      DatabaseEngineTypeSchema,
      z.any().meta({ description: 'The type of database engine that runs the database.' }),
    ),
    ConnectionConfiguration: z.intersection(
      ConnectionConfigurationSchema,
      z
        .any()
        .meta({
          description: "Configuration information that's required to connect to a database.",
        }),
    ),
    VpcConfiguration: DataSourceVpcConfigurationSchema.exactOptional(),
    ColumnConfiguration: z.intersection(
      ColumnConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Information about where the index should get the document information from the database.',
        }),
    ),
    AclConfiguration: z
      .intersection(
        AclConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the database column that provides information for user context filtering.',
          }),
      )
      .exactOptional(),
    SqlConfiguration: z
      .intersection(
        SqlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about how Amazon Kendra uses quote marks around SQL identifiers when querying a database data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the configuration information to connect to a index. ' })

export type DatabaseConfiguration = z.infer<typeof DatabaseConfigurationSchema>

export const SalesforceStandardObjectNameSchema = z.enum([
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
])

export type SalesforceStandardObjectName = z.infer<typeof SalesforceStandardObjectNameSchema>

export const SalesforceStandardObjectConfigurationSchema = z
  .object({
    Name: z.intersection(
      SalesforceStandardObjectNameSchema,
      z.any().meta({ description: 'The name of the standard object.' }),
    ),
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the field in the standard object table that contains the document contents.',
        }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the field in the standard object table that contains the document title.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps attributes or field names of the standard object to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information for indexing a single standard object.',
  })

export type SalesforceStandardObjectConfiguration = z.infer<
  typeof SalesforceStandardObjectConfigurationSchema
>

export const SalesforceStandardObjectConfigurationListSchema = z
  .array(SalesforceStandardObjectConfigurationSchema)
  .min(1)
  .max(17)

export type SalesforceStandardObjectConfigurationList = z.infer<
  typeof SalesforceStandardObjectConfigurationListSchema
>

export const SalesforceKnowledgeArticleStateSchema = z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'])

export type SalesforceKnowledgeArticleState = z.infer<typeof SalesforceKnowledgeArticleStateSchema>

export const SalesforceKnowledgeArticleStateListSchema = z
  .array(SalesforceKnowledgeArticleStateSchema)
  .min(1)
  .max(3)

export type SalesforceKnowledgeArticleStateList = z.infer<
  typeof SalesforceKnowledgeArticleStateListSchema
>

export const SalesforceStandardKnowledgeArticleTypeConfigurationSchema = z
  .object({
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({ description: 'The name of the field that contains the document data to index.' }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z.any().meta({ description: 'The name of the field that contains the document title.' }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps attributes or field names of the knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for standard Salesforce knowledge articles.',
  })

export type SalesforceStandardKnowledgeArticleTypeConfiguration = z.infer<
  typeof SalesforceStandardKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(100)

export type SalesforceCustomKnowledgeArticleTypeName = z.infer<
  typeof SalesforceCustomKnowledgeArticleTypeNameSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationSchema = z
  .object({
    Name: z.intersection(
      SalesforceCustomKnowledgeArticleTypeNameSchema,
      z.any().meta({ description: 'The name of the configuration.' }),
    ),
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the field in the custom knowledge article that contains the document data to index.',
        }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the field in the custom knowledge article that contains the document title.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps attributes or field names of the custom knowledge article to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Salesforce fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Salesforce data source field names must exist in your Salesforce custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information for indexing Salesforce custom articles.',
  })

export type SalesforceCustomKnowledgeArticleTypeConfiguration = z.infer<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationSchema
>

export const SalesforceCustomKnowledgeArticleTypeConfigurationListSchema = z
  .array(SalesforceCustomKnowledgeArticleTypeConfigurationSchema)
  .min(1)
  .max(10)

export type SalesforceCustomKnowledgeArticleTypeConfigurationList = z.infer<
  typeof SalesforceCustomKnowledgeArticleTypeConfigurationListSchema
>

export const SalesforceKnowledgeArticleConfigurationSchema = z
  .object({
    IncludedStates: z.intersection(
      SalesforceKnowledgeArticleStateListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the document states that should be included when Amazon Kendra indexes knowledge articles. You must specify at least one state.',
        }),
    ),
    StandardKnowledgeArticleTypeConfiguration: z
      .intersection(
        SalesforceStandardKnowledgeArticleTypeConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration information for standard Salesforce knowledge articles.',
          }),
      )
      .exactOptional(),
    CustomKnowledgeArticleTypeConfigurations: z
      .intersection(
        SalesforceCustomKnowledgeArticleTypeConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'Configuration information for custom Salesforce knowledge articles.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both ',
  })

export type SalesforceKnowledgeArticleConfiguration = z.infer<
  typeof SalesforceKnowledgeArticleConfigurationSchema
>

export const SalesforceChatterFeedIncludeFilterTypeSchema = z.enum(['ACTIVE_USER', 'STANDARD_USER'])

export type SalesforceChatterFeedIncludeFilterType = z.infer<
  typeof SalesforceChatterFeedIncludeFilterTypeSchema
>

export const SalesforceChatterFeedIncludeFilterTypesSchema = z
  .array(SalesforceChatterFeedIncludeFilterTypeSchema)
  .min(1)
  .max(2)

export type SalesforceChatterFeedIncludeFilterTypes = z.infer<
  typeof SalesforceChatterFeedIncludeFilterTypesSchema
>

export const SalesforceChatterFeedConfigurationSchema = z
  .object({
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the column in the Salesforce FeedItem table that contains the content to index. Typically this is the <code>Body</code> column.',
        }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the column in the Salesforce FeedItem table that contains the title of the document. This is typically the <code>Title</code> column.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps fields from a Salesforce chatter feed into Amazon Kendra index fields.',
          }),
      )
      .exactOptional(),
    IncludeFilterTypes: z
      .intersection(
        SalesforceChatterFeedIncludeFilterTypesSchema,
        z
          .any()
          .meta({
            description:
              'Filters the documents in the feed based on status of the user. When you specify <code>ACTIVE_USERS</code> only documents from users who have an active account are indexed. When you specify <code>STANDARD_USER</code> only documents for Salesforce standard users are documented. You can specify both.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration information for syncing a Salesforce chatter feed. The contents of the object comes from the Salesforce FeedItem table.',
  })

export type SalesforceChatterFeedConfiguration = z.infer<
  typeof SalesforceChatterFeedConfigurationSchema
>

export const SalesforceStandardObjectAttachmentConfigurationSchema = z
  .object({
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z.any().meta({ description: 'The name of the field used for the document title.' }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'One or more objects that map fields in attachments to Amazon Kendra index fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for processing attachments to Salesforce standard objects.',
  })

export type SalesforceStandardObjectAttachmentConfiguration = z.infer<
  typeof SalesforceStandardObjectAttachmentConfigurationSchema
>

export const SalesforceConfigurationSchema = z
  .object({
    ServerUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({ description: 'The instance URL for the Salesforce site that you want to index.' }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the key/value pairs required to connect to your Salesforce instance. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>authenticationUrl - The OAUTH endpoint that Amazon Kendra connects to get an OAUTH token. </p> </li> <li> <p>consumerKey - The application public key generated when you created your Salesforce application.</p> </li> <li> <p>consumerSecret - The application private key generated when you created your Salesforce application.</p> </li> <li> <p>password - The password associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>securityToken - The token associated with the user logging in to the Salesforce instance.</p> </li> <li> <p>username - The user name of the user logging in to the Salesforce instance.</p> </li> </ul>',
        }),
    ),
    StandardObjectConfigurations: z
      .intersection(
        SalesforceStandardObjectConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of the Salesforce standard objects that Amazon Kendra indexes.',
          }),
      )
      .exactOptional(),
    KnowledgeArticleConfiguration: z
      .intersection(
        SalesforceKnowledgeArticleConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for the knowledge article types that Amazon Kendra indexes. Amazon Kendra indexes standard knowledge articles and the standard fields of knowledge articles, or the custom fields of custom knowledge articles, but not both.',
          }),
      )
      .exactOptional(),
    ChatterFeedConfiguration: z
      .intersection(
        SalesforceChatterFeedConfigurationSchema,
        z.any().meta({ description: 'Configuration information for Salesforce chatter feeds.' }),
      )
      .exactOptional(),
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Amazon Kendra should index attachments to Salesforce objects.',
          }),
      )
      .exactOptional(),
    StandardObjectAttachmentConfiguration: z
      .intersection(
        SalesforceStandardObjectAttachmentConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for processing attachments to Salesforce standard objects. ',
          }),
      )
      .exactOptional(),
    IncludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to include certain documents in your Salesforce. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
          }),
      )
      .exactOptional(),
    ExcludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to exclude certain documents in your Salesforce. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the name of the attached file.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to Salesforce as your data source.',
  })

export type SalesforceConfiguration = z.infer<typeof SalesforceConfigurationSchema>

export const TenantDomainSchema = z
  .string()
  .regex(/^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\.)+[a-z]{2,}$/)
  .min(1)
  .max(256)

export type TenantDomain = z.infer<typeof TenantDomainSchema>

export const OneDriveUserSchema = z
  .string()
  .regex(/^(?!\s).+@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .min(1)
  .max(256)

export type OneDriveUser = z.infer<typeof OneDriveUserSchema>

export const OneDriveUserListSchema = z.array(OneDriveUserSchema).min(1).max(100)

export type OneDriveUserList = z.infer<typeof OneDriveUserListSchema>

export const OneDriveUsersSchema = z
  .object({
    OneDriveUserList: z
      .intersection(
        OneDriveUserListSchema,
        z
          .any()
          .meta({
            description:
              'A list of users whose documents should be indexed. Specify the user names in email format, for example, <code>username@tenantdomain</code>. If you need to index the documents of more than 100 users, use the <code>OneDriveUserS3Path</code> field to specify the location of a file containing a list of users.',
          }),
      )
      .exactOptional(),
    OneDriveUserS3Path: z
      .intersection(
        S3PathSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket location of a file containing a list of users whose documents should be indexed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'User accounts whose documents should be indexed.' })

export type OneDriveUsers = z.infer<typeof OneDriveUsersSchema>

export const OneDriveConfigurationSchema = z
  .object({
    TenantDomain: z.intersection(
      TenantDomainSchema,
      z.any().meta({ description: 'The Azure Active Directory domain of the organization. ' }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the user name and password to connect to OneDrive. The user name should be the application ID for the OneDrive application, and the password is the application key for the OneDrive application.',
        }),
    ),
    OneDriveUsers: z.intersection(
      OneDriveUsersSchema,
      z.any().meta({ description: 'A list of user accounts whose documents should be indexed.' }),
    ),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to include certain documents in your OneDrive. Documents that match the patterns are included in the index. Documents that don't match the patterns are excluded from the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to exclude certain documents in your OneDrive. Documents that match the patterns are excluded from the index. Documents that don't match the patterns are included in the index. If a document matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the document isn't included in the index.</p> <p>The pattern is applied to the file name.</p>",
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map OneDrive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to OneDrive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The OneDrive data source field names must exist in your OneDrive custom metadata.',
          }),
      )
      .exactOptional(),
    DisableLocalGroups: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to disable local groups information.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to OneDrive as your data source.',
  })

export type OneDriveConfiguration = z.infer<typeof OneDriveConfigurationSchema>

export const ServiceNowHostUrlSchema = z
  .string()
  .regex(/^(?!(^(https?|ftp|file):\/\/))[a-z0-9-]+(\.service-now\.com)$/)
  .min(1)
  .max(2048)

export type ServiceNowHostUrl = z.infer<typeof ServiceNowHostUrlSchema>

export const ServiceNowBuildVersionTypeSchema = z.enum(['LONDON', 'OTHERS'])

export type ServiceNowBuildVersionType = z.infer<typeof ServiceNowBuildVersionTypeSchema>

export const ServiceNowKnowledgeArticleFilterQuerySchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(2048)

export type ServiceNowKnowledgeArticleFilterQuery = z.infer<
  typeof ServiceNowKnowledgeArticleFilterQuerySchema
>

export const ServiceNowKnowledgeArticleConfigurationSchema = z
  .object({
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: ' <code>TRUE</code> to index attachments to knowledge articles.' }),
      )
      .exactOptional(),
    IncludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to include certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
          }),
      )
      .exactOptional(),
    ExcludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to exclude certain attachments of knowledge articles in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the field specified in the <code>PatternTargetField</code>.</p>",
          }),
      )
      .exactOptional(),
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
        }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the ServiceNow field that is mapped to the index document title field.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps attributes or field names of knoweldge articles to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
          }),
      )
      .exactOptional(),
    FilterQuery: z
      .intersection(
        ServiceNowKnowledgeArticleFilterQuerySchema,
        z
          .any()
          .meta({
            description:
              '<p>A query that selects the knowledge articles to index. The query can return articles from multiple knowledge bases, and the knowledge bases can be public or private.</p> <p>The query string must be one generated by the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/servicenow-query.html">Specifying documents to index with a query</a>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for crawling knowledge articles in the ServiceNow site.',
  })

export type ServiceNowKnowledgeArticleConfiguration = z.infer<
  typeof ServiceNowKnowledgeArticleConfigurationSchema
>

export const ServiceNowServiceCatalogConfigurationSchema = z
  .object({
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to index attachments to service catalog items.',
          }),
      )
      .exactOptional(),
    IncludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to include certain attachments of catalogs in your ServiceNow. Item that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
          }),
      )
      .exactOptional(),
    ExcludeAttachmentFilePatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of regular expression patterns to exclude certain attachments of catalogs in your ServiceNow. Item that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.</p> <p>The regex is applied to the file name of the attachment.</p>",
          }),
      )
      .exactOptional(),
    DocumentDataFieldName: z.intersection(
      DataSourceFieldNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the ServiceNow field that is mapped to the index document contents field in the Amazon Kendra index.',
        }),
    ),
    DocumentTitleFieldName: z
      .intersection(
        DataSourceFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the ServiceNow field that is mapped to the index document title field.',
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps attributes or field names of catalogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to ServiceNow fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The ServiceNow data source field names must exist in your ServiceNow custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for crawling service catalog items in the ServiceNow site',
  })

export type ServiceNowServiceCatalogConfiguration = z.infer<
  typeof ServiceNowServiceCatalogConfigurationSchema
>

export const ServiceNowAuthenticationTypeSchema = z.enum(['HTTP_BASIC', 'OAUTH2'])

export type ServiceNowAuthenticationType = z.infer<typeof ServiceNowAuthenticationTypeSchema>

export const ServiceNowConfigurationSchema = z
  .object({
    HostUrl: z.intersection(
      ServiceNowHostUrlSchema,
      z
        .any()
        .meta({
          description:
            'The ServiceNow instance that the data source connects to. The host endpoint should look like the following: <i>{instance}.service-now.com.</i> ',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Secrets Manager secret that contains the user name and password required to connect to the ServiceNow instance. You can also provide OAuth authentication credentials of user name, password, client ID, and client secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.',
        }),
    ),
    ServiceNowBuildVersion: z.intersection(
      ServiceNowBuildVersionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the release that the ServiceNow host is running. If the host is not running the <code>LONDON</code> release, use <code>OTHERS</code>.',
        }),
    ),
    KnowledgeArticleConfiguration: z
      .intersection(
        ServiceNowKnowledgeArticleConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for crawling knowledge articles in the ServiceNow site.',
          }),
      )
      .exactOptional(),
    ServiceCatalogConfiguration: z
      .intersection(
        ServiceNowServiceCatalogConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for crawling service catalogs in the ServiceNow site.',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        ServiceNowAuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of authentication used to connect to the ServiceNow instance. If you choose <code>HTTP_BASIC</code>, Amazon Kendra is authenticated using the user name and password provided in the Secrets Manager secret in the <code>SecretArn</code> field. If you choose <code>OAUTH2</code>, Amazon Kendra is authenticated using the credentials of client ID, client secret, user name and password.</p> <p>When you use <code>OAUTH2</code> authentication, you must generate a token and a client secret using the ServiceNow console. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-servicenow.html">Using a ServiceNow data source</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to ServiceNow as your data source.',
  })

export type ServiceNowConfiguration = z.infer<typeof ServiceNowConfigurationSchema>

export const ConfluenceVersionSchema = z.enum(['CLOUD', 'SERVER'])

export type ConfluenceVersion = z.infer<typeof ConfluenceVersionSchema>

export const ConfluenceSpaceIdentifierSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(255)

export type ConfluenceSpaceIdentifier = z.infer<typeof ConfluenceSpaceIdentifierSchema>

export const ConfluenceSpaceListSchema = z.array(ConfluenceSpaceIdentifierSchema).min(1)

export type ConfluenceSpaceList = z.infer<typeof ConfluenceSpaceListSchema>

export const ConfluenceSpaceFieldNameSchema = z.enum([
  'DISPLAY_URL',
  'ITEM_TYPE',
  'SPACE_KEY',
  'URL',
])

export type ConfluenceSpaceFieldName = z.infer<typeof ConfluenceSpaceFieldNameSchema>

export const ConfluenceSpaceToIndexFieldMappingSchema = z
  .object({
    DataSourceFieldName: z
      .intersection(
        ConfluenceSpaceFieldNameSchema,
        z.any().meta({ description: 'The name of the field in the data source. ' }),
      )
      .exactOptional(),
    DateFieldFormat: z
      .intersection(
        DataSourceDateFieldFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
          }),
      )
      .exactOptional(),
    IndexFieldName: z
      .intersection(
        IndexFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  })

export type ConfluenceSpaceToIndexFieldMapping = z.infer<
  typeof ConfluenceSpaceToIndexFieldMappingSchema
>

export const ConfluenceSpaceFieldMappingsListSchema = z
  .array(ConfluenceSpaceToIndexFieldMappingSchema)
  .min(1)
  .max(4)

export type ConfluenceSpaceFieldMappingsList = z.infer<
  typeof ConfluenceSpaceFieldMappingsListSchema
>

export const ConfluenceSpaceConfigurationSchema = z
  .object({
    CrawlPersonalSpaces: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to index personal spaces. You can add restrictions to items in personal spaces. If personal spaces are indexed, queries without user context information may return restricted items from a personal space in their results. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">Filtering on user context</a>.',
          }),
      )
      .exactOptional(),
    CrawlArchivedSpaces: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index archived spaces.' }),
      )
      .exactOptional(),
    IncludeSpaces: z
      .intersection(
        ConfluenceSpaceListSchema,
        z
          .any()
          .meta({
            description:
              "A list of space keys for Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are indexed. Spaces that aren't in the list aren't indexed. A space in the list must exist. Otherwise, Amazon Kendra logs an error when the data source is synchronized. If a space is in both the <code>IncludeSpaces</code> and the <code>ExcludeSpaces</code> list, the space is excluded.",
          }),
      )
      .exactOptional(),
    ExcludeSpaces: z
      .intersection(
        ConfluenceSpaceListSchema,
        z
          .any()
          .meta({
            description:
              'A list of space keys of Confluence spaces. If you include a key, the blogs, documents, and attachments in the space are not indexed. If a space is in both the <code>ExcludeSpaces</code> and the <code>IncludeSpaces</code> list, the space is excluded.',
          }),
      )
      .exactOptional(),
    SpaceFieldMappings: z
      .intersection(
        ConfluenceSpaceFieldMappingsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>SpaceFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for indexing Confluence spaces.' })

export type ConfluenceSpaceConfiguration = z.infer<typeof ConfluenceSpaceConfigurationSchema>

export const ConfluencePageFieldNameSchema = z.enum([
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
])

export type ConfluencePageFieldName = z.infer<typeof ConfluencePageFieldNameSchema>

export const ConfluencePageToIndexFieldMappingSchema = z
  .object({
    DataSourceFieldName: z
      .intersection(
        ConfluencePageFieldNameSchema,
        z.any().meta({ description: 'The name of the field in the data source.' }),
      )
      .exactOptional(),
    DateFieldFormat: z
      .intersection(
        DataSourceDateFieldFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
          }),
      )
      .exactOptional(),
    IndexFieldName: z
      .intersection(
        IndexFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  })

export type ConfluencePageToIndexFieldMapping = z.infer<
  typeof ConfluencePageToIndexFieldMappingSchema
>

export const ConfluencePageFieldMappingsListSchema = z
  .array(ConfluencePageToIndexFieldMappingSchema)
  .min(1)
  .max(12)

export type ConfluencePageFieldMappingsList = z.infer<typeof ConfluencePageFieldMappingsListSchema>

export const ConfluencePageConfigurationSchema = z
  .object({
    PageFieldMappings: z
      .intersection(
        ConfluencePageFieldMappingsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>PageFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the page settings for the Confluence data source.' })

export type ConfluencePageConfiguration = z.infer<typeof ConfluencePageConfigurationSchema>

export const ConfluenceBlogFieldNameSchema = z.enum([
  'AUTHOR',
  'DISPLAY_URL',
  'ITEM_TYPE',
  'LABELS',
  'PUBLISH_DATE',
  'SPACE_KEY',
  'SPACE_NAME',
  'URL',
  'VERSION',
])

export type ConfluenceBlogFieldName = z.infer<typeof ConfluenceBlogFieldNameSchema>

export const ConfluenceBlogToIndexFieldMappingSchema = z
  .object({
    DataSourceFieldName: z
      .intersection(
        ConfluenceBlogFieldNameSchema,
        z.any().meta({ description: 'The name of the field in the data source. ' }),
      )
      .exactOptional(),
    DateFieldFormat: z
      .intersection(
        DataSourceDateFieldFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
          }),
      )
      .exactOptional(),
    IndexFieldName: z
      .intersection(
        IndexFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Maps attributes or field names of Confluence blog to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.',
  })

export type ConfluenceBlogToIndexFieldMapping = z.infer<
  typeof ConfluenceBlogToIndexFieldMappingSchema
>

export const ConfluenceBlogFieldMappingsListSchema = z
  .array(ConfluenceBlogToIndexFieldMappingSchema)
  .min(1)
  .max(9)

export type ConfluenceBlogFieldMappingsList = z.infer<typeof ConfluenceBlogFieldMappingsListSchema>

export const ConfluenceBlogConfigurationSchema = z
  .object({
    BlogFieldMappings: z
      .intersection(
        ConfluenceBlogFieldMappingsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maps attributes or field names of Confluence blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>BlogFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration of blog settings for the Confluence data source. Blogs are always indexed unless filtered from the index by the <code>ExclusionPatterns</code> or <code>InclusionPatterns</code> fields in the <code>ConfluenceConfiguration</code> object.',
  })

export type ConfluenceBlogConfiguration = z.infer<typeof ConfluenceBlogConfigurationSchema>

export const ConfluenceAttachmentFieldNameSchema = z.enum([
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
])

export type ConfluenceAttachmentFieldName = z.infer<typeof ConfluenceAttachmentFieldNameSchema>

export const ConfluenceAttachmentToIndexFieldMappingSchema = z
  .object({
    DataSourceFieldName: z
      .intersection(
        ConfluenceAttachmentFieldNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the field in the data source. </p> <p>You must first create the index field using the <code>UpdateIndex</code> API. </p>',
          }),
      )
      .exactOptional(),
    DateFieldFormat: z
      .intersection(
        DataSourceDateFieldFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format for date fields in the data source. If the field specified in <code>DataSourceFieldName</code> is a date field you must specify the date format. If the field is not a date field, an exception is thrown.',
          }),
      )
      .exactOptional(),
    IndexFieldName: z
      .intersection(
        IndexFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the index field to map to the Confluence data source field. The index field type must match the Confluence field type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confuence data source field names must exist in your Confluence custom metadata.',
  })

export type ConfluenceAttachmentToIndexFieldMapping = z.infer<
  typeof ConfluenceAttachmentToIndexFieldMappingSchema
>

export const ConfluenceAttachmentFieldMappingsListSchema = z
  .array(ConfluenceAttachmentToIndexFieldMappingSchema)
  .min(1)
  .max(11)

export type ConfluenceAttachmentFieldMappingsList = z.infer<
  typeof ConfluenceAttachmentFieldMappingsListSchema
>

export const ConfluenceAttachmentConfigurationSchema = z
  .object({
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to index attachments of pages and blogs in Confluence.',
          }),
      )
      .exactOptional(),
    AttachmentFieldMappings: z
      .intersection(
        ConfluenceAttachmentFieldMappingsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maps attributes or field names of Confluence attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Confluence fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Confluence data source field names must exist in your Confluence custom metadata.</p> <p>If you specify the <code>AttachentFieldMappings</code> parameter, you must specify at least one field mapping.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Configuration of attachment settings for the Confluence data source. Attachment settings are optional, if you don't specify settings attachments, Amazon Kendra won't index them.",
  })

export type ConfluenceAttachmentConfiguration = z.infer<
  typeof ConfluenceAttachmentConfigurationSchema
>

export const ConfluenceAuthenticationTypeSchema = z.enum(['HTTP_BASIC', 'PAT'])

export type ConfluenceAuthenticationType = z.infer<typeof ConfluenceAuthenticationTypeSchema>

export const ConfluenceConfigurationSchema = z
  .object({
    ServerUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of your Confluence instance. Use the full URL of the server. For example, <i>https://server.example.com:port/</i>. You can also use an IP address, for example, <i>https://192.168.1.113/</i>.',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the user name and password required to connect to the Confluence instance. If you use Confluence Cloud, you use a generated API token as the password.</p> <p>You can also provide authentication credentials in the form of a personal access token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-confluence.html">Using a Confluence data source</a>.</p>',
        }),
    ),
    Version: z.intersection(
      ConfluenceVersionSchema,
      z
        .any()
        .meta({ description: 'The version or the type of Confluence installation to connect to.' }),
    ),
    SpaceConfiguration: z
      .intersection(
        ConfluenceSpaceConfigurationSchema,
        z.any().meta({ description: 'Configuration information for indexing Confluence spaces.' }),
      )
      .exactOptional(),
    PageConfiguration: z
      .intersection(
        ConfluencePageConfigurationSchema,
        z.any().meta({ description: 'Configuration information for indexing Confluence pages.' }),
      )
      .exactOptional(),
    BlogConfiguration: z
      .intersection(
        ConfluenceBlogConfigurationSchema,
        z.any().meta({ description: 'Configuration information for indexing Confluence blogs.' }),
      )
      .exactOptional(),
    AttachmentConfiguration: z
      .intersection(
        ConfluenceAttachmentConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for indexing attachments to Confluence blogs and pages.',
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Confluence. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are included in the index. Content that doesn't match the patterns is excluded from the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain blog posts, pages, spaces, or attachments in your Confluence. Content that matches the patterns are excluded from the index. Content that doesn't match the patterns is included in the index. If content matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the content isn't included in the index.",
          }),
      )
      .exactOptional(),
    ProxyConfiguration: z
      .intersection(
        ProxyConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration information to connect to your Confluence URL instance via a web proxy. You can use this option for Confluence Server.</p> <p>You must provide the website host name and port number. For example, the host name of <i>https://a.example.com/page1.html</i> is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication of user name and password. To store web proxy credentials, you use a secret in Secrets Manager.</p> <p>It is recommended that you follow best security practices when configuring your web proxy. This includes setting up throttling, setting up logging and monitoring, and applying security patches on a regular basis. If you use your web proxy with multiple data sources, sync jobs that occur at the same time could strain the load on your proxy. It is recommended you prepare your proxy beforehand for any security and load requirements.</p>',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        ConfluenceAuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want to connect to Confluence using basic authentication of user name and password, or a personal access token. You can use a personal access token for Confluence Server.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to Confluence as your data source.',
  })

export type ConfluenceConfiguration = z.infer<typeof ConfluenceConfigurationSchema>

export const MimeTypeSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(256)

export type MimeType = z.infer<typeof MimeTypeSchema>

export const ExcludeMimeTypesListSchema = z.array(MimeTypeSchema).min(0).max(30)

export type ExcludeMimeTypesList = z.infer<typeof ExcludeMimeTypesListSchema>

export const UserAccountSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(256)

export type UserAccount = z.infer<typeof UserAccountSchema>

export const ExcludeUserAccountsListSchema = z.array(UserAccountSchema).min(0).max(100)

export type ExcludeUserAccountsList = z.infer<typeof ExcludeUserAccountsListSchema>

export const SharedDriveIdSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(256)

export type SharedDriveId = z.infer<typeof SharedDriveIdSchema>

export const ExcludeSharedDrivesListSchema = z.array(SharedDriveIdSchema).min(0).max(100)

export type ExcludeSharedDrivesList = z.infer<typeof ExcludeSharedDrivesListSchema>

export const GoogleDriveConfigurationSchema = z
  .object({
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a Secrets Managersecret that contains the credentials required to connect to Google Drive. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.',
        }),
    ),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are included in the index. Items that don't match the patterns are excluded from the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain items in your Google Drive, including shared drives and users' My Drives. Items that match the patterns are excluded from the index. Items that don't match the patterns are included in the index. If an item matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't included in the index.",
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Maps Google Drive data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Google Drive fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Google Drive data source field names must exist in your Google Drive custom metadata.',
          }),
      )
      .exactOptional(),
    ExcludeMimeTypes: z
      .intersection(
        ExcludeMimeTypesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of MIME types to exclude from the index. All documents matching the specified MIME type are excluded. </p> <p>For a list of MIME types, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-google-drive.html">Using a Google Workspace Drive data source</a>.</p>',
          }),
      )
      .exactOptional(),
    ExcludeUserAccounts: z
      .intersection(
        ExcludeUserAccountsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of email addresses of the users. Documents owned by these users are excluded from the index. Documents shared with excluded users are indexed unless they are excluded in another way.',
          }),
      )
      .exactOptional(),
    ExcludeSharedDrives: z
      .intersection(
        ExcludeSharedDrivesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of identifiers or shared drives to exclude from the index. All files and folders stored on the shared drive are excluded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to Google Drive as your data source.',
  })

export type GoogleDriveConfiguration = z.infer<typeof GoogleDriveConfigurationSchema>

export const SeedUrlSchema = z
  .string()
  .regex(/^(https?):\/\/([^\s]*)/)
  .min(1)
  .max(2048)

export type SeedUrl = z.infer<typeof SeedUrlSchema>

export const SeedUrlListSchema = z.array(SeedUrlSchema).min(0).max(100)

export type SeedUrlList = z.infer<typeof SeedUrlListSchema>

export const WebCrawlerModeSchema = z.enum(['HOST_ONLY', 'SUBDOMAINS', 'EVERYTHING'])

export type WebCrawlerMode = z.infer<typeof WebCrawlerModeSchema>

export const SeedUrlConfigurationSchema = z
  .object({
    SeedUrls: z.intersection(
      SeedUrlListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of seed or starting point URLs of the websites you want to crawl.</p> <p>The list can include a maximum of 100 seed URLs.</p>',
        }),
    ),
    WebCrawlerMode: z
      .intersection(
        WebCrawlerModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>You can choose one of the following modes:</p> <ul> <li> <p> <code>HOST_ONLY</code> – crawl only the website host names. For example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com" are crawled.</p> </li> <li> <p> <code>SUBDOMAINS</code> – crawl the website host names with subdomains. For example, if the seed URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.</p> </li> <li> <p> <code>EVERYTHING</code> – crawl the website host names with subdomains and other domains that the web pages link to.</p> </li> </ul> <p>The default mode is set to <code>HOST_ONLY</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information for the seed or starting point URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  })

export type SeedUrlConfiguration = z.infer<typeof SeedUrlConfigurationSchema>

export const SiteMapSchema = z
  .string()
  .regex(/^(https?):\/\/([^\s]*)/)
  .min(1)
  .max(2048)

export type SiteMap = z.infer<typeof SiteMapSchema>

export const SiteMapsListSchema = z.array(SiteMapSchema).min(0).max(3)

export type SiteMapsList = z.infer<typeof SiteMapsListSchema>

export const SiteMapsConfigurationSchema = z
  .object({
    SiteMaps: z.intersection(
      SiteMapsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of sitemap URLs of the websites you want to crawl.</p> <p>The list can include a maximum of three sitemap URLs.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Provides the configuration information for the sitemap URLs to crawl.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  })

export type SiteMapsConfiguration = z.infer<typeof SiteMapsConfigurationSchema>

export const UrlsSchema = z
  .object({
    SeedUrlConfiguration: z
      .intersection(
        SeedUrlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration of the seed or starting point URLs of the websites you want to crawl.</p> <p>You can choose to crawl only the website host names, or the website host names with subdomains, or the website host names with subdomains and other domains that the web pages link to.</p> <p>You can list up to 100 seed URLs.</p>',
          }),
      )
      .exactOptional(),
    SiteMapsConfiguration: z
      .intersection(
        SiteMapsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration of the sitemap URLs of the websites you want to crawl.</p> <p>Only URLs belonging to the same website host names are crawled. You can list up to three sitemap URLs.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information of the URLs to crawl.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
  })

export type Urls = z.infer<typeof UrlsSchema>

export const CrawlDepthSchema = z.int().min(0).max(10)

export type CrawlDepth = z.infer<typeof CrawlDepthSchema>

export const MaxLinksPerPageSchema = z.int().min(1).max(1000)

export type MaxLinksPerPage = z.infer<typeof MaxLinksPerPageSchema>

export const MaxContentSizePerPageInMegaBytesSchema = z.float32().min(0.000001).max(50)

export type MaxContentSizePerPageInMegaBytes = z.infer<
  typeof MaxContentSizePerPageInMegaBytesSchema
>

export const MaxUrlsPerMinuteCrawlRateSchema = z.int().min(1).max(300)

export type MaxUrlsPerMinuteCrawlRate = z.infer<typeof MaxUrlsPerMinuteCrawlRateSchema>

export const BasicAuthenticationConfigurationSchema = z
  .object({
    Host: z.intersection(
      HostSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the website host you want to connect to using authentication credentials.</p> <p>For example, the host name of https://a.example.com/page1.html is "a.example.com".</p>',
        }),
    ),
    Port: z.intersection(
      PortSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port number of the website host you want to connect to using authentication credentials.</p> <p>For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.</p>',
        }),
    ),
    Credentials: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>Your secret ARN, which you can create in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> </p> <p>You use a secret if basic authentication credentials are required to connect to a website. The secret stores your credentials of user name and password.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Provides the configuration information to connect to websites that require basic user authentication.',
  })

export type BasicAuthenticationConfiguration = z.infer<
  typeof BasicAuthenticationConfigurationSchema
>

export const BasicAuthenticationConfigurationListSchema = z
  .array(BasicAuthenticationConfigurationSchema)
  .min(0)
  .max(10)

export type BasicAuthenticationConfigurationList = z.infer<
  typeof BasicAuthenticationConfigurationListSchema
>

export const AuthenticationConfigurationSchema = z
  .object({
    BasicAuthentication: z
      .intersection(
        BasicAuthenticationConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The list of configuration information that's required to connect to and crawl a website host using basic authentication credentials.</p> <p>The list includes the name and port number of the website host.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to websites that require user authentication.',
  })

export type AuthenticationConfiguration = z.infer<typeof AuthenticationConfigurationSchema>

export const WebCrawlerConfigurationSchema = z
  .object({
    Urls: z.intersection(
      UrlsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the seed or starting point URLs of the websites or the sitemap URLs of the websites you want to crawl.</p> <p>You can include website subdomains. You can list up to 100 seed URLs and up to three sitemap URLs.</p> <p>You can only crawl websites that use the secure communication protocol, Hypertext Transfer Protocol Secure (HTTPS). If you receive an error when crawling a website, it could be that the website is blocked from crawling.</p> <p> <i>When selecting websites to index, you must adhere to the <a href="https://aws.amazon.com/aup/">Amazon Acceptable Use Policy</a> and all other Amazon terms. Remember that you must only use Amazon Kendra Web Crawler to index your own web pages, or web pages that you have authorization to index.</i> </p>',
        }),
    ),
    CrawlDepth: z
      .intersection(
        CrawlDepthSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the number of levels in a website that you want to crawl.</p> <p>The first level begins from the website seed or starting point URL. For example, if a website has three levels—index level (the seed in this example), sections level, and subsections level—and you are only interested in crawling information up to the sections level (levels 0-1), you can set your depth to 1.</p> <p>The default crawl depth is set to 2.</p>',
          }),
      )
      .exactOptional(),
    MaxLinksPerPage: z
      .intersection(
        MaxLinksPerPageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of URLs on a web page to include when crawling a website. This number is per web page.</p> <p>As a website’s web pages are crawled, any URLs the web pages link to are also crawled. URLs on a web page are crawled in order of appearance.</p> <p>The default maximum links per page is 100.</p>',
          }),
      )
      .exactOptional(),
    MaxContentSizePerPageInMegaBytes: z
      .intersection(
        MaxContentSizePerPageInMegaBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum size (in MB) of a web page or attachment to crawl.</p> <p>Files larger than this size (in MB) are skipped/not crawled.</p> <p>The default maximum size of a web page or attachment is set to 50 MB.</p>',
          }),
      )
      .exactOptional(),
    MaxUrlsPerMinuteCrawlRate: z
      .intersection(
        MaxUrlsPerMinuteCrawlRateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of URLs crawled per website host per minute.</p> <p>A minimum of one URL is required.</p> <p>The default maximum number of URLs crawled per website host per minute is 300.</p>',
          }),
      )
      .exactOptional(),
    UrlInclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain URLs to crawl. URLs that match the patterns are included in the index. URLs that don't match the patterns are excluded from the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
          }),
      )
      .exactOptional(),
    UrlExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain URLs to crawl. URLs that match the patterns are excluded from the index. URLs that don't match the patterns are included in the index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the URL file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ProxyConfiguration: z
      .intersection(
        ProxyConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration information required to connect to your internal websites via a web proxy.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p> <p>Web proxy credentials are optional and you can use them to connect to a web proxy server that requires basic authentication. To store web proxy credentials, you use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a>.</p>',
          }),
      )
      .exactOptional(),
    AuthenticationConfiguration: z
      .intersection(
        AuthenticationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration information required to connect to websites using authentication.</p> <p>You can connect to websites using basic authentication of user name and password. You use a secret in <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html">Secrets Manager</a> to store your authentication credentials.</p> <p>You must provide the website host name and port number. For example, the host name of https://a.example.com/page1.html is "a.example.com" and the port is 443, the standard port for HTTPS.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information required for Amazon Kendra Web Crawler.',
  })

export type WebCrawlerConfiguration = z.infer<typeof WebCrawlerConfigurationSchema>

export const OrganizationIdSchema = z
  .string()
  .regex(/d-[0-9a-fA-F]{10}/)
  .length(12)

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const WorkDocsConfigurationSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the directory corresponding to your Amazon WorkDocs site repository.</p> <p>You can find the organization ID in the <a href="https://console.aws.amazon.com/directoryservicev2/">Directory Service</a> by going to <b>Active Directory</b>, then <b>Directories</b>. Your Amazon WorkDocs site directory has an ID, which is the organization ID. You can also set up a new Amazon WorkDocs directory in the Directory Service console and enable a Amazon WorkDocs site for the directory in the Amazon WorkDocs console.</p>',
        }),
    ),
    CrawlComments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> <code>TRUE</code> to include comments on documents in your index. Including comments in your index means each comment is a document that can be searched on.</p> <p>The default is set to <code>FALSE</code>.</p>',
          }),
      )
      .exactOptional(),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the Amazon WorkDocs change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Amazon WorkDocs.",
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain files in your Amazon WorkDocs site repository. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain files in your Amazon WorkDocs site repository. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon WorkDocs data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon WorkDocs fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon WorkDocs data source field names must exist in your Amazon WorkDocs custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information to connect to Amazon WorkDocs as your data source.</p> <p>Amazon WorkDocs connector is available in Oregon, North Virginia, Sydney, Singapore and Ireland regions.</p>',
  })

export type WorkDocsConfiguration = z.infer<typeof WorkDocsConfigurationSchema>

export const FileSystemIdSchema = z
  .string()
  .regex(/^(fs-[0-9a-f]{8,})$/)
  .min(11)
  .max(21)

export type FileSystemId = z.infer<typeof FileSystemIdSchema>

export const FsxFileSystemTypeSchema = z.literal('WINDOWS')

export type FsxFileSystemType = z.infer<typeof FsxFileSystemTypeSchema>

export const FsxConfigurationSchema = z
  .object({
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the Amazon FSx file system.</p> <p>You can find your file system ID on the file system dashboard in the Amazon FSx console. For information on how to create a file system in Amazon FSx console, using Windows File Server as an example, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html">Amazon FSx Getting started guide</a>.</p>',
        }),
    ),
    FileSystemType: z.intersection(
      FsxFileSystemTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon FSx file system type. Windows is currently the only supported type.',
        }),
    ),
    VpcConfiguration: z.intersection(
      DataSourceVpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your Amazon FSx. Your Amazon FSx instance must reside inside your VPC.',
        }),
    ),
    SecretArn: z
      .intersection(
        SecretArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Amazon FSx file system. Windows is currently the only supported type. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The Active Directory user name, along with the Domain Name System (DNS) domain name. For example, <i>user@corp.example.com</i>. The Active Directory user account must have read and mounting access to the Amazon FSx file system for Windows.</p> </li> <li> <p>password—The password of the Active Directory user account with read and mounting access to the Amazon FSx Windows file system.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain files in your Amazon FSx file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain files in your Amazon FSx file system. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Amazon FSx data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Amazon FSx fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Amazon FSx data source field names must exist in your Amazon FSx custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to connect to Amazon FSx as your data source.',
  })

export type FsxConfiguration = z.infer<typeof FsxConfigurationSchema>

export const TeamIdSchema = z
  .string()
  .regex(/[A-Z0-9]*/)
  .min(1)
  .max(64)

export type TeamId = z.infer<typeof TeamIdSchema>

export const SlackEntitySchema = z.enum([
  'PUBLIC_CHANNEL',
  'PRIVATE_CHANNEL',
  'GROUP_MESSAGE',
  'DIRECT_MESSAGE',
])

export type SlackEntity = z.infer<typeof SlackEntitySchema>

export const SlackEntityListSchema = z.array(SlackEntitySchema).min(1).max(4)

export type SlackEntityList = z.infer<typeof SlackEntityListSchema>

export const SinceCrawlDateSchema = z
  .string()
  .regex(/(20\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\d|2\d|3[01])/)
  .length(10)

export type SinceCrawlDate = z.infer<typeof SinceCrawlDateSchema>

export const LookBackPeriodSchema = z.int().min(0).max(168)

export type LookBackPeriod = z.infer<typeof LookBackPeriodSchema>

export const PrivateChannelFilterSchema = z.array(StringSchema)

export type PrivateChannelFilter = z.infer<typeof PrivateChannelFilterSchema>

export const PublicChannelFilterSchema = z.array(StringSchema)

export type PublicChannelFilter = z.infer<typeof PublicChannelFilterSchema>

export const SlackConfigurationSchema = z
  .object({
    TeamId: z.intersection(
      TeamIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the team in the Slack workspace. For example, <i>T0123456789</i>.</p> <p>You can find your team ID in the URL of the main page of your Slack workspace. When you log in to Slack via a browser, you are directed to the URL of the main page. For example, <i>https://app.slack.com/client/<b>T0123456789</b>/...</i>.</p>',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Slack workspace team. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>slackToken—The user or bot token created in Slack. For more information on creating a token in Slack, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html#slack-authentication">Authentication for a Slack data source</a>.</p> </li> </ul>',
        }),
    ),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Slack. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
    SlackEntityList: z.intersection(
      SlackEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Specify whether to index public channels, private channels, group messages, and direct messages. You can specify one or more of these options.',
        }),
    ),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the Slack change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Slack.",
          }),
      )
      .exactOptional(),
    CrawlBotMessage: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to index bot messages from your Slack workspace team.',
          }),
      )
      .exactOptional(),
    ExcludeArchived: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to exclude archived messages to index from your Slack workspace team.',
          }),
      )
      .exactOptional(),
    SinceCrawlDate: z.intersection(
      SinceCrawlDateSchema,
      z
        .any()
        .meta({
          description:
            'The date to start crawling your data from your Slack workspace team. The date must follow this format: <code>yyyy-mm-dd</code>.',
        }),
    ),
    LookBackPeriod: z
      .intersection(
        LookBackPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of hours for change log to look back from when you last synchronized your data. You can look back up to 7 days or 168 hours.</p> <p>Change log updates your index only if new content was added since you last synced your data. Updated or deleted content from before you last synced does not get updated in your index. To capture updated or deleted content before you last synced, set the <code>LookBackPeriod</code> to the number of hours you want change log to look back.</p>',
          }),
      )
      .exactOptional(),
    PrivateChannelFilter: z
      .intersection(
        PrivateChannelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The list of private channel names from your Slack workspace team. You use this if you want to index specific private channels, not all private channels. You can also use regular expression patterns to filter private channels.',
          }),
      )
      .exactOptional(),
    PublicChannelFilter: z
      .intersection(
        PublicChannelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The list of public channel names to index from your Slack workspace team. You use this if you want to index specific public channels, not all public channels. You can also use regular expression patterns to filter public channels.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain attached files in your Slack workspace team. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain attached files in your Slack workspace team. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    FieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map Slack data source attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Slack fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Slack data source field names must exist in your Slack custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to Slack as your data source.',
  })

export type SlackConfiguration = z.infer<typeof SlackConfigurationSchema>

export const EnterpriseIdSchema = z
  .string()
  .regex(/^[A-Z0-9]*$/)
  .min(1)
  .max(64)

export type EnterpriseId = z.infer<typeof EnterpriseIdSchema>

export const BoxConfigurationSchema = z
  .object({
    EnterpriseId: z.intersection(
      EnterpriseIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Box Enterprise platform. You can find the enterprise ID in the Box Developer Console settings or when you create an app in Box and download your authentication credentials. For example, <i>801234567</i>.',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Box platform. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>clientID—The identifier of the client OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>clientSecret—A set of characters known only to the OAuth 2.0 authentication application created in Box.</p> </li> <li> <p>publicKeyId—The identifier of the public key contained within an identity certificate.</p> </li> <li> <p>privateKey—A set of characters that make up an encryption key.</p> </li> <li> <p>passphrase—A set of characters that act like a password.</p> </li> </ul> <p>You create an application in Box to generate the keys or credentials required for the secret. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-box.html">Using a Box data source</a>.</p>',
        }),
    ),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the Slack change log to determine which documents require updating in the index. Depending on the data source change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents.",
          }),
      )
      .exactOptional(),
    CrawlComments: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index comments.' }),
      )
      .exactOptional(),
    CrawlTasks: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index the contents of tasks.' }),
      )
      .exactOptional(),
    CrawlWebLinks: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index web links.' }),
      )
      .exactOptional(),
    FileFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box files to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
          }),
      )
      .exactOptional(),
    TaskFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box tasks to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
          }),
      )
      .exactOptional(),
    CommentFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
          }),
      )
      .exactOptional(),
    WebLinkFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Box web links to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Box fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Box field names must exist in your Box custom metadata.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain files and folders in your Box platform. Files and folders that match the patterns are included in the index. Files and folders that don't match the patterns are excluded from the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain files and folders from your Box platform. Files and folders that match the patterns are excluded from the index.Files and folders that don't match the patterns are included in the index. If a file or folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file or folder isn't included in the index.",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon VPC to connect to your Box. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to Box as your data source.',
  })

export type BoxConfiguration = z.infer<typeof BoxConfigurationSchema>

export const DomainSchema = z
  .string()
  .regex(/^(?!-)[A-Za-z0-9-].*(?<!-)$/)
  .min(1)
  .max(63)

export type Domain = z.infer<typeof DomainSchema>

export const FolderIdSchema = z.string().min(1).max(500)

export type FolderId = z.infer<typeof FolderIdSchema>

export const FolderIdListSchema = z.array(FolderIdSchema)

export type FolderIdList = z.infer<typeof FolderIdListSchema>

export const QuipConfigurationSchema = z
  .object({
    Domain: z.intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            'The Quip site domain. For example, <i>https://quip-company.quipdomain.com/browse</i>. The domain in this example is "quipdomain".',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs that are required to connect to your Quip. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>accessToken—The token created in Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-slack.html">Using a Quip data source</a>.</p> </li> </ul>',
        }),
    ),
    CrawlFileComments: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index file comments.' }),
      )
      .exactOptional(),
    CrawlChatRooms: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index the contents of chat rooms.' }),
      )
      .exactOptional(),
    CrawlAttachments: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index attachments.' }),
      )
      .exactOptional(),
    FolderIds: z
      .intersection(
        FolderIdListSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the Quip folders you want to index. You can find the folder ID in your browser URL when you access your folder in Quip. For example, <i>https://quip-company.quipdomain.com/zlLuOVNSarTL/folder-name</i>. The folder ID in this example is "zlLuOVNSarTL".',
          }),
      )
      .exactOptional(),
    ThreadFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip threads to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
          }),
      )
      .exactOptional(),
    MessageFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip messages to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
          }),
      )
      .exactOptional(),
    AttachmentFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Quip attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Quip fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The Quip field names must exist in your Quip custom metadata.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain files in your Quip file system. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain files in your Quip file system. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence, and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud (VPC) to connect to your Quip. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to Quip as your data source.',
  })

export type QuipConfiguration = z.infer<typeof QuipConfigurationSchema>

export const JiraAccountUrlSchema = z
  .string()
  .regex(/^https:\/\/[a-zA-Z0-9_\-\.]+(\.atlassian\.net\/)$/)
  .min(1)
  .max(2048)

export type JiraAccountUrl = z.infer<typeof JiraAccountUrlSchema>

export const ProjectSchema = z.array(StringSchema)

export type Project = z.infer<typeof ProjectSchema>

export const IssueTypeSchema = z.array(StringSchema)

export type IssueType = z.infer<typeof IssueTypeSchema>

export const JiraStatusSchema = z.array(StringSchema)

export type JiraStatus = z.infer<typeof JiraStatusSchema>

export const IssueSubEntitySchema = z.enum(['COMMENTS', 'ATTACHMENTS', 'WORKLOGS'])

export type IssueSubEntity = z.infer<typeof IssueSubEntitySchema>

export const IssueSubEntityFilterSchema = z.array(IssueSubEntitySchema).min(0).max(3)

export type IssueSubEntityFilter = z.infer<typeof IssueSubEntityFilterSchema>

export const JiraConfigurationSchema = z
  .object({
    JiraAccountUrl: z.intersection(
      JiraAccountUrlSchema,
      z
        .any()
        .meta({
          description: 'The URL of the Jira account. For example, <i>company.atlassian.net</i>.',
        }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of a secret in Secrets Manager contains the key-value pairs required to connect to your Jira data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>jiraId—The Jira user name or email.</p> </li> <li> <p>jiraCredentials—The Jira API token. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-jira.html">Using a Jira data source</a>.</p> </li> </ul>',
        }),
    ),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the Jira change log to determine which documents require updating in the index. Depending on the change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in Jira.",
          }),
      )
      .exactOptional(),
    Project: z
      .intersection(
        ProjectSchema,
        z
          .any()
          .meta({
            description:
              'Specify which projects to crawl in your Jira data source. You can specify one or more Jira project IDs.',
          }),
      )
      .exactOptional(),
    IssueType: z
      .intersection(
        IssueTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify which issue types to crawl in your Jira data source. You can specify one or more of these options to crawl.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        JiraStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specify which statuses to crawl in your Jira data source. You can specify one or more of these options to crawl.',
          }),
      )
      .exactOptional(),
    IssueSubEntityFilter: z
      .intersection(
        IssueSubEntityFilterSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether to crawl comments, attachments, and work logs. You can specify one or more of these options.',
          }),
      )
      .exactOptional(),
    AttachmentFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
          }),
      )
      .exactOptional(),
    CommentFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
          }),
      )
      .exactOptional(),
    IssueFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
          }),
      )
      .exactOptional(),
    ProjectFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira projects to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
          }),
      )
      .exactOptional(),
    WorkLogFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Jira work logs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Jira fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Jira data source field names must exist in your Jira custom metadata.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain file paths, file names, and file types in your Jira data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain file paths, file names, and file types in your Jira data source. Files that match the patterns are excluded from the index. Files that don’t match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Jira. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to Jira as your data source.',
  })

export type JiraConfiguration = z.infer<typeof JiraConfigurationSchema>

export const OrganizationNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9_.-]+$/)
  .min(1)
  .max(60)

export type OrganizationName = z.infer<typeof OrganizationNameSchema>

export const SaaSConfigurationSchema = z
  .object({
    OrganizationName: z.intersection(
      OrganizationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the organization of the GitHub Enterprise Cloud (SaaS) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
        }),
    ),
    HostUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The GitHub host URL or API endpoint URL. For example, <i>https://api.github.com</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the configuration information to connect to GitHub Enterprise Cloud (SaaS).',
  })

export type SaaSConfiguration = z.infer<typeof SaaSConfigurationSchema>

export const OnPremiseConfigurationSchema = z
  .object({
    HostUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The GitHub host URL or API endpoint URL. For example, <i>https://on-prem-host-url/api/v3/</i> ',
        }),
    ),
    OrganizationName: z.intersection(
      OrganizationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the organization of the GitHub Enterprise Server (in-premise) account you want to connect to. You can find your organization name by logging into GitHub desktop and selecting <b>Your organizations</b> under your profile picture dropdown.',
        }),
    ),
    SslCertificateS3Path: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to GitHub if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Provides the configuration information to connect to GitHub Enterprise Server (on premises).',
  })

export type OnPremiseConfiguration = z.infer<typeof OnPremiseConfigurationSchema>

export const TypeSchema = z.enum(['SAAS', 'ON_PREMISE'])

export type Type = z.infer<typeof TypeSchema>

export const GitHubDocumentCrawlPropertiesSchema = z
  .object({
    CrawlRepositoryDocuments: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index all files with a repository.' }),
      )
      .exactOptional(),
    CrawlIssue: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: ' <code>TRUE</code> to index all issues within a repository.' }),
      )
      .exactOptional(),
    CrawlIssueComment: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index all comments on issues.' }),
      )
      .exactOptional(),
    CrawlIssueCommentAttachment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to include all comment attachments for issues.',
          }),
      )
      .exactOptional(),
    CrawlPullRequest: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to index all pull requests within a repository.',
          }),
      )
      .exactOptional(),
    CrawlPullRequestComment: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index all comments on pull requests.' }),
      )
      .exactOptional(),
    CrawlPullRequestCommentAttachment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to include all comment attachments for pull requests.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
  })

export type GitHubDocumentCrawlProperties = z.infer<typeof GitHubDocumentCrawlPropertiesSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9_.-]+$/)
  .min(1)
  .max(64)

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const RepositoryNamesSchema = z.array(RepositoryNameSchema)

export type RepositoryNames = z.infer<typeof RepositoryNamesSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const GitHubConfigurationSchema = z
  .object({
    SaaSConfiguration: z
      .intersection(
        SaaSConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration information to connect to GitHub Enterprise Cloud (SaaS).',
          }),
      )
      .exactOptional(),
    OnPremiseConfiguration: z
      .intersection(
        OnPremiseConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information to connect to GitHub Enterprise Server (on premises).',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub Enterprise Server (on premises).',
          }),
      )
      .exactOptional(),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your GitHub. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>personalToken—The access token created in GitHub. For more information on creating a token in GitHub, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/data-source-github.html">Using a GitHub data source</a>.</p> </li> </ul>',
        }),
    ),
    UseChangeLog: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " <code>TRUE</code> to use the GitHub change log to determine which documents require updating in the index. Depending on the GitHub change log's size, it may take longer for Amazon Kendra to use the change log than to scan all of your documents in GitHub.",
          }),
      )
      .exactOptional(),
    GitHubDocumentCrawlProperties: z
      .intersection(
        GitHubDocumentCrawlPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information to include certain types of GitHub content. You can configure to index repository files only, or also include issues and pull requests, comments, and comment attachments.',
          }),
      )
      .exactOptional(),
    RepositoryFilter: z
      .intersection(
        RepositoryNamesSchema,
        z
          .any()
          .meta({ description: 'A list of names of the specific repositories you want to index.' }),
      )
      .exactOptional(),
    InclusionFolderNamePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain folder names in your GitHub repository or repositories. Folder names that match the patterns are included in the index. Folder names that don't match the patterns are excluded from the index. If a folder matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
          }),
      )
      .exactOptional(),
    InclusionFileTypePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain file types in your GitHub repository or repositories. File types that match the patterns are included in the index. File types that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    InclusionFileNamePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain file names in your GitHub repository or repositories. File names that match the patterns are included in the index. File names that don't match the patterns are excluded from the index. If a file matches both an inclusion and exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionFolderNamePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain folder names in your GitHub repository or repositories. Folder names that match the patterns are excluded from the index. Folder names that don't match the patterns are included in the index. If a folder matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the folder isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionFileTypePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain file types in your GitHub repository or repositories. File types that match the patterns are excluded from the index. File types that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionFileNamePatterns: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain file names in your GitHub repository or repositories. File names that match the patterns are excluded from the index. File names that don't match the patterns are included in the index. If a file matches both an exclusion and inclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information of an Amazon Virtual Private Cloud to connect to your GitHub. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
    GitHubRepositoryConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map GitHub repository attributes or field names to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubCommitConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub commits to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubIssueDocumentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issues to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubIssueCommentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubIssueAttachmentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub issue attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubPullRequestCommentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request comments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubPullRequestDocumentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull requests to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
    GitHubPullRequestDocumentAttachmentConfigurationFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of GitHub pull request attachments to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to GitHub fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html">Mapping data source fields</a>. The GitHub data source field names must exist in your GitHub custom metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information to connect to GitHub as your data source.',
  })

export type GitHubConfiguration = z.infer<typeof GitHubConfigurationSchema>

export const SiteUrlSchema = z
  .string()
  .regex(/^https:\/\/[a-zA-Z0-9_\-\.]+$/)
  .min(1)
  .max(2048)

export type SiteUrl = z.infer<typeof SiteUrlSchema>

export const SiteIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9-]+$/)
  .min(1)
  .max(128)

export type SiteId = z.infer<typeof SiteIdSchema>

export const AlfrescoEntitySchema = z.enum(['wiki', 'blog', 'documentLibrary'])

export type AlfrescoEntity = z.infer<typeof AlfrescoEntitySchema>

export const EntityFilterSchema = z.array(AlfrescoEntitySchema).min(1).max(3)

export type EntityFilter = z.infer<typeof EntityFilterSchema>

export const AlfrescoConfigurationSchema = z
  .object({
    SiteUrl: z.intersection(
      SiteUrlSchema,
      z
        .any()
        .meta({
          description: 'The URL of the Alfresco site. For example, <i>https://hostname:8080</i>.',
        }),
    ),
    SiteId: z.intersection(
      SiteIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the Alfresco site. For example, <i>my-site</i>.' }),
    ),
    SecretArn: z.intersection(
      SecretArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs required to connect to your Alfresco data source. The secret must contain a JSON structure with the following keys:</p> <ul> <li> <p>username—The user name of the Alfresco account.</p> </li> <li> <p>password—The password of the Alfresco account.</p> </li> </ul>',
        }),
    ),
    SslCertificateS3Path: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path to the SSL certificate stored in an Amazon S3 bucket. You use this to connect to Alfresco if you require a secure SSL connection.</p> <p>You can simply generate a self-signed X509 certificate on any computer using OpenSSL. For an example of using OpenSSL to create an X509 certificate, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https-ssl.html">Create and sign an X509 certificate</a>.</p>',
        }),
    ),
    CrawlSystemFolders: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <code>TRUE</code> to index shared files.' }),
      )
      .exactOptional(),
    CrawlComments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' <code>TRUE</code> to index comments of blogs and other content.',
          }),
      )
      .exactOptional(),
    EntityFilter: z
      .intersection(
        EntityFilterSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether to index document libraries, wikis, or blogs. You can specify one or more of these options.',
          }),
      )
      .exactOptional(),
    DocumentLibraryFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco document libraries to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
          }),
      )
      .exactOptional(),
    BlogFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco blogs to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
          }),
      )
      .exactOptional(),
    WikiFieldMappings: z
      .intersection(
        DataSourceToIndexFieldMappingListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>DataSourceToIndexFieldMapping</code> objects that map attributes or field names of Alfresco wikis to Amazon Kendra index field names. To create custom fields, use the <code>UpdateIndex</code> API before you map to Alfresco fields. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/field-mapping.html"> Mapping data source fields</a>. The Alfresco data source field names must exist in your Alfresco custom metadata.',
          }),
      )
      .exactOptional(),
    InclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to include certain files in your Alfresco data source. Files that match the patterns are included in the index. Files that don't match the patterns are excluded from the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    ExclusionPatterns: z
      .intersection(
        DataSourceInclusionsExclusionsStringsSchema,
        z
          .any()
          .meta({
            description:
              "A list of regular expression patterns to exclude certain files in your Alfresco data source. Files that match the patterns are excluded from the index. Files that don't match the patterns are included in the index. If a file matches both an inclusion pattern and an exclusion pattern, the exclusion pattern takes precedence and the file isn't included in the index.",
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        DataSourceVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for an Amazon Virtual Private Cloud to connect to your Alfresco. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the configuration information to connect to Alfresco as your data source.</p> <note> <p>Alfresco data source connector is currently in preview mode. Basic authentication is currently supported. If you would like to use Alfresco connector in production, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> </note>',
  })

export type AlfrescoConfiguration = z.infer<typeof AlfrescoConfigurationSchema>

export const TemplateSchema = z
  .object({})
  .meta({
    description:
      '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
  })

export type Template = z.infer<typeof TemplateSchema>

export const TemplateConfigurationSchema = z
  .object({
    Template: z
      .intersection(
        TemplateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The template schema used for the data source, where templates schemas are supported.</p> <p>See <a href="https://docs.aws.amazon.com/kendra/latest/dg/ds-schemas.html">Data source template schemas</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a template for the configuration information to connect to your data source.',
  })

export type TemplateConfiguration = z.infer<typeof TemplateConfigurationSchema>

export const DataSourceConfigurationSchema = z
  .object({
    S3Configuration: z
      .intersection(
        S3DataSourceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to an Amazon S3 bucket as your data source.',
          }),
      )
      .exactOptional(),
    SharePointConfiguration: z
      .intersection(
        SharePointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Microsoft SharePoint as your data source.',
          }),
      )
      .exactOptional(),
    DatabaseConfiguration: z
      .intersection(
        DatabaseConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to a database as your data source.',
          }),
      )
      .exactOptional(),
    SalesforceConfiguration: z
      .intersection(
        SalesforceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Salesforce as your data source.',
          }),
      )
      .exactOptional(),
    OneDriveConfiguration: z
      .intersection(
        OneDriveConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Microsoft OneDrive as your data source.',
          }),
      )
      .exactOptional(),
    ServiceNowConfiguration: z
      .intersection(
        ServiceNowConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to ServiceNow as your data source.',
          }),
      )
      .exactOptional(),
    ConfluenceConfiguration: z
      .intersection(
        ConfluenceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Confluence as your data source.',
          }),
      )
      .exactOptional(),
    GoogleDriveConfiguration: z
      .intersection(
        GoogleDriveConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Google Drive as your data source.',
          }),
      )
      .exactOptional(),
    WebCrawlerConfiguration: WebCrawlerConfigurationSchema.exactOptional(),
    WorkDocsConfiguration: z
      .intersection(
        WorkDocsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Amazon WorkDocs as your data source.',
          }),
      )
      .exactOptional(),
    FsxConfiguration: z
      .intersection(
        FsxConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Amazon FSx as your data source.',
          }),
      )
      .exactOptional(),
    SlackConfiguration: z
      .intersection(
        SlackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Slack as your data source.',
          }),
      )
      .exactOptional(),
    BoxConfiguration: z
      .intersection(
        BoxConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Box as your data source.',
          }),
      )
      .exactOptional(),
    QuipConfiguration: z
      .intersection(
        QuipConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Quip as your data source.',
          }),
      )
      .exactOptional(),
    JiraConfiguration: z
      .intersection(
        JiraConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Jira as your data source.',
          }),
      )
      .exactOptional(),
    GitHubConfiguration: z
      .intersection(
        GitHubConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to GitHub as your data source.',
          }),
      )
      .exactOptional(),
    AlfrescoConfiguration: z
      .intersection(
        AlfrescoConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides the configuration information to connect to Alfresco as your data source.',
          }),
      )
      .exactOptional(),
    TemplateConfiguration: z
      .intersection(
        TemplateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Provides a template for the configuration information to connect to your data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the configuration information for an Amazon Kendra data source.' })

export type DataSourceConfiguration = z.infer<typeof DataSourceConfigurationSchema>

export const ScanScheduleSchema = z.string()

export type ScanSchedule = z.infer<typeof ScanScheduleSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The key for the tag. Keys are not case sensitive and must be unique for the index, FAQ, or data source.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The value associated with the tag. The value may be an empty string but it can't be null.",
        }),
    ),
  })
  .meta({
    description:
      'A list of key/value pairs that identify an index, FAQ, or data source. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const LanguageCodeSchema = z
  .string()
  .regex(/[a-zA-Z-]*/)
  .min(2)
  .max(10)
  .meta({
    description:
      'The code for a language. The default language is English. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
  })

export type LanguageCode = z.infer<typeof LanguageCodeSchema>

export const CreateDataSourceRequestSchema = z.object({
  Name: z.intersection(
    DataSourceNameSchema,
    z.any().meta({ description: 'A name for the data source connector.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the index you want to use with the data source connector.',
      }),
  ),
  Type: z.intersection(
    DataSourceTypeSchema,
    z
      .any()
      .meta({
        description: 'The type of data source repository. For example, <code>SHAREPOINT</code>.',
      }),
  ),
  Configuration: z
    .intersection(
      DataSourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>Configuration information to connect to your data source repository.</p> <p>You can't specify the <code>Configuration</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>Configuration</code> parameter is required for all other data sources.</p>",
        }),
    )
    .exactOptional(),
  VpcConfiguration: z
    .intersection(
      DataSourceVpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the data source connector.' }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      ScanScheduleSchema,
      z
        .any()
        .meta({
          description:
            "<p>Sets the frequency for Amazon Kendra to check the documents in your data source repository and update the index. If you don't set a schedule Amazon Kendra will not periodically update the index. You can call the <code>StartDataSourceSyncJob</code> API to update the index.</p> <p>Specify a <code>cron-</code> format schedule string or an empty string to indicate that the index is updated on demand.</p> <p>You can't specify the <code>Schedule</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p>",
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra.</a>.</p> <p>You can\'t specify the <code>RoleArn</code> parameter when the <code>Type</code> parameter is set to <code>CUSTOM</code>. If you do, you receive a <code>ValidationException</code> exception.</p> <p>The <code>RoleArn</code> parameter is required for all other data sources.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify or categorize the data source connector. You can also use tags to help control access to the data source connector. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create a data source connector. Multiple calls to the <code>CreateDataSource</code> API with the same client token will create only one data source connector.',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for a language. This allows you to support a language for all documents when creating the data source connector. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
    )
    .exactOptional(),
  CustomDocumentEnrichmentConfiguration: z
    .intersection(
      CustomDocumentEnrichmentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Configuration information for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateDataSourceRequest = z.infer<typeof CreateDataSourceRequestSchema>

export const CreateExperienceResponseSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
})

export type CreateExperienceResponse = z.infer<typeof CreateExperienceResponseSchema>

export const ExperienceNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(1000)

export type ExperienceName = z.infer<typeof ExperienceNameSchema>

export const DataSourceIdListSchema = z.array(DataSourceIdSchema).min(1).max(100)

export type DataSourceIdList = z.infer<typeof DataSourceIdListSchema>

export const FaqIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type FaqId = z.infer<typeof FaqIdSchema>

export const FaqIdsListSchema = z.array(FaqIdSchema).min(1).max(100)

export type FaqIdsList = z.infer<typeof FaqIdsListSchema>

export const ContentSourceConfigurationSchema = z
  .object({
    DataSourceIds: z
      .intersection(
        DataSourceIdListSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the data sources you want to use for your Amazon Kendra experience.',
          }),
      )
      .exactOptional(),
    FaqIds: z
      .intersection(
        FaqIdsListSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the FAQs that you want to use for your Amazon Kendra experience.',
          }),
      )
      .exactOptional(),
    DirectPutContent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> to use documents you indexed directly using the <code>BatchPutDocument</code> API.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for your content sources, such as data sources, FAQs, and content indexed directly via <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html">BatchPutDocument</a>.',
  })

export type ContentSourceConfiguration = z.infer<typeof ContentSourceConfigurationSchema>

export const IdentityAttributeNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(1000)

export type IdentityAttributeName = z.infer<typeof IdentityAttributeNameSchema>

export const UserIdentityConfigurationSchema = z
  .object({
    IdentityAttributeName: z
      .intersection(
        IdentityAttributeNameSchema,
        z
          .any()
          .meta({
            description:
              'The IAM Identity Center field name that contains the identifiers of your users, such as their emails. This is used for <a href="https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html">user context filtering</a> and for granting access to your Amazon Kendra experience. You must set up IAM Identity Center with Amazon Kendra. You must include your users and groups in your Access Control List when you ingest documents into your index. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the configuration information for the identifiers of your users.',
  })

export type UserIdentityConfiguration = z.infer<typeof UserIdentityConfigurationSchema>

export const ExperienceConfigurationSchema = z
  .object({
    ContentSourceConfiguration: z
      .intersection(
        ContentSourceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of your data sources and FAQs. Or, you can specify that you want to use documents indexed via the <code>BatchPutDocument</code> API. This is the content you want to use for your Amazon Kendra experience.',
          }),
      )
      .exactOptional(),
    UserIdentityConfiguration: z
      .intersection(
        UserIdentityConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The IAM Identity Center field name that contains the identifiers of your users, such as their emails.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for your Amazon Kendra experience. This includes the data source IDs and/or FAQ IDs, and user or group information to grant access to your Amazon Kendra experience.',
  })

export type ExperienceConfiguration = z.infer<typeof ExperienceConfigurationSchema>

export const CreateExperienceRequestSchema = z.object({
  Name: z.intersection(
    ExperienceNameSchema,
    z.any().meta({ description: 'A name for your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to access <code>Query</code> API, <code>GetQuerySuggestions</code> API, and other required APIs. The role also must include permission to access IAM Identity Center (successor to Single Sign-On) that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      ExperienceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for your Amazon Kendra experience.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create your Amazon Kendra experience. Multiple calls to the <code>CreateExperience</code> API with the same client token creates only one Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
})

export type CreateExperienceRequest = z.infer<typeof CreateExperienceRequestSchema>

export const CreateFaqResponseSchema = z.object({
  Id: z
    .intersection(FaqIdSchema, z.any().meta({ description: 'The identifier of the FAQ.' }))
    .exactOptional(),
})

export type CreateFaqResponse = z.infer<typeof CreateFaqResponseSchema>

export const FaqNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type FaqName = z.infer<typeof FaqNameSchema>

export const FaqFileFormatSchema = z.enum(['CSV', 'CSV_WITH_HEADER', 'JSON'])

export type FaqFileFormat = z.infer<typeof FaqFileFormatSchema>

export const CreateFaqRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the FAQ.' }),
  ),
  Name: z.intersection(FaqNameSchema, z.any().meta({ description: 'A name for the FAQ.' })),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the FAQ.' }))
    .exactOptional(),
  S3Path: z.intersection(
    S3PathSchema,
    z.any().meta({ description: 'The path to the FAQ file in S3.' }),
  ),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access the S3 bucket that contains the FAQs. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify the FAQ. You can use the tags to identify and organize your resources and to control access to resources.',
        }),
    )
    .exactOptional(),
  FileFormat: z
    .intersection(
      FaqFileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that includes customs attributes in a header, and a JSON format that includes custom attributes.</p> <p>The format must match the format of the file stored in the S3 bucket identified in the <code>S3Path</code> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-creating-faq.html">Adding questions and answers</a>.</p>',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create a FAQ. Multiple calls to the <code>CreateFaqRequest</code> API with the same client token will create only one FAQ. ',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for a language. This allows you to support a language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateFaqRequest = z.infer<typeof CreateFaqRequestSchema>

export const FeaturedResultsSetNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][ a-zA-Z0-9_-]*/)
  .min(1)
  .max(1000)

export type FeaturedResultsSetName = z.infer<typeof FeaturedResultsSetNameSchema>

export const FeaturedResultsSetDescriptionSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(0)
  .max(1000)

export type FeaturedResultsSetDescription = z.infer<typeof FeaturedResultsSetDescriptionSchema>

export const FeaturedResultsSetStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type FeaturedResultsSetStatus = z.infer<typeof FeaturedResultsSetStatusSchema>

export const QueryTextSchema = z.string().min(1).max(1000)

export type QueryText = z.infer<typeof QueryTextSchema>

export const QueryTextListSchema = z.array(QueryTextSchema).min(0).max(49)

export type QueryTextList = z.infer<typeof QueryTextListSchema>

export const FeaturedDocumentSchema = z
  .object({
    Id: z
      .intersection(
        DocumentIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the document to feature in the search results. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A featured document. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  })

export type FeaturedDocument = z.infer<typeof FeaturedDocumentSchema>

export const FeaturedDocumentListSchema = z.array(FeaturedDocumentSchema)

export type FeaturedDocumentList = z.infer<typeof FeaturedDocumentListSchema>

export const FeaturedResultsSetSchema = z
  .object({
    FeaturedResultsSetId: z
      .intersection(
        FeaturedResultsSetIdSchema,
        z.any().meta({ description: 'The identifier of the set of featured results.' }),
      )
      .exactOptional(),
    FeaturedResultsSetName: z
      .intersection(
        FeaturedResultsSetNameSchema,
        z.any().meta({ description: 'The name for the set of featured results.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        FeaturedResultsSetDescriptionSchema,
        z.any().meta({ description: 'The description for the set of featured results.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeaturedResultsSetStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
          }),
      )
      .exactOptional(),
    QueryTexts: z
      .intersection(
        QueryTextListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The list of queries for featuring results.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify 'Kendra', queries such as 'How does kendra semantically rank results?' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>",
          }),
      )
      .exactOptional(),
    FeaturedDocuments: z
      .intersection(
        FeaturedDocumentListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of document IDs for the documents you want to feature at the top of the search results page. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.</p> <p>You can add up to four featured documents. You can request to increase this limit by contacting <a href="http://aws.amazon.com/contact-us/">Support</a>.</p> <p>Specific queries are mapped to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the results. The exact match applies to the full query. For example, if you only specify \'Kendra\', queries such as \'How does kendra semantically rank results?\' will not render the featured results. Featured results are designed for specific queries, rather than queries that are too broad in scope.</p>',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the set of featured results was last updated.',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the set of featured results was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A set of featured results that are displayed at the top of your search results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  })

export type FeaturedResultsSet = z.infer<typeof FeaturedResultsSetSchema>

export const CreateFeaturedResultsSetResponseSchema = z.object({
  FeaturedResultsSet: z
    .intersection(
      FeaturedResultsSetSchema,
      z
        .any()
        .meta({
          description:
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was created, and more.',
        }),
    )
    .exactOptional(),
})

export type CreateFeaturedResultsSetResponse = z.infer<
  typeof CreateFeaturedResultsSetResponseSchema
>

export const CreateFeaturedResultsSetRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the index that you want to use for featuring results.',
      }),
  ),
  FeaturedResultsSetName: z.intersection(
    FeaturedResultsSetNameSchema,
    z.any().meta({ description: 'A name for the set of featured results.' }),
  ),
  Description: z
    .intersection(
      FeaturedResultsSetDescriptionSchema,
      z.any().meta({ description: 'A description for the set of featured results.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create a set of featured results. Multiple calls to the <code>CreateFeaturedResultsSet</code> API with the same client token will create only one featured results set.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      FeaturedResultsSetStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
    )
    .exactOptional(),
  QueryTexts: z
    .intersection(
      QueryTextListSchema,
      z
        .any()
        .meta({
          description:
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
  FeaturedDocuments: z
    .intersection(
      FeaturedDocumentListSchema,
      z
        .any()
        .meta({
          description:
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify or categorize the featured results set. You can also use tags to help control access to the featured results set. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols:_ . : / = + - @.',
        }),
    )
    .exactOptional(),
})

export type CreateFeaturedResultsSetRequest = z.infer<typeof CreateFeaturedResultsSetRequestSchema>

export const FeaturedResultsConflictExceptionSchema = z.any()

export type FeaturedResultsConflictException = z.infer<
  typeof FeaturedResultsConflictExceptionSchema
>

export const CreateIndexResponseSchema = z.object({
  Id: z
    .intersection(
      IndexIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the index. Use this identifier when you query an index, set up a data source, or index a document.',
        }),
    )
    .exactOptional(),
})

export type CreateIndexResponse = z.infer<typeof CreateIndexResponseSchema>

export const IndexNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(1000)

export type IndexName = z.infer<typeof IndexNameSchema>

export const IndexEditionSchema = z.enum(['DEVELOPER_EDITION', 'ENTERPRISE_EDITION'])

export type IndexEdition = z.infer<typeof IndexEditionSchema>

export const KmsKeyIdSchema = z.string().min(1).max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const ServerSideEncryptionConfigurationSchema = z
  .object({
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the KMS key. Amazon Kendra doesn't support asymmetric keys.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides the identifier of the KMS key used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric keys.",
  })

export type ServerSideEncryptionConfiguration = z.infer<
  typeof ServerSideEncryptionConfigurationSchema
>

export const KeyLocationSchema = z.enum(['URL', 'SECRET_MANAGER'])

export type KeyLocation = z.infer<typeof KeyLocationSchema>

export const UserNameAttributeFieldSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(100)

export type UserNameAttributeField = z.infer<typeof UserNameAttributeFieldSchema>

export const GroupAttributeFieldSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(100)

export type GroupAttributeField = z.infer<typeof GroupAttributeFieldSchema>

export const IssuerSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(65)

export type Issuer = z.infer<typeof IssuerSchema>

export const ClaimRegexSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(100)

export type ClaimRegex = z.infer<typeof ClaimRegexSchema>

export const JwtTokenTypeConfigurationSchema = z
  .object({
    KeyLocation: z.intersection(
      KeyLocationSchema,
      z.any().meta({ description: 'The location of the key.' }),
    ),
    URL: z
      .intersection(UrlSchema, z.any().meta({ description: 'The signing key URL.' }))
      .exactOptional(),
    SecretManagerArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (arn) of the secret.' }),
      )
      .exactOptional(),
    UserNameAttributeField: z
      .intersection(
        UserNameAttributeFieldSchema,
        z.any().meta({ description: 'The user name attribute field.' }),
      )
      .exactOptional(),
    GroupAttributeField: z
      .intersection(
        GroupAttributeFieldSchema,
        z.any().meta({ description: 'The group attribute field.' }),
      )
      .exactOptional(),
    Issuer: z
      .intersection(IssuerSchema, z.any().meta({ description: 'The issuer of the token.' }))
      .exactOptional(),
    ClaimRegex: z
      .intersection(
        ClaimRegexSchema,
        z.any().meta({ description: 'The regular expression that identifies the claim.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the configuration information for the JWT token type.' })

export type JwtTokenTypeConfiguration = z.infer<typeof JwtTokenTypeConfigurationSchema>

export const JsonTokenTypeConfigurationSchema = z
  .object({
    UserNameAttributeField: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The user name attribute field.' }),
    ),
    GroupAttributeField: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The group attribute field.' }),
    ),
  })
  .meta({ description: 'Provides the configuration information for the JSON token type.' })

export type JsonTokenTypeConfiguration = z.infer<typeof JsonTokenTypeConfigurationSchema>

export const UserTokenConfigurationSchema = z
  .object({
    JwtTokenTypeConfiguration: z
      .intersection(
        JwtTokenTypeConfigurationSchema,
        z.any().meta({ description: 'Information about the JWT token type configuration.' }),
      )
      .exactOptional(),
    JsonTokenTypeConfiguration: z
      .intersection(
        JsonTokenTypeConfigurationSchema,
        z.any().meta({ description: 'Information about the JSON token type configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the configuration information for a token.' })

export type UserTokenConfiguration = z.infer<typeof UserTokenConfigurationSchema>

export const UserTokenConfigurationListSchema = z.array(UserTokenConfigurationSchema).max(1)

export type UserTokenConfigurationList = z.infer<typeof UserTokenConfigurationListSchema>

export const UserContextPolicySchema = z.enum(['ATTRIBUTE_FILTER', 'USER_TOKEN'])

export type UserContextPolicy = z.infer<typeof UserContextPolicySchema>

export const UserGroupResolutionModeSchema = z.enum(['AWS_SSO', 'NONE'])

export type UserGroupResolutionMode = z.infer<typeof UserGroupResolutionModeSchema>

export const UserGroupResolutionConfigurationSchema = z
  .object({
    UserGroupResolutionMode: z.intersection(
      UserGroupResolutionModeSchema,
      z
        .any()
        .meta({
          description:
            'The identity store provider (mode) you want to use to get users and groups. IAM Identity Center (successor to Single Sign-On) is currently the only available mode. Your users and groups must exist in an IAM Identity Center identity source in order to use this mode.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Provides the configuration information to get users and groups from an IAM Identity Center (successor to Single Sign-On) identity source. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can also use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_PutPrincipalMapping.html">PutPrincipalMapping</a> API to map users to their groups so that you only need to provide the user ID when you issue the query.</p> <p>To set up an IAM Identity Center identity source in the console to use with Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/getting-started-aws-sso.html">Getting started with an IAM Identity Center identity source</a>. You must also grant the required permissions to use IAM Identity Center with Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-aws-sso">IAM roles for IAM Identity Center</a>.</p> <p>Amazon Kendra currently does not support using <code>UserGroupResolutionConfiguration</code> with an Amazon Web Services organization member account for your IAM Identity Center identify source. You must create your index in the management account for the organization in order to use <code>UserGroupResolutionConfiguration</code>.</p>',
  })

export type UserGroupResolutionConfiguration = z.infer<
  typeof UserGroupResolutionConfigurationSchema
>

export const CreateIndexRequestSchema = z.object({
  Name: z.intersection(IndexNameSchema, z.any().meta({ description: 'A name for the index.' })),
  Edition: z
    .intersection(
      IndexEditionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Kendra edition to use for the index. Choose <code>DEVELOPER_EDITION</code> for indexes intended for development, testing, or proof of concept. Use <code>ENTERPRISE_EDITION</code> for production. Once you set the edition for an index, it can\'t be changed.</p> <p>The <code>Edition</code> parameter is optional. If you don\'t supply a value, the default is <code>ENTERPRISE_EDITION</code>.</p> <p>For more information on quota limits for Enterprise and Developer editions, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas</a>.</p>',
        }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your Amazon CloudWatch logs and metrics. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
  ),
  ServerSideEncryptionConfiguration: z
    .intersection(
      ServerSideEncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the KMS customer managed key (CMK) that's used to encrypt data indexed by Amazon Kendra. Amazon Kendra doesn't support asymmetric CMKs.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the index.' }))
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create an index. Multiple calls to the <code>CreateIndex</code> API with the same client token will create only one index.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify or categorize the index. You can also use tags to help control access to the index. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
    )
    .exactOptional(),
  UserTokenConfigurations: z
    .intersection(
      UserTokenConfigurationListSchema,
      z.any().meta({ description: 'The user token configuration.' }),
    )
    .exactOptional(),
  UserContextPolicy: z
    .intersection(
      UserContextPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The user context policy.</p> <dl> <dt>ATTRIBUTE_FILTER</dt> <dd> <p>All indexed content is searchable and displayable for all users. If you want to filter search results on user context, you can use the attribute filters of <code>_user_id</code> and <code>_group_ids</code> or you can provide user and group information in <code>UserContext</code>. </p> </dd> <dt>USER_TOKEN</dt> <dd> <p>Enables token-based user access control to filter search results on user context. All documents with no access control and all documents accessible to the user will be searchable and displayable. </p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  UserGroupResolutionConfiguration: z
    .intersection(
      UserGroupResolutionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Gets users and groups from IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateIndexRequest = z.infer<typeof CreateIndexRequestSchema>

export const QuerySuggestionsBlockListIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .length(36)

export type QuerySuggestionsBlockListId = z.infer<typeof QuerySuggestionsBlockListIdSchema>

export const CreateQuerySuggestionsBlockListResponseSchema = z.object({
  Id: z
    .intersection(
      QuerySuggestionsBlockListIdSchema,
      z.any().meta({ description: 'The identifier of the block list.' }),
    )
    .exactOptional(),
})

export type CreateQuerySuggestionsBlockListResponse = z.infer<
  typeof CreateQuerySuggestionsBlockListResponseSchema
>

export const QuerySuggestionsBlockListNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .min(1)
  .max(100)

export type QuerySuggestionsBlockListName = z.infer<typeof QuerySuggestionsBlockListNameSchema>

export const CreateQuerySuggestionsBlockListRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index you want to create a query suggestions block list for.',
      }),
  ),
  Name: z.intersection(
    QuerySuggestionsBlockListNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>A name for the block list.</p> <p>For example, the name 'offensive-words', which includes all offensive words that could appear in user queries and need to be blocked from suggestions.</p>",
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>A description for the block list.</p> <p>For example, the description "List of all offensive words that can appear in user queries and need to be blocked from suggestions."</p>',
        }),
    )
    .exactOptional(),
  SourceS3Path: z.intersection(
    S3PathSchema,
    z
      .any()
      .meta({
        description:
          '<p>The S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
      }),
  ),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create a query suggestions block list.',
        }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the block list text file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify or categorize the block list. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
    )
    .exactOptional(),
})

export type CreateQuerySuggestionsBlockListRequest = z.infer<
  typeof CreateQuerySuggestionsBlockListRequestSchema
>

export const ThesaurusIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type ThesaurusId = z.infer<typeof ThesaurusIdSchema>

export const CreateThesaurusResponseSchema = z.object({
  Id: z
    .intersection(
      ThesaurusIdSchema,
      z.any().meta({ description: 'The identifier of the thesaurus. ' }),
    )
    .exactOptional(),
})

export type CreateThesaurusResponse = z.infer<typeof CreateThesaurusResponseSchema>

export const ThesaurusNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(100)

export type ThesaurusName = z.infer<typeof ThesaurusNameSchema>

export const CreateThesaurusRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the thesaurus.' }),
  ),
  Name: z.intersection(
    ThesaurusNameSchema,
    z.any().meta({ description: 'A name for the thesaurus.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the thesaurus.' }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that contains the thesaurus file. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM access roles for Amazon Kendra</a>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that identify or categorize the thesaurus. You can also use tags to help control access to the thesaurus. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @.',
        }),
    )
    .exactOptional(),
  SourceS3Path: z.intersection(
    S3PathSchema,
    z.any().meta({ description: 'The path to the thesaurus file in S3.' }),
  ),
  ClientToken: z
    .intersection(
      ClientTokenNameSchema,
      z
        .any()
        .meta({
          description:
            'A token that you provide to identify the request to create a thesaurus. Multiple calls to the <code>CreateThesaurus</code> API with the same client token will create only one thesaurus. ',
        }),
    )
    .exactOptional(),
})

export type CreateThesaurusRequest = z.infer<typeof CreateThesaurusRequestSchema>

export const DeleteAccessControlConfigurationResponseSchema = z.object({})

export type DeleteAccessControlConfigurationResponse = z.infer<
  typeof DeleteAccessControlConfigurationResponseSchema
>

export const DeleteAccessControlConfigurationRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index for an access control configuration.' }),
  ),
  Id: z.intersection(
    AccessControlConfigurationIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the access control configuration you want to delete.',
      }),
  ),
})

export type DeleteAccessControlConfigurationRequest = z.infer<
  typeof DeleteAccessControlConfigurationRequestSchema
>

export const DeleteDataSourceRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the data source connector you want to delete.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
})

export type DeleteDataSourceRequest = z.infer<typeof DeleteDataSourceRequestSchema>

export const DeleteExperienceResponseSchema = z.object({})

export type DeleteExperienceResponse = z.infer<typeof DeleteExperienceResponseSchema>

export const DeleteExperienceRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of your Amazon Kendra experience you want to delete.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
})

export type DeleteExperienceRequest = z.infer<typeof DeleteExperienceRequestSchema>

export const DeleteFaqRequestSchema = z.object({
  Id: z.intersection(
    FaqIdSchema,
    z.any().meta({ description: 'The identifier of the FAQ you want to remove.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the FAQ.' }),
  ),
})

export type DeleteFaqRequest = z.infer<typeof DeleteFaqRequestSchema>

export const DeleteIndexRequestSchema = z.object({
  Id: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index you want to delete.' }),
  ),
})

export type DeleteIndexRequest = z.infer<typeof DeleteIndexRequestSchema>

export const GroupIdSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(1024)

export type GroupId = z.infer<typeof GroupIdSchema>

export const PrincipalOrderingIdSchema = z.int().min(0).max(32535158400000)

export type PrincipalOrderingId = z.infer<typeof PrincipalOrderingIdSchema>

export const DeletePrincipalMappingRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index you want to delete a group from.' }),
  ),
  DataSourceId: z
    .intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the data source you want to delete a group from.</p> <p>A group can be tied to multiple data sources. You can delete a group from accessing documents in a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. You want to delete "Research" and "Engineering" groups from Salesforce, so that these groups cannot access customer-related documents stored in Salesforce. Only "Sales and Marketing" should access documents in the Salesforce data source.</p>',
        }),
    )
    .exactOptional(),
  GroupId: z.intersection(
    GroupIdSchema,
    z.any().meta({ description: 'The identifier of the group you want to delete.' }),
  ),
  OrderingId: z
    .intersection(
      PrincipalOrderingIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>DELETE</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>DELETE</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>DELETE</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra. </p>",
        }),
    )
    .exactOptional(),
})

export type DeletePrincipalMappingRequest = z.infer<typeof DeletePrincipalMappingRequestSchema>

export const DeleteQuerySuggestionsBlockListRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the block list.' }),
  ),
  Id: z.intersection(
    QuerySuggestionsBlockListIdSchema,
    z.any().meta({ description: 'The identifier of the block list you want to delete.' }),
  ),
})

export type DeleteQuerySuggestionsBlockListRequest = z.infer<
  typeof DeleteQuerySuggestionsBlockListRequestSchema
>

export const DeleteThesaurusRequestSchema = z.object({
  Id: z.intersection(
    ThesaurusIdSchema,
    z.any().meta({ description: 'The identifier of the thesaurus you want to delete.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the thesaurus.' }),
  ),
})

export type DeleteThesaurusRequest = z.infer<typeof DeleteThesaurusRequestSchema>

export const DescribeAccessControlConfigurationResponseSchema = z.object({
  Name: z.intersection(
    AccessControlConfigurationNameSchema,
    z.any().meta({ description: 'The name for the access control configuration.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the access control configuration.' }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'The error message containing details if there are issues processing the access control configuration.',
        }),
    )
    .exactOptional(),
  AccessControlList: z
    .intersection(
      PrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'Information on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
    )
    .exactOptional(),
  HierarchicalAccessControlList: z
    .intersection(
      HierarchicalPrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'The list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccessControlConfigurationResponse = z.infer<
  typeof DescribeAccessControlConfigurationResponseSchema
>

export const DescribeAccessControlConfigurationRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index for an access control configuration.' }),
  ),
  Id: z.intersection(
    AccessControlConfigurationIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the access control configuration you want to get information on.',
      }),
  ),
})

export type DescribeAccessControlConfigurationRequest = z.infer<
  typeof DescribeAccessControlConfigurationRequestSchema
>

export const DataSourceStatusSchema = z.enum([
  'CREATING',
  'DELETING',
  'FAILED',
  'UPDATING',
  'ACTIVE',
])

export type DataSourceStatus = z.infer<typeof DataSourceStatusSchema>

export const DescribeDataSourceResponseSchema = z.object({
  Id: z
    .intersection(
      DataSourceIdSchema,
      z.any().meta({ description: 'The identifier of the data source connector.' }),
    )
    .exactOptional(),
  IndexId: z
    .intersection(
      IndexIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the index used with the data source connector.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      DataSourceNameSchema,
      z.any().meta({ description: 'The name for the data source connector.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      DataSourceTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of the data source. For example, <code>SHAREPOINT</code>.',
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      DataSourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration details for the data source connector. This shows how the data source is configured. The configuration options for a data source depend on the data source provider.',
        }),
    )
    .exactOptional(),
  VpcConfiguration: z
    .intersection(
      DataSourceVpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The Unix timestamp when the data source connector was created.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when the data source connector was last updated.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data source connector.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      DataSourceStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the data source connector. When the status is <code>ACTIVE</code> the data source is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that the data source failed.',
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      ScanScheduleSchema,
      z.any().meta({ description: 'The schedule for Amazon Kendra to update the index.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role with permission to access the data source and required resources.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the data source to fail.',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
    )
    .exactOptional(),
  CustomDocumentEnrichmentConfiguration: z
    .intersection(
      CustomDocumentEnrichmentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Configuration information for altering document metadata and content during the document ingestion process when you describe a data source.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSourceResponse = z.infer<typeof DescribeDataSourceResponseSchema>

export const DescribeDataSourceRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z.any().meta({ description: 'The identifier of the data source connector.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
})

export type DescribeDataSourceRequest = z.infer<typeof DescribeDataSourceRequestSchema>

export const EndpointTypeSchema = z.literal('HOME')

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const EndpointSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(2048)

export type Endpoint = z.infer<typeof EndpointSchema>

export const ExperienceEndpointSchema = z
  .object({
    EndpointType: z
      .intersection(
        EndpointTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint for your Amazon Kendra experience. The type currently available is <code>HOME</code>, which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'The endpoint of your Amazon Kendra experience.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration information for the endpoint for your Amazon Kendra experience.',
  })

export type ExperienceEndpoint = z.infer<typeof ExperienceEndpointSchema>

export const ExperienceEndpointsSchema = z.array(ExperienceEndpointSchema).min(1).max(2)

export type ExperienceEndpoints = z.infer<typeof ExperienceEndpointsSchema>

export const ExperienceStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING', 'FAILED'])

export type ExperienceStatus = z.infer<typeof ExperienceStatusSchema>

export const DescribeExperienceResponseSchema = z.object({
  Id: z
    .intersection(
      ExperienceIdSchema,
      z.any().meta({ description: 'Shows the identifier of your Amazon Kendra experience.' }),
    )
    .exactOptional(),
  IndexId: z
    .intersection(
      IndexIdSchema,
      z
        .any()
        .meta({
          description: 'Shows the identifier of the index for your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ExperienceNameSchema,
      z.any().meta({ description: 'Shows the name of your Amazon Kendra experience.' }),
    )
    .exactOptional(),
  Endpoints: z
    .intersection(
      ExperienceEndpointsSchema,
      z
        .any()
        .meta({
          description:
            'Shows the endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      ExperienceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Shows the configuration information for your Amazon Kendra experience. This includes <code>ContentSourceConfiguration</code>, which specifies the data source IDs and/or FAQ IDs, and <code>UserIdentityConfiguration</code>, which specifies the user or group information to grant access to your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when your Amazon Kendra experience was created.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when your Amazon Kendra experience was last updated.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Shows the description for your Amazon Kendra experience.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ExperienceStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current processing status of your Amazon Kendra experience. When the status is <code>ACTIVE</code>, your Amazon Kendra experience is ready to use. When the status is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason that this failed.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'Shows the Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description: 'The reason your Amazon Kendra experience could not properly process.',
        }),
    )
    .exactOptional(),
})

export type DescribeExperienceResponse = z.infer<typeof DescribeExperienceResponseSchema>

export const DescribeExperienceRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of your Amazon Kendra experience you want to get information on.',
      }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
})

export type DescribeExperienceRequest = z.infer<typeof DescribeExperienceRequestSchema>

export const FaqStatusSchema = z.enum(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING', 'FAILED'])

export type FaqStatus = z.infer<typeof FaqStatusSchema>

export const DescribeFaqResponseSchema = z.object({
  Id: z
    .intersection(FaqIdSchema, z.any().meta({ description: 'The identifier of the FAQ.' }))
    .exactOptional(),
  IndexId: z
    .intersection(
      IndexIdSchema,
      z.any().meta({ description: 'The identifier of the index for the FAQ.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      FaqNameSchema,
      z.any().meta({ description: 'The name that you gave the FAQ when it was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the FAQ that you provided when it was created.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the FAQ was created.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the FAQ was last updated.' }),
    )
    .exactOptional(),
  S3Path: S3PathSchema.exactOptional(),
  Status: z
    .intersection(
      FaqStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the FAQ. It is ready to use when the status is <code>ACTIVE</code>.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role that provides access to the S3 bucket containing the input files for the FAQ.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>Status</code> field is <code>FAILED</code>, the <code>ErrorMessage</code> field contains the reason why the FAQ failed.',
        }),
    )
    .exactOptional(),
  FileFormat: z
    .intersection(
      FaqFileFormatSchema,
      z.any().meta({ description: 'The file format used by the input files for the FAQ.' }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for a language. This shows a supported language for the FAQ document. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
    )
    .exactOptional(),
})

export type DescribeFaqResponse = z.infer<typeof DescribeFaqResponseSchema>

export const DescribeFaqRequestSchema = z.object({
  Id: z.intersection(
    FaqIdSchema,
    z.any().meta({ description: 'The identifier of the FAQ you want to get information on.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the FAQ.' }),
  ),
})

export type DescribeFaqRequest = z.infer<typeof DescribeFaqRequestSchema>

export const FeaturedDocumentWithMetadataSchema = z
  .object({
    Id: z
      .intersection(
        DocumentIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the featured document with its metadata. You can use the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Query.html">Query</a> API to search for specific documents with their document IDs included in the result items, or you can use the console.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The main title of the featured document.' }),
      )
      .exactOptional(),
    URI: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The source URI location of the featured document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A featured document with its metadata information. This document is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then the document is featured in the search results.",
  })

export type FeaturedDocumentWithMetadata = z.infer<typeof FeaturedDocumentWithMetadataSchema>

export const FeaturedDocumentWithMetadataListSchema = z.array(FeaturedDocumentWithMetadataSchema)

export type FeaturedDocumentWithMetadataList = z.infer<
  typeof FeaturedDocumentWithMetadataListSchema
>

export const FeaturedDocumentMissingSchema = z
  .object({
    Id: z
      .intersection(
        DocumentIdSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the document that doesn't exist but you have specified as a featured document.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A document ID doesn\'t exist but you have specified as a featured document. Amazon Kendra cannot feature the document if it doesn\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
  })

export type FeaturedDocumentMissing = z.infer<typeof FeaturedDocumentMissingSchema>

export const FeaturedDocumentMissingListSchema = z.array(FeaturedDocumentMissingSchema)

export type FeaturedDocumentMissingList = z.infer<typeof FeaturedDocumentMissingListSchema>

export const DescribeFeaturedResultsSetResponseSchema = z.object({
  FeaturedResultsSetId: z
    .intersection(
      FeaturedResultsSetIdSchema,
      z.any().meta({ description: 'The identifier of the set of featured results.' }),
    )
    .exactOptional(),
  FeaturedResultsSetName: z
    .intersection(
      FeaturedResultsSetNameSchema,
      z.any().meta({ description: 'The name for the set of featured results.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      FeaturedResultsSetDescriptionSchema,
      z.any().meta({ description: 'The description for the set of featured results.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      FeaturedResultsSetStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
    )
    .exactOptional(),
  QueryTexts: z
    .intersection(
      QueryTextListSchema,
      z
        .any()
        .meta({
          description:
            'The list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
  FeaturedDocumentsWithMetadata: z
    .intersection(
      FeaturedDocumentWithMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'The list of document IDs for the documents you want to feature with their metadata information. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
  FeaturedDocumentsMissing: z
    .intersection(
      FeaturedDocumentMissingListSchema,
      z
        .any()
        .meta({
          description:
            'The list of document IDs that don\'t exist but you have specified as featured documents. Amazon Kendra cannot feature these documents if they don\'t exist in the index. You can check the status of a document and its ID or check for documents with status errors using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_BatchGetDocumentStatus.html">BatchGetDocumentStatus</a> API.',
        }),
    )
    .exactOptional(),
  LastUpdatedTimestamp: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({ description: 'The timestamp when the set of featured results was last updated.' }),
    )
    .exactOptional(),
  CreationTimestamp: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when the set of the featured results was created.',
        }),
    )
    .exactOptional(),
})

export type DescribeFeaturedResultsSetResponse = z.infer<
  typeof DescribeFeaturedResultsSetResponseSchema
>

export const DescribeFeaturedResultsSetRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index used for featuring results.' }),
  ),
  FeaturedResultsSetId: z.intersection(
    FeaturedResultsSetIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the set of featured results that you want to get information on.',
      }),
  ),
})

export type DescribeFeaturedResultsSetRequest = z.infer<
  typeof DescribeFeaturedResultsSetRequestSchema
>

export const IndexStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'FAILED',
  'UPDATING',
  'SYSTEM_UPDATING',
])

export type IndexStatus = z.infer<typeof IndexStatusSchema>

export const DocumentMetadataConfigurationNameSchema = z.string().min(1).max(30)

export type DocumentMetadataConfigurationName = z.infer<
  typeof DocumentMetadataConfigurationNameSchema
>

export const DocumentAttributeValueTypeSchema = z.enum([
  'STRING_VALUE',
  'STRING_LIST_VALUE',
  'LONG_VALUE',
  'DATE_VALUE',
])

export type DocumentAttributeValueType = z.infer<typeof DocumentAttributeValueTypeSchema>

export const DocumentMetadataBooleanSchema = z.boolean()

export type DocumentMetadataBoolean = z.infer<typeof DocumentMetadataBooleanSchema>

export const ImportanceSchema = z.int().min(1).max(10)

export type Importance = z.infer<typeof ImportanceSchema>

export const DurationSchema = z
  .string()
  .regex(/[0-9]+[s]/)
  .min(1)
  .max(10)

export type Duration = z.infer<typeof DurationSchema>

export const OrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type Order = z.infer<typeof OrderSchema>

export const ValueImportanceMapSchema = z.record(z.string(), ImportanceSchema)

export type ValueImportanceMap = z.infer<typeof ValueImportanceMapSchema>

export const RelevanceSchema = z
  .object({
    Freshness: z
      .intersection(
        DocumentMetadataBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that this field determines how "fresh" a document is. For example, if document 1 was created on November 5, and document 2 was created on October 31, document 1 is "fresher" than document 2. You can only set the <code>Freshness</code> field on one <code>DATE</code> type field. Only applies to <code>DATE</code> fields.',
          }),
      )
      .exactOptional(),
    Importance: z
      .intersection(
        ImportanceSchema,
        z
          .any()
          .meta({
            description:
              'The relative importance of the field in the search. Larger numbers provide more of a boost than smaller numbers.',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the time period that the boost applies to. For example, to make the boost apply to documents with the field value within the last month, you would use "2628000s". Once the field value is beyond the specified range, the effect of the boost drops off. The higher the importance, the faster the effect drops off. If you don\'t specify a value, the default is 3 months. The value of the field is a numeric string followed by the character "s", for example "86400s" for one day, or "604800s" for one week. </p> <p>Only applies to <code>DATE</code> fields.</p>',
          }),
      )
      .exactOptional(),
    RankOrder: z
      .intersection(
        OrderSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines how values should be interpreted.</p> <p>When the <code>RankOrder</code> field is <code>ASCENDING</code>, higher numbers are better. For example, a document with a rating score of 10 is higher ranking than a document with a rating score of 1.</p> <p>When the <code>RankOrder</code> field is <code>DESCENDING</code>, lower numbers are better. For example, in a task tracking application, a priority 1 task is more important than a priority 5 task.</p> <p>Only applies to <code>LONG</code> and <code>DOUBLE</code> fields.</p>',
          }),
      )
      .exactOptional(),
    ValueImportanceMap: z
      .intersection(
        ValueImportanceMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of values that should be given a different boost when they appear in the result list. For example, if you are boosting a field called "department," query terms that match the department field are boosted in the result. However, you can add entries from the department field to boost documents with those values higher. </p> <p>For example, you can add entries to the map with names of departments. If you add "HR",5 and "Legal",3 those departments are given special attention when they appear in the metadata of a document. When those terms appear they are given the specified importance instead of the regular importance for the boost.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
  })

export type Relevance = z.infer<typeof RelevanceSchema>

export const SearchSchema = z
  .object({
    Facetable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the field can be used to create search facets, a count of results for each value in the field. The default is <code>false</code> .',
          }),
      )
      .exactOptional(),
    Searchable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the field is used in the search. If the <code>Searchable</code> field is <code>true</code>, you can use relevance tuning to manually tune how Amazon Kendra weights the field in the search. The default is <code>true</code> for string fields and <code>false</code> for number and date fields.',
          }),
      )
      .exactOptional(),
    Displayable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the field is returned in the query response. The default is <code>true</code>.',
          }),
      )
      .exactOptional(),
    Sortable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the field can be used to sort the results of a query. If you specify sorting on a field that does not have <code>Sortable</code> set to <code>true</code>, Amazon Kendra returns an exception. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about how a custom index field is used during a search.',
  })

export type Search = z.infer<typeof SearchSchema>

export const DocumentMetadataConfigurationSchema = z
  .object({
    Name: z.intersection(
      DocumentMetadataConfigurationNameSchema,
      z.any().meta({ description: 'The name of the index field.' }),
    ),
    Type: z.intersection(
      DocumentAttributeValueTypeSchema,
      z.any().meta({ description: 'The data type of the index field. ' }),
    ),
    Relevance: z
      .intersection(
        RelevanceSchema,
        z
          .any()
          .meta({
            description:
              'Provides tuning parameters to determine how the field affects the search results.',
          }),
      )
      .exactOptional(),
    Search: z
      .intersection(
        SearchSchema,
        z
          .any()
          .meta({
            description: 'Provides information about how the field is used during a search.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the properties, such as relevance tuning and searchability, of an index field.',
  })

export type DocumentMetadataConfiguration = z.infer<typeof DocumentMetadataConfigurationSchema>

export const DocumentMetadataConfigurationListSchema = z
  .array(DocumentMetadataConfigurationSchema)
  .min(0)
  .max(500)

export type DocumentMetadataConfigurationList = z.infer<
  typeof DocumentMetadataConfigurationListSchema
>

export const IndexedQuestionAnswersCountSchema = z.int().min(0)

export type IndexedQuestionAnswersCount = z.infer<typeof IndexedQuestionAnswersCountSchema>

export const FaqStatisticsSchema = z
  .object({
    IndexedQuestionAnswersCount: z.intersection(
      IndexedQuestionAnswersCountSchema,
      z
        .any()
        .meta({
          description: 'The total number of FAQ questions and answers contained in the index.',
        }),
    ),
  })
  .meta({
    description:
      'Provides statistical information about the FAQ questions and answers contained in an index.',
  })

export type FaqStatistics = z.infer<typeof FaqStatisticsSchema>

export const IndexedTextDocumentsCountSchema = z.int().min(0)

export type IndexedTextDocumentsCount = z.infer<typeof IndexedTextDocumentsCountSchema>

export const IndexedTextBytesSchema = z.int().min(0)

export type IndexedTextBytes = z.infer<typeof IndexedTextBytesSchema>

export const TextDocumentStatisticsSchema = z
  .object({
    IndexedTextDocumentsCount: z.intersection(
      IndexedTextDocumentsCountSchema,
      z.any().meta({ description: 'The number of text documents indexed.' }),
    ),
    IndexedTextBytes: z.intersection(
      IndexedTextBytesSchema,
      z.any().meta({ description: 'The total size, in bytes, of the indexed documents.' }),
    ),
  })
  .meta({ description: 'Provides information about text documents indexed in an index.' })

export type TextDocumentStatistics = z.infer<typeof TextDocumentStatisticsSchema>

export const IndexStatisticsSchema = z
  .object({
    FaqStatistics: z.intersection(
      FaqStatisticsSchema,
      z.any().meta({ description: 'The number of question and answer topics in the index.' }),
    ),
    TextDocumentStatistics: z.intersection(
      TextDocumentStatisticsSchema,
      z.any().meta({ description: 'The number of text documents indexed.' }),
    ),
  })
  .meta({
    description:
      'Provides information about the number of documents and the number of questions and answers in an index.',
  })

export type IndexStatistics = z.infer<typeof IndexStatisticsSchema>

export const StorageCapacityUnitSchema = z.int().min(0)

export type StorageCapacityUnit = z.infer<typeof StorageCapacityUnitSchema>

export const QueryCapacityUnitSchema = z.int().min(0)

export type QueryCapacityUnit = z.infer<typeof QueryCapacityUnitSchema>

export const CapacityUnitsConfigurationSchema = z
  .object({
    StorageCapacityUnits: z.intersection(
      StorageCapacityUnitSchema,
      z
        .any()
        .meta({
          description:
            'The amount of extra storage capacity for an index. A single capacity unit provides 30 GB of storage space or 100,000 documents, whichever is reached first. You can add up to 100 extra capacity units.',
        }),
    ),
    QueryCapacityUnits: z.intersection(
      QueryCapacityUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of extra query capacity for an index and <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_GetQuerySuggestions.html">GetQuerySuggestions</a> capacity.</p> <p>A single extra capacity unit for an index provides 0.1 queries per second or approximately 8,000 queries per day. You can add up to 100 extra capacity units.</p> <p> <code>GetQuerySuggestions</code> capacity is five times the provisioned query capacity for an index, or the base capacity of 2.5 calls per second, whichever is higher. For example, the base capacity for an index is 0.1 queries per second, and <code>GetQuerySuggestions</code> capacity has a base of 2.5 calls per second. If you add another 0.1 queries per second to total 0.2 queries per second for an index, the <code>GetQuerySuggestions</code> capacity is 2.5 calls per second (higher than five times 0.2 queries per second).</p>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies additional capacity units configured for your Enterprise Edition index. You can add and remove capacity units to fit your usage requirements.',
  })

export type CapacityUnitsConfiguration = z.infer<typeof CapacityUnitsConfigurationSchema>

export const DescribeIndexResponseSchema = z.object({
  Name: z
    .intersection(IndexNameSchema, z.any().meta({ description: 'The name of the index.' }))
    .exactOptional(),
  Id: z
    .intersection(IndexIdSchema, z.any().meta({ description: 'The identifier of the index.' }))
    .exactOptional(),
  Edition: z
    .intersection(
      IndexEditionSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Kendra edition used for the index. You decide the edition when you create the index.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that gives Amazon Kendra permission to write to your Amazon Cloudwatch logs.',
        }),
    )
    .exactOptional(),
  ServerSideEncryptionConfiguration: z
    .intersection(
      ServerSideEncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the KMScustomer master key (CMK) that is used to encrypt your data. Amazon Kendra doesn't support asymmetric CMKs.",
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      IndexStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the index. When the value is <code>ACTIVE</code>, the index is ready for use. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the index.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the index was created.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix when the index was last updated.' }),
    )
    .exactOptional(),
  DocumentMetadataConfigurations: z
    .intersection(
      DocumentMetadataConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for document metadata or fields. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
        }),
    )
    .exactOptional(),
  IndexStatistics: z
    .intersection(
      IndexStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Provides information about the number of FAQ questions and answers and the number of text documents indexed.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field contains a message that explains why.',
        }),
    )
    .exactOptional(),
  CapacityUnits: z
    .intersection(
      CapacityUnitsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'For Enterprise Edition indexes, you can choose to use additional capacity to meet the needs of your application. This contains the capacity units used for the index. A query or document storage capacity of zero indicates that the index is using the default capacity. For more information on the default capacity for an index and adjusting this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/adjusting-capacity.html">Adjusting capacity</a>.',
        }),
    )
    .exactOptional(),
  UserTokenConfigurations: z
    .intersection(
      UserTokenConfigurationListSchema,
      z.any().meta({ description: 'The user token configuration for the Amazon Kendra index.' }),
    )
    .exactOptional(),
  UserContextPolicy: z
    .intersection(
      UserContextPolicySchema,
      z.any().meta({ description: 'The user context policy for the Amazon Kendra index.' }),
    )
    .exactOptional(),
  UserGroupResolutionConfiguration: z
    .intersection(
      UserGroupResolutionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Whether you have enabled the configuration for fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source.',
        }),
    )
    .exactOptional(),
})

export type DescribeIndexResponse = z.infer<typeof DescribeIndexResponseSchema>

export const DescribeIndexRequestSchema = z.object({
  Id: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index you want to get information on.' }),
  ),
})

export type DescribeIndexRequest = z.infer<typeof DescribeIndexRequestSchema>

export const PrincipalMappingStatusSchema = z.enum([
  'FAILED',
  'SUCCEEDED',
  'PROCESSING',
  'DELETING',
  'DELETED',
])

export type PrincipalMappingStatus = z.infer<typeof PrincipalMappingStatusSchema>

export const FailureReasonSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(2048)

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const GroupOrderingIdSummarySchema = z
  .object({
    Status: z
      .intersection(
        PrincipalMappingStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current processing status of actions for mapping users to their groups. The status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix timestamp when an action was last updated. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          }),
      )
      .exactOptional(),
    ReceivedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix timestamp when an action was received by Amazon Kendra. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          }),
      )
      .exactOptional(),
    OrderingId: z
      .intersection(
        PrincipalOrderingIdSchema,
        z
          .any()
          .meta({
            description:
              'The order in which actions should complete processing. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason an action could not be processed. An action can be a <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
  })

export type GroupOrderingIdSummary = z.infer<typeof GroupOrderingIdSummarySchema>

export const GroupOrderingIdSummariesSchema = z.array(GroupOrderingIdSummarySchema).max(10)

export type GroupOrderingIdSummaries = z.infer<typeof GroupOrderingIdSummariesSchema>

export const DescribePrincipalMappingResponseSchema = z.object({
  IndexId: z
    .intersection(
      IndexIdSchema,
      z
        .any()
        .meta({
          description:
            'Shows the identifier of the index to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            'Shows the identifier of the data source to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
    )
    .exactOptional(),
  GroupId: z
    .intersection(
      GroupIdSchema,
      z
        .any()
        .meta({
          description:
            'Shows the identifier of the group to see information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
    )
    .exactOptional(),
  GroupOrderingIdSummaries: z
    .intersection(
      GroupOrderingIdSummariesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Shows the following information on the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups:</p> <ul> <li> <p>Status—the status can be either <code>PROCESSING</code>, <code>SUCCEEDED</code>, <code>DELETING</code>, <code>DELETED</code>, or <code>FAILED</code>.</p> </li> <li> <p>Last updated—the last date-time an action was updated.</p> </li> <li> <p>Received—the last date-time an action was received or submitted.</p> </li> <li> <p>Ordering ID—the latest action that should process and apply after other actions.</p> </li> <li> <p>Failure reason—the reason an action could not be processed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribePrincipalMappingResponse = z.infer<
  typeof DescribePrincipalMappingResponseSchema
>

export const DescribePrincipalMappingRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
      }),
  ),
  DataSourceId: z
    .intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the data source to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
        }),
    )
    .exactOptional(),
  GroupId: z.intersection(
    GroupIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the group required to check the processing of <code>PUT</code> and <code>DELETE</code> actions for mapping users to their groups.',
      }),
  ),
})

export type DescribePrincipalMappingRequest = z.infer<typeof DescribePrincipalMappingRequestSchema>

export const QuerySuggestionsBlockListStatusSchema = z.enum([
  'ACTIVE',
  'CREATING',
  'DELETING',
  'UPDATING',
  'ACTIVE_BUT_UPDATE_FAILED',
  'FAILED',
])

export type QuerySuggestionsBlockListStatus = z.infer<typeof QuerySuggestionsBlockListStatusSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DescribeQuerySuggestionsBlockListResponseSchema = z.object({
  IndexId: z
    .intersection(
      IndexIdSchema,
      z.any().meta({ description: 'The identifier of the index for the block list.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      QuerySuggestionsBlockListIdSchema,
      z.any().meta({ description: 'The identifier of the block list.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      QuerySuggestionsBlockListNameSchema,
      z.any().meta({ description: 'The name of the block list.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the block list.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      QuerySuggestionsBlockListStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the block list. When the value is <code>ACTIVE</code>, the block list is ready for use.',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'The error message containing details if there are issues processing the block list.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when a block list for query suggestions was created.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix timestamp when a block list for query suggestions was last updated.',
        }),
    )
    .exactOptional(),
  SourceS3Path: z
    .intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            '<p>Shows the current S3 path to your block list text file in your S3 bucket.</p> <p>Each block word or phrase should be on a separate line in a text file.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        }),
    )
    .exactOptional(),
  ItemCount: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The current number of valid, non-empty words or phrases in the block list text file.',
        }),
    )
    .exactOptional(),
  FileSizeBytes: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The current size of the block list text file in S3.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IAM (Identity and Access Management) role used by Amazon Kendra to access the block list text file in S3.</p> <p>The role needs S3 read permissions to your file in S3 and needs to give STS (Security Token Service) assume role permissions to Amazon Kendra.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeQuerySuggestionsBlockListResponse = z.infer<
  typeof DescribeQuerySuggestionsBlockListResponseSchema
>

export const DescribeQuerySuggestionsBlockListRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the block list.' }),
  ),
  Id: z.intersection(
    QuerySuggestionsBlockListIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the block list you want to get information on.' }),
  ),
})

export type DescribeQuerySuggestionsBlockListRequest = z.infer<
  typeof DescribeQuerySuggestionsBlockListRequestSchema
>

export const ModeSchema = z.enum(['ENABLED', 'LEARN_ONLY'])

export type Mode = z.infer<typeof ModeSchema>

export const QuerySuggestionsStatusSchema = z.enum(['ACTIVE', 'UPDATING'])

export type QuerySuggestionsStatus = z.infer<typeof QuerySuggestionsStatusSchema>

export const ObjectBooleanSchema = z.boolean()

export type ObjectBoolean = z.infer<typeof ObjectBooleanSchema>

export const MinimumNumberOfQueryingUsersSchema = z.int().min(1).max(10000)

export type MinimumNumberOfQueryingUsers = z.infer<typeof MinimumNumberOfQueryingUsersSchema>

export const MinimumQueryCountSchema = z.int().min(1).max(10000)

export type MinimumQueryCount = z.infer<typeof MinimumQueryCountSchema>

export const DescribeQuerySuggestionsConfigResponseSchema = z.object({
  Mode: z
    .intersection(
      ModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether query suggestions are currently in <code>ENABLED</code> mode or <code>LEARN_ONLY</code> mode.</p> <p>By default, Amazon Kendra enables query suggestions.<code>LEARN_ONLY</code> turns off query suggestions for your users. You can change the mode using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateQuerySuggestionsConfig.html">UpdateQuerySuggestionsConfig</a> API.</p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      QuerySuggestionsStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether the status of query suggestions settings is currently <code>ACTIVE</code> or <code>UPDATING</code>.</p> <p>Active means the current settings apply and Updating means your changed settings are in the process of applying.</p>',
        }),
    )
    .exactOptional(),
  QueryLogLookBackWindowInDays: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'How recent your queries are in your query log time window (in days).',
        }),
    )
    .exactOptional(),
  IncludeQueriesWithoutUserInformation: z
    .intersection(
      ObjectBooleanSchema,
      z
        .any()
        .meta({
          description:
            ' <code>TRUE</code> to use all queries, otherwise use only queries that include user information to generate the query suggestions.',
        }),
    )
    .exactOptional(),
  MinimumNumberOfQueryingUsers: z
    .intersection(
      MinimumNumberOfQueryingUsersSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.',
        }),
    )
    .exactOptional(),
  MinimumQueryCount: z
    .intersection(
      MinimumQueryCountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of times a query must be searched in order for the query to be eligible to suggest to your users.',
        }),
    )
    .exactOptional(),
  LastSuggestionsBuildTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The Unix timestamp when query suggestions for an index was last updated.',
        }),
    )
    .exactOptional(),
  LastClearTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Unix timestamp when query suggestions for an index was last cleared.</p> <p>After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. Amazon Kendra only considers re-occurences of a query from the time you cleared suggestions. </p>',
        }),
    )
    .exactOptional(),
  TotalSuggestionsCount: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current total count of query suggestions for an index.</p> <p>This count can change when you update your query suggestions settings, if you filter out certain queries from suggestions using a block list, and as the query log accumulates more queries for Amazon Kendra to learn from.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeQuerySuggestionsConfigResponse = z.infer<
  typeof DescribeQuerySuggestionsConfigResponseSchema
>

export const DescribeQuerySuggestionsConfigRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index with query suggestions that you want to get information on.',
      }),
  ),
})

export type DescribeQuerySuggestionsConfigRequest = z.infer<
  typeof DescribeQuerySuggestionsConfigRequestSchema
>

export const ThesaurusStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'UPDATING',
  'ACTIVE_BUT_UPDATE_FAILED',
  'FAILED',
])

export type ThesaurusStatus = z.infer<typeof ThesaurusStatusSchema>

export const DescribeThesaurusResponseSchema = z.object({
  Id: z
    .intersection(
      ThesaurusIdSchema,
      z.any().meta({ description: 'The identifier of the thesaurus.' }),
    )
    .exactOptional(),
  IndexId: z
    .intersection(
      IndexIdSchema,
      z.any().meta({ description: 'The identifier of the index for the thesaurus.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(ThesaurusNameSchema, z.any().meta({ description: 'The thesaurus name.' }))
    .exactOptional(),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The thesaurus description.' }))
    .exactOptional(),
  Status: z
    .intersection(
      ThesaurusStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the thesaurus. When the value is <code>ACTIVE</code>, queries are able to use the thesaurus. If the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. </p> <p>If the status is <code>ACTIVE_BUT_UPDATE_FAILED</code>, it means that Amazon Kendra could not ingest the new thesaurus file. The old thesaurus file is still active. </p>',
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'When the <code>Status</code> field value is <code>FAILED</code>, the <code>ErrorMessage</code> field provides more information. ',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the thesaurus was created.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the thesaurus was last updated.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>. ',
        }),
    )
    .exactOptional(),
  SourceS3Path: S3PathSchema.exactOptional(),
  FileSizeBytes: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The size of the thesaurus file in bytes.' }),
    )
    .exactOptional(),
  TermCount: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of unique terms in the thesaurus file. For example, the synonyms <code>a,b,c</code> and <code>a=&gt;d</code>, the term count would be 4. ',
        }),
    )
    .exactOptional(),
  SynonymRuleCount: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The number of synonym rules in the thesaurus file.' }),
    )
    .exactOptional(),
})

export type DescribeThesaurusResponse = z.infer<typeof DescribeThesaurusResponseSchema>

export const DescribeThesaurusRequestSchema = z.object({
  Id: z.intersection(
    ThesaurusIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the thesaurus you want to get information on.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the thesaurus.' }),
  ),
})

export type DescribeThesaurusRequest = z.infer<typeof DescribeThesaurusRequestSchema>

export const DisassociateEntitiesFromExperienceResponseSchema = z.object({
  FailedEntityList: z
    .intersection(
      FailedEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
})

export type DisassociateEntitiesFromExperienceResponse = z.infer<
  typeof DisassociateEntitiesFromExperienceResponseSchema
>

export const DisassociateEntityListSchema = z.array(EntityConfigurationSchema).min(1).max(40)

export type DisassociateEntityList = z.infer<typeof DisassociateEntityListSchema>

export const DisassociateEntitiesFromExperienceRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  EntityList: z.intersection(
    DisassociateEntityListSchema,
    z
      .any()
      .meta({ description: 'Lists users or groups in your IAM Identity Center identity source.' }),
  ),
})

export type DisassociateEntitiesFromExperienceRequest = z.infer<
  typeof DisassociateEntitiesFromExperienceRequestSchema
>

export const DisassociatePersonasFromEntitiesResponseSchema = z.object({
  FailedEntityList: z
    .intersection(
      FailedEntityListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the users or groups in your IAM Identity Center identity source that failed to properly remove access to your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
})

export type DisassociatePersonasFromEntitiesResponse = z.infer<
  typeof DisassociatePersonasFromEntitiesResponseSchema
>

export const EntityIdsListSchema = z.array(EntityIdSchema).min(1).max(25)

export type EntityIdsList = z.infer<typeof EntityIdsListSchema>

export const DisassociatePersonasFromEntitiesRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  EntityIds: z.intersection(
    EntityIdsListSchema,
    z
      .any()
      .meta({
        description:
          'The identifiers of users or groups in your IAM Identity Center identity source. For example, user IDs could be user emails.',
      }),
  ),
})

export type DisassociatePersonasFromEntitiesRequest = z.infer<
  typeof DisassociatePersonasFromEntitiesRequestSchema
>

export const QuerySuggestionsIdSchema = z.string().min(1).max(36)

export type QuerySuggestionsId = z.infer<typeof QuerySuggestionsIdSchema>

export const ResultIdSchema = z.string().min(1).max(73)

export type ResultId = z.infer<typeof ResultIdSchema>

export const SuggestionHighlightSchema = z
  .object({
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based location in the response string where the highlight starts.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The zero-based location in the response string where the highlight ends.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The text highlights for a single query suggestion.' })

export type SuggestionHighlight = z.infer<typeof SuggestionHighlightSchema>

export const SuggestionHighlightListSchema = z.array(SuggestionHighlightSchema)

export type SuggestionHighlightList = z.infer<typeof SuggestionHighlightListSchema>

export const SuggestionTextWithHighlightsSchema = z
  .object({
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The query suggestion text to display to the user.' }),
      )
      .exactOptional(),
    Highlights: z
      .intersection(
        SuggestionHighlightListSchema,
        z
          .any()
          .meta({
            description:
              'The beginning and end of the query suggestion text that should be highlighted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides text and information about where to highlight the query suggestion text.',
  })

export type SuggestionTextWithHighlights = z.infer<typeof SuggestionTextWithHighlightsSchema>

export const SuggestionValueSchema = z
  .object({
    Text: z
      .intersection(
        SuggestionTextWithHighlightsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>SuggestionTextWithHighlights</code> structure that contains the query suggestion text and highlights.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The <code>SuggestionTextWithHighlights</code> structure information.' })

export type SuggestionValue = z.infer<typeof SuggestionValueSchema>

export const SuggestionSchema = z
  .object({
    Id: z
      .intersection(
        ResultIdSchema,
        z
          .any()
          .meta({
            description: 'The UUID (universally unique identifier) of a single query suggestion.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        SuggestionValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value for the UUID (universally unique identifier) of a single query suggestion.</p> <p>The value is the text string of a suggestion.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single query suggestion.' })

export type Suggestion = z.infer<typeof SuggestionSchema>

export const SuggestionListSchema = z.array(SuggestionSchema)

export type SuggestionList = z.infer<typeof SuggestionListSchema>

export const GetQuerySuggestionsResponseSchema = z.object({
  QuerySuggestionsId: z
    .intersection(
      QuerySuggestionsIdSchema,
      z.any().meta({ description: 'The identifier for a list of query suggestions for an index.' }),
    )
    .exactOptional(),
  Suggestions: z
    .intersection(
      SuggestionListSchema,
      z.any().meta({ description: 'A list of query suggestions for an index.' }),
    )
    .exactOptional(),
})

export type GetQuerySuggestionsResponse = z.infer<typeof GetQuerySuggestionsResponseSchema>

export const SuggestionQueryTextSchema = z.string().regex(/^\P{C}*$/u)

export type SuggestionQueryText = z.infer<typeof SuggestionQueryTextSchema>

export const GetQuerySuggestionsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index you want to get query suggestions from.' }),
  ),
  QueryText: z.intersection(
    SuggestionQueryTextSchema,
    z
      .any()
      .meta({
        description:
          "<p>The text of a user's query to generate query suggestions.</p> <p>A query is suggested if the query prefix matches what a user starts to type as their query.</p> <p>Amazon Kendra does not show any suggestions if a user types fewer than two characters or more than 60 characters. A query must also have at least one search result and contain at least one word of more than four characters.</p>",
      }),
  ),
  MaxSuggestionsCount: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of query suggestions you want to show to your users.',
        }),
    )
    .exactOptional(),
})

export type GetQuerySuggestionsRequest = z.infer<typeof GetQuerySuggestionsRequestSchema>

export const TimeRangeSchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp for the beginning of the time range.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp for the end of the time range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a range of time.' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const SnapshotsDataHeaderFieldsSchema = z.array(StringSchema)

export type SnapshotsDataHeaderFields = z.infer<typeof SnapshotsDataHeaderFieldsSchema>

export const SnapshotsDataRecordSchema = z.array(StringSchema)

export type SnapshotsDataRecord = z.infer<typeof SnapshotsDataRecordSchema>

export const SnapshotsDataRecordsSchema = z.array(SnapshotsDataRecordSchema)

export type SnapshotsDataRecords = z.infer<typeof SnapshotsDataRecordsSchema>

export const NextTokenSchema = z.string().min(1).max(800)

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetSnapshotsResponseSchema = z.object({
  SnapShotTimeFilter: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'The Unix timestamp for the beginning and end of the time window for the search metrics data.',
        }),
    )
    .exactOptional(),
  SnapshotsDataHeader: z
    .intersection(
      SnapshotsDataHeaderFieldsSchema,
      z.any().meta({ description: 'The column headers for the search metrics data.' }),
    )
    .exactOptional(),
  SnapshotsData: z
    .intersection(
      SnapshotsDataRecordsSchema,
      z
        .any()
        .meta({
          description:
            'The search metrics data. The data returned depends on the metric type you requested.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of search metrics data.',
        }),
    )
    .exactOptional(),
})

export type GetSnapshotsResponse = z.infer<typeof GetSnapshotsResponseSchema>

export const IntervalSchema = z.enum([
  'THIS_MONTH',
  'THIS_WEEK',
  'ONE_WEEK_AGO',
  'TWO_WEEKS_AGO',
  'ONE_MONTH_AGO',
  'TWO_MONTHS_AGO',
])

export type Interval = z.infer<typeof IntervalSchema>

export const MetricTypeSchema = z.enum([
  'QUERIES_BY_COUNT',
  'QUERIES_BY_ZERO_CLICK_RATE',
  'QUERIES_BY_ZERO_RESULT_RATE',
  'DOCS_BY_CLICK_COUNT',
  'AGG_QUERY_DOC_METRICS',
  'TREND_QUERY_DOC_METRICS',
])

export type MetricType = z.infer<typeof MetricTypeSchema>

export const GetSnapshotsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index to get search metrics data.' }),
  ),
  Interval: z.intersection(
    IntervalSchema,
    z
      .any()
      .meta({
        description:
          '<p>The time interval or time window to get search metrics data. The time interval uses the time zone of your index. You can view data in the following time windows:</p> <ul> <li> <p> <code>THIS_WEEK</code>: The current week, starting on the Sunday and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_WEEK_AGO</code>: The previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>TWO_WEEKS_AGO</code>: The week before the previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>THIS_MONTH</code>: The current month, starting on the first day of the month and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_MONTH_AGO</code>: The previous month, starting on the first day of the month and ending on the last day of the month.</p> </li> <li> <p> <code>TWO_MONTHS_AGO</code>: The month before the previous month, starting on the first day of the month and ending on last day of the month.</p> </li> </ul>',
      }),
  ),
  MetricType: z.intersection(
    MetricTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric you want to retrieve. You can specify only one metric per call.</p> <p>For more information about the metrics you can view, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/search-analytics.html">Gaining insights with search analytics</a>.</p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of search metrics data.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of returned data for the metric.' }),
    )
    .exactOptional(),
})

export type GetSnapshotsRequest = z.infer<typeof GetSnapshotsRequestSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const AccessControlConfigurationSummarySchema = z
  .object({
    Id: z.intersection(
      AccessControlConfigurationIdSchema,
      z.any().meta({ description: 'The identifier of the access control configuration.' }),
    ),
  })
  .meta({
    description:
      'Summary information on an access control configuration that you created for your documents in an index.',
  })

export type AccessControlConfigurationSummary = z.infer<
  typeof AccessControlConfigurationSummarySchema
>

export const AccessControlConfigurationSummaryListSchema = z.array(
  AccessControlConfigurationSummarySchema,
)

export type AccessControlConfigurationSummaryList = z.infer<
  typeof AccessControlConfigurationSummaryListSchema
>

export const ListAccessControlConfigurationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in the subsequent request to retrieve the next set of access control configurations.',
        }),
    )
    .exactOptional(),
  AccessControlConfigurations: z.intersection(
    AccessControlConfigurationSummaryListSchema,
    z.any().meta({ description: 'The details of your access control configurations.' }),
  ),
})

export type ListAccessControlConfigurationsResponse = z.infer<
  typeof ListAccessControlConfigurationsResponseSchema
>

export const MaxResultsIntegerForListAccessControlConfigurationsRequestSchema = z
  .int()
  .min(1)
  .max(100)

export type MaxResultsIntegerForListAccessControlConfigurationsRequest = z.infer<
  typeof MaxResultsIntegerForListAccessControlConfigurationsRequestSchema
>

export const ListAccessControlConfigurationsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index for the access control configuration.' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "If the previous response was incomplete (because there's more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of access control configurations.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListAccessControlConfigurationsRequestSchema,
      z
        .any()
        .meta({ description: 'The maximum number of access control configurations to return.' }),
    )
    .exactOptional(),
})

export type ListAccessControlConfigurationsRequest = z.infer<
  typeof ListAccessControlConfigurationsRequestSchema
>

export const DataSourceSyncJobStatusSchema = z.enum([
  'FAILED',
  'SUCCEEDED',
  'SYNCING',
  'INCOMPLETE',
  'STOPPING',
  'ABORTED',
  'SYNCING_INDEXING',
])

export type DataSourceSyncJobStatus = z.infer<typeof DataSourceSyncJobStatusSchema>

export const MetricValueSchema = z.string().regex(/(([1-9][0-9]*)|0)/)

export type MetricValue = z.infer<typeof MetricValueSchema>

export const DataSourceSyncJobMetricsSchema = z
  .object({
    DocumentsAdded: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents added from the data source up to now in the data source sync.',
          }),
      )
      .exactOptional(),
    DocumentsModified: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents modified in the data source up to now in the data source sync run.',
          }),
      )
      .exactOptional(),
    DocumentsDeleted: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents deleted from the data source up to now in the data source sync run.',
          }),
      )
      .exactOptional(),
    DocumentsFailed: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that failed to sync from the data source up to now in the data source sync run.',
          }),
      )
      .exactOptional(),
    DocumentsScanned: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The current number of documents crawled by the current sync job in the data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
  })

export type DataSourceSyncJobMetrics = z.infer<typeof DataSourceSyncJobMetricsSchema>

export const DataSourceSyncJobSchema = z
  .object({
    ExecutionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A identifier for the synchronization job.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the synchronization job started.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the synchronization job completed.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DataSourceSyncJobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The execution status of the synchronization job. When the <code>Status</code> field is set to <code>SUCCEEDED</code>, the synchronization job is done. If the status code is set to <code>FAILED</code>, the <code>ErrorCode</code> and <code>ErrorMessage</code> fields give you the reason for the failure.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>Status</code> field is set to <code>ERROR</code>, the <code>ErrorMessage</code> field contains a description of the error that caused the synchronization to fail.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>Status</code> field is set to <code>FAILED</code>, the <code>ErrorCode</code> field indicates the reason the synchronization failed.',
          }),
      )
      .exactOptional(),
    DataSourceErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the reason that the synchronization failed is due to an error with the underlying data source, this field contains a code that identifies the error.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        DataSourceSyncJobMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Maps a batch delete document request to a specific data source sync job. This is optional and should only be supplied when documents are deleted by a data source connector.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a data source synchronization job.' })

export type DataSourceSyncJob = z.infer<typeof DataSourceSyncJobSchema>

export const DataSourceSyncJobHistoryListSchema = z.array(DataSourceSyncJobSchema)

export type DataSourceSyncJobHistoryList = z.infer<typeof DataSourceSyncJobHistoryListSchema>

export const ListDataSourceSyncJobsResponseSchema = z.object({
  History: z
    .intersection(
      DataSourceSyncJobHistoryListSchema,
      z
        .any()
        .meta({ description: 'A history of synchronization jobs for the data source connector.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of jobs.',
        }),
    )
    .exactOptional(),
})

export type ListDataSourceSyncJobsResponse = z.infer<typeof ListDataSourceSyncJobsResponseSchema>

export const MaxResultsIntegerForListDataSourceSyncJobsRequestSchema = z.int().min(1).max(10)

export type MaxResultsIntegerForListDataSourceSyncJobsRequest = z.infer<
  typeof MaxResultsIntegerForListDataSourceSyncJobsRequestSchema
>

export const ListDataSourceSyncJobsRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z.any().meta({ description: 'The identifier of the data source connector.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of jobs.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListDataSourceSyncJobsRequestSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of synchronization jobs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
        }),
    )
    .exactOptional(),
  StartTimeFilter: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'When specified, the synchronization jobs returned in the list are limited to jobs between the specified dates.',
        }),
    )
    .exactOptional(),
  StatusFilter: z
    .intersection(
      DataSourceSyncJobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Only returns synchronization jobs with the <code>Status</code> field equal to the specified status.',
        }),
    )
    .exactOptional(),
})

export type ListDataSourceSyncJobsRequest = z.infer<typeof ListDataSourceSyncJobsRequestSchema>

export const DataSourceSummarySchema = z
  .object({
    Name: z
      .intersection(
        DataSourceNameSchema,
        z.any().meta({ description: 'The name of the data source.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        DataSourceIdSchema,
        z.any().meta({ description: 'The identifier for the data source.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DataSourceTypeSchema,
        z.any().meta({ description: 'The type of the data source.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The Unix timestamp when the data source connector was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the data source connector was last updated.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DataSourceStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the data source. When the status is <code>ACTIVE</code> the data source is ready to use.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for a language. This shows a supported language for all documents in the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a Amazon Kendra data source.' })

export type DataSourceSummary = z.infer<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = z.array(DataSourceSummarySchema)

export type DataSourceSummaryList = z.infer<typeof DataSourceSummaryListSchema>

export const ListDataSourcesResponseSchema = z.object({
  SummaryItems: z
    .intersection(
      DataSourceSummaryListSchema,
      z
        .any()
        .meta({
          description: 'An array of summary information for one or more data source connector.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of data source connectors.',
        }),
    )
    .exactOptional(),
})

export type ListDataSourcesResponse = z.infer<typeof ListDataSourcesResponseSchema>

export const MaxResultsIntegerForListDataSourcesRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListDataSourcesRequest = z.infer<
  typeof MaxResultsIntegerForListDataSourcesRequestSchema
>

export const ListDataSourcesRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the index used with one or more data source connectors.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of data source connectors. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListDataSourcesRequestSchema,
      z.any().meta({ description: 'The maximum number of data source connectors to return.' }),
    )
    .exactOptional(),
})

export type ListDataSourcesRequest = z.infer<typeof ListDataSourcesRequestSchema>

export const PersonasSummarySchema = z
  .object({
    EntityId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
          }),
      )
      .exactOptional(),
    Persona: z
      .intersection(
        PersonaSchema,
        z
          .any()
          .meta({
            description:
              'The persona that defines the specific permissions of the user or group in your IAM Identity Center identity source. The available personas or access roles are <code>Owner</code> and <code>Viewer</code>. For more information on these personas, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html#access-search-experience">Providing access to your search page</a>.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The Unix timestamp when the summary information was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the summary information was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information for users or groups in your IAM Identity Center identity source. This applies to users and groups with specific permissions that define their level of access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  })

export type PersonasSummary = z.infer<typeof PersonasSummarySchema>

export const PersonasSummaryListSchema = z.array(PersonasSummarySchema)

export type PersonasSummaryList = z.infer<typeof PersonasSummaryListSchema>

export const ListEntityPersonasResponseSchema = z.object({
  SummaryItems: z
    .intersection(
      PersonasSummaryListSchema,
      z
        .any()
        .meta({ description: 'An array of summary information for one or more users or groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
        }),
    )
    .exactOptional(),
})

export type ListEntityPersonasResponse = z.infer<typeof ListEntityPersonasResponseSchema>

export const MaxResultsIntegerForListEntityPersonasRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListEntityPersonasRequest = z.infer<
  typeof MaxResultsIntegerForListEntityPersonasRequestSchema
>

export const ListEntityPersonasRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListEntityPersonasRequestSchema,
      z.any().meta({ description: 'The maximum number of returned users or groups.' }),
    )
    .exactOptional(),
})

export type ListEntityPersonasRequest = z.infer<typeof ListEntityPersonasRequestSchema>

export const NameTypeSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .min(1)
  .max(100)

export type NameType = z.infer<typeof NameTypeSchema>

export const EntityDisplayDataSchema = z
  .object({
    UserName: z
      .intersection(NameTypeSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    GroupName: z
      .intersection(NameTypeSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    IdentifiedUserName: z
      .intersection(NameTypeSchema, z.any().meta({ description: 'The user name of the user.' }))
      .exactOptional(),
    FirstName: z
      .intersection(NameTypeSchema, z.any().meta({ description: 'The first name of the user.' }))
      .exactOptional(),
    LastName: z
      .intersection(NameTypeSchema, z.any().meta({ description: 'The last name of the user.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the user entity.' })

export type EntityDisplayData = z.infer<typeof EntityDisplayDataSchema>

export const ExperienceEntitiesSummarySchema = z
  .object({
    EntityId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a user or group in your IAM Identity Center identity source. For example, a user ID could be an email.',
          }),
      )
      .exactOptional(),
    EntityType: z
      .intersection(
        EntityTypeSchema,
        z.any().meta({ description: 'Shows the type as <code>User</code> or <code>Group</code>.' }),
      )
      .exactOptional(),
    DisplayData: z
      .intersection(
        EntityDisplayDataSchema,
        z.any().meta({ description: 'Information about the user entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information for users or groups in your IAM Identity Center identity source with granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  })

export type ExperienceEntitiesSummary = z.infer<typeof ExperienceEntitiesSummarySchema>

export const ExperienceEntitiesSummaryListSchema = z.array(ExperienceEntitiesSummarySchema)

export type ExperienceEntitiesSummaryList = z.infer<typeof ExperienceEntitiesSummaryListSchema>

export const ListExperienceEntitiesResponseSchema = z.object({
  SummaryItems: z
    .intersection(
      ExperienceEntitiesSummaryListSchema,
      z
        .any()
        .meta({ description: 'An array of summary information for one or more users or groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of users or groups.',
        }),
    )
    .exactOptional(),
})

export type ListExperienceEntitiesResponse = z.infer<typeof ListExperienceEntitiesResponseSchema>

export const ListExperienceEntitiesRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of users or groups.',
        }),
    )
    .exactOptional(),
})

export type ListExperienceEntitiesRequest = z.infer<typeof ListExperienceEntitiesRequestSchema>

export const ExperiencesSummarySchema = z
  .object({
    Name: z
      .intersection(
        ExperienceNameSchema,
        z.any().meta({ description: 'The name of your Amazon Kendra experience.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ExperienceIdSchema,
        z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when your Amazon Kendra experience was created.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ExperienceStatusSchema,
        z.any().meta({ description: 'The processing status of your Amazon Kendra experience.' }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        ExperienceEndpointsSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by Amazon Web Services.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information for your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
  })

export type ExperiencesSummary = z.infer<typeof ExperiencesSummarySchema>

export const ExperiencesSummaryListSchema = z.array(ExperiencesSummarySchema)

export type ExperiencesSummaryList = z.infer<typeof ExperiencesSummaryListSchema>

export const ListExperiencesResponseSchema = z.object({
  SummaryItems: z
    .intersection(
      ExperiencesSummaryListSchema,
      z
        .any()
        .meta({
          description: 'An array of summary information for one or more Amazon Kendra experiences.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token, which you can use in a later request to retrieve the next set of Amazon Kendra experiences.',
        }),
    )
    .exactOptional(),
})

export type ListExperiencesResponse = z.infer<typeof ListExperiencesResponseSchema>

export const MaxResultsIntegerForListExperiencesRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListExperiencesRequest = z.infer<
  typeof MaxResultsIntegerForListExperiencesRequestSchema
>

export const ListExperiencesRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of Amazon Kendra experiences.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListExperiencesRequestSchema,
      z.any().meta({ description: 'The maximum number of returned Amazon Kendra experiences.' }),
    )
    .exactOptional(),
})

export type ListExperiencesRequest = z.infer<typeof ListExperiencesRequestSchema>

export const FaqSummarySchema = z
  .object({
    Id: z
      .intersection(FaqIdSchema, z.any().meta({ description: 'The identifier of the FAQ.' }))
      .exactOptional(),
    Name: z
      .intersection(
        FaqNameSchema,
        z
          .any()
          .meta({
            description: 'The name that you assigned the FAQ when you created or updated the FAQ.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FaqStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the FAQ. When the status is <code>ACTIVE</code> the FAQ is ready for use.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the FAQ was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the FAQ was last updated.' }),
      )
      .exactOptional(),
    FileFormat: z
      .intersection(
        FaqFileFormatSchema,
        z.any().meta({ description: 'The file type used to create the FAQ. ' }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for a language. This shows a supported language for the FAQ document as part of the summary information for FAQs. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information for frequently asked questions and answers included in an index.',
  })

export type FaqSummary = z.infer<typeof FaqSummarySchema>

export const FaqSummaryItemsSchema = z.array(FaqSummarySchema)

export type FaqSummaryItems = z.infer<typeof FaqSummaryItemsSchema>

export const ListFaqsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of FAQs.',
        }),
    )
    .exactOptional(),
  FaqSummaryItems: z
    .intersection(
      FaqSummaryItemsSchema,
      z
        .any()
        .meta({ description: 'information about the FAQs associated with the specified index.' }),
    )
    .exactOptional(),
})

export type ListFaqsResponse = z.infer<typeof ListFaqsResponseSchema>

export const MaxResultsIntegerForListFaqsRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListFaqsRequest = z.infer<
  typeof MaxResultsIntegerForListFaqsRequestSchema
>

export const ListFaqsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The index that contains the FAQ lists.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of FAQs.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListFaqsRequestSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of FAQs to return in the response. If there are fewer results in the list, this response contains only the actual results.',
        }),
    )
    .exactOptional(),
})

export type ListFaqsRequest = z.infer<typeof ListFaqsRequestSchema>

export const FeaturedResultsSetSummarySchema = z
  .object({
    FeaturedResultsSetId: z
      .intersection(
        FeaturedResultsSetIdSchema,
        z.any().meta({ description: 'The identifier of the set of featured results.' }),
      )
      .exactOptional(),
    FeaturedResultsSetName: z
      .intersection(
        FeaturedResultsSetNameSchema,
        z.any().meta({ description: 'The name for the set of featured results.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeaturedResultsSetStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the set of featured results. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code> using the <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UpdateFeaturedResultsSet.html">UpdateFeaturedResultsSet</a> API. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the set of featured results was last updated.',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp when the set of featured results was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Summary information for a set of featured results. Featured results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
  })

export type FeaturedResultsSetSummary = z.infer<typeof FeaturedResultsSetSummarySchema>

export const FeaturedResultsSetSummaryItemsSchema = z.array(FeaturedResultsSetSummarySchema)

export type FeaturedResultsSetSummaryItems = z.infer<typeof FeaturedResultsSetSummaryItemsSchema>

export const ListFeaturedResultsSetsResponseSchema = z.object({
  FeaturedResultsSetSummaryItems: z
    .intersection(
      FeaturedResultsSetSummaryItemsSchema,
      z
        .any()
        .meta({
          description: 'An array of summary information for one or more featured results sets.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns a pagination token in the response.',
        }),
    )
    .exactOptional(),
})

export type ListFeaturedResultsSetsResponse = z.infer<typeof ListFeaturedResultsSetsResponseSchema>

export const MaxResultsIntegerForListFeaturedResultsSetsRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListFeaturedResultsSetsRequest = z.infer<
  typeof MaxResultsIntegerForListFeaturedResultsSetsRequestSchema
>

export const ListFeaturedResultsSetsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index used for featuring results.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of featured results sets.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListFeaturedResultsSetsRequestSchema,
      z.any().meta({ description: 'The maximum number of featured results sets to return.' }),
    )
    .exactOptional(),
})

export type ListFeaturedResultsSetsRequest = z.infer<typeof ListFeaturedResultsSetsRequestSchema>

export const GroupSummarySchema = z
  .object({
    GroupId: z
      .intersection(
        GroupIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the group you want group summary information on.',
          }),
      )
      .exactOptional(),
    OrderingId: z
      .intersection(
        PrincipalOrderingIdSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for groups.' })

export type GroupSummary = z.infer<typeof GroupSummarySchema>

export const ListOfGroupSummariesSchema = z.array(GroupSummarySchema)

export type ListOfGroupSummaries = z.infer<typeof ListOfGroupSummariesSchema>

export const ListGroupsOlderThanOrderingIdResponseSchema = z.object({
  GroupsSummaries: z
    .intersection(
      ListOfGroupSummariesSchema,
      z
        .any()
        .meta({
          description:
            ' Summary information for list of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
    )
    .exactOptional(),
})

export type ListGroupsOlderThanOrderingIdResponse = z.infer<
  typeof ListGroupsOlderThanOrderingIdResponseSchema
>

export const MaxResultsIntegerForListPrincipalsRequestSchema = z.int().min(1).max(10)

export type MaxResultsIntegerForListPrincipalsRequest = z.infer<
  typeof MaxResultsIntegerForListPrincipalsRequestSchema
>

export const ListGroupsOlderThanOrderingIdRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
      }),
  ),
  DataSourceId: z
    .intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
        }),
    )
    .exactOptional(),
  OrderingId: z.intersection(
    PrincipalOrderingIdSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListPrincipalsRequestSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of returned groups that are mapped to users before a given ordering or timestamp identifier. ',
        }),
    )
    .exactOptional(),
})

export type ListGroupsOlderThanOrderingIdRequest = z.infer<
  typeof ListGroupsOlderThanOrderingIdRequestSchema
>

export const IndexConfigurationSummarySchema = z
  .object({
    Name: z
      .intersection(IndexNameSchema, z.any().meta({ description: 'The name of the index.' }))
      .exactOptional(),
    Id: z
      .intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description:
              'A identifier for the index. Use this to identify the index when you are using APIs such as <code>Query</code>, <code>DescribeIndex</code>, <code>UpdateIndex</code>, and <code>DeleteIndex</code>.',
          }),
      )
      .exactOptional(),
    Edition: z
      .intersection(
        IndexEditionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the index is a Enterprise Edition index or a Developer Edition index. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the index was created.' }),
    ),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the index was last updated.' }),
    ),
    Status: z.intersection(
      IndexStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the index. When the status is <code>ACTIVE</code>, the index is ready to search.',
        }),
    ),
  })
  .meta({ description: 'Summary information on the configuration of an index.' })

export type IndexConfigurationSummary = z.infer<typeof IndexConfigurationSummarySchema>

export const IndexConfigurationSummaryListSchema = z.array(IndexConfigurationSummarySchema)

export type IndexConfigurationSummaryList = z.infer<typeof IndexConfigurationSummaryListSchema>

export const ListIndicesResponseSchema = z.object({
  IndexConfigurationSummaryItems: z
    .intersection(
      IndexConfigurationSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of summary information on the configuration of one or more indexes.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of indexes.',
        }),
    )
    .exactOptional(),
})

export type ListIndicesResponse = z.infer<typeof ListIndicesResponseSchema>

export const MaxResultsIntegerForListIndicesRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListIndicesRequest = z.infer<
  typeof MaxResultsIntegerForListIndicesRequestSchema
>

export const ListIndicesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of indexes. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListIndicesRequestSchema,
      z.any().meta({ description: 'The maximum number of indices to return.' }),
    )
    .exactOptional(),
})

export type ListIndicesRequest = z.infer<typeof ListIndicesRequestSchema>

export const QuerySuggestionsBlockListSummarySchema = z
  .object({
    Id: z
      .intersection(
        QuerySuggestionsBlockListIdSchema,
        z.any().meta({ description: 'The identifier of a block list.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        QuerySuggestionsBlockListNameSchema,
        z.any().meta({ description: 'The name of the block list.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        QuerySuggestionsBlockListStatusSchema,
        z.any().meta({ description: 'The status of the block list.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the block list was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the block list was last updated.' }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of items in the block list file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Summary information on a query suggestions block list.</p> <p>This includes information on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
  })

export type QuerySuggestionsBlockListSummary = z.infer<
  typeof QuerySuggestionsBlockListSummarySchema
>

export const QuerySuggestionsBlockListSummaryItemsSchema = z.array(
  QuerySuggestionsBlockListSummarySchema,
)

export type QuerySuggestionsBlockListSummaryItems = z.infer<
  typeof QuerySuggestionsBlockListSummaryItemsSchema
>

export const ListQuerySuggestionsBlockListsResponseSchema = z.object({
  BlockListSummaryItems: z
    .intersection(
      QuerySuggestionsBlockListSummaryItemsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Summary items for a block list.</p> <p>This includes summary items on the block list ID, block list name, when the block list was created, when the block list was last updated, and the count of block words/phrases in the block list.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of block lists.',
        }),
    )
    .exactOptional(),
})

export type ListQuerySuggestionsBlockListsResponse = z.infer<
  typeof ListQuerySuggestionsBlockListsResponseSchema
>

export const MaxResultsIntegerForListQuerySuggestionsBlockListsSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListQuerySuggestionsBlockLists = z.infer<
  typeof MaxResultsIntegerForListQuerySuggestionsBlockListsSchema
>

export const ListQuerySuggestionsBlockListsRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of block lists (<code>BlockListSummaryItems</code>).',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListQuerySuggestionsBlockListsSchema,
      z.any().meta({ description: 'The maximum number of block lists to return.' }),
    )
    .exactOptional(),
})

export type ListQuerySuggestionsBlockListsRequest = z.infer<
  typeof ListQuerySuggestionsBlockListsRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'A list of tags associated with the index, FAQ, or data source.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to get a list of tags for.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const ThesaurusSummarySchema = z
  .object({
    Id: z
      .intersection(
        ThesaurusIdSchema,
        z.any().meta({ description: 'The identifier of the thesaurus.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ThesaurusNameSchema,
        z.any().meta({ description: 'The name of the thesaurus.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ThesaurusStatusSchema,
        z.any().meta({ description: 'The status of the thesaurus.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the thesaurus was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp when the thesaurus was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An array of summary information for a thesaurus or multiple thesauri.' })

export type ThesaurusSummary = z.infer<typeof ThesaurusSummarySchema>

export const ThesaurusSummaryItemsSchema = z.array(ThesaurusSummarySchema)

export type ThesaurusSummaryItems = z.infer<typeof ThesaurusSummaryItemsSchema>

export const ListThesauriResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Kendra returns this token that you can use in the subsequent request to retrieve the next set of thesauri. ',
        }),
    )
    .exactOptional(),
  ThesaurusSummaryItems: z
    .intersection(
      ThesaurusSummaryItemsSchema,
      z
        .any()
        .meta({
          description: 'An array of summary information for a thesaurus or multiple thesauri.',
        }),
    )
    .exactOptional(),
})

export type ListThesauriResponse = z.infer<typeof ListThesauriResponseSchema>

export const MaxResultsIntegerForListThesauriRequestSchema = z.int().min(1).max(100)

export type MaxResultsIntegerForListThesauriRequest = z.infer<
  typeof MaxResultsIntegerForListThesauriRequestSchema
>

export const ListThesauriRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index with one or more thesauri.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra returns a pagination token in the response. You can use this pagination token to retrieve the next set of thesauri (<code>ThesaurusSummaryItems</code>). ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerForListThesauriRequestSchema,
      z.any().meta({ description: 'The maximum number of thesauri to return.' }),
    )
    .exactOptional(),
})

export type ListThesauriRequest = z.infer<typeof ListThesauriRequestSchema>

export const MemberGroupSchema = z
  .object({
    GroupId: z.intersection(
      GroupIdSchema,
      z.any().meta({ description: 'The identifier of the sub group you want to map to a group.' }),
    ),
    DataSourceId: z
      .intersection(
        DataSourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the data source for the sub group you want to map to a group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sub groups that belong to a group.' })

export type MemberGroup = z.infer<typeof MemberGroupSchema>

export const MemberGroupsSchema = z.array(MemberGroupSchema).min(1).max(1000)

export type MemberGroups = z.infer<typeof MemberGroupsSchema>

export const UserIdSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(1024)

export type UserId = z.infer<typeof UserIdSchema>

export const MemberUserSchema = z
  .object({
    UserId: z.intersection(
      UserIdSchema,
      z.any().meta({ description: 'The identifier of the user you want to map to a group.' }),
    ),
  })
  .meta({ description: 'The users that belong to a group.' })

export type MemberUser = z.infer<typeof MemberUserSchema>

export const MemberUsersSchema = z.array(MemberUserSchema).min(1).max(1000)

export type MemberUsers = z.infer<typeof MemberUsersSchema>

export const GroupMembersSchema = z
  .object({
    MemberGroups: z
      .intersection(
        MemberGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A list of sub groups that belong to a group. For example, the sub groups "Research", "Engineering", and "Sales and Marketing" all belong to the group "Company".',
          }),
      )
      .exactOptional(),
    MemberUsers: z
      .intersection(
        MemberUsersSchema,
        z
          .any()
          .meta({
            description:
              'A list of users that belong to a group. For example, a list of interns all belong to the "Interns" group.',
          }),
      )
      .exactOptional(),
    S3PathforGroupMembers: z
      .intersection(
        S3PathSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p> <p>You can download this <a href="https://docs.aws.amazon.com/kendra/latest/dg/samples/group_members.zip">example S3 file</a> that uses the correct format for listing group members. Note, <code>dataSourceId</code> is optional. The value of <code>type</code> for a group is always <code>GROUP</code> and for a user it is always <code>USER</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of users or sub groups that belong to a group. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
  })

export type GroupMembers = z.infer<typeof GroupMembersSchema>

export const PutPrincipalMappingRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index you want to map users to their groups.' }),
  ),
  DataSourceId: z
    .intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the data source you want to map users to their groups.</p> <p>This is useful if a group is tied to multiple data sources, but you only want the group to access documents of a certain data source. For example, the groups "Research", "Engineering", and "Sales and Marketing" are all tied to the company\'s documents stored in the data sources Confluence and Salesforce. However, "Sales and Marketing" team only needs access to customer-related documents stored in Salesforce.</p>',
        }),
    )
    .exactOptional(),
  GroupId: z.intersection(
    GroupIdSchema,
    z.any().meta({ description: 'The identifier of the group you want to map its users to.' }),
  ),
  GroupMembers: z.intersection(
    GroupMembersSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list that contains your users or sub groups that belong the same group.</p> <p>For example, the group "Company" includes the user "CEO" and the sub groups "Research", "Engineering", and "Sales and Marketing".</p> <p>If you have more than 1000 users and/or sub groups for a single group, you need to provide the path to the S3 file that lists your users and sub groups for a group. Your sub groups can contain more than 1000 users, but the list of sub groups that belong to a group (and/or users) must be no more than 1000.</p>',
      }),
  ),
  OrderingId: z
    .intersection(
      PrincipalOrderingIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The timestamp identifier you specify to ensure Amazon Kendra does not override the latest <code>PUT</code> action with previous actions. The highest number ID, which is the ordering ID, is the latest action you want to process and apply on top of other actions with lower number IDs. This prevents previous actions with lower number IDs from possibly overriding the latest action.</p> <p>The ordering ID can be the Unix time of the last update you made to a group members list. You would then provide this list when calling <code>PutPrincipalMapping</code>. This ensures your <code>PUT</code> action for that updated group with the latest members list doesn't get overwritten by earlier <code>PUT</code> actions for the same group which are yet to be processed.</p> <p>The default ordering ID is the current Unix time in milliseconds that the action was received by Amazon Kendra.</p>",
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of a role that has access to the S3 file that contains your list of users or sub groups that belong to a group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html#iam-roles-ds">IAM roles for Amazon Kendra</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type PutPrincipalMappingRequest = z.infer<typeof PutPrincipalMappingRequestSchema>

export const QueryIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9-]*/)
  .min(1)
  .max(36)

export type QueryId = z.infer<typeof QueryIdSchema>

export const QueryResultTypeSchema = z.enum(['DOCUMENT', 'QUESTION_ANSWER', 'ANSWER'])

export type QueryResultType = z.infer<typeof QueryResultTypeSchema>

export const QueryResultFormatSchema = z.enum(['TABLE', 'TEXT'])

export type QueryResultFormat = z.infer<typeof QueryResultFormatSchema>

export const AdditionalResultAttributeValueTypeSchema = z.literal('TEXT_WITH_HIGHLIGHTS_VALUE')

export type AdditionalResultAttributeValueType = z.infer<
  typeof AdditionalResultAttributeValueTypeSchema
>

export const HighlightTypeSchema = z.enum(['STANDARD', 'THESAURUS_SYNONYM'])

export type HighlightType = z.infer<typeof HighlightTypeSchema>

export const HighlightSchema = z
  .object({
    BeginOffset: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The zero-based location in the response string where the highlight starts.',
        }),
    ),
    EndOffset: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The zero-based location in the response string where the highlight ends.',
        }),
    ),
    TopAnswer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the response is the best response. True if this is the best response; otherwise, false.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(HighlightTypeSchema, z.any().meta({ description: 'The highlight type. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that you can use to highlight a search result so that your users can quickly identify terms in the response.',
  })

export type Highlight = z.infer<typeof HighlightSchema>

export const HighlightListSchema = z.array(HighlightSchema)

export type HighlightList = z.infer<typeof HighlightListSchema>

export const TextWithHighlightsSchema = z
  .object({
    Text: z
      .intersection(StringSchema, z.any().meta({ description: 'The text to display to the user.' }))
      .exactOptional(),
    Highlights: z
      .intersection(
        HighlightListSchema,
        z
          .any()
          .meta({ description: 'The beginning and end of the text that should be highlighted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides text and information about where to highlight the text.' })

export type TextWithHighlights = z.infer<typeof TextWithHighlightsSchema>

export const AdditionalResultAttributeValueSchema = z
  .object({
    TextWithHighlightsValue: z
      .intersection(
        TextWithHighlightsSchema,
        z
          .any()
          .meta({
            description:
              'The text associated with the attribute and information about the highlight to apply to the text.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An attribute returned with a document from a search.' })

export type AdditionalResultAttributeValue = z.infer<typeof AdditionalResultAttributeValueSchema>

export const AdditionalResultAttributeSchema = z
  .object({
    Key: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The key that identifies the attribute.' }),
    ),
    ValueType: z.intersection(
      AdditionalResultAttributeValueTypeSchema,
      z.any().meta({ description: 'The data type of the <code>Value</code> property.' }),
    ),
    Value: z.intersection(
      AdditionalResultAttributeValueSchema,
      z.any().meta({ description: 'An object that contains the attribute value.' }),
    ),
  })
  .meta({ description: 'An attribute returned from an index query.' })

export type AdditionalResultAttribute = z.infer<typeof AdditionalResultAttributeSchema>

export const AdditionalResultAttributeListSchema = z.array(AdditionalResultAttributeSchema)

export type AdditionalResultAttributeList = z.infer<typeof AdditionalResultAttributeListSchema>

export const ScoreConfidenceSchema = z
  .enum(['VERY_HIGH', 'HIGH', 'MEDIUM', 'LOW', 'NOT_AVAILABLE'])
  .meta({ description: 'Enumeration for query score confidence.' })

export type ScoreConfidence = z.infer<typeof ScoreConfidenceSchema>

export const ScoreAttributesSchema = z
  .object({
    ScoreConfidence: z
      .intersection(
        ScoreConfidenceSchema,
        z
          .any()
          .meta({ description: 'A relative ranking for how well the response matches the query.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a relative ranking that indicates how confident Amazon Kendra is that the response matches the query.',
  })

export type ScoreAttributes = z.infer<typeof ScoreAttributesSchema>

export const FeedbackTokenSchema = z
  .string()
  .regex(/^\P{C}*.\P{C}*$/u)
  .min(1)
  .max(2048)

export type FeedbackToken = z.infer<typeof FeedbackTokenSchema>

export const TableCellSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The actual value or content within a table cell. A table cell could contain a date value of a year, or a string value of text, for example.',
          }),
      )
      .exactOptional(),
    TopAnswer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> if the response of the table cell is the top answer. This is the cell value or content with the highest confidence score or is the most relevant to the query.',
          }),
      )
      .exactOptional(),
    Highlighted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> means that the table cell has a high enough confidence and is relevant to the query, so the value or content should be highlighted.',
          }),
      )
      .exactOptional(),
    Header: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>TRUE</code> means that the table cell should be treated as a header.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a table cell in a table excerpt.' })

export type TableCell = z.infer<typeof TableCellSchema>

export const TableCellListSchema = z.array(TableCellSchema)

export type TableCellList = z.infer<typeof TableCellListSchema>

export const TableRowSchema = z
  .object({
    Cells: z
      .intersection(
        TableCellListSchema,
        z.any().meta({ description: 'A list of table cells in a row.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a row in a table excerpt.' })

export type TableRow = z.infer<typeof TableRowSchema>

export const TableRowListSchema = z.array(TableRowSchema)

export type TableRowList = z.infer<typeof TableRowListSchema>

export const TableExcerptSchema = z
  .object({
    Rows: z
      .intersection(
        TableRowListSchema,
        z.any().meta({ description: 'A list of rows in the table excerpt.' }),
      )
      .exactOptional(),
    TotalNumberOfRows: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'A count of the number of rows in the original table within the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An excerpt from a table within a document. The table excerpt displays up to five columns and three rows, depending on how many table cells are relevant to the query and how many columns are available in the original table. The top most relevant cell is displayed in the table excerpt, along with the next most relevant cells.',
  })

export type TableExcerpt = z.infer<typeof TableExcerptSchema>

export const QueryResultItemSchema = z
  .object({
    Id: z
      .intersection(
        ResultIdSchema,
        z.any().meta({ description: 'The identifier for the query result.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        QueryResultTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of document within the response. For example, a response could include a question-answer that's relevant to the query.",
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        QueryResultFormatSchema,
        z
          .any()
          .meta({
            description:
              "If the <code>Type</code> of document within the response is <code>ANSWER</code>, then it is either a <code>TABLE</code> answer or <code>TEXT</code> answer. If it's a table answer, a table excerpt is returned in <code>TableExcerpt</code>. If it's a text answer, a text excerpt is returned in <code>DocumentExcerpt</code>.",
          }),
      )
      .exactOptional(),
    AdditionalAttributes: z
      .intersection(
        AdditionalResultAttributeListSchema,
        z
          .any()
          .meta({
            description: 'One or more additional attributes associated with the query result.',
          }),
      )
      .exactOptional(),
    DocumentId: z
      .intersection(
        DocumentIdSchema,
        z.any().meta({ description: 'The identifier for the document.' }),
      )
      .exactOptional(),
    DocumentTitle: z
      .intersection(
        TextWithHighlightsSchema,
        z
          .any()
          .meta({
            description:
              'The title of the document. Contains the text of the title and information for highlighting the relevant terms in the title.',
          }),
      )
      .exactOptional(),
    DocumentExcerpt: z
      .intersection(
        TextWithHighlightsSchema,
        z
          .any()
          .meta({
            description:
              'An extract of the text in the document. Contains information about highlighting the relevant terms in the excerpt.',
          }),
      )
      .exactOptional(),
    DocumentURI: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The URI of the original location of the document.' }),
      )
      .exactOptional(),
    DocumentAttributes: z
      .intersection(
        DocumentAttributeListSchema,
        z
          .any()
          .meta({
            description:
              'An array of document attributes assigned to a document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
          }),
      )
      .exactOptional(),
    ScoreAttributes: z
      .intersection(
        ScoreAttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the confidence that Amazon Kendra has that a result matches the query that you provided. Each result is placed into a bin that indicates the confidence, <code>VERY_HIGH</code>, <code>HIGH</code>, <code>MEDIUM</code> and <code>LOW</code>. You can use the score to determine if a response meets the confidence needed for your application.</p> <p>The field is only set to <code>LOW</code> when the <code>Type</code> field is set to <code>DOCUMENT</code> and Amazon Kendra is not confident that the result matches the query.</p>',
          }),
      )
      .exactOptional(),
    FeedbackToken: z
      .intersection(
        FeedbackTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that identifies a particular result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback </a>.',
          }),
      )
      .exactOptional(),
    TableExcerpt: z
      .intersection(
        TableExcerptSchema,
        z.any().meta({ description: 'An excerpt from a table within a document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A single query result.</p> <p>A query result contains information about a document returned by the query. This includes the original location of the document, a list of attributes assigned to the document, and relevant text from the document that satisfies the query.</p>',
  })

export type QueryResultItem = z.infer<typeof QueryResultItemSchema>

export const QueryResultItemListSchema = z.array(QueryResultItemSchema)

export type QueryResultItemList = z.infer<typeof QueryResultItemListSchema>

type FacetResultListType = z.infer<typeof FacetResultSchema>[]

export const FacetResultListSchema: z.ZodType<FacetResultListType> = z.array(
  z.lazy(() => FacetResultSchema),
)

export type FacetResultList = z.infer<typeof FacetResultListSchema>

type FacetResultType = {
  DocumentAttributeKey?: z.infer<typeof DocumentAttributeKeySchema> & { [key: string]: unknown }
  DocumentAttributeValueType?: z.infer<typeof DocumentAttributeValueTypeSchema> & {
    [key: string]: unknown
  }
  DocumentAttributeValueCountPairs?: z.infer<typeof DocumentAttributeValueCountPairListSchema> & {
    [key: string]: unknown
  }
}

export const FacetResultSchema: z.ZodType<FacetResultType> = z
  .object({
    DocumentAttributeKey: z
      .intersection(
        DocumentAttributeKeySchema,
        z
          .any()
          .meta({
            description:
              'The key for the facet values. This is the same as the <code>DocumentAttributeKey</code> provided in the query.',
          }),
      )
      .exactOptional(),
    DocumentAttributeValueType: z
      .intersection(
        DocumentAttributeValueTypeSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the facet value. This is the same as the type defined for the index field when it was created.',
          }),
      )
      .exactOptional(),
    DocumentAttributeValueCountPairs: z
      .intersection(
        z.lazy(() => DocumentAttributeValueCountPairListSchema),
        z
          .any()
          .meta({
            description:
              'An array of key/value pairs, where the key is the value of the attribute and the count is the number of documents that share the key value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The facet values for the documents in the response.' })

export type FacetResult = z.infer<typeof FacetResultSchema>

type DocumentAttributeValueCountPairListType = z.infer<
  typeof DocumentAttributeValueCountPairSchema
>[]

export const DocumentAttributeValueCountPairListSchema: z.ZodType<DocumentAttributeValueCountPairListType> =
  z.array(z.lazy(() => DocumentAttributeValueCountPairSchema))

export type DocumentAttributeValueCountPairList = z.infer<
  typeof DocumentAttributeValueCountPairListSchema
>

type DocumentAttributeValueCountPairType = {
  DocumentAttributeValue?: z.infer<typeof DocumentAttributeValueSchema> & { [key: string]: unknown }
  Count?: z.infer<typeof IntegerSchema> & { [key: string]: unknown }
  FacetResults?: z.infer<typeof FacetResultListSchema> & { [key: string]: unknown }
}

export const DocumentAttributeValueCountPairSchema: z.ZodType<DocumentAttributeValueCountPairType> =
  z
    .object({
      DocumentAttributeValue: z
        .intersection(
          DocumentAttributeValueSchema,
          z.any().meta({ description: 'The value of the attribute. For example, "HR".' }),
        )
        .exactOptional(),
      Count: z
        .intersection(
          IntegerSchema,
          z
            .any()
            .meta({
              description:
                'The number of documents in the response that have the attribute value for the key.',
            }),
        )
        .exactOptional(),
      FacetResults: z
        .intersection(
          z.lazy(() => FacetResultListSchema),
          z
            .any()
            .meta({
              description:
                '<p>Contains the results of a document attribute that is a nested facet. A <code>FacetResult</code> contains the counts for each facet nested within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. The counts for documents that belong to "Frontend" and "Backend" within "Engineering" are returned for a query.</p> <p/> <p/>',
            }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Provides the count of documents that match a particular attribute when doing a faceted search.',
    })

export type DocumentAttributeValueCountPair = z.infer<typeof DocumentAttributeValueCountPairSchema>

export const WarningMessageSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(2048)

export type WarningMessage = z.infer<typeof WarningMessageSchema>

export const WarningCodeSchema = z.literal('QUERY_LANGUAGE_INVALID_SYNTAX')

export type WarningCode = z.infer<typeof WarningCodeSchema>

export const WarningSchema = z
  .object({
    Message: z
      .intersection(
        WarningMessageSchema,
        z.any().meta({ description: 'The message that explains the problem with the query.' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        WarningCodeSchema,
        z.any().meta({ description: 'The code used to show the type of warning for the query.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The warning code and message that explains a problem with a query.' })

export type Warning = z.infer<typeof WarningSchema>

export const WarningListSchema = z.array(WarningSchema).length(1)

export type WarningList = z.infer<typeof WarningListSchema>

export const SuggestedQueryTextSchema = z.string().min(1).max(1000)

export type SuggestedQueryText = z.infer<typeof SuggestedQueryTextSchema>

export const CorrectionSchema = z
  .object({
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based location in the response string or text where the corrected word starts.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based location in the response string or text where the corrected word ends.',
          }),
      )
      .exactOptional(),
    Term: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The string or text of a misspelled word in a query.' }),
      )
      .exactOptional(),
    CorrectedTerm: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The string or text of a corrected misspelled word in a query.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A corrected misspelled word in a query.' })

export type Correction = z.infer<typeof CorrectionSchema>

export const CorrectionListSchema = z.array(CorrectionSchema)

export type CorrectionList = z.infer<typeof CorrectionListSchema>

export const SpellCorrectedQuerySchema = z
  .object({
    SuggestedQueryText: z
      .intersection(
        SuggestedQueryTextSchema,
        z.any().meta({ description: 'The query with the suggested spell corrections.' }),
      )
      .exactOptional(),
    Corrections: z
      .intersection(
        CorrectionListSchema,
        z.any().meta({ description: 'The corrected misspelled word or words in a query.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A query with suggested spell corrections. ' })

export type SpellCorrectedQuery = z.infer<typeof SpellCorrectedQuerySchema>

export const SpellCorrectedQueryListSchema = z.array(SpellCorrectedQuerySchema)

export type SpellCorrectedQueryList = z.infer<typeof SpellCorrectedQueryListSchema>

export const FeaturedResultsItemSchema = z
  .object({
    Id: z
      .intersection(
        ResultIdSchema,
        z.any().meta({ description: 'The identifier of the featured result.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        QueryResultTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of document within the featured result response. For example, a response could include a question-answer type that's relevant to the query.",
          }),
      )
      .exactOptional(),
    AdditionalAttributes: z
      .intersection(
        AdditionalResultAttributeListSchema,
        z
          .any()
          .meta({
            description: 'One or more additional attributes associated with the featured result.',
          }),
      )
      .exactOptional(),
    DocumentId: z
      .intersection(
        DocumentIdSchema,
        z.any().meta({ description: 'The identifier of the featured document.' }),
      )
      .exactOptional(),
    DocumentTitle: TextWithHighlightsSchema.exactOptional(),
    DocumentExcerpt: TextWithHighlightsSchema.exactOptional(),
    DocumentURI: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The source URI location of the featured document.' }),
      )
      .exactOptional(),
    DocumentAttributes: z
      .intersection(
        DocumentAttributeListSchema,
        z
          .any()
          .meta({
            description:
              'An array of document attributes assigned to a featured document in the search results. For example, the document author (<code>_author</code>) or the source URI (<code>_source_uri</code>) of the document.',
          }),
      )
      .exactOptional(),
    FeedbackToken: z
      .intersection(
        FeedbackTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that identifies a particular featured result from a particular query. Use this token to provide click-through feedback for the result. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/submitting-feedback.html">Submitting feedback</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A single featured result item. A featured result is displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
  })

export type FeaturedResultsItem = z.infer<typeof FeaturedResultsItemSchema>

export const FeaturedResultsItemListSchema = z.array(FeaturedResultsItemSchema)

export type FeaturedResultsItemList = z.infer<typeof FeaturedResultsItemListSchema>

export const QueryResultSchema = z.object({
  QueryId: z
    .intersection(
      QueryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the search. You use <code>QueryId</code> to identify the search when using the feedback API.',
        }),
    )
    .exactOptional(),
  ResultItems: z
    .intersection(
      QueryResultItemListSchema,
      z.any().meta({ description: 'The results of the search.' }),
    )
    .exactOptional(),
  FacetResults: z
    .intersection(
      FacetResultListSchema,
      z
        .any()
        .meta({
          description:
            'Contains the facet results. A <code>FacetResult</code> contains the counts for each attribute key that was specified in the <code>Facets</code> input parameter.',
        }),
    )
    .exactOptional(),
  TotalNumberOfResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items found by the search; however, you can only retrieve up to 100 items. For example, if the search found 192 items, you can only retrieve the first 100 of the items.',
        }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      WarningListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of warning codes and their messages on problems with your query.</p> <p>Amazon Kendra currently only supports one type of warning, which is a warning on invalid syntax used in the query. For examples of invalid query syntax, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/searching-example.html#searching-index-query-syntax">Searching with advanced query syntax</a>.</p>',
        }),
    )
    .exactOptional(),
  SpellCorrectedQueries: z
    .intersection(
      SpellCorrectedQueryListSchema,
      z
        .any()
        .meta({
          description: 'A list of information related to suggested spell corrections for a query.',
        }),
    )
    .exactOptional(),
  FeaturedResultsItems: z
    .intersection(
      FeaturedResultsItemListSchema,
      z
        .any()
        .meta({
          description:
            "The list of featured result items. Featured results are displayed at the top of the search results page, placed above all other results for certain queries. If there's an exact match of a query, then certain documents are featured in the search results.",
        }),
    )
    .exactOptional(),
})

export type QueryResult = z.infer<typeof QueryResultSchema>

type AttributeFilterType = {
  AndAllFilters?: z.infer<typeof AttributeFilterListSchema> & { [key: string]: unknown }
  OrAllFilters?: z.infer<typeof AttributeFilterListSchema> & { [key: string]: unknown }
  NotFilter?: AttributeFilterType & { [key: string]: unknown }
  EqualsTo?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  ContainsAll?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  ContainsAny?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  GreaterThan?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  GreaterThanOrEquals?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  LessThan?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
  LessThanOrEquals?: z.infer<typeof DocumentAttributeSchema> & { [key: string]: unknown }
}

export const AttributeFilterSchema: z.ZodType<AttributeFilterType> = z
  .object({
    AndAllFilters: z
      .intersection(
        z.lazy(() => AttributeFilterListSchema),
        z
          .any()
          .meta({
            description: 'Performs a logical <code>AND</code> operation on all supplied filters.',
          }),
      )
      .exactOptional(),
    OrAllFilters: z
      .intersection(
        z.lazy(() => AttributeFilterListSchema),
        z
          .any()
          .meta({
            description: 'Performs a logical <code>OR</code> operation on all supplied filters.',
          }),
      )
      .exactOptional(),
    NotFilter: z
      .intersection(
        z.lazy(() => AttributeFilterSchema),
        z
          .any()
          .meta({
            description: 'Performs a logical <code>NOT</code> operation on all supplied filters.',
          }),
      )
      .exactOptional(),
    EqualsTo: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Performs an equals operation on two document attributes or metadata fields.',
          }),
      )
      .exactOptional(),
    ContainsAll: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Returns true when a document contains all of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
          }),
      )
      .exactOptional(),
    ContainsAny: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Returns true when a document contains any of the specified document attributes or metadata fields. This filter is only applicable to <code>StringListValue</code> metadata.',
          }),
      )
      .exactOptional(),
    GreaterThan: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Performs a greater than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
          }),
      )
      .exactOptional(),
    GreaterThanOrEquals: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Performs a greater or equals than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
          }),
      )
      .exactOptional(),
    LessThan: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Performs a less than operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
          }),
      )
      .exactOptional(),
    LessThanOrEquals: z
      .intersection(
        DocumentAttributeSchema,
        z
          .any()
          .meta({
            description:
              'Performs a less than or equals operation on two document attributes or metadata fields. Use with a document attribute of type <code>Date</code> or <code>Long</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides filtering the query results based on document attributes or metadata fields.</p> <p>When you use the <code>AndAllFilters</code> or <code>OrAllFilters</code>, filters you can use 2 layers under the first attribute filter. For example, you can use:</p> <p> <code>&lt;AndAllFilters&gt;</code> </p> <ol> <li> <p> <code> &lt;OrAllFilters&gt;</code> </p> </li> <li> <p> <code> &lt;EqualsTo&gt;</code> </p> </li> </ol> <p>If you use more than 2 layers, you receive a <code>ValidationException</code> exception with the message "<code>AttributeFilter</code> cannot have a depth of more than 2."</p> <p>If you use more than 10 attribute filters in a given list for <code>AndAllFilters</code> or <code>OrAllFilters</code>, you receive a <code>ValidationException</code> with the message "<code>AttributeFilter</code> cannot have a length of more than 10".</p>',
  })

export type AttributeFilter = z.infer<typeof AttributeFilterSchema>

type AttributeFilterListType = z.infer<typeof AttributeFilterSchema>[]

export const AttributeFilterListSchema: z.ZodType<AttributeFilterListType> = z.array(
  z.lazy(() => AttributeFilterSchema),
)

export type AttributeFilterList = z.infer<typeof AttributeFilterListSchema>

export const TopDocumentAttributeValueCountPairsSizeSchema = z.int().min(0).max(5000)

export type TopDocumentAttributeValueCountPairsSize = z.infer<
  typeof TopDocumentAttributeValueCountPairsSizeSchema
>

type FacetListType = z.infer<typeof FacetSchema>[]

export const FacetListSchema: z.ZodType<FacetListType> = z.array(z.lazy(() => FacetSchema))

export type FacetList = z.infer<typeof FacetListSchema>

type FacetType = {
  DocumentAttributeKey?: z.infer<typeof DocumentAttributeKeySchema> & { [key: string]: unknown }
  Facets?: z.infer<typeof FacetListSchema> & { [key: string]: unknown }
  MaxResults?: z.infer<typeof TopDocumentAttributeValueCountPairsSizeSchema> & {
    [key: string]: unknown
  }
}

export const FacetSchema: z.ZodType<FacetType> = z
  .object({
    DocumentAttributeKey: z
      .intersection(
        DocumentAttributeKeySchema,
        z.any().meta({ description: 'The unique key for the document attribute.' }),
      )
      .exactOptional(),
    Facets: z
      .intersection(
        z.lazy(() => FacetListSchema),
        z
          .any()
          .meta({
            description:
              '<p>An array of document attributes that are nested facets within a facet.</p> <p>For example, the document attribute or facet "Department" includes a value called "Engineering". In addition, the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents assigned to "Engineering". You can display nested facets in the search results so that documents can be searched not only by department but also by a sub department within a department. This helps your users further narrow their search.</p> <p>You can only have one nested facet within a facet. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        TopDocumentAttributeValueCountPairsSizeSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of facet values per facet. The default is 10. You can use this to limit the number of facet values to less than 10. If you want to increase the default, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a document attribute. You can use document attributes as facets.</p> <p>For example, the document attribute or facet "Department" includes the values "HR", "Engineering", and "Accounting". You can display these values in the search results so that documents can be searched by department.</p> <p>You can display up to 10 facet values per facet for a query. If you want to increase this limit, contact <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
  })

export type Facet = z.infer<typeof FacetSchema>

export const DocumentAttributeKeyListSchema = z.array(DocumentAttributeKeySchema).min(1).max(100)

export type DocumentAttributeKeyList = z.infer<typeof DocumentAttributeKeyListSchema>

export const DocumentRelevanceConfigurationSchema = z
  .object({
    Name: z.intersection(
      DocumentMetadataConfigurationNameSchema,
      z.any().meta({ description: 'The name of the index field.' }),
    ),
    Relevance: z.intersection(
      RelevanceSchema,
      z
        .any()
        .meta({
          description:
            'Provides information for tuning the relevance of a field in a search. When a query includes terms that match the field, the results are given a boost in the response based on these tuning parameters.',
        }),
    ),
  })
  .meta({ description: 'Overrides the document relevance properties of a custom index field.' })

export type DocumentRelevanceConfiguration = z.infer<typeof DocumentRelevanceConfigurationSchema>

export const DocumentRelevanceOverrideConfigurationListSchema = z
  .array(DocumentRelevanceConfigurationSchema)
  .min(0)
  .max(500)

export type DocumentRelevanceOverrideConfigurationList = z.infer<
  typeof DocumentRelevanceOverrideConfigurationListSchema
>

export const SortOrderSchema = z.enum(['DESC', 'ASC'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SortingConfigurationSchema = z
  .object({
    DocumentAttributeKey: z.intersection(
      DocumentAttributeKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the document attribute used to sort the response. You can use any field that has the <code>Sortable</code> flag set to true.</p> <p>You can also sort by any of the following built-in attributes:</p> <ul> <li> <p>_category</p> </li> <li> <p>_created_at</p> </li> <li> <p>_last_updated_at</p> </li> <li> <p>_version</p> </li> <li> <p>_view_count</p> </li> </ul>',
        }),
    ),
    SortOrder: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'The order that the results should be returned in. In case of ties, the relevance assigned to the result by Amazon Kendra is used as the tie-breaker.',
        }),
    ),
  })
  .meta({
    description:
      "<p>Specifies the document attribute to use to sort the response to a Amazon Kendra query. You can specify a single attribute for sorting. The attribute must have the <code>Sortable</code> flag set to <code>true</code>, otherwise Amazon Kendra returns an exception.</p> <p>You can sort attributes of the following types.</p> <ul> <li> <p>Date value</p> </li> <li> <p>Long value</p> </li> <li> <p>String value</p> </li> </ul> <p>You can't sort attributes of the following type.</p> <ul> <li> <p>String list value</p> </li> </ul>",
  })

export type SortingConfiguration = z.infer<typeof SortingConfigurationSchema>

export const TokenSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .min(1)
  .max(100000)

export type Token = z.infer<typeof TokenSchema>

export const GroupsSchema = z.array(PrincipalNameSchema).min(1).max(2048)

export type Groups = z.infer<typeof GroupsSchema>

export const DataSourceGroupSchema = z
  .object({
    GroupId: z.intersection(
      PrincipalNameSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the group you want to add to your list of groups. This is for filtering search results based on the groups' access to documents.",
        }),
    ),
    DataSourceId: z.intersection(
      DataSourceIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the data source group you want to add to your list of data source groups. This is for filtering search results based on the groups' access to documents in that data source.",
        }),
    ),
  })
  .meta({ description: 'Data source information for user context filtering.' })

export type DataSourceGroup = z.infer<typeof DataSourceGroupSchema>

export const DataSourceGroupsSchema = z.array(DataSourceGroupSchema).min(1).max(2048)

export type DataSourceGroups = z.infer<typeof DataSourceGroupsSchema>

export const UserContextSchema = z
  .object({
    Token: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'The user context token for filtering search results for a user. It must be a JWT or a JSON token.',
          }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        PrincipalNameSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the user you want to filter search results based on their access to documents.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        GroupsSchema,
        z
          .any()
          .meta({
            description:
              "The list of groups you want to filter search results based on the groups' access to documents.",
          }),
      )
      .exactOptional(),
    DataSourceGroups: z
      .intersection(
        DataSourceGroupsSchema,
        z
          .any()
          .meta({
            description:
              "The list of data source groups you want to filter search results based on groups' access to documents in that data source.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides information about the user context for an Amazon Kendra index.</p> <p>User context filtering is a kind of personalized search with the benefit of controlling access to documents. For example, not all teams that search the company portal for information should access top-secret company documents, nor are these documents relevant to all users. Only specific users or groups of teams given access to top-secret documents should see these documents in their search results.</p> <p>You provide one of the following:</p> <ul> <li> <p>User token</p> </li> <li> <p>User ID, the groups the user belongs to, and any data sources the groups can access.</p> </li> </ul> <p>If you provide both, an exception is thrown.</p>',
  })

export type UserContext = z.infer<typeof UserContextSchema>

export const VisitorIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(256)

export type VisitorId = z.infer<typeof VisitorIdSchema>

export const SpellCorrectionConfigurationSchema = z
  .object({
    IncludeQuerySpellCheckSuggestions: z.intersection(
      BooleanSchema,
      z.any().meta({ description: ' <code>TRUE</code> to suggest spell corrections for queries.' }),
    ),
  })
  .meta({
    description:
      '<p>Provides the configuration information for suggested query spell corrections.</p> <p>Suggested spell corrections are based on words that appear in your indexed documents and how closely a corrected word matches a misspelled word.</p> <p>This feature is designed with certain defaults or limits. For information on the current limits and how to request more support for some limits, see the <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-spell-check.html">Spell Checker documentation</a>.</p>',
  })

export type SpellCorrectionConfiguration = z.infer<typeof SpellCorrectionConfigurationSchema>

export const QueryRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the index to search. The identifier is returned in the response from the <code>CreateIndex</code> API.',
      }),
  ),
  QueryText: z
    .intersection(
      QueryTextSchema,
      z
        .any()
        .meta({
          description:
            'The input query text for the search. Amazon Kendra truncates queries at 30 token words, which excludes punctuation and stop words. Truncation still applies if you use Boolean or more advanced, complex queries. ',
        }),
    )
    .exactOptional(),
  AttributeFilter: z
    .intersection(
      AttributeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Enables filtered searches based on document attributes. You can only provide one attribute filter; however, the <code>AndAllFilters</code>, <code>NotFilter</code>, and <code>OrAllFilters</code> parameters contain a list of other filters.</p> <p>The <code>AttributeFilter</code> parameter enables you to create a set of filtering rules that a document must satisfy to be included in the query results.</p>',
        }),
    )
    .exactOptional(),
  Facets: z
    .intersection(
      FacetListSchema,
      z
        .any()
        .meta({
          description:
            'An array of documents attributes. Amazon Kendra returns a count for each attribute key specified. This helps your users narrow their search.',
        }),
    )
    .exactOptional(),
  RequestedDocumentAttributes: z
    .intersection(
      DocumentAttributeKeyListSchema,
      z
        .any()
        .meta({
          description:
            'An array of document attributes to include in the response. You can limit the response to include certain document attributes. By default all document attributes are included in the response.',
        }),
    )
    .exactOptional(),
  QueryResultTypeFilter: z
    .intersection(
      QueryResultTypeSchema,
      z
        .any()
        .meta({
          description:
            'Sets the type of query. Only results for the specified query type are returned.',
        }),
    )
    .exactOptional(),
  DocumentRelevanceOverrideConfigurations: z
    .intersection(
      DocumentRelevanceOverrideConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Overrides relevance tuning configurations of fields or attributes set at the index level.</p> <p>If you use this API to override the relevance tuning configured at the index level, but there is no relevance tuning configured at the index level, then Amazon Kendra does not apply any relevance tuning.</p> <p>If there is relevance tuning configured at the index level, but you do not use this API to override any relevance tuning in the index, then Amazon Kendra uses the relevance tuning that is configured at the index level.</p> <p>If there is relevance tuning configured for fields at the index level, but you use this API to override only some of these fields, then for the fields you did not override, the importance is set to 1.</p>',
        }),
    )
    .exactOptional(),
  PageNumber: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Query results are returned in pages the size of the <code>PageSize</code> parameter. By default, Amazon Kendra returns the first page of results. Use this parameter to get result pages after the first one.',
        }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Sets the number of results that are returned in each page of results. The default page size is 10. The maximum number of results returned is 100. If you ask for more than 100 results, only 100 are returned.',
        }),
    )
    .exactOptional(),
  SortingConfiguration: z
    .intersection(
      SortingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>Provides information that determines how the results of the query are sorted. You can set the field that Amazon Kendra should sort the results on, and specify whether the results should be sorted in ascending or descending order. In the case of ties in sorting the results, the results are sorted by relevance.</p> <p>If you don't provide sorting configuration, the results are sorted by the relevance that Amazon Kendra determines for the result.</p>",
        }),
    )
    .exactOptional(),
  UserContext: z
    .intersection(
      UserContextSchema,
      z.any().meta({ description: 'The user context token or user and group information.' }),
    )
    .exactOptional(),
  VisitorId: z
    .intersection(
      VisitorIdSchema,
      z
        .any()
        .meta({
          description:
            "Provides an identifier for a specific user. The <code>VisitorId</code> should be a unique identifier, such as a GUID. Don't use personally identifiable information, such as the user's email address, as the <code>VisitorId</code>.",
        }),
    )
    .exactOptional(),
  SpellCorrectionConfiguration: z
    .intersection(
      SpellCorrectionConfigurationSchema,
      z.any().meta({ description: 'Enables suggested spell corrections for queries.' }),
    )
    .exactOptional(),
})

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const StartDataSourceSyncJobResponseSchema = z.object({
  ExecutionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies a particular synchronization job.' }),
    )
    .exactOptional(),
})

export type StartDataSourceSyncJobResponse = z.infer<typeof StartDataSourceSyncJobResponseSchema>

export const StartDataSourceSyncJobRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z.any().meta({ description: 'The identifier of the data source connector to synchronize.' }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
})

export type StartDataSourceSyncJobRequest = z.infer<typeof StartDataSourceSyncJobRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const StopDataSourceSyncJobRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the data source connector for which to stop the synchronization jobs.',
      }),
  ),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
})

export type StopDataSourceSyncJobRequest = z.infer<typeof StopDataSourceSyncJobRequestSchema>

export const ClickFeedbackSchema = z
  .object({
    ResultId: z.intersection(
      ResultIdSchema,
      z.any().meta({ description: 'The identifier of the search result that was clicked.' }),
    ),
    ClickTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Unix timestamp when the result was clicked.' }),
    ),
  })
  .meta({
    description:
      'Gathers information about when a particular result was clicked by a user. Your application uses the <code>SubmitFeedback</code> API to provide click information.',
  })

export type ClickFeedback = z.infer<typeof ClickFeedbackSchema>

export const ClickFeedbackListSchema = z.array(ClickFeedbackSchema)

export type ClickFeedbackList = z.infer<typeof ClickFeedbackListSchema>

export const RelevanceTypeSchema = z.enum(['RELEVANT', 'NOT_RELEVANT'])

export type RelevanceType = z.infer<typeof RelevanceTypeSchema>

export const RelevanceFeedbackSchema = z
  .object({
    ResultId: z.intersection(
      ResultIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the search result that the user provided relevance feedback for.',
        }),
    ),
    RelevanceValue: z.intersection(
      RelevanceTypeSchema,
      z
        .any()
        .meta({ description: 'Whether the document was relevant or not relevant to the search.' }),
    ),
  })
  .meta({
    description:
      'Provides feedback on how relevant a document is to a search. Your application uses the <code>SubmitFeedback</code> API to provide relevance information.',
  })

export type RelevanceFeedback = z.infer<typeof RelevanceFeedbackSchema>

export const RelevanceFeedbackListSchema = z.array(RelevanceFeedbackSchema)

export type RelevanceFeedbackList = z.infer<typeof RelevanceFeedbackListSchema>

export const SubmitFeedbackRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index that was queried.' }),
  ),
  QueryId: z.intersection(
    QueryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the specific query for which you are submitting feedback. The query ID is returned in the response to the <code>Query</code> API.',
      }),
  ),
  ClickFeedbackItems: z
    .intersection(
      ClickFeedbackListSchema,
      z
        .any()
        .meta({
          description:
            'Tells Amazon Kendra that a particular search result link was chosen by the user. ',
        }),
    )
    .exactOptional(),
  RelevanceFeedbackItems: z
    .intersection(
      RelevanceFeedbackListSchema,
      z
        .any()
        .meta({
          description:
            'Provides Amazon Kendra with relevant or not relevant feedback for whether a particular item was relevant to the search.',
        }),
    )
    .exactOptional(),
})

export type SubmitFeedbackRequest = z.infer<typeof SubmitFeedbackRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the index, FAQ, or data source to tag.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag keys to add to the index, FAQ, or data source. If a tag already exists, the existing value is replaced with the new value.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the index, FAQ, or data source to remove the tag from.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag keys to remove from the index, FAQ, or data source. If a tag key does not exist on the resource, it is ignored.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccessControlConfigurationResponseSchema = z.object({})

export type UpdateAccessControlConfigurationResponse = z.infer<
  typeof UpdateAccessControlConfigurationResponseSchema
>

export const UpdateAccessControlConfigurationRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index for an access control configuration.' }),
  ),
  Id: z.intersection(
    AccessControlConfigurationIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the access control configuration you want to update.',
      }),
  ),
  Name: z
    .intersection(
      AccessControlConfigurationNameSchema,
      z.any().meta({ description: 'A new name for the access control configuration.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the access control configuration.' }),
    )
    .exactOptional(),
  AccessControlList: z
    .intersection(
      PrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'Information you want to update on principals (users and/or groups) and which documents they should have access to. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        }),
    )
    .exactOptional(),
  HierarchicalAccessControlList: z
    .intersection(
      HierarchicalPrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'The updated list of <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_Principal.html">principal</a> lists that define the hierarchy for which documents users should have access to.',
        }),
    )
    .exactOptional(),
})

export type UpdateAccessControlConfigurationRequest = z.infer<
  typeof UpdateAccessControlConfigurationRequestSchema
>

export const UpdateDataSourceRequestSchema = z.object({
  Id: z.intersection(
    DataSourceIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the data source connector you want to update.' }),
  ),
  Name: z
    .intersection(
      DataSourceNameSchema,
      z.any().meta({ description: 'A new name for the data source connector.' }),
    )
    .exactOptional(),
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the index used with the data source connector.' }),
  ),
  Configuration: z
    .intersection(
      DataSourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information you want to update for the data source connector.',
        }),
    )
    .exactOptional(),
  VpcConfiguration: z
    .intersection(
      DataSourceVpcConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for an Amazon Virtual Private Cloud to connect to your data source. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/vpc-configuration.html">Configuring a VPC</a>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the data source connector.' }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      ScanScheduleSchema,
      z
        .any()
        .meta({
          description: 'The sync schedule you want to update for the data source connector.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to access the data source and required resources. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for a language you want to update for the data source connector. This allows you to support a language for all documents when updating the data source. English is supported by default. For more information on supported languages, including their codes, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-adding-languages.html">Adding documents in languages other than English</a>.',
        }),
    )
    .exactOptional(),
  CustomDocumentEnrichmentConfiguration: z
    .intersection(
      CustomDocumentEnrichmentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Configuration information you want to update for altering document metadata and content during the document ingestion process.</p> <p>For more information on how to create, modify and delete document metadata, or make other content alterations when you ingest documents into Amazon Kendra, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/custom-document-enrichment.html">Customizing document metadata during the ingestion process</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDataSourceRequest = z.infer<typeof UpdateDataSourceRequestSchema>

export const UpdateExperienceRequestSchema = z.object({
  Id: z.intersection(
    ExperienceIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of your Amazon Kendra experience you want to update.' }),
  ),
  Name: z
    .intersection(
      ExperienceNameSchema,
      z.any().meta({ description: 'A new name for your Amazon Kendra experience.' }),
    )
    .exactOptional(),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
  ),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to access <code>Query</code> API, <code>QuerySuggestions</code> API, <code>SubmitFeedback</code> API, and IAM Identity Center that stores your user and group information. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/iam-roles.html">IAM roles for Amazon Kendra</a>.',
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      ExperienceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information you want to update for your Amazon Kendra experience.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for your Amazon Kendra experience.' }),
    )
    .exactOptional(),
})

export type UpdateExperienceRequest = z.infer<typeof UpdateExperienceRequestSchema>

export const UpdateFeaturedResultsSetResponseSchema = z.object({
  FeaturedResultsSet: z
    .intersection(
      FeaturedResultsSetSchema,
      z
        .any()
        .meta({
          description:
            'Information on the set of featured results. This includes the identifier of the featured results set, whether the featured results set is active or inactive, when the featured results set was last updated, and more.',
        }),
    )
    .exactOptional(),
})

export type UpdateFeaturedResultsSetResponse = z.infer<
  typeof UpdateFeaturedResultsSetResponseSchema
>

export const UpdateFeaturedResultsSetRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index used for featuring results.' }),
  ),
  FeaturedResultsSetId: z.intersection(
    FeaturedResultsSetIdSchema,
    z.any().meta({ description: 'The identifier of the index used for featuring results.' }),
  ),
  FeaturedResultsSetName: z
    .intersection(
      FeaturedResultsSetNameSchema,
      z.any().meta({ description: 'A new name for the set of featured results.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      FeaturedResultsSetDescriptionSchema,
      z.any().meta({ description: 'A new description for the set of featured results.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      FeaturedResultsSetStatusSchema,
      z
        .any()
        .meta({
          description:
            'You can set the status to <code>ACTIVE</code> or <code>INACTIVE</code>. When the value is <code>ACTIVE</code>, featured results are ready for use. You can still configure your settings before setting the status to <code>ACTIVE</code>. The queries you specify for featured results must be unique per featured results set for each index, whether the status is <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
    )
    .exactOptional(),
  QueryTexts: z
    .intersection(
      QueryTextListSchema,
      z
        .any()
        .meta({
          description:
            'A list of queries for featuring results. For more information on the list of queries, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
  FeaturedDocuments: z
    .intersection(
      FeaturedDocumentListSchema,
      z
        .any()
        .meta({
          description:
            'A list of document IDs for the documents you want to feature at the top of the search results page. For more information on the list of featured documents, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_FeaturedResultsSet.html">FeaturedResultsSet</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFeaturedResultsSetRequest = z.infer<typeof UpdateFeaturedResultsSetRequestSchema>

export const UpdateIndexRequestSchema = z.object({
  Id: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index you want to update.' }),
  ),
  Name: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index you want to update.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An Identity and Access Management (IAM) role that gives Amazon Kendra permission to access Amazon CloudWatch logs and metrics.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the index.' }),
    )
    .exactOptional(),
  DocumentMetadataConfigurationUpdates: z
    .intersection(
      DocumentMetadataConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'The document metadata configuration you want to update for the index. Document metadata are fields or attributes associated with your documents. For example, the company department name associated with each document.',
        }),
    )
    .exactOptional(),
  CapacityUnits: z
    .intersection(
      CapacityUnitsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>Sets the number of additional document storage and query capacity units that should be used by the index. You can change the capacity of the index up to 5 times per day, or make 5 API calls.</p> <p>If you are using extra storage units, you can't reduce the storage capacity below what is required to meet the storage needs for your index.</p>",
        }),
    )
    .exactOptional(),
  UserTokenConfigurations: z
    .intersection(
      UserTokenConfigurationListSchema,
      z.any().meta({ description: 'The user token configuration.' }),
    )
    .exactOptional(),
  UserContextPolicy: z
    .intersection(
      UserContextPolicySchema,
      z.any().meta({ description: 'The user context policy.' }),
    )
    .exactOptional(),
  UserGroupResolutionConfiguration: z
    .intersection(
      UserGroupResolutionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Enables fetching access levels of groups and users from an IAM Identity Center (successor to Single Sign-On) identity source. To configure this, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/API_UserGroupResolutionConfiguration.html">UserGroupResolutionConfiguration</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateIndexRequest = z.infer<typeof UpdateIndexRequestSchema>

export const UpdateQuerySuggestionsBlockListRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the block list.' }),
  ),
  Id: z.intersection(
    QuerySuggestionsBlockListIdSchema,
    z.any().meta({ description: 'The identifier of the block list you want to update.' }),
  ),
  Name: z
    .intersection(
      QuerySuggestionsBlockListNameSchema,
      z.any().meta({ description: 'A new name for the block list.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the block list.' }),
    )
    .exactOptional(),
  SourceS3Path: z
    .intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The S3 path where your block list text file sits in S3.</p> <p>If you update your block list and provide the same path to the block list text file in S3, then Amazon Kendra reloads the file to refresh the block list. Amazon Kendra does not automatically refresh your block list. You need to call the <code>UpdateQuerySuggestionsBlockList</code> API to refresh you block list.</p> <p>If you update your block list, then Amazon Kendra asynchronously refreshes all query suggestions with the latest content in the S3 file. This means changes might not take effect immediately.</p>',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The IAM (Identity and Access Management) role used to access the block list text file in S3.',
        }),
    )
    .exactOptional(),
})

export type UpdateQuerySuggestionsBlockListRequest = z.infer<
  typeof UpdateQuerySuggestionsBlockListRequestSchema
>

export const UpdateQuerySuggestionsConfigRequestSchema = z.object({
  IndexId: z.intersection(
    IndexIdSchema,
    z
      .any()
      .meta({
        description: ' The identifier of the index with query suggestions you want to update.',
      }),
  ),
  Mode: z
    .intersection(
      ModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set the mode to <code>ENABLED</code> or <code>LEARN_ONLY</code>.</p> <p>By default, Amazon Kendra enables query suggestions. <code>LEARN_ONLY</code> mode allows you to turn off query suggestions. You can to update this at any time.</p> <p>In <code>LEARN_ONLY</code> mode, Amazon Kendra continues to learn from new queries to keep suggestions up to date for when you are ready to switch to ENABLED mode again.</p>',
        }),
    )
    .exactOptional(),
  QueryLogLookBackWindowInDays: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>How recent your queries are in your query log time window.</p> <p>The time window is the number of days from current day to past days.</p> <p>By default, Amazon Kendra sets this to 180.</p>',
        }),
    )
    .exactOptional(),
  IncludeQueriesWithoutUserInformation: z
    .intersection(
      ObjectBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p> <code>TRUE</code> to include queries without user information (i.e. all queries, irrespective of the user), otherwise <code>FALSE</code> to only include queries with user information.</p> <p>If you pass user information to Amazon Kendra along with the queries, you can set this flag to <code>FALSE</code> and instruct Amazon Kendra to only consider queries with user information.</p> <p>If you set to <code>FALSE</code>, Amazon Kendra only considers queries searched at least <code>MinimumQueryCount</code> times across <code>MinimumNumberOfQueryingUsers</code> unique users for suggestions.</p> <p>If you set to <code>TRUE</code>, Amazon Kendra ignores all user information and learns from all queries.</p>',
        }),
    )
    .exactOptional(),
  MinimumNumberOfQueryingUsers: z
    .intersection(
      MinimumNumberOfQueryingUsersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum number of unique users who must search a query in order for the query to be eligible to suggest to your users.</p> <p>Increasing this number might decrease the number of suggestions. However, this ensures a query is searched by many users and is truly popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
        }),
    )
    .exactOptional(),
  MinimumQueryCount: z
    .intersection(
      MinimumQueryCountSchema,
      z
        .any()
        .meta({
          description:
            '<p>The the minimum number of times a query must be searched in order to be eligible to suggest to your users.</p> <p>Decreasing this number increases the number of suggestions. However, this affects the quality of suggestions as it sets a low bar for a query to be considered popular to suggest to users.</p> <p>How you tune this setting depends on your specific needs.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateQuerySuggestionsConfigRequest = z.infer<
  typeof UpdateQuerySuggestionsConfigRequestSchema
>

export const UpdateThesaurusRequestSchema = z.object({
  Id: z.intersection(
    ThesaurusIdSchema,
    z.any().meta({ description: 'The identifier of the thesaurus you want to update.' }),
  ),
  Name: z
    .intersection(
      ThesaurusNameSchema,
      z.any().meta({ description: 'A new name for the thesaurus.' }),
    )
    .exactOptional(),
  IndexId: z.intersection(
    IndexIdSchema,
    z.any().meta({ description: 'The identifier of the index for the thesaurus.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the thesaurus.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in <code>SourceS3Path</code>.',
        }),
    )
    .exactOptional(),
  SourceS3Path: S3PathSchema.exactOptional(),
})

export type UpdateThesaurusRequest = z.infer<typeof UpdateThesaurusRequestSchema>

export const ValueImportanceMapKeySchema = z.string().min(1).max(50)

export type ValueImportanceMapKey = z.infer<typeof ValueImportanceMapKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.AssociateEntitiesToExperience'),
    }),
    json: AssociateEntitiesToExperienceRequestSchema,
    response: AssociateEntitiesToExperienceResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.AssociatePersonasToEntities'),
    }),
    json: AssociatePersonasToEntitiesRequestSchema,
    response: AssociatePersonasToEntitiesResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.BatchDeleteDocument'),
  }),
  json: BatchDeleteDocumentRequestSchema,
  response: BatchDeleteDocumentResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'),
    }),
    json: BatchDeleteFeaturedResultsSetRequestSchema,
    response: BatchDeleteFeaturedResultsSetResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.BatchGetDocumentStatus'),
  }),
  json: BatchGetDocumentStatusRequestSchema,
  response: BatchGetDocumentStatusResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceBatchPutDocumentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.BatchPutDocument'),
  }),
  json: BatchPutDocumentRequestSchema,
  response: BatchPutDocumentResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ClearQuerySuggestions'),
  }),
  json: ClearQuerySuggestionsRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.CreateAccessControlConfiguration'),
    }),
    json: CreateAccessControlConfigurationRequestSchema,
    response: CreateAccessControlConfigurationResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceCreateDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateDataSource'),
  }),
  json: CreateDataSourceRequestSchema,
  response: CreateDataSourceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateExperienceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateExperience'),
  }),
  json: CreateExperienceRequestSchema,
  response: CreateExperienceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateFaqHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateFaq'),
  }),
  json: CreateFaqRequestSchema,
  response: CreateFaqResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateFeaturedResultsSet'),
  }),
  json: CreateFeaturedResultsSetRequestSchema,
  response: CreateFeaturedResultsSetResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateIndex'),
  }),
  json: CreateIndexRequestSchema,
  response: CreateIndexResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.CreateQuerySuggestionsBlockList'),
    }),
    json: CreateQuerySuggestionsBlockListRequestSchema,
    response: CreateQuerySuggestionsBlockListResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceCreateThesaurusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.CreateThesaurus'),
  }),
  json: CreateThesaurusRequestSchema,
  response: CreateThesaurusResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DeleteAccessControlConfiguration'),
    }),
    json: DeleteAccessControlConfigurationRequestSchema,
    response: DeleteAccessControlConfigurationResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDeleteDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeleteDataSource'),
  }),
  json: DeleteDataSourceRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteExperienceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeleteExperience'),
  }),
  json: DeleteExperienceRequestSchema,
  response: DeleteExperienceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteFaqHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeleteFaq'),
  }),
  json: DeleteFaqRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeleteIndex'),
  }),
  json: DeleteIndexRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeletePrincipalMapping'),
  }),
  json: DeletePrincipalMappingRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DeleteQuerySuggestionsBlockList'),
    }),
    json: DeleteQuerySuggestionsBlockListRequestSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDeleteThesaurusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DeleteThesaurus'),
  }),
  json: DeleteThesaurusRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DescribeAccessControlConfiguration'),
    }),
    json: DescribeAccessControlConfigurationRequestSchema,
    response: DescribeAccessControlConfigurationResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribeDataSource'),
  }),
  json: DescribeDataSourceRequestSchema,
  response: DescribeDataSourceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeExperienceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribeExperience'),
  }),
  json: DescribeExperienceRequestSchema,
  response: DescribeExperienceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeFaqHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribeFaq'),
  }),
  json: DescribeFaqRequestSchema,
  response: DescribeFaqResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DescribeFeaturedResultsSet'),
    }),
    json: DescribeFeaturedResultsSetRequestSchema,
    response: DescribeFeaturedResultsSetResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribeIndex'),
  }),
  json: DescribeIndexRequestSchema,
  response: DescribeIndexResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribePrincipalMapping'),
  }),
  json: DescribePrincipalMappingRequestSchema,
  response: DescribePrincipalMappingResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DescribeQuerySuggestionsBlockList'),
    }),
    json: DescribeQuerySuggestionsBlockListRequestSchema,
    response: DescribeQuerySuggestionsBlockListResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DescribeQuerySuggestionsConfig'),
    }),
    json: DescribeQuerySuggestionsConfigRequestSchema,
    response: DescribeQuerySuggestionsConfigResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDescribeThesaurusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.DescribeThesaurus'),
  }),
  json: DescribeThesaurusRequestSchema,
  response: DescribeThesaurusResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DisassociateEntitiesFromExperience'),
    }),
    json: DisassociateEntitiesFromExperienceRequestSchema,
    response: DisassociateEntitiesFromExperienceResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.DisassociatePersonasFromEntities'),
    }),
    json: DisassociatePersonasFromEntitiesRequestSchema,
    response: DisassociatePersonasFromEntitiesResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.GetQuerySuggestions'),
  }),
  json: GetQuerySuggestionsRequestSchema,
  response: GetQuerySuggestionsResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceGetSnapshotsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.GetSnapshots'),
  }),
  json: GetSnapshotsRequestSchema,
  response: GetSnapshotsResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.ListAccessControlConfigurations'),
    }),
    json: ListAccessControlConfigurationsRequestSchema,
    response: ListAccessControlConfigurationsResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListDataSourceSyncJobs'),
  }),
  json: ListDataSourceSyncJobsRequestSchema,
  response: ListDataSourceSyncJobsResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListDataSourcesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListDataSources'),
  }),
  json: ListDataSourcesRequestSchema,
  response: ListDataSourcesResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListEntityPersonasHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListEntityPersonas'),
  }),
  json: ListEntityPersonasRequestSchema,
  response: ListEntityPersonasResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListExperienceEntities'),
  }),
  json: ListExperienceEntitiesRequestSchema,
  response: ListExperienceEntitiesResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListExperiencesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListExperiences'),
  }),
  json: ListExperiencesRequestSchema,
  response: ListExperiencesResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListFaqsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListFaqs'),
  }),
  json: ListFaqsRequestSchema,
  response: ListFaqsResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListFeaturedResultsSets'),
  }),
  json: ListFeaturedResultsSetsRequestSchema,
  response: ListFeaturedResultsSetsResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.ListGroupsOlderThanOrderingId'),
    }),
    json: ListGroupsOlderThanOrderingIdRequestSchema,
    response: ListGroupsOlderThanOrderingIdResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceListIndicesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListIndices'),
  }),
  json: ListIndicesRequestSchema,
  response: ListIndicesResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.ListQuerySuggestionsBlockLists'),
    }),
    json: ListQuerySuggestionsBlockListsRequestSchema,
    response: ListQuerySuggestionsBlockListsResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceListThesauriHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.ListThesauri'),
  }),
  json: ListThesauriRequestSchema,
  response: ListThesauriResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServicePutPrincipalMappingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.PutPrincipalMapping'),
  }),
  json: PutPrincipalMappingRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.Query'),
  }),
  json: QueryRequestSchema,
  response: QueryResultSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.StartDataSourceSyncJob'),
  }),
  json: StartDataSourceSyncJobRequestSchema,
  response: StartDataSourceSyncJobResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.StopDataSourceSyncJob'),
  }),
  json: StopDataSourceSyncJobRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceSubmitFeedbackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.SubmitFeedback'),
  }),
  json: SubmitFeedbackRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.UpdateAccessControlConfiguration'),
    }),
    json: UpdateAccessControlConfigurationRequestSchema,
    response: UpdateAccessControlConfigurationResponseSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateDataSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UpdateDataSource'),
  }),
  json: UpdateDataSourceRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateExperienceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UpdateExperience'),
  }),
  json: UpdateExperienceRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UpdateFeaturedResultsSet'),
  }),
  json: UpdateFeaturedResultsSetRequestSchema,
  response: UpdateFeaturedResultsSetResponseSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UpdateIndex'),
  }),
  json: UpdateIndexRequestSchema,
})

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.UpdateQuerySuggestionsBlockList'),
    }),
    json: UpdateQuerySuggestionsBlockListRequestSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSKendraFrontendService.UpdateQuerySuggestionsConfig'),
    }),
    json: UpdateQuerySuggestionsConfigRequestSchema,
  })

export const postXAmzTargetAWSKendraFrontendServiceUpdateThesaurusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSKendraFrontendService.UpdateThesaurus'),
  }),
  json: UpdateThesaurusRequestSchema,
})
