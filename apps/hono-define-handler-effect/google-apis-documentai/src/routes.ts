import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'A related resource to this operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELLING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the operation.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the current state of processing.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The common metadata for long running operations.' })

export type GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema =
  Schema.Struct({
    gcsUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The gcs_uri of the auto-labeling document, which uniquely identifies a dataset document.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({ description: 'The status of the document auto-labeling.' }),
    ),
  }).annotate({ description: 'The status of individual documents in the auto-labeling process.' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  individualAutoLabelStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema,
    ).annotate({
      description: 'The list of individual auto-labeling statuses of the dataset documents.',
    }),
  ),
  totalDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of the auto-labeling documents.',
    }),
  ),
}).annotate({ description: 'Metadata of the auto-labeling documents operation.' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response proto of AutoLabelDocuments method.' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema = Schema.Struct({
  cwDocId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the document (indexed) managed by Content Warehouse.',
    }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The Cloud Storage uri where the actual document is stored.',
    }),
  ),
}).annotate({
  description:
    'Identifies a document uniquely within the scope of a dataset in the Cloud Storage option.',
})

export type GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3RevisionRefSchema = Schema.Struct({
  latestProcessorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reads the revision generated by the processor version. The format takes the full resource name of processor version. `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`',
    }),
  ),
  revisionCase: Schema.optionalKey(
    Schema.Literals([
      'REVISION_CASE_UNSPECIFIED',
      'LATEST_HUMAN_REVIEW',
      'LATEST_TIMESTAMP',
      'BASE_OCR_REVISION',
    ]).annotate({ description: 'Reads the revision by the predefined case.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reads the revision given by the id.' }),
  ),
}).annotate({
  description: 'The revision reference specifies which revision on the document to read.',
})

export type GoogleCloudDocumentaiUiv1beta3RevisionRef = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3RevisionRefSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdSchema = Schema.Struct({
  gcsManagedDocId: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema,
  ),
  revisionRef: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3RevisionRefSchema.annotate({
      description: 'Points to a specific revision of the document if set.',
    }),
  ),
}).annotate({ description: 'Document Identifier.' })

export type GoogleCloudDocumentaiUiv1beta3DocumentId = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema =
  Schema.Struct({
    documentId: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.annotate({
        description: 'The document id of the document.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description: 'The status of deleting the document in storage.',
      }),
    ),
  }).annotate({
    description: 'The status of each individual document in the batch delete process.',
  })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  errorDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of documents that failed to be deleted in storage.',
    }),
  ),
  individualBatchDeleteStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema,
    ).annotate({ description: 'The list of response details of each document.' }),
  ),
  totalDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of documents deleting from dataset.',
    }),
  ),
})

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response of the delete documents operation.' })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema =
  Schema.Struct({
    documentId: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.annotate({
        description: 'The document id of the document.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({ description: 'The status of moving the document.' }),
    ),
  }).annotate({ description: 'The status of each individual document in the batch move process.' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  destDatasetType: Schema.optionalKey(
    Schema.Literals([
      'DATASET_SPLIT_TYPE_UNSPECIFIED',
      'DATASET_SPLIT_TRAIN',
      'DATASET_SPLIT_TEST',
      'DATASET_SPLIT_UNASSIGNED',
    ]).annotate({ description: 'The destination dataset split type.' }),
  ),
  destSplitType: Schema.optionalKey(
    Schema.Literals([
      'DATASET_SPLIT_TYPE_UNSPECIFIED',
      'DATASET_SPLIT_TRAIN',
      'DATASET_SPLIT_TEST',
      'DATASET_SPLIT_UNASSIGNED',
    ]).annotate({ description: 'The destination dataset split type.' }),
  ),
  individualBatchMoveStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema,
    ).annotate({ description: 'The list of response details of each document.' }),
  ),
})

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response of the batch move documents operation.' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema = Schema.Struct(
  {
    commonMetadata: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
        description: 'The basic metadata of the long running operation.',
      }),
    ),
  },
).annotate({ description: 'The long running operation metadata for CreateLabelerPool.' })

export type GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema = Schema.Struct(
  {
    commonMetadata: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
        description: 'The basic metadata of the long running operation.',
      }),
    ),
  },
).annotate({ description: 'The long running operation metadata for DeleteLabelerPool.' })

export type GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for delete processor method.' })

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for delete processor version method.',
})

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for deploy processor version method.',
})

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the deploy processor version method.' })

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for disable processor method.' })

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
})

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for enable processor method.' })

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
})

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema = Schema.Struct({
  evaluation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the created evaluation.' }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema =
  Schema.Struct({
    documentId: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.annotate({
        description: 'The path to source docproto of the document.',
      }),
    ),
    outputGcsDestination: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The output_gcs_destination of the exported document if it was successful, otherwise empty.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description: 'The status of the exporting of the document.',
      }),
    ),
  }).annotate({ description: 'The status of each individual document in the export process.' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema =
  Schema.Struct({
    splitType: Schema.optionalKey(
      Schema.Literals([
        'DATASET_SPLIT_TYPE_UNSPECIFIED',
        'DATASET_SPLIT_TRAIN',
        'DATASET_SPLIT_TEST',
        'DATASET_SPLIT_UNASSIGNED',
      ]).annotate({ description: 'The dataset split type.' }),
    ),
    totalDocumentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Total number of documents with the given dataset split type to be exported.',
      }),
    ),
  }).annotate({ description: 'The statistic representing a dataset split type for this export.' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  individualExportStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema,
    ).annotate({ description: 'The list of response details of each document.' }),
  ),
  splitExportStats: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema,
    ).annotate({ description: 'The list of statistics for each dataset split type.' }),
  ),
}).annotate({ description: 'Metadata of the batch export documents operation.' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response proto of ExportDocuments method.' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The common metadata about the operation.',
    }),
  ),
}).annotate({
  description: 'Metadata message associated with the ExportProcessorVersion operation.',
})

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema = Schema.Struct({
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Cloud Storage URI containing the output artifacts.',
    }),
  ),
}).annotate({
  description: 'Response message associated with the ExportProcessorVersion operation.',
})

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema =
  Schema.Struct({
    inputGcsSource: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The source Cloud Storage URI specified in the import config.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({ description: 'The validation status of import config.' }),
    ),
  }).annotate({
    description:
      'The validation status of each import config. Status is set to errors if there is no documents to import in the import_config, or OK if the operation will try to proceed at least one document.',
  })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema =
  Schema.Struct({
    inputGcsSource: Schema.optionalKey(
      Schema.String.annotate({ description: 'The source Cloud Storage URI of the document.' }),
    ),
    outputGcsDestination: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The output_gcs_destination of the processed document if it was successful, otherwise empty.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description: 'The status of the importing of the document.',
      }),
    ),
  }).annotate({ description: 'The status of each individual document in the import process.' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  importConfigValidationResults: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema,
    ).annotate({ description: 'Validation statuses of the batch documents import config.' }),
  ),
  individualImportStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema,
    ).annotate({ description: 'The list of response details of each document.' }),
  ),
  totalDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of the documents that are qualified for importing.',
    }),
  ),
}).annotate({ description: 'Metadata of the import document operation.' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response of the import document operation.' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata for the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for the ImportProcessorVersion method.',
})

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema = Schema.Struct({
  processorVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination processor version name.' }),
  ),
}).annotate({ description: 'The response message for the ImportProcessorVersion method.' })

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema =
  Schema.Struct({
    datasetInconsistencyType: Schema.optionalKey(
      Schema.Literals([
        'DATASET_INCONSISTENCY_TYPE_UNSPECIFIED',
        'DATASET_INCONSISTENCY_TYPE_NO_STORAGE_MARKER',
      ]).annotate({ description: 'The type of the inconsistency of the dataset.' }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description:
          'The status of resyncing the dataset with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
      }),
    ),
  }).annotate({ description: 'Resync status against inconsistency types on the dataset level.' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema =
  Schema.Struct({
    documentId: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.annotate({
        description: 'The document identifier.',
      }),
    ),
    documentInconsistencyType: Schema.optionalKey(
      Schema.Literals([
        'DOCUMENT_INCONSISTENCY_TYPE_UNSPECIFIED',
        'DOCUMENT_INCONSISTENCY_TYPE_INVALID_DOCPROTO',
        'DOCUMENT_INCONSISTENCY_TYPE_MISMATCHED_METADATA',
        'DOCUMENT_INCONSISTENCY_TYPE_NO_PAGE_IMAGE',
      ]).annotate({ description: 'The type of document inconsistency.' }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description:
          'The status of resyncing the document with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
      }),
    ),
  }).annotate({ description: 'Resync status for each document per inconsistency type.' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  datasetResyncStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema,
    ).annotate({
      description:
        'The list of dataset resync statuses. Not checked when `dataset_documents` is specified in ResyncRequest.',
    }),
  ),
  individualDocumentResyncStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema,
    ).annotate({
      description:
        'The list of document resync statuses. The same document could have multiple `individual_document_resync_statuses` if it has multiple inconsistencies.',
    }),
  ),
}).annotate({ description: 'The metadata proto of ResyncDataset method.' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema = Schema.Struct({}).annotate(
  { description: 'The response proto of ResyncDataset method.' },
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema = Schema.Struct(
  {
    commonMetadata: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
        description: 'The basic metadata of the long running operation.',
      }),
    ),
  },
).annotate({
  description: 'The long running operation metadata for set default processor version method.',
})

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for set default processor version method.' })

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  Schema.Struct({
    datasetErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of dataset errors.',
      }),
    ),
    datasetErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      }),
    ),
    documentErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of document errors.',
      }),
    ),
    documentErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      }),
    ),
  }).annotate({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema
  >

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  testDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The test dataset validation information.',
    }),
  ),
  trainingDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The training dataset validation information.',
    }),
  ),
}).annotate({ description: 'The metadata that represents a processor version being created.' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema = Schema.Struct({
  processorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the processor version produced by training.',
    }),
  ),
}).annotate({ description: 'The response for the TrainProcessorVersion method.' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for the undeploy processor version method.',
})

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the undeploy processor version method.' })

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
})

export type GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for updating the human review configuration.',
})

export type GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema = Schema.Struct(
  {
    commonMetadata: Schema.optionalKey(
      GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.annotate({
        description: 'The basic metadata of the long running operation.',
      }),
    ),
  },
).annotate({ description: 'The long running operation metadata for UpdateLabelerPool.' })

export type GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1HumanReviewStatusSchema = Schema.Struct({
  humanReviewOperation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'SKIPPED',
      'VALIDATION_PASSED',
      'IN_PROGRESS',
      'ERROR',
    ]).annotate({ description: 'The state of human review on the processing request.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the human review state.',
    }),
  ),
}).annotate({ description: 'The status of human review on a processed document.' })

export type GoogleCloudDocumentaiV1HumanReviewStatus = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema =
  Schema.Struct({
    humanReviewStatus: Schema.optionalKey(
      GoogleCloudDocumentaiV1HumanReviewStatusSchema.annotate({
        description: 'The status of human review on the processed document.',
      }),
    ),
    inputGcsSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
      }),
    ),
    outputGcsDestination: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({ description: 'The status processing the document.' }),
    ),
  }).annotate({ description: 'The status of a each individual document in the batch process.' })

export type GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  individualProcessStatuses: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema).annotate(
      { description: 'The list of response details of each document.' },
    ),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'WAITING',
      'RUNNING',
      'SUCCEEDED',
      'CANCELLING',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: 'The state of the current batch processing.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The long running operation metadata for batch process method.' })

export type GoogleCloudDocumentaiV1BatchProcessMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1BatchProcessResponseSchema = Schema.Struct({}).annotate({
  description: 'Response message for batch process document method.',
})

export type GoogleCloudDocumentaiV1BatchProcessResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1CommonOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'A related resource to this operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELLING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the operation.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the current state of processing.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The common metadata for long running operations.' })

export type GoogleCloudDocumentaiV1CommonOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for delete processor method.' })

export type GoogleCloudDocumentaiV1DeleteProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for delete processor version method.',
})

export type GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for deploy processor version method.',
})

export type GoogleCloudDocumentaiV1DeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the deploy processor version method.' })

export type GoogleCloudDocumentaiV1DeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for disable processor method.' })

export type GoogleCloudDocumentaiV1DisableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
})

export type GoogleCloudDocumentaiV1DisableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for enable processor method.' })

export type GoogleCloudDocumentaiV1EnableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
})

export type GoogleCloudDocumentaiV1EnableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema = Schema.Struct({
  evaluation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the created evaluation.' }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  questionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Crowd Compute question ID.' }),
  ),
}).annotate({ description: 'The long running operation metadata for review document method.' })

export type GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentResponseSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
    }),
  ),
  rejectionReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why the review is rejected by reviewer.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED']).annotate({
      description: 'The state of the review operation.',
    }),
  ),
}).annotate({ description: 'Response message for review document method.' })

export type GoogleCloudDocumentaiV1ReviewDocumentResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for set default processor version method.',
})

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for set default processor version method.' })

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema =
  Schema.Struct({
    datasetErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of dataset errors.',
      }),
    ),
    datasetErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      }),
    ),
    documentErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of document errors.',
      }),
    ),
    documentErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      }),
    ),
  }).annotate({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema
  >

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  testDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The test dataset validation information.',
    }),
  ),
  trainingDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The training dataset validation information.',
    }),
  ),
}).annotate({ description: 'The metadata that represents a processor version being created.' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema = Schema.Struct({
  processorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the processor version produced by training.',
    }),
  ),
}).annotate({ description: 'The response for the TrainProcessorVersion method.' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for the undeploy processor version method.',
})

export type GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the undeploy processor version method.' })

export type GoogleCloudDocumentaiV1UndeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BarcodeSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
    }),
  ),
  rawValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
    }),
  ),
  valueFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
    }),
  ),
}).annotate({ description: 'Encodes the detailed information of a barcode.' })

export type GoogleCloudDocumentaiV1beta1Barcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The Google Cloud Storage location where the input file will be read from.',
})

export type GoogleCloudDocumentaiV1beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta1InputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1GcsSourceSchema.annotate({
      description:
        'The Google Cloud Storage location to read the input from. This must be a single file.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
    }),
  ),
}).annotate({ description: 'The desired input location and metadata.' })

export type GoogleCloudDocumentaiV1beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The Google Cloud Storage location where the output file will be written to.',
})

export type GoogleCloudDocumentaiV1beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta1OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output to.',
    }),
  ),
  pagesPerShard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
    }),
  ),
}).annotate({ description: 'The desired output location and metadata.' })

export type GoogleCloudDocumentaiV1beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1InputConfigSchema.annotate({
      description:
        'Information about the input file. This is the same as the corresponding input config in the request.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1OutputConfigSchema.annotate({
      description:
        'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
    }),
  ),
}).annotate({ description: 'Response to a single document processing request.' })

export type GoogleCloudDocumentaiV1beta1ProcessDocumentResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema).annotate({
      description: 'Responses for each individual document.',
    }),
  ),
}).annotate({
  description:
    'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
})

export type GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate (starts from the top of the image).' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
})

export type GoogleCloudDocumentaiV1beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y coordinate (starts from the top of the image).',
    }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
})

export type GoogleCloudDocumentaiV1beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1VertexSchema
>

export const GoogleCloudDocumentaiV1beta1BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
}).annotate({ description: 'A bounding polygon for the detected image annotation.' })

export type GoogleCloudDocumentaiV1beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1BoundingPolySchema
>

export const GoogleTypePostalAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of the organization at the address.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
    }),
  ),
  sortingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
    }),
  ),
}).annotate({
  description:
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
})

export type GoogleTypePostalAddress = Schema.Schema.Type<typeof GoogleTypePostalAddressSchema>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type GoogleTypeTimeZone = Schema.Schema.Type<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
  timeZone: Schema.optionalKey(GoogleTypeTimeZoneSchema.annotate({ description: 'Time zone.' })),
  utcOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
    }),
  ),
}).annotate({
  description:
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
})

export type GoogleTypeDateTime = Schema.Schema.Type<typeof GoogleTypeDateTimeSchema>

export const GoogleTypeMoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = Schema.Schema.Type<typeof GoogleTypeMoneySchema>

export const GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema = Schema.Struct({
  addressValue: Schema.optionalKey(
    GoogleTypePostalAddressSchema.annotate({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }),
  ),
  booleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value. Can be used for entities with binary values, or for checkboxes.',
    }),
  ),
  dateValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }),
  ),
  datetimeValue: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }),
  ),
  floatValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Float value.' }),
  ),
  integerValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Integer value.' }),
  ),
  moneyValue: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
    }),
  ),
}).annotate({ description: 'Parsed and normalized entity value.' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1BoundingPolySchema.annotate({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
    }),
  ),
  layoutId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.',
    }),
  ),
  layoutType: Schema.optionalKey(
    Schema.Literals([
      'LAYOUT_TYPE_UNSPECIFIED',
      'BLOCK',
      'PARAGRAPH',
      'LINE',
      'TOKEN',
      'VISUAL_ELEMENT',
      'TABLE',
      'FORM_FIELD',
    ]).annotate({
      description: 'Optional. The type of the layout element that is being referenced if any.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
    }),
  ),
}).annotate({ description: 'Represents a weak reference to a page element within a document.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema = Schema.Struct({
  pageRefs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema).annotate({
      description: 'One or more references to visual page elements',
    }),
  ),
}).annotate({
  description:
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
})

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the parent provenance.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "The index of the index into current revision's parent_ids list.",
    }),
  ),
}).annotate({
  description:
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
})

export type GoogleCloudDocumentaiV1beta1DocumentProvenanceParent = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Id of this operation. Needs to be unique within the scope of the revision.',
    }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema).annotate({
      description: 'References to the original elements that are replaced.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The index of the revision that produced this element.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'ADD',
      'REMOVE',
      'UPDATE',
      'REPLACE',
      'EVAL_REQUESTED',
      'EVAL_APPROVED',
      'EVAL_SKIPPED',
    ]).annotate({ description: 'The type of provenance operation.' }),
  ),
}).annotate({
  description:
    'Structure to identify provenance relationships between annotations in different revisions.',
})

export type GoogleCloudDocumentaiV1beta1DocumentProvenance = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment half open end UTF-8 char index in the Document.text.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment start UTF-8 char index in the Document.text.',
    }),
  ),
}).annotate({
  description:
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
})

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
    }),
  ),
  textSegments: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema).annotate({
      description: 'The text segments from the Document.text.',
    }),
  ),
}).annotate({ description: 'Text reference indexing into the Document.text.' })

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta1DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema
  >
  pageAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema>
  properties?: readonly GoogleCloudDocumentaiV1beta1DocumentEntityType[]
  provenance?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta1DocumentEntitySchema: Schema.Codec<
  GoogleCloudDocumentaiV1beta1DocumentEntityType,
  unknown
> = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
    }),
  ),
  mentionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Deprecated. Use `id` field instead.' }),
  ),
  mentionText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
    }),
  ),
  normalizedValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema.annotate({
      description:
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
    }),
  ),
  pageAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema.annotate({
      description:
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDocumentaiV1beta1DocumentEntitySchema)).annotate({
      description:
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'Optional. The history of this annotation.',
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether the entity will be redacted for de-identification purposes.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.annotate({
      description:
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
  ),
}).annotate({
  description:
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
})

export type GoogleCloudDocumentaiV1beta1DocumentEntity = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema = Schema.Struct({
  objectId: Schema.optionalKey(Schema.String.annotate({ description: 'Object entity id.' })),
  relation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relationship description.' }),
  ),
  subjectId: Schema.optionalKey(Schema.String.annotate({ description: 'Subject entity id.' })),
}).annotate({ description: 'Relationship between Entities.' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityRelation = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
}).annotate({ description: 'Detected language for a structural component.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1BoundingPolySchema.annotate({
      description: 'The bounding polygon for the Layout.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals([
      'ORIENTATION_UNSPECIFIED',
      'PAGE_UP',
      'PAGE_RIGHT',
      'PAGE_DOWN',
      'PAGE_LEFT',
    ]).annotate({ description: 'Detected orientation for the Layout.' }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
}).annotate({ description: 'Visual element describing a layout unit on a page.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageLayout = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Block.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
})

export type GoogleCloudDocumentaiV1beta1DocumentPageBlock = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema = Schema.Struct({
  barcode: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1BarcodeSchema.annotate({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for DetectedBarcode.',
    }),
  ),
}).annotate({ description: 'A detected barcode.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page height.' }),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Dimension unit.' })),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page width.' }),
  ),
}).annotate({ description: 'Dimension for the page.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDimension = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema = Schema.Struct({
  correctedKeyText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
    }),
  ),
  correctedValueText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
    }),
  ),
  fieldName: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }),
  ),
  fieldValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for the FormField value.',
    }),
  ),
  nameDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for name together with confidence.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
  valueDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for value together with confidence.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
    }),
  ),
}).annotate({ description: 'A form field detected on the page.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageFormField = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Raw byte content of the image.' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the image in pixels.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encoding mime type for the image.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the image in pixels.',
    }),
  ),
}).annotate({ description: 'Rendered image contents for this page.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      }),
    ),
  }).annotate({ description: 'Image Quality Defects' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema = Schema.Struct({
  detectedDefects: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema,
    ).annotate({ description: 'A list of detected defects.' }),
  ),
  qualityScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
    }),
  ),
}).annotate({ description: 'Image Quality Scores for the page image' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLineSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Line.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
})

export type GoogleCloudDocumentaiV1beta1DocumentPageLine = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A collection of lines that a human would perceive as a paragraph.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageParagraph = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Symbol.',
    }),
  ),
}).annotate({ description: 'A detected symbol.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageSymbol = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema = Schema.Struct({
  colSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many columns this cell spans.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for TableCell.',
    }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many rows this cell spans.',
    }),
  ),
}).annotate({ description: 'A cell representation inside the table.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema).annotate({
      description: 'Cells that make up this row.',
    }),
  ),
}).annotate({ description: 'A row of table cells.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableSchema = Schema.Struct({
  bodyRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema).annotate({
      description: 'Body rows of the table.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema).annotate({
      description: 'Header rows of the table.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Table.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this table.',
    }),
  ),
}).annotate({ description: 'A table representation similar to HTML table structure.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTable = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']).annotate({
      description: 'Detected break type.',
    }),
  ),
}).annotate({ description: 'Detected break at the end of a Token.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema.annotate({
      description: 'Detected break at the end of a Token.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for Token.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A detected token.' })

export type GoogleCloudDocumentaiV1beta1DocumentPageToken = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema = Schema.Struct({
  cols: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of columns in the matrix.',
    }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'The matrix data.' })),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of rows in the matrix.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
    }),
  ),
}).annotate({
  description:
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
})

export type GoogleCloudDocumentaiV1beta1DocumentPageMatrix = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for VisualElement.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the VisualElement.' })),
}).annotate({
  description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
})

export type GoogleCloudDocumentaiV1beta1DocumentPageVisualElement = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema).annotate({
      description:
        'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    }),
  ),
  detectedBarcodes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema).annotate({
      description: 'A list of detected barcodes.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  dimension: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema.annotate({
      description: 'Physical dimension of the page.',
    }),
  ),
  formFields: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema).annotate({
      description: 'A list of visually detected form fields on the page.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageImageSchema.annotate({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }),
  ),
  imageQualityScores: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema.annotate({
      description: 'Image Quality Scores.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.annotate({
      description: 'Layout for the page.',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageLineSchema).annotate({
      description:
        'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    }),
  ),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
    }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema).annotate({
      description:
        'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.annotate({
      description: 'The history of this page.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema).annotate({
      description: 'A list of visually detected symbols on the page.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableSchema).annotate({
      description: 'A list of visually detected tables on the page.',
    }),
  ),
  tokens: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema).annotate({
      description: 'A list of visually detected tokens on the page.',
    }),
  ),
  transforms: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema).annotate({
      description:
        'Transformation matrices that were applied to the original document image to produce Page.image.',
    }),
  ),
  visualElements: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema).annotate({
      description:
        'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    }),
  ),
}).annotate({ description: 'A page in a Document.' })

export type GoogleCloudDocumentaiV1beta1DocumentPage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
    }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
    }),
  ),
}).annotate({ description: 'Human Review information of the document.' })

export type GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionSchema = Schema.Struct({
  agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the change was made by a person specify the name or id of that person.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the revision was created, internally generated by doc proto storage at the time of create.',
    }),
  ),
  humanReview: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema.annotate({
      description: 'Human Review information of this revision.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    }),
  ),
  parentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
    }),
  ),
  processor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the annotation was made by processor identify the processor by its resource name.',
    }),
  ),
}).annotate({ description: 'Contains past or forward revisions of this document.' })

export type GoogleCloudDocumentaiV1beta1DocumentRevision = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema = Schema.Struct({
  shardCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of shards.' }),
  ),
  shardIndex: Schema.optionalKey(
    Schema.String.annotate({ description: 'The 0-based index of this shard.' }),
  ),
  textOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The index of the first character in Document.text in the overall document global text.',
    }),
  ),
}).annotate({
  description:
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
})

export type GoogleCloudDocumentaiV1beta1DocumentShardInfo = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema = Schema.Struct({
  changedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text that replaces the text identified in the `text_anchor`.',
    }),
  ),
  provenance: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema).annotate({
      description: 'The history of this annotation.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.annotate({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }),
  ),
}).annotate({ description: 'This message is used for text changes aka. OCR corrections.' })

export type GoogleCloudDocumentaiV1beta1DocumentTextChange = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema
>

export const GoogleTypeColorSchema = Schema.Struct({
  alpha: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    }),
  ),
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
}).annotate({
  description:
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
})

export type GoogleTypeColor = Schema.Schema.Type<typeof GoogleTypeColorSchema>

export const GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema = Schema.Struct({
  size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Font size for the text.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
    }),
  ),
}).annotate({ description: 'Font size with unit.' })

export type GoogleCloudDocumentaiV1beta1DocumentStyleFontSize = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({ description: 'Text background color.' }),
  ),
  color: Schema.optionalKey(GoogleTypeColorSchema.annotate({ description: 'Text color.' })),
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
    }),
  ),
  fontSize: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema.annotate({ description: 'Font size.' }),
  ),
  fontWeight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
  textDecoration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
    }),
  ),
  textStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
    }),
  ),
}).annotate({
  description:
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
})

export type GoogleCloudDocumentaiV1beta1DocumentStyle = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentEntitySchema).annotate({
      description:
        'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    }),
  ),
  entityRelations: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema).annotate({
      description: 'Placeholder. Relationship among Document.entities.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'Any error that occurred while processing this document.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentPageSchema).annotate({
      description: 'Visual page layout for the Document.',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentRevisionSchema).annotate({
      description: 'Placeholder. Revision history of this document.',
    }),
  ),
  shardInfo: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema.annotate({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. UTF-8 encoded text in reading order from the document.',
    }),
  ),
  textChanges: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema).annotate({
      description:
        'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    }),
  ),
  textStyles: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta1DocumentStyleSchema).annotate({
      description: 'Styles for the Document.text.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
    }),
  ),
}).annotate({
  description:
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
})

export type GoogleCloudDocumentaiV1beta1Document = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1DocumentSchema
>

export const GoogleCloudDocumentaiV1beta1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACCEPTED',
      'WAITING',
      'RUNNING',
      'SUCCEEDED',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: 'The state of the current batch processing.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the current state of processing.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'Contains metadata for the BatchProcessDocuments operation.' })

export type GoogleCloudDocumentaiV1beta1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta1OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta2BarcodeSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
    }),
  ),
  rawValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
    }),
  ),
  valueFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
    }),
  ),
}).annotate({ description: 'Encodes the detailed information of a barcode.' })

export type GoogleCloudDocumentaiV1beta2Barcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The Google Cloud Storage location where the input file will be read from.',
})

export type GoogleCloudDocumentaiV1beta2GcsSource = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta2InputConfigSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Content in bytes, represented as a stream of bytes. Note: As with all `bytes` fields, proto buffer messages use a pure binary representation, whereas JSON representations use base64. This field only works for synchronous ProcessDocument method.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2GcsSourceSchema.annotate({
      description:
        'The Google Cloud Storage location to read the input from. This must be a single file.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
    }),
  ),
}).annotate({ description: 'The desired input location and metadata.' })

export type GoogleCloudDocumentaiV1beta2InputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The Google Cloud Storage location where the output file will be written to.',
})

export type GoogleCloudDocumentaiV1beta2GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta2OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2GcsDestinationSchema.annotate({
      description: 'The Google Cloud Storage location to write the output to.',
    }),
  ),
  pagesPerShard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
    }),
  ),
}).annotate({ description: 'The desired output location and metadata.' })

export type GoogleCloudDocumentaiV1beta2OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2InputConfigSchema.annotate({
      description:
        'Information about the input file. This is the same as the corresponding input config in the request.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2OutputConfigSchema.annotate({
      description:
        'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
    }),
  ),
}).annotate({ description: 'Response to a single document processing request.' })

export type GoogleCloudDocumentaiV1beta2ProcessDocumentResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema).annotate({
      description: 'Responses for each individual document.',
    }),
  ),
}).annotate({
  description:
    'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
})

export type GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta2NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate (starts from the top of the image).' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
})

export type GoogleCloudDocumentaiV1beta2NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta2VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y coordinate (starts from the top of the image).',
    }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
})

export type GoogleCloudDocumentaiV1beta2Vertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2VertexSchema
>

export const GoogleCloudDocumentaiV1beta2BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
}).annotate({ description: 'A bounding polygon for the detected image annotation.' })

export type GoogleCloudDocumentaiV1beta2BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema = Schema.Struct({
  addressValue: Schema.optionalKey(
    GoogleTypePostalAddressSchema.annotate({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }),
  ),
  booleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value. Can be used for entities with binary values, or for checkboxes.',
    }),
  ),
  dateValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }),
  ),
  datetimeValue: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }),
  ),
  floatValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Float value.' }),
  ),
  integerValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Integer value.' }),
  ),
  moneyValue: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
    }),
  ),
}).annotate({ description: 'Parsed and normalized entity value.' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2BoundingPolySchema.annotate({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
    }),
  ),
  layoutId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.',
    }),
  ),
  layoutType: Schema.optionalKey(
    Schema.Literals([
      'LAYOUT_TYPE_UNSPECIFIED',
      'BLOCK',
      'PARAGRAPH',
      'LINE',
      'TOKEN',
      'VISUAL_ELEMENT',
      'TABLE',
      'FORM_FIELD',
    ]).annotate({
      description: 'Optional. The type of the layout element that is being referenced if any.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
    }),
  ),
}).annotate({ description: 'Represents a weak reference to a page element within a document.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema = Schema.Struct({
  pageRefs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema).annotate({
      description: 'One or more references to visual page elements',
    }),
  ),
}).annotate({
  description:
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
})

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the parent provenance.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "The index of the index into current revision's parent_ids list.",
    }),
  ),
}).annotate({
  description:
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
})

export type GoogleCloudDocumentaiV1beta2DocumentProvenanceParent = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Id of this operation. Needs to be unique within the scope of the revision.',
    }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema).annotate({
      description: 'References to the original elements that are replaced.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The index of the revision that produced this element.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'ADD',
      'REMOVE',
      'UPDATE',
      'REPLACE',
      'EVAL_REQUESTED',
      'EVAL_APPROVED',
      'EVAL_SKIPPED',
    ]).annotate({ description: 'The type of provenance operation.' }),
  ),
}).annotate({
  description:
    'Structure to identify provenance relationships between annotations in different revisions.',
})

export type GoogleCloudDocumentaiV1beta2DocumentProvenance = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment half open end UTF-8 char index in the Document.text.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment start UTF-8 char index in the Document.text.',
    }),
  ),
}).annotate({
  description:
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
})

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
    }),
  ),
  textSegments: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema).annotate({
      description: 'The text segments from the Document.text.',
    }),
  ),
}).annotate({ description: 'Text reference indexing into the Document.text.' })

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta2DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema
  >
  pageAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema>
  properties?: readonly GoogleCloudDocumentaiV1beta2DocumentEntityType[]
  provenance?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta2DocumentEntitySchema: Schema.Codec<
  GoogleCloudDocumentaiV1beta2DocumentEntityType,
  unknown
> = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
    }),
  ),
  mentionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Deprecated. Use `id` field instead.' }),
  ),
  mentionText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
    }),
  ),
  normalizedValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema.annotate({
      description:
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
    }),
  ),
  pageAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema.annotate({
      description:
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDocumentaiV1beta2DocumentEntitySchema)).annotate({
      description:
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'Optional. The history of this annotation.',
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether the entity will be redacted for de-identification purposes.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.annotate({
      description:
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
  ),
}).annotate({
  description:
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
})

export type GoogleCloudDocumentaiV1beta2DocumentEntity = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema = Schema.Struct({
  objectId: Schema.optionalKey(Schema.String.annotate({ description: 'Object entity id.' })),
  relation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relationship description.' }),
  ),
  subjectId: Schema.optionalKey(Schema.String.annotate({ description: 'Subject entity id.' })),
}).annotate({ description: 'Relationship between Entities.' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityRelation = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentLabelSchema = Schema.Struct({
  automlModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label is generated AutoML model. This field stores the full resource name of the AutoML model. Format: `projects/{project-id}/locations/{location-id}/models/{model-id}`',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence score between 0 and 1 for label assignment.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the label. When the label is generated from AutoML Text Classification model, this field represents the name of the category.',
    }),
  ),
}).annotate({
  description:
    'Label attaches schema information and/or other metadata to segments within a Document. Multiple Labels on a single field can denote either different labels, different instances of the same label created at different times, or some combination of both.',
})

export type GoogleCloudDocumentaiV1beta2DocumentLabel = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentLabelSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
}).annotate({ description: 'Detected language for a structural component.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2BoundingPolySchema.annotate({
      description: 'The bounding polygon for the Layout.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals([
      'ORIENTATION_UNSPECIFIED',
      'PAGE_UP',
      'PAGE_RIGHT',
      'PAGE_DOWN',
      'PAGE_LEFT',
    ]).annotate({ description: 'Detected orientation for the Layout.' }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
}).annotate({ description: 'Visual element describing a layout unit on a page.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageLayout = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Block.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
})

export type GoogleCloudDocumentaiV1beta2DocumentPageBlock = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema = Schema.Struct({
  barcode: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2BarcodeSchema.annotate({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for DetectedBarcode.',
    }),
  ),
}).annotate({ description: 'A detected barcode.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page height.' }),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Dimension unit.' })),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page width.' }),
  ),
}).annotate({ description: 'Dimension for the page.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDimension = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema = Schema.Struct({
  correctedKeyText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
    }),
  ),
  correctedValueText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
    }),
  ),
  fieldName: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }),
  ),
  fieldValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for the FormField value.',
    }),
  ),
  nameDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for name together with confidence.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
  valueDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for value together with confidence.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
    }),
  ),
}).annotate({ description: 'A form field detected on the page.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageFormField = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Raw byte content of the image.' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the image in pixels.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encoding mime type for the image.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the image in pixels.',
    }),
  ),
}).annotate({ description: 'Rendered image contents for this page.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      }),
    ),
  }).annotate({ description: 'Image Quality Defects' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema = Schema.Struct({
  detectedDefects: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema,
    ).annotate({ description: 'A list of detected defects.' }),
  ),
  qualityScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
    }),
  ),
}).annotate({ description: 'Image Quality Scores for the page image' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLineSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Line.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
})

export type GoogleCloudDocumentaiV1beta2DocumentPageLine = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A collection of lines that a human would perceive as a paragraph.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageParagraph = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Symbol.',
    }),
  ),
}).annotate({ description: 'A detected symbol.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageSymbol = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema = Schema.Struct({
  colSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many columns this cell spans.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for TableCell.',
    }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many rows this cell spans.',
    }),
  ),
}).annotate({ description: 'A cell representation inside the table.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema).annotate({
      description: 'Cells that make up this row.',
    }),
  ),
}).annotate({ description: 'A row of table cells.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableSchema = Schema.Struct({
  bodyRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema).annotate({
      description: 'Body rows of the table.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema).annotate({
      description: 'Header rows of the table.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Table.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this table.',
    }),
  ),
}).annotate({ description: 'A table representation similar to HTML table structure.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTable = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']).annotate({
      description: 'Detected break type.',
    }),
  ),
}).annotate({ description: 'Detected break at the end of a Token.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema.annotate({
      description: 'Detected break at the end of a Token.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for Token.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A detected token.' })

export type GoogleCloudDocumentaiV1beta2DocumentPageToken = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema = Schema.Struct({
  cols: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of columns in the matrix.',
    }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'The matrix data.' })),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of rows in the matrix.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
    }),
  ),
}).annotate({
  description:
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
})

export type GoogleCloudDocumentaiV1beta2DocumentPageMatrix = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for VisualElement.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the VisualElement.' })),
}).annotate({
  description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
})

export type GoogleCloudDocumentaiV1beta2DocumentPageVisualElement = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema).annotate({
      description:
        'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    }),
  ),
  detectedBarcodes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema).annotate({
      description: 'A list of detected barcodes.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  dimension: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema.annotate({
      description: 'Physical dimension of the page.',
    }),
  ),
  formFields: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema).annotate({
      description: 'A list of visually detected form fields on the page.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageImageSchema.annotate({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }),
  ),
  imageQualityScores: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema.annotate({
      description: 'Image Quality Scores.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.annotate({
      description: 'Layout for the page.',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageLineSchema).annotate({
      description:
        'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    }),
  ),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
    }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema).annotate({
      description:
        'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.annotate({
      description: 'The history of this page.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema).annotate({
      description: 'A list of visually detected symbols on the page.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableSchema).annotate({
      description: 'A list of visually detected tables on the page.',
    }),
  ),
  tokens: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema).annotate({
      description: 'A list of visually detected tokens on the page.',
    }),
  ),
  transforms: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema).annotate({
      description:
        'Transformation matrices that were applied to the original document image to produce Page.image.',
    }),
  ),
  visualElements: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema).annotate({
      description:
        'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    }),
  ),
}).annotate({ description: 'A page in a Document.' })

export type GoogleCloudDocumentaiV1beta2DocumentPage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
    }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
    }),
  ),
}).annotate({ description: 'Human Review information of the document.' })

export type GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionSchema = Schema.Struct({
  agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the change was made by a person specify the name or id of that person.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the revision was created, internally generated by doc proto storage at the time of create.',
    }),
  ),
  humanReview: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema.annotate({
      description: 'Human Review information of this revision.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    }),
  ),
  parentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
    }),
  ),
  processor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the annotation was made by processor identify the processor by its resource name.',
    }),
  ),
}).annotate({ description: 'Contains past or forward revisions of this document.' })

export type GoogleCloudDocumentaiV1beta2DocumentRevision = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema = Schema.Struct({
  shardCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of shards.' }),
  ),
  shardIndex: Schema.optionalKey(
    Schema.String.annotate({ description: 'The 0-based index of this shard.' }),
  ),
  textOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The index of the first character in Document.text in the overall document global text.',
    }),
  ),
}).annotate({
  description:
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
})

export type GoogleCloudDocumentaiV1beta2DocumentShardInfo = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema = Schema.Struct({
  changedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text that replaces the text identified in the `text_anchor`.',
    }),
  ),
  provenance: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema).annotate({
      description: 'The history of this annotation.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.annotate({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }),
  ),
}).annotate({ description: 'This message is used for text changes aka. OCR corrections.' })

export type GoogleCloudDocumentaiV1beta2DocumentTextChange = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema = Schema.Struct({
  size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Font size for the text.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
    }),
  ),
}).annotate({ description: 'Font size with unit.' })

export type GoogleCloudDocumentaiV1beta2DocumentStyleFontSize = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({ description: 'Text background color.' }),
  ),
  color: Schema.optionalKey(GoogleTypeColorSchema.annotate({ description: 'Text color.' })),
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
    }),
  ),
  fontSize: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema.annotate({ description: 'Font size.' }),
  ),
  fontWeight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
  textDecoration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
    }),
  ),
  textStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
    }),
  ),
}).annotate({
  description:
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
})

export type GoogleCloudDocumentaiV1beta2DocumentStyle = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentEntitySchema).annotate({
      description:
        'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    }),
  ),
  entityRelations: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema).annotate({
      description: 'Placeholder. Relationship among Document.entities.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'Any error that occurred while processing this document.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentLabelSchema).annotate({
      description: 'Labels for this document.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentPageSchema).annotate({
      description: 'Visual page layout for the Document.',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentRevisionSchema).annotate({
      description: 'Placeholder. Revision history of this document.',
    }),
  ),
  shardInfo: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema.annotate({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. UTF-8 encoded text in reading order from the document.',
    }),
  ),
  textChanges: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema).annotate({
      description:
        'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    }),
  ),
  textStyles: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta2DocumentStyleSchema).annotate({
      description: 'Styles for the Document.text.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
    }),
  ),
}).annotate({
  description:
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
})

export type GoogleCloudDocumentaiV1beta2Document = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2DocumentSchema
>

export const GoogleCloudDocumentaiV1beta2OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACCEPTED',
      'WAITING',
      'RUNNING',
      'SUCCEEDED',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: 'The state of the current batch processing.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the current state of processing.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'Contains metadata for the BatchProcessDocuments operation.' })

export type GoogleCloudDocumentaiV1beta2OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta2OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3BarcodeSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
    }),
  ),
  rawValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
    }),
  ),
  valueFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
    }),
  ),
}).annotate({ description: 'Encodes the detailed information of a barcode.' })

export type GoogleCloudDocumentaiV1beta3Barcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentSchema = Schema.Struct({
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Cloud Storage object uri.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'An IANA MIME type (RFC6838) of the content.' }),
  ),
}).annotate({ description: 'Specifies a document stored on Cloud Storage.' })

export type GoogleCloudDocumentaiV1beta3GcsDocument = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentsSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3GcsDocumentSchema).annotate({
      description: 'The list of documents.',
    }),
  ),
}).annotate({ description: 'Specifies a set of documents on Cloud Storage.' })

export type GoogleCloudDocumentaiV1beta3GcsDocuments = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentsSchema
>

export const GoogleCloudDocumentaiV1beta3GcsPrefixSchema = Schema.Struct({
  gcsUriPrefix: Schema.optionalKey(Schema.String.annotate({ description: 'The URI prefix.' })),
}).annotate({ description: 'Specifies all documents on Cloud Storage with a common prefix.' })

export type GoogleCloudDocumentaiV1beta3GcsPrefix = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3GcsPrefixSchema
>

export const GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema = Schema.Struct({
  gcsDocuments: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3GcsDocumentsSchema.annotate({
      description: 'The set of documents individually specified on Cloud Storage.',
    }),
  ),
  gcsPrefix: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3GcsPrefixSchema.annotate({
      description: 'The set of documents that match the specified Cloud Storage `gcs_prefix`.',
    }),
  ),
}).annotate({ description: 'The common config to specify a set of documents used as input.' })

export type GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema = Schema.Struct({
  humanReviewOperation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'SKIPPED',
      'VALIDATION_PASSED',
      'IN_PROGRESS',
      'ERROR',
    ]).annotate({ description: 'The state of human review on the processing request.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the human review state.',
    }),
  ),
}).annotate({ description: 'The status of human review on a processed document.' })

export type GoogleCloudDocumentaiV1beta3HumanReviewStatus = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema =
  Schema.Struct({
    humanReviewOperation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
      }),
    ),
    humanReviewStatus: Schema.optionalKey(
      GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.annotate({
        description: 'The status of human review on the processed document.',
      }),
    ),
    inputGcsSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
      }),
    ),
    outputGcsDestination: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
      }),
    ),
    status: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({ description: 'The status processing the document.' }),
    ),
  }).annotate({ description: 'The status of a each individual document in the batch process.' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema
  >

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  individualProcessStatuses: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema,
    ).annotate({ description: 'The list of response details of each document.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'WAITING',
      'RUNNING',
      'SUCCEEDED',
      'CANCELLING',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: 'The state of the current batch processing.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The long running operation metadata for batch process method.' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema =
  Schema.Struct({
    pagesOverlap: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of overlapping pages between consecutive shards.',
      }),
    ),
    pagesPerShard: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of pages per shard.',
      }),
    ),
  }).annotate({ description: 'The sharding config for the output document.' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema
  >

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema = Schema.Struct({
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies which fields to include in the output documents. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.',
    }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Cloud Storage uri (a directory) of the output.' }),
  ),
  shardingConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema.annotate({
      description: 'Specifies the sharding config for the output document.',
    }),
  ),
}).annotate({ description: 'The configuration used when outputting documents.' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema = Schema.Struct({
  gcsOutputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema.annotate({
      description: 'Output config to write the results to Cloud Storage.',
    }),
  ),
}).annotate({
  description:
    'Config that controls the output of documents. All documents will be written as a JSON file.',
})

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Cloud Storage location as the source of the document.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mimetype of the input. If the input is a raw document, the supported mimetypes are application/pdf, image/tiff, and image/gif. If the input is a [Document] proto, the type should be application/json.',
    }),
  ),
}).annotate({ description: 'The message for input config in batch process.' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema = Schema.Struct(
  {
    gcsDestination: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The output Cloud Storage directory to put the processed documents.',
      }),
    ),
  },
).annotate({ description: 'The message for output config in batch process.' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema = Schema.Struct({
  languageHints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of BCP-47 language codes to use for OCR. In most cases, not specifying it yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting hints is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong).',
    }),
  ),
}).annotate({ description: 'Hints for OCR Engine' })

export type GoogleCloudDocumentaiV1beta3OcrConfigHints = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigSchema = Schema.Struct({
  advancedOcrOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
    }),
  ),
  enableImageQualityScores: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enables intelligent document quality scores after OCR. Can help with diagnosing why OCR responses are of poor quality for a given input. Adds additional latency comparable to regular OCR to the process call.',
    }),
  ),
  enableNativePdfParsing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enables special handling for PDFs with existing text information. Results in better text extraction quality in such PDF inputs.',
    }),
  ),
  enableSymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Includes symbol level OCR information if set to true.',
    }),
  ),
  hints: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema.annotate({
      description: 'Hints for the OCR model.',
    }),
  ),
}).annotate({ description: 'Config for Document OCR.' })

export type GoogleCloudDocumentaiV1beta3OcrConfig = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessOptionsSchema = Schema.Struct({
  ocrConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3OcrConfigSchema.annotate({
      description:
        'Only applicable to "Document OCR Processor". Returns error if set on other processor types.',
    }),
  ),
}).annotate({ description: 'Options for Process API' })

export type GoogleCloudDocumentaiV1beta3ProcessOptions = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessOptionsSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema = Schema.Struct({
  documentOutputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema.annotate({
      description: 'The overall output config for batch process.',
    }),
  ),
  inputConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema).annotate({
      description: 'The input config for each single document in the batch process.',
    }),
  ),
  inputDocuments: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.annotate({
      description: 'The input documents for batch process.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema.annotate({
      description: 'The overall output config for batch process.',
    }),
  ),
  processOptions: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.annotate({
      description: 'Inference-time options for the process API',
    }),
  ),
  skipHumanReview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Human Review feature should be skipped for this request. Default to false.',
    }),
  ),
}).annotate({ description: 'Request message for batch process document method.' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema = Schema.Struct({}).annotate({
  description: 'Response message for batch process document method.',
})

export type GoogleCloudDocumentaiV1beta3BatchProcessResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate (starts from the top of the image).' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
})

export type GoogleCloudDocumentaiV1beta3NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta3VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y coordinate (starts from the top of the image).',
    }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
})

export type GoogleCloudDocumentaiV1beta3Vertex = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3VertexSchema
>

export const GoogleCloudDocumentaiV1beta3BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
}).annotate({ description: 'A bounding polygon for the detected image annotation.' })

export type GoogleCloudDocumentaiV1beta3BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'A related resource to this operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELLING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the operation.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message providing more details about the current state of processing.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The common metadata for long running operations.' })

export type GoogleCloudDocumentaiV1beta3CommonOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for delete processor method.' })

export type GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for delete processor version method.',
})

export type GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for deploy processor version method.',
})

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for the deploy processor version method.' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the deploy processor version method.' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for disable processor method.' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema = Schema.Struct({}).annotate(
  { description: 'Request message for the disable processor method.' },
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema = Schema.Struct(
  {},
).annotate({
  description:
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
})

export type GoogleCloudDocumentaiV1beta3DisableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema = Schema.Struct({
  addressValue: Schema.optionalKey(
    GoogleTypePostalAddressSchema.annotate({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }),
  ),
  booleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value. Can be used for entities with binary values, or for checkboxes.',
    }),
  ),
  dateValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }),
  ),
  datetimeValue: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }),
  ),
  floatValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Float value.' }),
  ),
  integerValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Integer value.' }),
  ),
  moneyValue: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
    }),
  ),
}).annotate({ description: 'Parsed and normalized entity value.' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BoundingPolySchema.annotate({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
    }),
  ),
  layoutId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.',
    }),
  ),
  layoutType: Schema.optionalKey(
    Schema.Literals([
      'LAYOUT_TYPE_UNSPECIFIED',
      'BLOCK',
      'PARAGRAPH',
      'LINE',
      'TOKEN',
      'VISUAL_ELEMENT',
      'TABLE',
      'FORM_FIELD',
    ]).annotate({
      description: 'Optional. The type of the layout element that is being referenced if any.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
    }),
  ),
}).annotate({ description: 'Represents a weak reference to a page element within a document.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema = Schema.Struct({
  pageRefs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema).annotate({
      description: 'One or more references to visual page elements',
    }),
  ),
}).annotate({
  description:
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
})

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the parent provenance.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "The index of the index into current revision's parent_ids list.",
    }),
  ),
}).annotate({
  description:
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
})

export type GoogleCloudDocumentaiV1beta3DocumentProvenanceParent = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Id of this operation. Needs to be unique within the scope of the revision.',
    }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema).annotate({
      description: 'References to the original elements that are replaced.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The index of the revision that produced this element.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'ADD',
      'REMOVE',
      'UPDATE',
      'REPLACE',
      'EVAL_REQUESTED',
      'EVAL_APPROVED',
      'EVAL_SKIPPED',
    ]).annotate({ description: 'The type of provenance operation.' }),
  ),
}).annotate({
  description:
    'Structure to identify provenance relationships between annotations in different revisions.',
})

export type GoogleCloudDocumentaiV1beta3DocumentProvenance = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema = Schema.Struct({
  endIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment half open end UTF-8 char index in the Document.text.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TextSegment start UTF-8 char index in the Document.text.',
    }),
  ),
}).annotate({
  description:
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
})

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
    }),
  ),
  textSegments: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema).annotate({
      description: 'The text segments from the Document.text.',
    }),
  ),
}).annotate({ description: 'Text reference indexing into the Document.text.' })

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta3DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema
  >
  pageAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema>
  properties?: readonly GoogleCloudDocumentaiV1beta3DocumentEntityType[]
  provenance?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: Schema.Schema.Type<typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta3DocumentEntitySchema: Schema.Codec<
  GoogleCloudDocumentaiV1beta3DocumentEntityType,
  unknown
> = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
    }),
  ),
  mentionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Deprecated. Use `id` field instead.' }),
  ),
  mentionText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
    }),
  ),
  normalizedValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema.annotate({
      description:
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
    }),
  ),
  pageAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema.annotate({
      description:
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDocumentaiV1beta3DocumentEntitySchema)).annotate({
      description:
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'Optional. The history of this annotation.',
    }),
  ),
  redacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether the entity will be redacted for de-identification purposes.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.annotate({
      description:
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
  ),
}).annotate({
  description:
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
})

export type GoogleCloudDocumentaiV1beta3DocumentEntity = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema = Schema.Struct({
  objectId: Schema.optionalKey(Schema.String.annotate({ description: 'Object entity id.' })),
  relation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relationship description.' }),
  ),
  subjectId: Schema.optionalKey(Schema.String.annotate({ description: 'Subject entity id.' })),
}).annotate({ description: 'Relationship between Entities.' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityRelation = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
}).annotate({ description: 'Detected language for a structural component.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BoundingPolySchema.annotate({
      description: 'The bounding polygon for the Layout.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals([
      'ORIENTATION_UNSPECIFIED',
      'PAGE_UP',
      'PAGE_RIGHT',
      'PAGE_DOWN',
      'PAGE_LEFT',
    ]).annotate({ description: 'Detected orientation for the Layout.' }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
}).annotate({ description: 'Visual element describing a layout unit on a page.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageLayout = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Block.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
})

export type GoogleCloudDocumentaiV1beta3DocumentPageBlock = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema = Schema.Struct({
  barcode: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BarcodeSchema.annotate({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for DetectedBarcode.',
    }),
  ),
}).annotate({ description: 'A detected barcode.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page height.' }),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Dimension unit.' })),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Page width.' }),
  ),
}).annotate({ description: 'Dimension for the page.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDimension = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema = Schema.Struct({
  correctedKeyText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
    }),
  ),
  correctedValueText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
    }),
  ),
  fieldName: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }),
  ),
  fieldValue: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for the FormField value.',
    }),
  ),
  nameDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for name together with confidence.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
  valueDetectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages for value together with confidence.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
    }),
  ),
}).annotate({ description: 'A form field detected on the page.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageFormField = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Raw byte content of the image.' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the image in pixels.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encoding mime type for the image.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the image in pixels.',
    }),
  ),
}).annotate({ description: 'Rendered image contents for this page.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      }),
    ),
  }).annotate({ description: 'Image Quality Defects' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema = Schema.Struct({
  detectedDefects: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema,
    ).annotate({ description: 'A list of detected defects.' }),
  ),
  qualityScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
    }),
  ),
}).annotate({ description: 'Image Quality Scores for the page image' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLineSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Line.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({
  description:
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
})

export type GoogleCloudDocumentaiV1beta3DocumentPageLine = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A collection of lines that a human would perceive as a paragraph.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageParagraph = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Symbol.',
    }),
  ),
}).annotate({ description: 'A detected symbol.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageSymbol = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema = Schema.Struct({
  colSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many columns this cell spans.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for TableCell.',
    }),
  ),
  rowSpan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many rows this cell spans.',
    }),
  ),
}).annotate({ description: 'A cell representation inside the table.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema).annotate({
      description: 'Cells that make up this row.',
    }),
  ),
}).annotate({ description: 'A row of table cells.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableSchema = Schema.Struct({
  bodyRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema).annotate({
      description: 'Body rows of the table.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema).annotate({
      description: 'Header rows of the table.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Table.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this table.',
    }),
  ),
}).annotate({ description: 'A table representation similar to HTML table structure.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTable = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']).annotate({
      description: 'Detected break type.',
    }),
  ),
}).annotate({ description: 'Detected break at the end of a Token.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema = Schema.Struct({
  detectedBreak: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema.annotate({
      description: 'Detected break at the end of a Token.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for Token.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this annotation.',
    }),
  ),
}).annotate({ description: 'A detected token.' })

export type GoogleCloudDocumentaiV1beta3DocumentPageToken = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema = Schema.Struct({
  cols: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of columns in the matrix.',
    }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'The matrix data.' })),
  rows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of rows in the matrix.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
    }),
  ),
}).annotate({
  description:
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
})

export type GoogleCloudDocumentaiV1beta3DocumentPageMatrix = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema = Schema.Struct({
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for VisualElement.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the VisualElement.' })),
}).annotate({
  description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
})

export type GoogleCloudDocumentaiV1beta3DocumentPageVisualElement = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSchema = Schema.Struct({
  blocks: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema).annotate({
      description:
        'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    }),
  ),
  detectedBarcodes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema).annotate({
      description: 'A list of detected barcodes.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema).annotate({
      description: 'A list of detected languages together with confidence.',
    }),
  ),
  dimension: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema.annotate({
      description: 'Physical dimension of the page.',
    }),
  ),
  formFields: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema).annotate({
      description: 'A list of visually detected form fields on the page.',
    }),
  ),
  image: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageImageSchema.annotate({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }),
  ),
  imageQualityScores: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema.annotate({
      description: 'Image Quality Scores.',
    }),
  ),
  layout: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.annotate({
      description: 'Layout for the page.',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageLineSchema).annotate({
      description:
        'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    }),
  ),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
    }),
  ),
  paragraphs: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema).annotate({
      description:
        'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    }),
  ),
  provenance: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.annotate({
      description: 'The history of this page.',
    }),
  ),
  symbols: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema).annotate({
      description: 'A list of visually detected symbols on the page.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableSchema).annotate({
      description: 'A list of visually detected tables on the page.',
    }),
  ),
  tokens: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema).annotate({
      description: 'A list of visually detected tokens on the page.',
    }),
  ),
  transforms: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema).annotate({
      description:
        'Transformation matrices that were applied to the original document image to produce Page.image.',
    }),
  ),
  visualElements: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema).annotate({
      description:
        'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    }),
  ),
}).annotate({ description: 'A page in a Document.' })

export type GoogleCloudDocumentaiV1beta3DocumentPage = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
    }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
    }),
  ),
}).annotate({ description: 'Human Review information of the document.' })

export type GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionSchema = Schema.Struct({
  agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the change was made by a person specify the name or id of that person.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the revision was created, internally generated by doc proto storage at the time of create.',
    }),
  ),
  humanReview: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema.annotate({
      description: 'Human Review information of this revision.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    }),
  ),
  parentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
    }),
  ),
  processor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the annotation was made by processor identify the processor by its resource name.',
    }),
  ),
}).annotate({ description: 'Contains past or forward revisions of this document.' })

export type GoogleCloudDocumentaiV1beta3DocumentRevision = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema = Schema.Struct({
  shardCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of shards.' }),
  ),
  shardIndex: Schema.optionalKey(
    Schema.String.annotate({ description: 'The 0-based index of this shard.' }),
  ),
  textOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The index of the first character in Document.text in the overall document global text.',
    }),
  ),
}).annotate({
  description:
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
})

export type GoogleCloudDocumentaiV1beta3DocumentShardInfo = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema = Schema.Struct({
  changedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text that replaces the text identified in the `text_anchor`.',
    }),
  ),
  provenance: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema).annotate({
      description: 'The history of this annotation.',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.annotate({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }),
  ),
}).annotate({ description: 'This message is used for text changes aka. OCR corrections.' })

export type GoogleCloudDocumentaiV1beta3DocumentTextChange = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema = Schema.Struct({
  size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Font size for the text.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
    }),
  ),
}).annotate({ description: 'Font size with unit.' })

export type GoogleCloudDocumentaiV1beta3DocumentStyleFontSize = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    GoogleTypeColorSchema.annotate({ description: 'Text background color.' }),
  ),
  color: Schema.optionalKey(GoogleTypeColorSchema.annotate({ description: 'Text color.' })),
  fontFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
    }),
  ),
  fontSize: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema.annotate({ description: 'Font size.' }),
  ),
  fontWeight: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
    }),
  ),
  textAnchor: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.annotate({
      description: 'Text anchor indexing into the Document.text.',
    }),
  ),
  textDecoration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
    }),
  ),
  textStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
    }),
  ),
}).annotate({
  description:
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
})

export type GoogleCloudDocumentaiV1beta3DocumentStyle = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentEntitySchema).annotate({
      description:
        'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    }),
  ),
  entityRelations: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema).annotate({
      description: 'Placeholder. Relationship among Document.entities.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'Any error that occurred while processing this document.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentPageSchema).annotate({
      description: 'Visual page layout for the Document.',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentRevisionSchema).annotate({
      description: 'Placeholder. Revision history of this document.',
    }),
  ),
  shardInfo: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema.annotate({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. UTF-8 encoded text in reading order from the document.',
    }),
  ),
  textChanges: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema).annotate({
      description:
        'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    }),
  ),
  textStyles: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentStyleSchema).annotate({
      description: 'Styles for the Document.text.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
    }),
  ),
}).annotate({
  description:
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
})

export type GoogleCloudDocumentaiV1beta3Document = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The individual values that this enum values type can include.',
    }),
  ),
}).annotate({ description: 'Defines the a list of enum values.' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the property. Follows the same guidelines as the EntityType name.',
    }),
  ),
  occurrenceType: Schema.optionalKey(
    Schema.Literals([
      'OCCURRENCE_TYPE_UNSPECIFIED',
      'OPTIONAL_ONCE',
      'OPTIONAL_MULTIPLE',
      'REQUIRED_ONCE',
      'REQUIRED_MULTIPLE',
    ]).annotate({
      description:
        'Occurrence type limits the number of instances an entity type appears in the document.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to the value type of the property. This type is subject to the same conventions as the `Entity.base_types` field.',
    }),
  ),
}).annotate({ description: 'Defines properties that can be part of the entity type.' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema = Schema.Struct({
  baseTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The entity type that this type is derived from. For now, one and only one should be set.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User defined name for the type.' }),
  ),
  enumValues: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema.annotate({
      description:
        'If specified, lists all the possible values for this entity. This should not be more than a handful of values. If the number of values is >10 or could change frequently use the `EntityType.value_ontology` field and specify a list of all possible values in a value ontology file.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the type. It must be unique within the schema file and cannot be a 'Common Type'. Besides that we use the following naming conventions: - *use `snake_casing`* - name matching is case-sensitive - Maximum 64 characters. - Must start with a letter. - Allowed characters: ASCII letters `[a-z0-9_-]`. (For backward compatibility internal infrastructure and tooling can handle any ascii character) - The `/` is sometimes used to denote a property of a type. For example `line_item/amount`. This convention is deprecated, but will still be honored for backward compatibility.",
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema).annotate({
      description: 'Description the nested structure, or composition of an entity.',
    }),
  ),
}).annotate({
  description:
    'EntityType is the wrapper of a label of the corresponding model with detailed attributes and limitations for entity-based processors. Multiple types can also compose a dependency tree to represent nested types.',
})

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema = Schema.Struct({
  documentAllowMultipleLabels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, on a given page, there can be multiple `document` annotations covering it.',
    }),
  ),
  documentSplitter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, a `document` entity type can be applied to subdocument ( splitting). Otherwise, it can only be applied to the entire document (classification).',
    }),
  ),
  prefixedNamingOnProperties: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set, all the nested entities must be prefixed with the parents.',
    }),
  ),
  skipNamingValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, we will skip the naming format validation in the schema. So the string values in `DocumentSchema.EntityType.name` and `DocumentSchema.EntityType.Property.name` will not be checked.',
    }),
  ),
}).annotate({ description: 'Metadata for global schema behavior.' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the schema.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name to show to users.' }),
  ),
  entityTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema).annotate({
      description: 'Entity types of the schema.',
    }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema.annotate({
      description: 'Metadata of the schema.',
    }),
  ),
}).annotate({
  description: 'The schema defines the output of the processed document by a processor.',
})

export type GoogleCloudDocumentaiV1beta3DocumentSchema = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'The long running operation metadata for enable processor method.' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the enable processor method.',
})

export type GoogleCloudDocumentaiV1beta3EnableProcessorRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema = Schema.Struct({}).annotate(
  {
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema = Schema.Struct({
  evaluationDocuments: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.annotate({
      description:
        "Optional. The documents used in the evaluation. If unspecified, use the processor's dataset as evaluation input.",
    }),
  ),
}).annotate({ description: 'Evaluates the given ProcessorVersion against the supplied documents.' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema = Schema.Struct({
  evaluation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the created evaluation.' }),
  ),
}).annotate({ description: 'Metadata of the EvaluateProcessorVersion method.' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema = Schema.Struct({
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The calculated f1 score.' }),
  ),
  falseNegativesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of false negatives.',
    }),
  ),
  falsePositivesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of false positives.',
    }),
  ),
  groundTruthDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of documents with a ground truth occurrence.',
    }),
  ),
  groundTruthOccurrencesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of occurrences in ground truth documents.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The calculated precision.' }),
  ),
  predictedDocumentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of documents with a predicted occurrence.',
    }),
  ),
  predictedOccurrencesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of occurrences in predicted documents.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The calculated recall.' }),
  ),
  totalDocumentsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of documents that had an occurrence of this label.',
    }),
  ),
  truePositivesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of true positives.',
    }),
  ),
}).annotate({ description: 'Evaluation metrics, either in aggregate or about a specific entity.' })

export type GoogleCloudDocumentaiV1beta3EvaluationMetrics = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema = Schema.Struct({
  confidenceLevel: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence level.' }),
  ),
  metrics: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.annotate({
      description: 'The metrics at the specific confidence level.',
    }),
  ),
}).annotate({ description: 'Evaluations metrics, at a specific confidence level.' })

export type GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema = Schema.Struct({
  auprc: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The calculated area under the precision recall curve (AUPRC), computed by integrating over all confidence thresholds.',
    }),
  ),
  auprcExact: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The AUPRC for metrics with fuzzy matching disabled, i.e., exact matching only.',
    }),
  ),
  confidenceLevelMetrics: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema).annotate({
      description: 'Metrics across confidence levels with fuzzy matching enabled.',
    }),
  ),
  confidenceLevelMetricsExact: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema).annotate({
      description: 'Metrics across confidence levels with only exact matching.',
    }),
  ),
  estimatedCalibrationError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The Estimated Calibration Error (ECE) of the confidence of the predicted entities.',
    }),
  ),
  estimatedCalibrationErrorExact: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The ECE for the predicted entities with fuzzy matching disabled, i.e., exact matching only.',
    }),
  ),
  metricsType: Schema.optionalKey(
    Schema.Literals(['METRICS_TYPE_UNSPECIFIED', 'AGGREGATE']).annotate({
      description: 'The metrics type for the label.',
    }),
  ),
}).annotate({ description: 'Metrics across multiple confidence levels.' })

export type GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationCountersSchema = Schema.Struct({
  evaluatedDocumentsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many documents were used in the evaluation.',
    }),
  ),
  failedDocumentsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many documents were not included in the evaluation as Document AI failed to process them.',
    }),
  ),
  inputDocumentsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many documents were sent for evaluation.',
    }),
  ),
  invalidDocumentsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "How many documents were not included in the evaluation as they didn't pass validation.",
    }),
  ),
}).annotate({ description: 'Evaluation counters for the documents that were used.' })

export type GoogleCloudDocumentaiV1beta3EvaluationCounters = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationCountersSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationSchema = Schema.Struct({
  allEntitiesMetrics: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema.annotate({
      description: 'Metrics for all the entities in aggregate.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that the evaluation was created.' }),
  ),
  documentCounters: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationCountersSchema.annotate({
      description: 'Counters for the documents used in the evaluation.',
    }),
  ),
  entityMetrics: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
    ).annotate({ description: 'Metrics across confidence levels, for different entities.' }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The KMS key name used for encryption.' }),
  ),
  kmsKeyVersionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The KMS key version with which data is encrypted.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the evaluation. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}/evaluations/{evaluation}`',
    }),
  ),
}).annotate({ description: "An evaluation of a ProcessorVersion's performance." })

export type GoogleCloudDocumentaiV1beta3Evaluation = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema = Schema.Struct({
  aggregateMetrics: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.annotate({
      description: 'An aggregate of the statistics for the evaluation with fuzzy matching on.',
    }),
  ),
  aggregateMetricsExact: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.annotate({
      description: 'An aggregate of the statistics for the evaluation with fuzzy matching off.',
    }),
  ),
  evaluation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the evaluation.' }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the Long Running Operation for the evaluation.',
    }),
  ),
}).annotate({
  description: 'Gives a short summary of an evaluation, and links to the evaluation itself.',
})

export type GoogleCloudDocumentaiV1beta3EvaluationReference = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema = Schema.Struct({
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location id, currently must be one of [us, eu].' }),
  ),
}).annotate({ description: 'The location information about where the processor is available.' })

export type GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeSchema = Schema.Struct({
  allowCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the processor type allows creation. If true, users can create a processor of this processor type. Otherwise, users need to request access.',
    }),
  ),
  availableLocations: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema).annotate({
      description: 'The locations in which this processor is available.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The processor category, used by UI to group processor types.',
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({ description: 'Launch stage of the processor type' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the processor type. Format: `projects/{project}/processorTypes/{processor_type}`',
    }),
  ),
  sampleDocumentUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A set of Cloud Storage URIs of sample documents for this processor.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc.',
    }),
  ),
}).annotate({
  description:
    'A processor type is responsible for performing a certain document understanding task on a certain type of document.',
})

export type GoogleCloudDocumentaiV1beta3ProcessorType = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeSchema
>

export const GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema = Schema.Struct({
  processorTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema).annotate({
      description: 'The list of processor types.',
    }),
  ),
}).annotate({ description: 'Response message for fetch processor types.' })

export type GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata for the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for the ImportProcessorVersion method.',
})

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema = Schema.Struct({
  processorVersionSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The source processor version to import from.' }),
  ),
}).annotate({
  description:
    "The request message for the ImportProcessorVersion method. This method requires source processor version and destination processor are in the same location. This method requires Document AI Service Agent of the destination project in the source project's IAM with [Document AI Editor role](https://cloud.google.com/document-ai/docs/access-control/iam-roles). The destination project is specified as part of the `parent` field. The source project is specified as part of `source` field. The Service Agent for Document AI can be found in https://cloud.google.com/iam/docs/service-agents.",
})

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema = Schema.Struct({
  processorVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination processor version name.' }),
  ),
}).annotate({ description: 'The response message for the ImportProcessorVersion method.' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema = Schema.Struct({
  evaluations: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3EvaluationSchema).annotate({
      description: 'The evaluations requested.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response from ListEvaluations.' })

export type GoogleCloudDocumentaiV1beta3ListEvaluationsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Points to the next page, otherwise empty.' }),
  ),
  processorTypes: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema).annotate({
      description: 'The processor types.',
    }),
  ),
}).annotate({ description: 'Response message for list processor types.' })

export type GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema = Schema.Struct({
  deprecationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which this processor version will be deprecated.',
    }),
  ),
  replacementProcessorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, the processor version that will be used as a replacement.',
    }),
  ),
}).annotate({
  description: 'Information about the upcoming deprecation of this processor version.',
})

export type GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the processor version was created.' }),
  ),
  deprecationInfo: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema.annotate({
      description: 'If set, information about the eventual deprecation of this version.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the processor version.' }),
  ),
  documentSchema: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.annotate({
      description: 'The schema of the processor version. Describes the output.',
    }),
  ),
  googleManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Denotes that this ProcessorVersion is managed by google.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The KMS key name used for encryption.' }),
  ),
  kmsKeyVersionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The KMS key version with which data is encrypted.' }),
  ),
  latestEvaluation: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema.annotate({
      description: 'The most recently invoked evaluation for the processor version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the processor version. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}`',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'DEPLOYED',
      'DEPLOYING',
      'UNDEPLOYED',
      'UNDEPLOYING',
      'CREATING',
      'DELETING',
      'FAILED',
      'IMPORTING',
    ]).annotate({ description: 'The state of the processor version.' }),
  ),
}).annotate({
  description:
    "A processor version is an implementation of a processor. Each processor can have multiple versions, pre-trained by Google internally or up-trained by the customer. At a time, a processor can only have one default version version. So the processor's behavior (when processing documents) is defined by a default version",
})

export type GoogleCloudDocumentaiV1beta3ProcessorVersion = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Points to the next processor, otherwise empty.' }),
  ),
  processorVersions: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema).annotate({
      description: 'The list of processors.',
    }),
  ),
}).annotate({ description: 'Response message for list processors.' })

export type GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the processor was created.' }),
  ),
  defaultProcessorVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default processor version.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the processor.' }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
      readOnly: true,
    }),
  ),
  processEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The http endpoint that can be called to invoke processing.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ENABLED',
      'DISABLED',
      'ENABLING',
      'DISABLING',
      'CREATING',
      'FAILED',
      'DELETING',
    ]).annotate({ description: 'Output only. The state of the processor.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
    }),
  ),
}).annotate({
  description:
    'The first-class citizen for Document AI. Each processor defines how to extract structural information from a document.',
})

export type GoogleCloudDocumentaiV1beta3Processor = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessorSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Points to the next processor, otherwise empty.' }),
  ),
  processors: Schema.optionalKey(
    Schema.Array(GoogleCloudDocumentaiV1beta3ProcessorSchema).annotate({
      description: 'The list of processors.',
    }),
  ),
}).annotate({ description: 'Response message for list processors.' })

export type GoogleCloudDocumentaiV1beta3ListProcessorsResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3RawDocumentSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Inline document content.' })),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An IANA MIME type (RFC6838) indicating the nature and format of the content.',
    }),
  ),
}).annotate({ description: 'Payload message of raw document content (bytes).' })

export type GoogleCloudDocumentaiV1beta3RawDocument = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3RawDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessRequestSchema = Schema.Struct({
  document: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchema.annotate({
      description: 'The document payload, the [content] and [mime_type] fields must be set.',
    }),
  ),
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
    }),
  ),
  inlineDocument: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchema.annotate({
      description: 'An inline document proto.',
    }),
  ),
  processOptions: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.annotate({
      description: 'Inference-time options for the process API',
    }),
  ),
  rawDocument: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3RawDocumentSchema.annotate({
      description: 'A raw document content (bytes).',
    }),
  ),
  skipHumanReview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Human Review feature should be skipped for this request. Default to false.',
    }),
  ),
}).annotate({ description: 'Request message for the process document method.' })

export type GoogleCloudDocumentaiV1beta3ProcessRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessResponseSchema = Schema.Struct({
  document: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchema.annotate({
      description: "The document payload, will populate fields based on the processor's behavior.",
    }),
  ),
  humanReviewOperation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
    }),
  ),
  humanReviewStatus: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.annotate({
      description: 'The status of human review on the processed document.',
    }),
  ),
}).annotate({ description: 'Response message for the process document method.' })

export type GoogleCloudDocumentaiV1beta3ProcessResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the operation.' }),
  ),
  questionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Crowd Compute question ID.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELLING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'Used only when Operation.done is false.' }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last update time of the operation.' }),
  ),
}).annotate({ description: 'The long running operation metadata for review document method.' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema = Schema.Struct({
  document: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchema.annotate({
      description: 'The document that needs human review.',
    }),
  ),
  documentSchema: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.annotate({
      description: 'The document schema of the human review task.',
    }),
  ),
  enableSchemaValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the validation should be performed on the ad-hoc review request.',
    }),
  ),
  inlineDocument: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchema.annotate({
      description: 'An inline document proto.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'URGENT']).annotate({
      description: 'The priority of the human review task.',
    }),
  ),
}).annotate({ description: 'Request message for review document method.' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
    }),
  ),
  rejectionReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why the review is rejected by reviewer.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED']).annotate({
      description: 'The state of the review operation.',
    }),
  ),
}).annotate({ description: 'Response message for review document method.' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for set default processor version method.',
})

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema = Schema.Struct({
  defaultProcessorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
    }),
  ),
}).annotate({ description: 'Request message for the set default processor version method.' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for set default processor version method.' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  Schema.Struct({
    datasetErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of dataset errors.',
      }),
    ),
    datasetErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      }),
    ),
    documentErrorCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of document errors.',
      }),
    ),
    documentErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      }),
    ),
  }).annotate({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation =
  Schema.Schema.Type<
    typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema
  >

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
  testDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The test dataset validation information.',
    }),
  ),
  trainingDatasetValidation: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.annotate({
      description: 'The training dataset validation information.',
    }),
  ),
}).annotate({ description: 'The metadata that represents a processor version being created.' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema =
  Schema.Struct({
    testDocuments: Schema.optionalKey(
      GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.annotate({
        description: 'The documents used for testing the trained version.',
      }),
    ),
    trainingDocuments: Schema.optionalKey(
      GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.annotate({
        description: 'The documents used for training the new version.',
      }),
    ),
  }).annotate({ description: 'The input data used to train a new `ProcessorVersion`.' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema = Schema.Struct({
  baseProcessorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
    }),
  ),
  documentSchema: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.annotate({
      description: 'Optional. The schema the processor version will be trained with.',
    }),
  ),
  inputData: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema.annotate({
      description: 'Optional. The input data used to train the `ProcessorVersion`.',
    }),
  ),
  processorVersion: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3ProcessorVersionSchema.annotate({
      description: 'Required. The processor version to be created.',
    }),
  ),
}).annotate({ description: 'Request message for the create processor version method.' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema = Schema.Struct({
  processorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the processor version produced by training.',
    }),
  ),
}).annotate({ description: 'The response for the TrainProcessorVersion method.' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema = Schema.Struct({
  commonMetadata: Schema.optionalKey(
    GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.annotate({
      description: 'The basic metadata of the long running operation.',
    }),
  ),
}).annotate({
  description: 'The long running operation metadata for the undeploy processor version method.',
})

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for the undeploy processor version method.' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for the undeploy processor version method.' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse = Schema.Schema.Type<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudLocationLocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type GoogleCloudLocationLocation = Schema.Schema.Type<
  typeof GoogleCloudLocationLocationSchema
>

export const GoogleCloudLocationListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudLocationLocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type GoogleCloudLocationListLocationsResponse = Schema.Schema.Type<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1beta3HumanReviewConfigReviewDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ humanReviewConfig: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta3NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema),
})

export const deleteV1beta3NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta3NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudLocationListLocationsResponseSchema),
})

export const postV1beta3NameBatchProcessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1beta3NameDeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3NameDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3NameEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3NameProcessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ProcessRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ProcessResponseSchema),
})

export const postV1beta3NameUndeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta3ParentEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema),
})

export const getV1beta3ParentProcessorTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema),
})

export const getV1beta3ParentProcessorVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema,
  ),
})

export const postV1beta3ParentProcessorVersionsImportProcessorVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3ParentProcessorVersionsTrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta3ParentProcessorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema),
})

export const postV1beta3ParentProcessorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ProcessorSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDocumentaiV1beta3ProcessorSchema),
})

export const getV1beta3ParentFetchProcessorTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema,
  ),
})

export const postV1beta3ProcessorVersionEvaluateProcessorVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ processorVersion: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta3ProcessorSetDefaultProcessorVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ processor: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})
