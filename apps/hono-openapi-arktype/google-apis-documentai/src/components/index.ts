import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'resource?': type('string').describe('A related resource to this operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELLING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the operation.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The common metadata for long running operations.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'GoogleRpcStatus' })

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema =
  type({
    'gcsUri?': type('string').describe(
      'The gcs_uri of the auto-labeling document, which uniquely identifies a dataset document.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The status of the document auto-labeling.'),
  })
    .describe('The status of individual documents in the auto-labeling process.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus =
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'individualAutoLabelStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema,
  )
    .array()
    .describe('The list of individual auto-labeling statuses of the dataset documents.'),
  'totalDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of the auto-labeling documents.'),
})
  .describe('Metadata of the auto-labeling documents operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema = type({})
  .describe('The response proto of AutoLabelDocuments method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse =
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema = type({
  'cwDocId?': type('string').describe('Id of the document (indexed) managed by Content Warehouse.'),
  'gcsUri?': type('string').describe(
    'Required. The Cloud Storage uri where the actual document is stored.',
  ),
})
  .describe(
    'Identifies a document uniquely within the scope of a dataset in the Cloud Storage option.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId' })

export type GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId =
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema.infer

export const GoogleCloudDocumentaiUiv1beta3RevisionRefSchema = type({
  'latestProcessorVersion?': type('string').describe(
    'Reads the revision generated by the processor version. The format takes the full resource name of processor version. `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`',
  ),
  'revisionCase?': type(
    "'REVISION_CASE_UNSPECIFIED' | 'LATEST_HUMAN_REVIEW' | 'LATEST_TIMESTAMP' | 'BASE_OCR_REVISION'",
  ).describe('Reads the revision by the predefined case.'),
  'revisionId?': type('string').describe('Reads the revision given by the id.'),
})
  .describe('The revision reference specifies which revision on the document to read.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3RevisionRef' })

export type GoogleCloudDocumentaiUiv1beta3RevisionRef =
  typeof GoogleCloudDocumentaiUiv1beta3RevisionRefSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DocumentIdSchema = type({
  'gcsManagedDocId?': GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema,
  'revisionRef?': GoogleCloudDocumentaiUiv1beta3RevisionRefSchema.describe(
    'Points to a specific revision of the document if set.',
  ),
})
  .describe('Document Identifier.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentId' })

export type GoogleCloudDocumentaiUiv1beta3DocumentId =
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema =
  type({
    'documentId?': GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.describe(
      'The document id of the document.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The status of deleting the document in storage.'),
  })
    .describe('The status of each individual document in the batch delete process.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus =
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'errorDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of documents that failed to be deleted in storage.'),
  'individualBatchDeleteStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
  'totalDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of documents deleting from dataset.'),
}).configure({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema = type({})
  .describe('Response of the delete documents operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse =
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema =
  type({
    'documentId?': GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.describe(
      'The document id of the document.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The status of moving the document.'),
  })
    .describe('The status of each individual document in the batch move process.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus =
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'destDatasetType?': type(
    "'DATASET_SPLIT_TYPE_UNSPECIFIED' | 'DATASET_SPLIT_TRAIN' | 'DATASET_SPLIT_TEST' | 'DATASET_SPLIT_UNASSIGNED'",
  ).describe('The destination dataset split type.'),
  'destSplitType?': type(
    "'DATASET_SPLIT_TYPE_UNSPECIFIED' | 'DATASET_SPLIT_TRAIN' | 'DATASET_SPLIT_TEST' | 'DATASET_SPLIT_UNASSIGNED'",
  ).describe('The destination dataset split type.'),
  'individualBatchMoveStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
}).configure({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema = type({})
  .describe('Response of the batch move documents operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse =
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for CreateLabelerPool.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for DeleteLabelerPool.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for disable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema = type({})
  .describe(
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse' })

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse =
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for enable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema = type({})
  .describe(
    'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse' })

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse =
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema = type({
  'evaluation?': type('string').describe('The resource name of the created evaluation.'),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema =
  type({
    'documentId?': GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.describe(
      'The path to source docproto of the document.',
    ),
    'outputGcsDestination?': type('string').describe(
      'The output_gcs_destination of the exported document if it was successful, otherwise empty.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The status of the exporting of the document.'),
  })
    .describe('The status of each individual document in the export process.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus =
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema = type({
  'splitType?': type(
    "'DATASET_SPLIT_TYPE_UNSPECIFIED' | 'DATASET_SPLIT_TRAIN' | 'DATASET_SPLIT_TEST' | 'DATASET_SPLIT_UNASSIGNED'",
  ).describe('The dataset split type.'),
  'totalDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of documents with the given dataset split type to be exported.'),
})
  .describe('The statistic representing a dataset split type for this export.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat =
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'individualExportStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
  'splitExportStats?': type(
    GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema,
  )
    .array()
    .describe('The list of statistics for each dataset split type.'),
})
  .describe('Metadata of the batch export documents operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema = type({})
  .describe('The response proto of ExportDocuments method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse =
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The common metadata about the operation.',
  ),
})
  .describe('Metadata message associated with the ExportProcessorVersion operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema = type({
  'gcsUri?': type('string').describe('The Cloud Storage URI containing the output artifacts.'),
})
  .describe('Response message associated with the ExportProcessorVersion operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema =
  type({
    'inputGcsSource?': type('string').describe(
      'The source Cloud Storage URI specified in the import config.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The validation status of import config.'),
  })
    .describe(
      'The validation status of each import config. Status is set to errors if there is no documents to import in the import_config, or OK if the operation will try to proceed at least one document.',
    )
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult',
    })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult =
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema =
  type({
    'inputGcsSource?': type('string').describe('The source Cloud Storage URI of the document.'),
    'outputGcsDestination?': type('string').describe(
      'The output_gcs_destination of the processed document if it was successful, otherwise empty.',
    ),
    'status?': GoogleRpcStatusSchema.describe('The status of the importing of the document.'),
  })
    .describe('The status of each individual document in the import process.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus =
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'importConfigValidationResults?': type(
    GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema,
  )
    .array()
    .describe('Validation statuses of the batch documents import config.'),
  'individualImportStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
  'totalDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of the documents that are qualified for importing.'),
})
  .describe('Metadata of the import document operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema = type({})
  .describe('Response of the import document operation.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse =
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata for the long running operation.',
  ),
})
  .describe('The long running operation metadata for the ImportProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema = type({
  'processorVersion?': type('string').describe('The destination processor version name.'),
})
  .describe('The response message for the ImportProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema = type({
  'datasetInconsistencyType?': type(
    "'DATASET_INCONSISTENCY_TYPE_UNSPECIFIED' | 'DATASET_INCONSISTENCY_TYPE_NO_STORAGE_MARKER'",
  ).describe('The type of the inconsistency of the dataset.'),
  'status?': GoogleRpcStatusSchema.describe(
    'The status of resyncing the dataset with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
  ),
})
  .describe('Resync status against inconsistency types on the dataset level.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus =
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema =
  type({
    'documentId?': GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.describe(
      'The document identifier.',
    ),
    'documentInconsistencyType?': type(
      "'DOCUMENT_INCONSISTENCY_TYPE_UNSPECIFIED' | 'DOCUMENT_INCONSISTENCY_TYPE_INVALID_DOCPROTO' | 'DOCUMENT_INCONSISTENCY_TYPE_MISMATCHED_METADATA' | 'DOCUMENT_INCONSISTENCY_TYPE_NO_PAGE_IMAGE'",
    ).describe('The type of document inconsistency.'),
    'status?': GoogleRpcStatusSchema.describe(
      'The status of resyncing the document with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
    ),
  })
    .describe('Resync status for each document per inconsistency type.')
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus =
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'datasetResyncStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema,
  )
    .array()
    .describe(
      'The list of dataset resync statuses. Not checked when `dataset_documents` is specified in ResyncRequest.',
    ),
  'individualDocumentResyncStatuses?': type(
    GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema,
  )
    .array()
    .describe(
      'The list of document resync statuses. The same document could have multiple `individual_document_resync_statuses` if it has multiple inconsistencies.',
    ),
})
  .describe('The metadata proto of ResyncDataset method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema = type({})
  .describe('The response proto of ResyncDataset method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse =
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema = type({})
  .describe('Response message for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  type({
    'datasetErrorCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The total number of dataset errors.'),
    'datasetErrors?': type(GoogleRpcStatusSchema)
      .array()
      .describe(
        'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      ),
    'documentErrorCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The total number of document errors.'),
    'documentErrors?': type(GoogleRpcStatusSchema)
      .array()
      .describe(
        'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      ),
  })
    .describe(
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
    )
    .configure({
      ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation',
    })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation =
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.infer

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'testDatasetValidation?':
    GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The test dataset validation information.',
    ),
  'trainingDatasetValidation?':
    GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The training dataset validation information.',
    ),
})
  .describe('The metadata that represents a processor version being created.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema = type({
  'processorVersion?': type('string').describe(
    'The resource name of the processor version produced by training.',
  ),
})
  .describe('The response for the TrainProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
}).configure({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for updating the human review configuration.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema.infer

export const GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for UpdateLabelerPool.')
  .configure({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata =
  typeof GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1HumanReviewStatusSchema = type({
  'humanReviewOperation?': type('string').describe(
    'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'SKIPPED' | 'VALIDATION_PASSED' | 'IN_PROGRESS' | 'ERROR'",
  ).describe('The state of human review on the processing request.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the human review state.',
  ),
})
  .describe('The status of human review on a processed document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1HumanReviewStatus' })

export type GoogleCloudDocumentaiV1HumanReviewStatus =
  typeof GoogleCloudDocumentaiV1HumanReviewStatusSchema.infer

export const GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema = type({
  'humanReviewStatus?': GoogleCloudDocumentaiV1HumanReviewStatusSchema.describe(
    'The status of human review on the processed document.',
  ),
  'inputGcsSource?': type('string').describe(
    'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
  ),
  'outputGcsDestination?': type('string').describe(
    'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
  ),
  'status?': GoogleRpcStatusSchema.describe('The status processing the document.'),
})
  .describe('The status of a each individual document in the batch process.')
  .configure({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus' })

export type GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus =
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema.infer

export const GoogleCloudDocumentaiV1BatchProcessMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'individualProcessStatuses?': type(
    GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'WAITING' | 'RUNNING' | 'SUCCEEDED' | 'CANCELLING' | 'CANCELLED' | 'FAILED'",
  ).describe('The state of the current batch processing.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The long running operation metadata for batch process method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadata' })

export type GoogleCloudDocumentaiV1BatchProcessMetadata =
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataSchema.infer

export const GoogleCloudDocumentaiV1BatchProcessResponseSchema = type({})
  .describe('Response message for batch process document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1BatchProcessResponse' })

export type GoogleCloudDocumentaiV1BatchProcessResponse =
  typeof GoogleCloudDocumentaiV1BatchProcessResponseSchema.infer

export const GoogleCloudDocumentaiV1CommonOperationMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'resource?': type('string').describe('A related resource to this operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELLING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the operation.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The common metadata for long running operations.')
  .configure({ ref: 'GoogleCloudDocumentaiV1CommonOperationMetadata' })

export type GoogleCloudDocumentaiV1CommonOperationMetadata =
  typeof GoogleCloudDocumentaiV1CommonOperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiV1DeleteProcessorMetadata =
  typeof GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1DeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1DeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1DisableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for disable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1DisableProcessorMetadata' })

export type GoogleCloudDocumentaiV1DisableProcessorMetadata =
  typeof GoogleCloudDocumentaiV1DisableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1DisableProcessorResponseSchema = type({})
  .describe(
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1DisableProcessorResponse' })

export type GoogleCloudDocumentaiV1DisableProcessorResponse =
  typeof GoogleCloudDocumentaiV1DisableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiV1EnableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for enable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1EnableProcessorMetadata' })

export type GoogleCloudDocumentaiV1EnableProcessorMetadata =
  typeof GoogleCloudDocumentaiV1EnableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1EnableProcessorResponseSchema = type({})
  .describe(
    'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1EnableProcessorResponse' })

export type GoogleCloudDocumentaiV1EnableProcessorResponse =
  typeof GoogleCloudDocumentaiV1EnableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema = type({
  'evaluation?': type('string').describe('The resource name of the created evaluation.'),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'questionId?': type('string').describe('The Crowd Compute question ID.'),
})
  .describe('The long running operation metadata for review document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata' })

export type GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata =
  typeof GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1ReviewDocumentResponseSchema = type({
  'gcsDestination?': type('string').describe(
    'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
  ),
  'rejectionReason?': type('string').describe('The reason why the review is rejected by reviewer.'),
  'state?': type("'STATE_UNSPECIFIED' | 'REJECTED' | 'SUCCEEDED'").describe(
    'The state of the review operation.',
  ),
})
  .describe('Response message for review document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentResponse' })

export type GoogleCloudDocumentaiV1ReviewDocumentResponse =
  typeof GoogleCloudDocumentaiV1ReviewDocumentResponseSchema.infer

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema = type({})
  .describe('Response message for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema = type({
  'datasetErrorCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of dataset errors.'),
  'datasetErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
    ),
  'documentErrorCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of document errors.'),
  'documentErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
    ),
})
  .describe(
    'The dataset validation information. This includes any and all errors with documents and the dataset.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation =
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.infer

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'testDatasetValidation?':
    GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The test dataset validation information.',
    ),
  'trainingDatasetValidation?':
    GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The training dataset validation information.',
    ),
})
  .describe('The metadata that represents a processor version being created.')
  .configure({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema = type({
  'processorVersion?': type('string').describe(
    'The resource name of the processor version produced by training.',
  ),
})
  .describe('The response for the TrainProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1UndeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta1BarcodeSchema = type({
  'format?': type('string').describe(
    'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
  ),
  'rawValue?': type('string').describe(
    "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
  ),
  'valueFormat?': type('string').describe(
    "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
  ),
})
  .describe('Encodes the detailed information of a barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1Barcode' })

export type GoogleCloudDocumentaiV1beta1Barcode =
  typeof GoogleCloudDocumentaiV1beta1BarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta1GcsSourceSchema = type({ 'uri?': 'string' })
  .describe('The Google Cloud Storage location where the input file will be read from.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1GcsSource' })

export type GoogleCloudDocumentaiV1beta1GcsSource =
  typeof GoogleCloudDocumentaiV1beta1GcsSourceSchema.infer

export const GoogleCloudDocumentaiV1beta1InputConfigSchema = type({
  'gcsSource?': GoogleCloudDocumentaiV1beta1GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from. This must be a single file.',
  ),
  'mimeType?': type('string').describe(
    'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1InputConfig' })

export type GoogleCloudDocumentaiV1beta1InputConfig =
  typeof GoogleCloudDocumentaiV1beta1InputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta1GcsDestinationSchema = type({ 'uri?': 'string' })
  .describe('The Google Cloud Storage location where the output file will be written to.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1GcsDestination' })

export type GoogleCloudDocumentaiV1beta1GcsDestination =
  typeof GoogleCloudDocumentaiV1beta1GcsDestinationSchema.infer

export const GoogleCloudDocumentaiV1beta1OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDocumentaiV1beta1GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output to.',
  ),
  'pagesPerShard?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1OutputConfig' })

export type GoogleCloudDocumentaiV1beta1OutputConfig =
  typeof GoogleCloudDocumentaiV1beta1OutputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema = type({
  'inputConfig?': GoogleCloudDocumentaiV1beta1InputConfigSchema.describe(
    'Information about the input file. This is the same as the corresponding input config in the request.',
  ),
  'outputConfig?': GoogleCloudDocumentaiV1beta1OutputConfigSchema.describe(
    'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
  ),
})
  .describe('Response to a single document processing request.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1ProcessDocumentResponse' })

export type GoogleCloudDocumentaiV1beta1ProcessDocumentResponse =
  typeof GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema.infer

export const GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema = type({
  'responses?': type(GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema)
    .array()
    .describe('Responses for each individual document.'),
})
  .describe(
    'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse' })

export type GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse =
  typeof GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiV1beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate (starts from the top of the image).'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta1NormalizedVertex =
  typeof GoogleCloudDocumentaiV1beta1NormalizedVertexSchema.infer

export const GoogleCloudDocumentaiV1beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate (starts from the top of the image).',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1Vertex' })

export type GoogleCloudDocumentaiV1beta1Vertex =
  typeof GoogleCloudDocumentaiV1beta1VertexSchema.infer

export const GoogleCloudDocumentaiV1beta1BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudDocumentaiV1beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudDocumentaiV1beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1BoundingPoly' })

export type GoogleCloudDocumentaiV1beta1BoundingPoly =
  typeof GoogleCloudDocumentaiV1beta1BoundingPolySchema.infer

export const GoogleTypePostalAddressSchema = type({
  'addressLines?': type('string[]').describe(
    'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
  ),
  'administrativeArea?': type('string').describe(
    'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
  ),
  'languageCode?': type('string').describe(
    'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
  ),
  'locality?': type('string').describe(
    'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
  ),
  'organization?': type('string').describe(
    'Optional. The name of the organization at the address.',
  ),
  'postalCode?': type('string').describe(
    'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
  ),
  'recipients?': type('string[]').describe(
    'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
  ),
  'regionCode?': type('string').describe(
    'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
  ),
  'sortingCode?': type('string').describe(
    'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
  ),
  'sublocality?': type('string').describe(
    'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
  ),
})
  .describe(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  )
  .configure({ ref: 'GoogleTypePostalAddress' })

export type GoogleTypePostalAddress = typeof GoogleTypePostalAddressSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
})
  .describe(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  )
  .configure({ ref: 'GoogleTypeDate' })

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleTypeTimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
})
  .describe(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  )
  .configure({ ref: 'GoogleTypeTimeZone' })

export type GoogleTypeTimeZone = typeof GoogleTypeTimeZoneSchema.infer

export const GoogleTypeDateTimeSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
  ),
  'timeZone?': GoogleTypeTimeZoneSchema.describe('Time zone.'),
  'utcOffset?': type('string').describe(
    'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
  ),
})
  .describe(
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  )
  .configure({ ref: 'GoogleTypeDateTime' })

export type GoogleTypeDateTime = typeof GoogleTypeDateTimeSchema.infer

export const GoogleTypeMoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
})
  .describe('Represents an amount of money with its currency type.')
  .configure({ ref: 'GoogleTypeMoney' })

export type GoogleTypeMoney = typeof GoogleTypeMoneySchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema = type({
  'addressValue?': GoogleTypePostalAddressSchema.describe(
    'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
  ),
  'booleanValue?': type('boolean').describe(
    'Boolean value. Can be used for entities with binary values, or for checkboxes.',
  ),
  'dateValue?': GoogleTypeDateSchema.describe(
    'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
  ),
  'datetimeValue?': GoogleTypeDateTimeSchema.describe(
    'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
  ),
  'floatValue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Float value.'),
  'integerValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Integer value.',
  ),
  'moneyValue?': GoogleTypeMoneySchema.describe(
    'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
  ),
  'text?': type('string').describe(
    'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
  ),
})
  .describe('Parsed and normalized entity value.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue =
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta1BoundingPolySchema.describe(
    'Optional. Identifies the bounding polygon of a layout element on the page.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.'),
  'layoutId?': type('string').describe('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
  'layoutType?': type(
    "'LAYOUT_TYPE_UNSPECIFIED' | 'BLOCK' | 'PARAGRAPH' | 'LINE' | 'TOKEN' | 'VISUAL_ELEMENT' | 'TABLE' | 'FORM_FIELD'",
  ).describe('Optional. The type of the layout element that is being referenced if any.'),
  'page?': type('string').describe(
    'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
  ),
})
  .describe('Represents a weak reference to a page element within a document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema = type({
  'pageRefs?': type(GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema)
    .array()
    .describe('One or more references to visual page elements'),
})
  .describe(
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchor =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the parent provenance.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The index of the index into current revision's parent_ids list.",
  ),
})
  .describe(
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta1DocumentProvenanceParent =
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of this operation. Needs to be unique within the scope of the revision.',
  ),
  'parents?': type(GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema)
    .array()
    .describe('References to the original elements that are replaced.'),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the revision that produced this element.',
  ),
  'type?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'ADD' | 'REMOVE' | 'UPDATE' | 'REPLACE' | 'EVAL_REQUESTED' | 'EVAL_APPROVED' | 'EVAL_SKIPPED'",
  ).describe('The type of provenance operation.'),
})
  .describe(
    'Structure to identify provenance relationships between annotations in different revisions.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta1DocumentProvenance =
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema = type({
  'endIndex?': type('string').describe(
    'TextSegment half open end UTF-8 char index in the Document.text.',
  ),
  'startIndex?': type('string').describe(
    'TextSegment start UTF-8 char index in the Document.text.',
  ),
})
  .describe(
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment =
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema = type({
  'content?': type('string').describe(
    'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
  ),
  'textSegments?': type(GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema)
    .array()
    .describe('The text segments from the Document.text.'),
})
  .describe('Text reference indexing into the Document.text.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchor =
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentEntitySchema = scope({
  GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema:
    GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema,
  GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema:
    GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema,
  GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema:
    GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
  GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema:
    GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema,
  GoogleCloudDocumentaiV1beta1DocumentEntitySchema: [
    {
      'confidence?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
      'id?': [
        'string',
        '@',
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
      ],
      'mentionId?': ['string', '@', 'Optional. Deprecated. Use `id` field instead.'],
      'mentionText?': [
        'string',
        '@',
        'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
      ],
      'normalizedValue?': [
        'GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema',
        '@',
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      ],
      'pageAnchor?': [
        'GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema',
        '@',
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      ],
      'properties?': [
        'GoogleCloudDocumentaiV1beta1DocumentEntitySchema[]',
        '@',
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
      ],
      'provenance?': [
        'GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema',
        '@',
        'Optional. The history of this annotation.',
      ],
      'redacted?': [
        'boolean',
        '@',
        'Optional. Whether the entity will be redacted for de-identification purposes.',
      ],
      'textAnchor?': [
        'GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema',
        '@',
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      ],
      'type?': ['string', '@', 'Required. Entity type from a schema e.g. `Address`.'],
    },
    '@',
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
  ],
})
  .export()
  .GoogleCloudDocumentaiV1beta1DocumentEntitySchema.configure({
    ref: 'GoogleCloudDocumentaiV1beta1DocumentEntity',
  })

export type GoogleCloudDocumentaiV1beta1DocumentEntity =
  typeof GoogleCloudDocumentaiV1beta1DocumentEntitySchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema = type({
  'objectId?': type('string').describe('Object entity id.'),
  'relation?': type('string').describe('Relationship description.'),
  'subjectId?': type('string').describe('Subject entity id.'),
})
  .describe('Relationship between Entities.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityRelation =
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range `[0, 1]`.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta1BoundingPolySchema.describe(
    'The bounding polygon for the Layout.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    ),
  'orientation?': type(
    "'ORIENTATION_UNSPECIFIED' | 'PAGE_UP' | 'PAGE_RIGHT' | 'PAGE_DOWN' | 'PAGE_LEFT'",
  ).describe('Detected orientation for the Layout.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
})
  .describe('Visual element describing a layout unit on a page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta1DocumentPageLayout =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Block.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta1DocumentPageBlock =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema = type({
  'barcode?': GoogleCloudDocumentaiV1beta1BarcodeSchema.describe(
    'Detailed barcode information of the DetectedBarcode.',
  ),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe(
    'Layout for DetectedBarcode.',
  ),
})
  .describe('A detected barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema = type({
  'height?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page height.'),
  'unit?': type('string').describe('Dimension unit.'),
  'width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page width.'),
})
  .describe('Dimension for the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDimension =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema = type({
  'correctedKeyText?': type('string').describe(
    'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
  ),
  'correctedValueText?': type('string').describe(
    'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
  ),
  'fieldName?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe(
    'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
  ),
  'fieldValue?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe(
    'Layout for the FormField value.',
  ),
  'nameDetectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for name together with confidence.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
  'valueDetectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for value together with confidence.'),
  'valueType?': type('string').describe(
    'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
  ),
})
  .describe('A form field detected on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta1DocumentPageFormField =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageImageSchema = type({
  'content?': type('string').describe('Raw byte content of the image.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the image in pixels.',
  ),
  'mimeType?': type('string').describe('Encoding mime type for the image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the image in pixels.',
  ),
})
  .describe('Rendered image contents for this page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImage =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
    ),
  'type?': type('string').describe(
    'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
  ),
})
  .describe('Image Quality Defects')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema = type({
  'detectedDefects?': type(
    GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema,
  )
    .array()
    .describe('A list of detected defects.'),
  'qualityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
})
  .describe('Image Quality Scores for the page image')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageLineSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Line.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta1DocumentPageLine =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLineSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Paragraph.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A collection of lines that a human would perceive as a paragraph.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta1DocumentPageParagraph =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Symbol.'),
})
  .describe('A detected symbol.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta1DocumentPageSymbol =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema = type({
  'colSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many columns this cell spans.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for TableCell.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many rows this cell spans.',
  ),
})
  .describe('A cell representation inside the table.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema = type({
  'cells?': type(GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema)
    .array()
    .describe('Cells that make up this row.'),
})
  .describe('A row of table cells.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageTableSchema = type({
  'bodyRows?': type(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema)
    .array()
    .describe('Body rows of the table.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'headerRows?': type(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema)
    .array()
    .describe('Header rows of the table.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Table.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this table.',
  ),
})
  .describe('A table representation similar to HTML table structure.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTable =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'SPACE' | 'WIDE_SPACE' | 'HYPHEN'").describe(
    'Detected break type.',
  ),
})
  .describe('Detected break at the end of a Token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema = type({
  'detectedBreak?': GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema.describe(
    'Detected break at the end of a Token.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for Token.'),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A detected token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta1DocumentPageToken =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema = type({
  'cols?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of columns in the matrix.',
  ),
  'data?': type('string').describe('The matrix data.'),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the matrix.',
  ),
  'type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
  ),
})
  .describe(
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta1DocumentPageMatrix =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe(
    'Layout for VisualElement.',
  ),
  'type?': type('string').describe('Type of the VisualElement.'),
})
  .describe('Detected non-text visual elements e.g. checkbox, signature etc. on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta1DocumentPageVisualElement =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentPageSchema = type({
  'blocks?': type(GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema)
    .array()
    .describe(
      'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  'detectedBarcodes?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema)
    .array()
    .describe('A list of detected barcodes.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'dimension?': GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema.describe(
    'Physical dimension of the page.',
  ),
  'formFields?': type(GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema)
    .array()
    .describe('A list of visually detected form fields on the page.'),
  'image?': GoogleCloudDocumentaiV1beta1DocumentPageImageSchema.describe(
    'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
  ),
  'imageQualityScores?':
    GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema.describe(
      'Image Quality Scores.',
    ),
  'layout?': GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.describe('Layout for the page.'),
  'lines?': type(GoogleCloudDocumentaiV1beta1DocumentPageLineSchema)
    .array()
    .describe(
      'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    ),
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
  ),
  'paragraphs?': type(GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema)
    .array()
    .describe(
      'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    ),
  'provenance?': GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.describe(
    'The history of this page.',
  ),
  'symbols?': type(GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema)
    .array()
    .describe('A list of visually detected symbols on the page.'),
  'tables?': type(GoogleCloudDocumentaiV1beta1DocumentPageTableSchema)
    .array()
    .describe('A list of visually detected tables on the page.'),
  'tokens?': type(GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema)
    .array()
    .describe('A list of visually detected tokens on the page.'),
  'transforms?': type(GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema)
    .array()
    .describe(
      'Transformation matrices that were applied to the original document image to produce Page.image.',
    ),
  'visualElements?': type(GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema)
    .array()
    .describe(
      'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    ),
})
  .describe('A page in a Document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPage' })

export type GoogleCloudDocumentaiV1beta1DocumentPage =
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema = type({
  'state?': type('string').describe(
    'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
  ),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
  ),
})
  .describe('Human Review information of the document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview =
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentRevisionSchema = type({
  'agent?': type('string').describe(
    'If the change was made by a person specify the name or id of that person.',
  ),
  'createTime?': type('string').describe(
    'The time that the revision was created, internally generated by doc proto storage at the time of create.',
  ),
  'humanReview?': GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema.describe(
    'Human Review information of this revision.',
  ),
  'id?': type('string').describe(
    'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
  ),
  'parent?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    ),
  'parentIds?': type('string[]').describe(
    'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
  ),
  'processor?': type('string').describe(
    'If the annotation was made by processor identify the processor by its resource name.',
  ),
})
  .describe('Contains past or forward revisions of this document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevision' })

export type GoogleCloudDocumentaiV1beta1DocumentRevision =
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema = type({
  'shardCount?': type('string').describe('Total number of shards.'),
  'shardIndex?': type('string').describe('The 0-based index of this shard.'),
  'textOffset?': type('string').describe(
    'The index of the first character in Document.text in the overall document global text.',
  ),
})
  .describe(
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta1DocumentShardInfo =
  typeof GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema = type({
  'changedText?': type('string').describe(
    'The text that replaces the text identified in the `text_anchor`.',
  ),
  'provenance?': type(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema)
    .array()
    .describe('The history of this annotation.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.describe(
    'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
  ),
})
  .describe('This message is used for text changes aka. OCR corrections.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta1DocumentTextChange =
  typeof GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema.infer

export const GoogleTypeColorSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    ),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
})
  .describe(
    "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  )
  .configure({ ref: 'GoogleTypeColor' })

export type GoogleTypeColor = typeof GoogleTypeColorSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema = type({
  'size?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Font size for the text.'),
  'unit?': type('string').describe(
    'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
  ),
})
  .describe('Font size with unit.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta1DocumentStyleFontSize =
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentStyleSchema = type({
  'backgroundColor?': GoogleTypeColorSchema.describe('Text background color.'),
  'color?': GoogleTypeColorSchema.describe('Text color.'),
  'fontFamily?': type('string').describe(
    'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
  ),
  'fontSize?': GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema.describe('Font size.'),
  'fontWeight?': type('string').describe(
    'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
  ),
  'textAnchor?': GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
  'textDecoration?': type('string').describe(
    'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
  ),
  'textStyle?': type('string').describe(
    'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
  ),
})
  .describe(
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyle' })

export type GoogleCloudDocumentaiV1beta1DocumentStyle =
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleSchema.infer

export const GoogleCloudDocumentaiV1beta1DocumentSchema = type({
  'content?': type('string').describe(
    'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
  ),
  'entities?': type(GoogleCloudDocumentaiV1beta1DocumentEntitySchema)
    .array()
    .describe(
      'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    ),
  'entityRelations?': type(GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema)
    .array()
    .describe('Placeholder. Relationship among Document.entities.'),
  'error?': GoogleRpcStatusSchema.describe(
    'Any error that occurred while processing this document.',
  ),
  'mimeType?': type('string').describe(
    'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
  ),
  'pages?': type(GoogleCloudDocumentaiV1beta1DocumentPageSchema)
    .array()
    .describe('Visual page layout for the Document.'),
  'revisions?': type(GoogleCloudDocumentaiV1beta1DocumentRevisionSchema)
    .array()
    .describe('Placeholder. Revision history of this document.'),
  'shardInfo?': GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema.describe(
    'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
  ),
  'text?': type('string').describe(
    'Optional. UTF-8 encoded text in reading order from the document.',
  ),
  'textChanges?': type(GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema)
    .array()
    .describe(
      'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    ),
  'textStyles?': type(GoogleCloudDocumentaiV1beta1DocumentStyleSchema)
    .array()
    .describe('Styles for the Document.text.'),
  'uri?': type('string').describe(
    'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
  ),
})
  .describe(
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1Document' })

export type GoogleCloudDocumentaiV1beta1Document =
  typeof GoogleCloudDocumentaiV1beta1DocumentSchema.infer

export const GoogleCloudDocumentaiV1beta1OperationMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACCEPTED' | 'WAITING' | 'RUNNING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
  ).describe('The state of the current batch processing.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('Contains metadata for the BatchProcessDocuments operation.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta1OperationMetadata' })

export type GoogleCloudDocumentaiV1beta1OperationMetadata =
  typeof GoogleCloudDocumentaiV1beta1OperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta2BarcodeSchema = type({
  'format?': type('string').describe(
    'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
  ),
  'rawValue?': type('string').describe(
    "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
  ),
  'valueFormat?': type('string').describe(
    "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
  ),
})
  .describe('Encodes the detailed information of a barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2Barcode' })

export type GoogleCloudDocumentaiV1beta2Barcode =
  typeof GoogleCloudDocumentaiV1beta2BarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta2GcsSourceSchema = type({ 'uri?': 'string' })
  .describe('The Google Cloud Storage location where the input file will be read from.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2GcsSource' })

export type GoogleCloudDocumentaiV1beta2GcsSource =
  typeof GoogleCloudDocumentaiV1beta2GcsSourceSchema.infer

export const GoogleCloudDocumentaiV1beta2InputConfigSchema = type({
  'contents?': type('string').describe(
    'Content in bytes, represented as a stream of bytes. Note: As with all `bytes` fields, proto buffer messages use a pure binary representation, whereas JSON representations use base64. This field only works for synchronous ProcessDocument method.',
  ),
  'gcsSource?': GoogleCloudDocumentaiV1beta2GcsSourceSchema.describe(
    'The Google Cloud Storage location to read the input from. This must be a single file.',
  ),
  'mimeType?': type('string').describe(
    'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
  ),
})
  .describe('The desired input location and metadata.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2InputConfig' })

export type GoogleCloudDocumentaiV1beta2InputConfig =
  typeof GoogleCloudDocumentaiV1beta2InputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta2GcsDestinationSchema = type({ 'uri?': 'string' })
  .describe('The Google Cloud Storage location where the output file will be written to.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2GcsDestination' })

export type GoogleCloudDocumentaiV1beta2GcsDestination =
  typeof GoogleCloudDocumentaiV1beta2GcsDestinationSchema.infer

export const GoogleCloudDocumentaiV1beta2OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDocumentaiV1beta2GcsDestinationSchema.describe(
    'The Google Cloud Storage location to write the output to.',
  ),
  'pagesPerShard?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
  ),
})
  .describe('The desired output location and metadata.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2OutputConfig' })

export type GoogleCloudDocumentaiV1beta2OutputConfig =
  typeof GoogleCloudDocumentaiV1beta2OutputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema = type({
  'inputConfig?': GoogleCloudDocumentaiV1beta2InputConfigSchema.describe(
    'Information about the input file. This is the same as the corresponding input config in the request.',
  ),
  'outputConfig?': GoogleCloudDocumentaiV1beta2OutputConfigSchema.describe(
    'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
  ),
})
  .describe('Response to a single document processing request.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2ProcessDocumentResponse' })

export type GoogleCloudDocumentaiV1beta2ProcessDocumentResponse =
  typeof GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema.infer

export const GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema = type({
  'responses?': type(GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema)
    .array()
    .describe('Responses for each individual document.'),
})
  .describe(
    'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse' })

export type GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse =
  typeof GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema.infer

export const GoogleCloudDocumentaiV1beta2NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate (starts from the top of the image).'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta2NormalizedVertex =
  typeof GoogleCloudDocumentaiV1beta2NormalizedVertexSchema.infer

export const GoogleCloudDocumentaiV1beta2VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate (starts from the top of the image).',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2Vertex' })

export type GoogleCloudDocumentaiV1beta2Vertex =
  typeof GoogleCloudDocumentaiV1beta2VertexSchema.infer

export const GoogleCloudDocumentaiV1beta2BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudDocumentaiV1beta2NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudDocumentaiV1beta2VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2BoundingPoly' })

export type GoogleCloudDocumentaiV1beta2BoundingPoly =
  typeof GoogleCloudDocumentaiV1beta2BoundingPolySchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema = type({
  'addressValue?': GoogleTypePostalAddressSchema.describe(
    'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
  ),
  'booleanValue?': type('boolean').describe(
    'Boolean value. Can be used for entities with binary values, or for checkboxes.',
  ),
  'dateValue?': GoogleTypeDateSchema.describe(
    'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
  ),
  'datetimeValue?': GoogleTypeDateTimeSchema.describe(
    'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
  ),
  'floatValue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Float value.'),
  'integerValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Integer value.',
  ),
  'moneyValue?': GoogleTypeMoneySchema.describe(
    'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
  ),
  'text?': type('string').describe(
    'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
  ),
})
  .describe('Parsed and normalized entity value.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue =
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta2BoundingPolySchema.describe(
    'Optional. Identifies the bounding polygon of a layout element on the page.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.'),
  'layoutId?': type('string').describe('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
  'layoutType?': type(
    "'LAYOUT_TYPE_UNSPECIFIED' | 'BLOCK' | 'PARAGRAPH' | 'LINE' | 'TOKEN' | 'VISUAL_ELEMENT' | 'TABLE' | 'FORM_FIELD'",
  ).describe('Optional. The type of the layout element that is being referenced if any.'),
  'page?': type('string').describe(
    'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
  ),
})
  .describe('Represents a weak reference to a page element within a document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema = type({
  'pageRefs?': type(GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema)
    .array()
    .describe('One or more references to visual page elements'),
})
  .describe(
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchor =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the parent provenance.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The index of the index into current revision's parent_ids list.",
  ),
})
  .describe(
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta2DocumentProvenanceParent =
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of this operation. Needs to be unique within the scope of the revision.',
  ),
  'parents?': type(GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema)
    .array()
    .describe('References to the original elements that are replaced.'),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the revision that produced this element.',
  ),
  'type?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'ADD' | 'REMOVE' | 'UPDATE' | 'REPLACE' | 'EVAL_REQUESTED' | 'EVAL_APPROVED' | 'EVAL_SKIPPED'",
  ).describe('The type of provenance operation.'),
})
  .describe(
    'Structure to identify provenance relationships between annotations in different revisions.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta2DocumentProvenance =
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema = type({
  'endIndex?': type('string').describe(
    'TextSegment half open end UTF-8 char index in the Document.text.',
  ),
  'startIndex?': type('string').describe(
    'TextSegment start UTF-8 char index in the Document.text.',
  ),
})
  .describe(
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment =
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema = type({
  'content?': type('string').describe(
    'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
  ),
  'textSegments?': type(GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema)
    .array()
    .describe('The text segments from the Document.text.'),
})
  .describe('Text reference indexing into the Document.text.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchor =
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentEntitySchema = scope({
  GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema:
    GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema,
  GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema:
    GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema,
  GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema:
    GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
  GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema:
    GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema,
  GoogleCloudDocumentaiV1beta2DocumentEntitySchema: [
    {
      'confidence?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
      'id?': [
        'string',
        '@',
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
      ],
      'mentionId?': ['string', '@', 'Optional. Deprecated. Use `id` field instead.'],
      'mentionText?': [
        'string',
        '@',
        'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
      ],
      'normalizedValue?': [
        'GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema',
        '@',
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      ],
      'pageAnchor?': [
        'GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema',
        '@',
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      ],
      'properties?': [
        'GoogleCloudDocumentaiV1beta2DocumentEntitySchema[]',
        '@',
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
      ],
      'provenance?': [
        'GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema',
        '@',
        'Optional. The history of this annotation.',
      ],
      'redacted?': [
        'boolean',
        '@',
        'Optional. Whether the entity will be redacted for de-identification purposes.',
      ],
      'textAnchor?': [
        'GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema',
        '@',
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      ],
      'type?': ['string', '@', 'Required. Entity type from a schema e.g. `Address`.'],
    },
    '@',
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
  ],
})
  .export()
  .GoogleCloudDocumentaiV1beta2DocumentEntitySchema.configure({
    ref: 'GoogleCloudDocumentaiV1beta2DocumentEntity',
  })

export type GoogleCloudDocumentaiV1beta2DocumentEntity =
  typeof GoogleCloudDocumentaiV1beta2DocumentEntitySchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema = type({
  'objectId?': type('string').describe('Object entity id.'),
  'relation?': type('string').describe('Relationship description.'),
  'subjectId?': type('string').describe('Subject entity id.'),
})
  .describe('Relationship between Entities.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityRelation =
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentLabelSchema = type({
  'automlModel?': type('string').describe(
    'Label is generated AutoML model. This field stores the full resource name of the AutoML model. Format: `projects/{project-id}/locations/{location-id}/models/{model-id}`',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence score between 0 and 1 for label assignment.'),
  'name?': type('string').describe(
    'Name of the label. When the label is generated from AutoML Text Classification model, this field represents the name of the category.',
  ),
})
  .describe(
    'Label attaches schema information and/or other metadata to segments within a Document. Multiple Labels on a single field can denote either different labels, different instances of the same label created at different times, or some combination of both.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentLabel' })

export type GoogleCloudDocumentaiV1beta2DocumentLabel =
  typeof GoogleCloudDocumentaiV1beta2DocumentLabelSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range `[0, 1]`.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta2BoundingPolySchema.describe(
    'The bounding polygon for the Layout.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    ),
  'orientation?': type(
    "'ORIENTATION_UNSPECIFIED' | 'PAGE_UP' | 'PAGE_RIGHT' | 'PAGE_DOWN' | 'PAGE_LEFT'",
  ).describe('Detected orientation for the Layout.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
})
  .describe('Visual element describing a layout unit on a page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta2DocumentPageLayout =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Block.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta2DocumentPageBlock =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema = type({
  'barcode?': GoogleCloudDocumentaiV1beta2BarcodeSchema.describe(
    'Detailed barcode information of the DetectedBarcode.',
  ),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe(
    'Layout for DetectedBarcode.',
  ),
})
  .describe('A detected barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema = type({
  'height?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page height.'),
  'unit?': type('string').describe('Dimension unit.'),
  'width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page width.'),
})
  .describe('Dimension for the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDimension =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema = type({
  'correctedKeyText?': type('string').describe(
    'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
  ),
  'correctedValueText?': type('string').describe(
    'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
  ),
  'fieldName?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe(
    'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
  ),
  'fieldValue?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe(
    'Layout for the FormField value.',
  ),
  'nameDetectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for name together with confidence.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
  'valueDetectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for value together with confidence.'),
  'valueType?': type('string').describe(
    'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
  ),
})
  .describe('A form field detected on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta2DocumentPageFormField =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageImageSchema = type({
  'content?': type('string').describe('Raw byte content of the image.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the image in pixels.',
  ),
  'mimeType?': type('string').describe('Encoding mime type for the image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the image in pixels.',
  ),
})
  .describe('Rendered image contents for this page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImage =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
    ),
  'type?': type('string').describe(
    'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
  ),
})
  .describe('Image Quality Defects')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema = type({
  'detectedDefects?': type(
    GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema,
  )
    .array()
    .describe('A list of detected defects.'),
  'qualityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
})
  .describe('Image Quality Scores for the page image')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageLineSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Line.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta2DocumentPageLine =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLineSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Paragraph.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A collection of lines that a human would perceive as a paragraph.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta2DocumentPageParagraph =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Symbol.'),
})
  .describe('A detected symbol.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta2DocumentPageSymbol =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema = type({
  'colSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many columns this cell spans.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for TableCell.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many rows this cell spans.',
  ),
})
  .describe('A cell representation inside the table.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema = type({
  'cells?': type(GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema)
    .array()
    .describe('Cells that make up this row.'),
})
  .describe('A row of table cells.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageTableSchema = type({
  'bodyRows?': type(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema)
    .array()
    .describe('Body rows of the table.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'headerRows?': type(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema)
    .array()
    .describe('Header rows of the table.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Table.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this table.',
  ),
})
  .describe('A table representation similar to HTML table structure.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTable =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'SPACE' | 'WIDE_SPACE' | 'HYPHEN'").describe(
    'Detected break type.',
  ),
})
  .describe('Detected break at the end of a Token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema = type({
  'detectedBreak?': GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema.describe(
    'Detected break at the end of a Token.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for Token.'),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A detected token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta2DocumentPageToken =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema = type({
  'cols?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of columns in the matrix.',
  ),
  'data?': type('string').describe('The matrix data.'),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the matrix.',
  ),
  'type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
  ),
})
  .describe(
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta2DocumentPageMatrix =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe(
    'Layout for VisualElement.',
  ),
  'type?': type('string').describe('Type of the VisualElement.'),
})
  .describe('Detected non-text visual elements e.g. checkbox, signature etc. on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta2DocumentPageVisualElement =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentPageSchema = type({
  'blocks?': type(GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema)
    .array()
    .describe(
      'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  'detectedBarcodes?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema)
    .array()
    .describe('A list of detected barcodes.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'dimension?': GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema.describe(
    'Physical dimension of the page.',
  ),
  'formFields?': type(GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema)
    .array()
    .describe('A list of visually detected form fields on the page.'),
  'image?': GoogleCloudDocumentaiV1beta2DocumentPageImageSchema.describe(
    'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
  ),
  'imageQualityScores?':
    GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema.describe(
      'Image Quality Scores.',
    ),
  'layout?': GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.describe('Layout for the page.'),
  'lines?': type(GoogleCloudDocumentaiV1beta2DocumentPageLineSchema)
    .array()
    .describe(
      'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    ),
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
  ),
  'paragraphs?': type(GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema)
    .array()
    .describe(
      'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    ),
  'provenance?': GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.describe(
    'The history of this page.',
  ),
  'symbols?': type(GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema)
    .array()
    .describe('A list of visually detected symbols on the page.'),
  'tables?': type(GoogleCloudDocumentaiV1beta2DocumentPageTableSchema)
    .array()
    .describe('A list of visually detected tables on the page.'),
  'tokens?': type(GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema)
    .array()
    .describe('A list of visually detected tokens on the page.'),
  'transforms?': type(GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema)
    .array()
    .describe(
      'Transformation matrices that were applied to the original document image to produce Page.image.',
    ),
  'visualElements?': type(GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema)
    .array()
    .describe(
      'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    ),
})
  .describe('A page in a Document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPage' })

export type GoogleCloudDocumentaiV1beta2DocumentPage =
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema = type({
  'state?': type('string').describe(
    'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
  ),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
  ),
})
  .describe('Human Review information of the document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview =
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentRevisionSchema = type({
  'agent?': type('string').describe(
    'If the change was made by a person specify the name or id of that person.',
  ),
  'createTime?': type('string').describe(
    'The time that the revision was created, internally generated by doc proto storage at the time of create.',
  ),
  'humanReview?': GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema.describe(
    'Human Review information of this revision.',
  ),
  'id?': type('string').describe(
    'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
  ),
  'parent?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    ),
  'parentIds?': type('string[]').describe(
    'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
  ),
  'processor?': type('string').describe(
    'If the annotation was made by processor identify the processor by its resource name.',
  ),
})
  .describe('Contains past or forward revisions of this document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevision' })

export type GoogleCloudDocumentaiV1beta2DocumentRevision =
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema = type({
  'shardCount?': type('string').describe('Total number of shards.'),
  'shardIndex?': type('string').describe('The 0-based index of this shard.'),
  'textOffset?': type('string').describe(
    'The index of the first character in Document.text in the overall document global text.',
  ),
})
  .describe(
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta2DocumentShardInfo =
  typeof GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema = type({
  'changedText?': type('string').describe(
    'The text that replaces the text identified in the `text_anchor`.',
  ),
  'provenance?': type(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema)
    .array()
    .describe('The history of this annotation.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.describe(
    'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
  ),
})
  .describe('This message is used for text changes aka. OCR corrections.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta2DocumentTextChange =
  typeof GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema = type({
  'size?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Font size for the text.'),
  'unit?': type('string').describe(
    'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
  ),
})
  .describe('Font size with unit.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta2DocumentStyleFontSize =
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentStyleSchema = type({
  'backgroundColor?': GoogleTypeColorSchema.describe('Text background color.'),
  'color?': GoogleTypeColorSchema.describe('Text color.'),
  'fontFamily?': type('string').describe(
    'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
  ),
  'fontSize?': GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema.describe('Font size.'),
  'fontWeight?': type('string').describe(
    'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
  ),
  'textAnchor?': GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
  'textDecoration?': type('string').describe(
    'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
  ),
  'textStyle?': type('string').describe(
    'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
  ),
})
  .describe(
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyle' })

export type GoogleCloudDocumentaiV1beta2DocumentStyle =
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleSchema.infer

export const GoogleCloudDocumentaiV1beta2DocumentSchema = type({
  'content?': type('string').describe(
    'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
  ),
  'entities?': type(GoogleCloudDocumentaiV1beta2DocumentEntitySchema)
    .array()
    .describe(
      'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    ),
  'entityRelations?': type(GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema)
    .array()
    .describe('Placeholder. Relationship among Document.entities.'),
  'error?': GoogleRpcStatusSchema.describe(
    'Any error that occurred while processing this document.',
  ),
  'labels?': type(GoogleCloudDocumentaiV1beta2DocumentLabelSchema)
    .array()
    .describe('Labels for this document.'),
  'mimeType?': type('string').describe(
    'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
  ),
  'pages?': type(GoogleCloudDocumentaiV1beta2DocumentPageSchema)
    .array()
    .describe('Visual page layout for the Document.'),
  'revisions?': type(GoogleCloudDocumentaiV1beta2DocumentRevisionSchema)
    .array()
    .describe('Placeholder. Revision history of this document.'),
  'shardInfo?': GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema.describe(
    'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
  ),
  'text?': type('string').describe(
    'Optional. UTF-8 encoded text in reading order from the document.',
  ),
  'textChanges?': type(GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema)
    .array()
    .describe(
      'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    ),
  'textStyles?': type(GoogleCloudDocumentaiV1beta2DocumentStyleSchema)
    .array()
    .describe('Styles for the Document.text.'),
  'uri?': type('string').describe(
    'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
  ),
})
  .describe(
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2Document' })

export type GoogleCloudDocumentaiV1beta2Document =
  typeof GoogleCloudDocumentaiV1beta2DocumentSchema.infer

export const GoogleCloudDocumentaiV1beta2OperationMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACCEPTED' | 'WAITING' | 'RUNNING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
  ).describe('The state of the current batch processing.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('Contains metadata for the BatchProcessDocuments operation.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta2OperationMetadata' })

export type GoogleCloudDocumentaiV1beta2OperationMetadata =
  typeof GoogleCloudDocumentaiV1beta2OperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3BarcodeSchema = type({
  'format?': type('string').describe(
    'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
  ),
  'rawValue?': type('string').describe(
    "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
  ),
  'valueFormat?': type('string').describe(
    "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
  ),
})
  .describe('Encodes the detailed information of a barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3Barcode' })

export type GoogleCloudDocumentaiV1beta3Barcode =
  typeof GoogleCloudDocumentaiV1beta3BarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta3GcsDocumentSchema = type({
  'gcsUri?': type('string').describe('The Cloud Storage object uri.'),
  'mimeType?': type('string').describe('An IANA MIME type (RFC6838) of the content.'),
})
  .describe('Specifies a document stored on Cloud Storage.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocument' })

export type GoogleCloudDocumentaiV1beta3GcsDocument =
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentSchema.infer

export const GoogleCloudDocumentaiV1beta3GcsDocumentsSchema = type({
  'documents?': type(GoogleCloudDocumentaiV1beta3GcsDocumentSchema)
    .array()
    .describe('The list of documents.'),
})
  .describe('Specifies a set of documents on Cloud Storage.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocuments' })

export type GoogleCloudDocumentaiV1beta3GcsDocuments =
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentsSchema.infer

export const GoogleCloudDocumentaiV1beta3GcsPrefixSchema = type({
  'gcsUriPrefix?': type('string').describe('The URI prefix.'),
})
  .describe('Specifies all documents on Cloud Storage with a common prefix.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3GcsPrefix' })

export type GoogleCloudDocumentaiV1beta3GcsPrefix =
  typeof GoogleCloudDocumentaiV1beta3GcsPrefixSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema = type({
  'gcsDocuments?': GoogleCloudDocumentaiV1beta3GcsDocumentsSchema.describe(
    'The set of documents individually specified on Cloud Storage.',
  ),
  'gcsPrefix?': GoogleCloudDocumentaiV1beta3GcsPrefixSchema.describe(
    'The set of documents that match the specified Cloud Storage `gcs_prefix`.',
  ),
})
  .describe('The common config to specify a set of documents used as input.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig =
  typeof GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema = type({
  'humanReviewOperation?': type('string').describe(
    'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'SKIPPED' | 'VALIDATION_PASSED' | 'IN_PROGRESS' | 'ERROR'",
  ).describe('The state of human review on the processing request.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the human review state.',
  ),
})
  .describe('The status of human review on a processed document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3HumanReviewStatus' })

export type GoogleCloudDocumentaiV1beta3HumanReviewStatus =
  typeof GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema = type({
  'humanReviewOperation?': type('string').describe(
    'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
  ),
  'humanReviewStatus?': GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.describe(
    'The status of human review on the processed document.',
  ),
  'inputGcsSource?': type('string').describe(
    'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
  ),
  'outputGcsDestination?': type('string').describe(
    'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
  ),
  'status?': GoogleRpcStatusSchema.describe('The status processing the document.'),
})
  .describe('The status of a each individual document in the batch process.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'individualProcessStatuses?': type(
    GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema,
  )
    .array()
    .describe('The list of response details of each document.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'WAITING' | 'RUNNING' | 'SUCCEEDED' | 'CANCELLING' | 'CANCELLED' | 'FAILED'",
  ).describe('The state of the current batch processing.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The long running operation metadata for batch process method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadata' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadata =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema =
  type({
    'pagesOverlap?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of overlapping pages between consecutive shards.',
    ),
    'pagesPerShard?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of pages per shard.',
    ),
  })
    .describe('The sharding config for the output document.')
    .configure({
      ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig',
    })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig =
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema = type({
  'fieldMask?': type('string').describe(
    'Specifies which fields to include in the output documents. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.',
  ),
  'gcsUri?': type('string').describe('The Cloud Storage uri (a directory) of the output.'),
  'shardingConfig?':
    GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema.describe(
      'Specifies the sharding config for the output document.',
    ),
})
  .describe('The configuration used when outputting documents.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig =
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema = type({
  'gcsOutputConfig?':
    GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema.describe(
      'Output config to write the results to Cloud Storage.',
    ),
})
  .describe(
    'Config that controls the output of documents. All documents will be written as a JSON file.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfig' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfig =
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema = type({
  'gcsSource?': type('string').describe(
    'The Cloud Storage location as the source of the document.',
  ),
  'mimeType?': type('string').describe(
    'Mimetype of the input. If the input is a raw document, the supported mimetypes are application/pdf, image/tiff, and image/gif. If the input is a [Document] proto, the type should be application/json.',
  ),
})
  .describe('The message for input config in batch process.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema = type({
  'gcsDestination?': type('string').describe(
    'The output Cloud Storage directory to put the processed documents.',
  ),
})
  .describe('The message for output config in batch process.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema = type({
  'languageHints?': type('string[]').describe(
    'List of BCP-47 language codes to use for OCR. In most cases, not specifying it yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting hints is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong).',
  ),
})
  .describe('Hints for OCR Engine')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfigHints' })

export type GoogleCloudDocumentaiV1beta3OcrConfigHints =
  typeof GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema.infer

export const GoogleCloudDocumentaiV1beta3OcrConfigSchema = type({
  'advancedOcrOptions?': type('string[]').describe(
    'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
  ),
  'enableImageQualityScores?': type('boolean').describe(
    'Enables intelligent document quality scores after OCR. Can help with diagnosing why OCR responses are of poor quality for a given input. Adds additional latency comparable to regular OCR to the process call.',
  ),
  'enableNativePdfParsing?': type('boolean').describe(
    'Enables special handling for PDFs with existing text information. Results in better text extraction quality in such PDF inputs.',
  ),
  'enableSymbol?': type('boolean').describe(
    'Includes symbol level OCR information if set to true.',
  ),
  'hints?': GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema.describe('Hints for the OCR model.'),
})
  .describe('Config for Document OCR.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfig' })

export type GoogleCloudDocumentaiV1beta3OcrConfig =
  typeof GoogleCloudDocumentaiV1beta3OcrConfigSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessOptionsSchema = type({
  'ocrConfig?': GoogleCloudDocumentaiV1beta3OcrConfigSchema.describe(
    'Only applicable to "Document OCR Processor". Returns error if set on other processor types.',
  ),
})
  .describe('Options for Process API')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessOptions' })

export type GoogleCloudDocumentaiV1beta3ProcessOptions =
  typeof GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema = type({
  'documentOutputConfig?': GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema.describe(
    'The overall output config for batch process.',
  ),
  'inputConfigs?': type(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema)
    .array()
    .describe('The input config for each single document in the batch process.'),
  'inputDocuments?': GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.describe(
    'The input documents for batch process.',
  ),
  'outputConfig?': GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema.describe(
    'The overall output config for batch process.',
  ),
  'processOptions?': GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.describe(
    'Inference-time options for the process API',
  ),
  'skipHumanReview?': type('boolean').describe(
    'Whether Human Review feature should be skipped for this request. Default to false.',
  ),
})
  .describe('Request message for batch process document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequest' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequest =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema = type({})
  .describe('Response message for batch process document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessResponse' })

export type GoogleCloudDocumentaiV1beta3BatchProcessResponse =
  typeof GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate (starts from the top of the image).'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta3NormalizedVertex =
  typeof GoogleCloudDocumentaiV1beta3NormalizedVertexSchema.infer

export const GoogleCloudDocumentaiV1beta3VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate (starts from the top of the image).',
  ),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3Vertex' })

export type GoogleCloudDocumentaiV1beta3Vertex =
  typeof GoogleCloudDocumentaiV1beta3VertexSchema.infer

export const GoogleCloudDocumentaiV1beta3BoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudDocumentaiV1beta3NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
  'vertices?': type(GoogleCloudDocumentaiV1beta3VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
})
  .describe('A bounding polygon for the detected image annotation.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3BoundingPoly' })

export type GoogleCloudDocumentaiV1beta3BoundingPoly =
  typeof GoogleCloudDocumentaiV1beta3BoundingPolySchema.infer

export const GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema = type({
  'createTime?': type('string').describe('The creation time of the operation.'),
  'resource?': type('string').describe('A related resource to this operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELLING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the operation.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The common metadata for long running operations.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3CommonOperationMetadata' })

export type GoogleCloudDocumentaiV1beta3CommonOperationMetadata =
  typeof GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata =
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for delete processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema = type({})
  .describe('Request message for the deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the deploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for disable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorMetadata =
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema = type({})
  .describe('Request message for the disable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorRequest' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorRequest =
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema = type({})
  .describe(
    'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorResponse' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorResponse =
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema = type({
  'addressValue?': GoogleTypePostalAddressSchema.describe(
    'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
  ),
  'booleanValue?': type('boolean').describe(
    'Boolean value. Can be used for entities with binary values, or for checkboxes.',
  ),
  'dateValue?': GoogleTypeDateSchema.describe(
    'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
  ),
  'datetimeValue?': GoogleTypeDateTimeSchema.describe(
    'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
  ),
  'floatValue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Float value.'),
  'integerValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Integer value.',
  ),
  'moneyValue?': GoogleTypeMoneySchema.describe(
    'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
  ),
  'text?': type('string').describe(
    'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
  ),
})
  .describe('Parsed and normalized entity value.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue =
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta3BoundingPolySchema.describe(
    'Optional. Identifies the bounding polygon of a layout element on the page.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.'),
  'layoutId?': type('string').describe('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
  'layoutType?': type(
    "'LAYOUT_TYPE_UNSPECIFIED' | 'BLOCK' | 'PARAGRAPH' | 'LINE' | 'TOKEN' | 'VISUAL_ELEMENT' | 'TABLE' | 'FORM_FIELD'",
  ).describe('Optional. The type of the layout element that is being referenced if any.'),
  'page?': type('string').describe(
    'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
  ),
})
  .describe('Represents a weak reference to a page element within a document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema = type({
  'pageRefs?': type(GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema)
    .array()
    .describe('One or more references to visual page elements'),
})
  .describe(
    'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchor =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the parent provenance.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The index of the index into current revision's parent_ids list.",
  ),
})
  .describe(
    'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta3DocumentProvenanceParent =
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Id of this operation. Needs to be unique within the scope of the revision.',
  ),
  'parents?': type(GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema)
    .array()
    .describe('References to the original elements that are replaced.'),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the revision that produced this element.',
  ),
  'type?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'ADD' | 'REMOVE' | 'UPDATE' | 'REPLACE' | 'EVAL_REQUESTED' | 'EVAL_APPROVED' | 'EVAL_SKIPPED'",
  ).describe('The type of provenance operation.'),
})
  .describe(
    'Structure to identify provenance relationships between annotations in different revisions.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta3DocumentProvenance =
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema = type({
  'endIndex?': type('string').describe(
    'TextSegment half open end UTF-8 char index in the Document.text.',
  ),
  'startIndex?': type('string').describe(
    'TextSegment start UTF-8 char index in the Document.text.',
  ),
})
  .describe(
    'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment =
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema = type({
  'content?': type('string').describe(
    'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
  ),
  'textSegments?': type(GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema)
    .array()
    .describe('The text segments from the Document.text.'),
})
  .describe('Text reference indexing into the Document.text.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchor =
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentEntitySchema = scope({
  GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema:
    GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema,
  GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema:
    GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema,
  GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema:
    GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
  GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema:
    GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema,
  GoogleCloudDocumentaiV1beta3DocumentEntitySchema: [
    {
      'confidence?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
      'id?': [
        'string',
        '@',
        'Optional. Canonical id. This will be a unique value in the entity list for this document.',
      ],
      'mentionId?': ['string', '@', 'Optional. Deprecated. Use `id` field instead.'],
      'mentionText?': [
        'string',
        '@',
        'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
      ],
      'normalizedValue?': [
        'GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema',
        '@',
        'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      ],
      'pageAnchor?': [
        'GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema',
        '@',
        'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      ],
      'properties?': [
        'GoogleCloudDocumentaiV1beta3DocumentEntitySchema[]',
        '@',
        'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
      ],
      'provenance?': [
        'GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema',
        '@',
        'Optional. The history of this annotation.',
      ],
      'redacted?': [
        'boolean',
        '@',
        'Optional. Whether the entity will be redacted for de-identification purposes.',
      ],
      'textAnchor?': [
        'GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema',
        '@',
        'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      ],
      'type?': ['string', '@', 'Required. Entity type from a schema e.g. `Address`.'],
    },
    '@',
    'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
  ],
})
  .export()
  .GoogleCloudDocumentaiV1beta3DocumentEntitySchema.configure({
    ref: 'GoogleCloudDocumentaiV1beta3DocumentEntity',
  })

export type GoogleCloudDocumentaiV1beta3DocumentEntity =
  typeof GoogleCloudDocumentaiV1beta3DocumentEntitySchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema = type({
  'objectId?': type('string').describe('Object entity id.'),
  'relation?': type('string').describe('Relationship description.'),
  'subjectId?': type('string').describe('Subject entity id.'),
})
  .describe('Relationship between Entities.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityRelation =
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence of detected language. Range `[0, 1]`.'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
})
  .describe('Detected language for a structural component.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema = type({
  'boundingPoly?': GoogleCloudDocumentaiV1beta3BoundingPolySchema.describe(
    'The bounding polygon for the Layout.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
    ),
  'orientation?': type(
    "'ORIENTATION_UNSPECIFIED' | 'PAGE_UP' | 'PAGE_RIGHT' | 'PAGE_DOWN' | 'PAGE_LEFT'",
  ).describe('Detected orientation for the Layout.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
})
  .describe('Visual element describing a layout unit on a page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta3DocumentPageLayout =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Block.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta3DocumentPageBlock =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema = type({
  'barcode?': GoogleCloudDocumentaiV1beta3BarcodeSchema.describe(
    'Detailed barcode information of the DetectedBarcode.',
  ),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe(
    'Layout for DetectedBarcode.',
  ),
})
  .describe('A detected barcode.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema = type({
  'height?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page height.'),
  'unit?': type('string').describe('Dimension unit.'),
  'width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Page width.'),
})
  .describe('Dimension for the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDimension =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema = type({
  'correctedKeyText?': type('string').describe(
    'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
  ),
  'correctedValueText?': type('string').describe(
    'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
  ),
  'fieldName?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe(
    'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
  ),
  'fieldValue?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe(
    'Layout for the FormField value.',
  ),
  'nameDetectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for name together with confidence.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
  'valueDetectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages for value together with confidence.'),
  'valueType?': type('string').describe(
    'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
  ),
})
  .describe('A form field detected on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta3DocumentPageFormField =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageImageSchema = type({
  'content?': type('string').describe('Raw byte content of the image.'),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the image in pixels.',
  ),
  'mimeType?': type('string').describe('Encoding mime type for the image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the image in pixels.',
  ),
})
  .describe('Rendered image contents for this page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImage =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
    ),
  'type?': type('string').describe(
    'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
  ),
})
  .describe('Image Quality Defects')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema = type({
  'detectedDefects?': type(
    GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema,
  )
    .array()
    .describe('A list of detected defects.'),
  'qualityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
})
  .describe('Image Quality Scores for the page image')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageLineSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Line.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe(
    'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta3DocumentPageLine =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLineSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Paragraph.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A collection of lines that a human would perceive as a paragraph.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta3DocumentPageParagraph =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Symbol.'),
})
  .describe('A detected symbol.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta3DocumentPageSymbol =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema = type({
  'colSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many columns this cell spans.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for TableCell.'),
  'rowSpan?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many rows this cell spans.',
  ),
})
  .describe('A cell representation inside the table.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema = type({
  'cells?': type(GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema)
    .array()
    .describe('Cells that make up this row.'),
})
  .describe('A row of table cells.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageTableSchema = type({
  'bodyRows?': type(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema)
    .array()
    .describe('Body rows of the table.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'headerRows?': type(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema)
    .array()
    .describe('Header rows of the table.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Table.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this table.',
  ),
})
  .describe('A table representation similar to HTML table structure.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTable =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'SPACE' | 'WIDE_SPACE' | 'HYPHEN'").describe(
    'Detected break type.',
  ),
})
  .describe('Detected break at the end of a Token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema = type({
  'detectedBreak?': GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema.describe(
    'Detected break at the end of a Token.',
  ),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for Token.'),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this annotation.',
  ),
})
  .describe('A detected token.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta3DocumentPageToken =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema = type({
  'cols?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of columns in the matrix.',
  ),
  'data?': type('string').describe('The matrix data.'),
  'rows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the matrix.',
  ),
  'type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
  ),
})
  .describe(
    'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta3DocumentPageMatrix =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema = type({
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe(
    'Layout for VisualElement.',
  ),
  'type?': type('string').describe('Type of the VisualElement.'),
})
  .describe('Detected non-text visual elements e.g. checkbox, signature etc. on the page.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta3DocumentPageVisualElement =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentPageSchema = type({
  'blocks?': type(GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema)
    .array()
    .describe(
      'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  'detectedBarcodes?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema)
    .array()
    .describe('A list of detected barcodes.'),
  'detectedLanguages?': type(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
    .array()
    .describe('A list of detected languages together with confidence.'),
  'dimension?': GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema.describe(
    'Physical dimension of the page.',
  ),
  'formFields?': type(GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema)
    .array()
    .describe('A list of visually detected form fields on the page.'),
  'image?': GoogleCloudDocumentaiV1beta3DocumentPageImageSchema.describe(
    'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
  ),
  'imageQualityScores?':
    GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema.describe(
      'Image Quality Scores.',
    ),
  'layout?': GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.describe('Layout for the page.'),
  'lines?': type(GoogleCloudDocumentaiV1beta3DocumentPageLineSchema)
    .array()
    .describe(
      'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
    ),
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
  ),
  'paragraphs?': type(GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema)
    .array()
    .describe(
      'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
    ),
  'provenance?': GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.describe(
    'The history of this page.',
  ),
  'symbols?': type(GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema)
    .array()
    .describe('A list of visually detected symbols on the page.'),
  'tables?': type(GoogleCloudDocumentaiV1beta3DocumentPageTableSchema)
    .array()
    .describe('A list of visually detected tables on the page.'),
  'tokens?': type(GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema)
    .array()
    .describe('A list of visually detected tokens on the page.'),
  'transforms?': type(GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema)
    .array()
    .describe(
      'Transformation matrices that were applied to the original document image to produce Page.image.',
    ),
  'visualElements?': type(GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema)
    .array()
    .describe(
      'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
    ),
})
  .describe('A page in a Document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPage' })

export type GoogleCloudDocumentaiV1beta3DocumentPage =
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema = type({
  'state?': type('string').describe(
    'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
  ),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
  ),
})
  .describe('Human Review information of the document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview =
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentRevisionSchema = type({
  'agent?': type('string').describe(
    'If the change was made by a person specify the name or id of that person.',
  ),
  'createTime?': type('string').describe(
    'The time that the revision was created, internally generated by doc proto storage at the time of create.',
  ),
  'humanReview?': GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema.describe(
    'Human Review information of this revision.',
  ),
  'id?': type('string').describe(
    'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
  ),
  'parent?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
    ),
  'parentIds?': type('string[]').describe(
    'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
  ),
  'processor?': type('string').describe(
    'If the annotation was made by processor identify the processor by its resource name.',
  ),
})
  .describe('Contains past or forward revisions of this document.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevision' })

export type GoogleCloudDocumentaiV1beta3DocumentRevision =
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema = type({
  'shardCount?': type('string').describe('Total number of shards.'),
  'shardIndex?': type('string').describe('The 0-based index of this shard.'),
  'textOffset?': type('string').describe(
    'The index of the first character in Document.text in the overall document global text.',
  ),
})
  .describe(
    'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta3DocumentShardInfo =
  typeof GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema = type({
  'changedText?': type('string').describe(
    'The text that replaces the text identified in the `text_anchor`.',
  ),
  'provenance?': type(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema)
    .array()
    .describe('The history of this annotation.'),
  'textAnchor?': GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.describe(
    'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
  ),
})
  .describe('This message is used for text changes aka. OCR corrections.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta3DocumentTextChange =
  typeof GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema = type({
  'size?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Font size for the text.'),
  'unit?': type('string').describe(
    'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
  ),
})
  .describe('Font size with unit.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta3DocumentStyleFontSize =
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentStyleSchema = type({
  'backgroundColor?': GoogleTypeColorSchema.describe('Text background color.'),
  'color?': GoogleTypeColorSchema.describe('Text color.'),
  'fontFamily?': type('string').describe(
    'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
  ),
  'fontSize?': GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema.describe('Font size.'),
  'fontWeight?': type('string').describe(
    'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
  ),
  'textAnchor?': GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.describe(
    'Text anchor indexing into the Document.text.',
  ),
  'textDecoration?': type('string').describe(
    'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
  ),
  'textStyle?': type('string').describe(
    'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
  ),
})
  .describe(
    'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyle' })

export type GoogleCloudDocumentaiV1beta3DocumentStyle =
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchema = type({
  'content?': type('string').describe(
    'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
  ),
  'entities?': type(GoogleCloudDocumentaiV1beta3DocumentEntitySchema)
    .array()
    .describe(
      'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
    ),
  'entityRelations?': type(GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema)
    .array()
    .describe('Placeholder. Relationship among Document.entities.'),
  'error?': GoogleRpcStatusSchema.describe(
    'Any error that occurred while processing this document.',
  ),
  'mimeType?': type('string').describe(
    'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
  ),
  'pages?': type(GoogleCloudDocumentaiV1beta3DocumentPageSchema)
    .array()
    .describe('Visual page layout for the Document.'),
  'revisions?': type(GoogleCloudDocumentaiV1beta3DocumentRevisionSchema)
    .array()
    .describe('Placeholder. Revision history of this document.'),
  'shardInfo?': GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema.describe(
    'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
  ),
  'text?': type('string').describe(
    'Optional. UTF-8 encoded text in reading order from the document.',
  ),
  'textChanges?': type(GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema)
    .array()
    .describe(
      'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
    ),
  'textStyles?': type(GoogleCloudDocumentaiV1beta3DocumentStyleSchema)
    .array()
    .describe('Styles for the Document.text.'),
  'uri?': type('string').describe(
    'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
  ),
})
  .describe(
    'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3Document' })

export type GoogleCloudDocumentaiV1beta3Document =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema = type({
  'values?': type('string[]').describe(
    'The individual values that this enum values type can include.',
  ),
})
  .describe('Defines the a list of enum values.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema = type({
  'name?': type('string').describe(
    'The name of the property. Follows the same guidelines as the EntityType name.',
  ),
  'occurrenceType?': type(
    "'OCCURRENCE_TYPE_UNSPECIFIED' | 'OPTIONAL_ONCE' | 'OPTIONAL_MULTIPLE' | 'REQUIRED_ONCE' | 'REQUIRED_MULTIPLE'",
  ).describe(
    'Occurrence type limits the number of instances an entity type appears in the document.',
  ),
  'valueType?': type('string').describe(
    'A reference to the value type of the property. This type is subject to the same conventions as the `Entity.base_types` field.',
  ),
})
  .describe('Defines properties that can be part of the entity type.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema = type({
  'baseTypes?': type('string[]').describe(
    'The entity type that this type is derived from. For now, one and only one should be set.',
  ),
  'displayName?': type('string').describe('User defined name for the type.'),
  'enumValues?': GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema.describe(
    'If specified, lists all the possible values for this entity. This should not be more than a handful of values. If the number of values is >10 or could change frequently use the `EntityType.value_ontology` field and specify a list of all possible values in a value ontology file.',
  ),
  'name?': type('string').describe(
    "Name of the type. It must be unique within the schema file and cannot be a 'Common Type'. Besides that we use the following naming conventions: - *use `snake_casing`* - name matching is case-sensitive - Maximum 64 characters. - Must start with a letter. - Allowed characters: ASCII letters `[a-z0-9_-]`. (For backward compatibility internal infrastructure and tooling can handle any ascii character) - The `/` is sometimes used to denote a property of a type. For example `line_item/amount`. This convention is deprecated, but will still be honored for backward compatibility.",
  ),
  'properties?': type(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema)
    .array()
    .describe('Description the nested structure, or composition of an entity.'),
})
  .describe(
    'EntityType is the wrapper of a label of the corresponding model with detailed attributes and limitations for entity-based processors. Multiple types can also compose a dependency tree to represent nested types.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema = type({
  'documentAllowMultipleLabels?': type('boolean').describe(
    'If true, on a given page, there can be multiple `document` annotations covering it.',
  ),
  'documentSplitter?': type('boolean').describe(
    'If true, a `document` entity type can be applied to subdocument ( splitting). Otherwise, it can only be applied to the entire document (classification).',
  ),
  'prefixedNamingOnProperties?': type('boolean').describe(
    'If set, all the nested entities must be prefixed with the parents.',
  ),
  'skipNamingValidation?': type('boolean').describe(
    'If set, we will skip the naming format validation in the schema. So the string values in `DocumentSchema.EntityType.name` and `DocumentSchema.EntityType.Property.name` will not be checked.',
  ),
})
  .describe('Metadata for global schema behavior.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3DocumentSchemaSchema = type({
  'description?': type('string').describe('Description of the schema.'),
  'displayName?': type('string').describe('Display name to show to users.'),
  'entityTypes?': type(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema)
    .array()
    .describe('Entity types of the schema.'),
  'metadata?':
    GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema.describe('Metadata of the schema.'),
})
  .describe('The schema defines the output of the processed document by a processor.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchema' })

export type GoogleCloudDocumentaiV1beta3DocumentSchema =
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.infer

export const GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for enable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorMetadata =
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema = type({})
  .describe('Request message for the enable processor method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorRequest' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorRequest =
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema = type({})
  .describe(
    'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorResponse' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorResponse =
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema = type({
  'evaluationDocuments?': GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.describe(
    "Optional. The documents used in the evaluation. If unspecified, use the processor's dataset as evaluation input.",
  ),
})
  .describe('Evaluates the given ProcessorVersion against the supplied documents.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema = type({
  'evaluation?': type('string').describe('The resource name of the created evaluation.'),
})
  .describe('Metadata of the EvaluateProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema = type({
  'f1Score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The calculated f1 score.'),
  'falseNegativesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of false negatives.'),
  'falsePositivesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of false positives.'),
  'groundTruthDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of documents with a ground truth occurrence.'),
  'groundTruthOccurrencesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of occurrences in ground truth documents.'),
  'precision?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The calculated precision.'),
  'predictedDocumentCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of documents with a predicted occurrence.'),
  'predictedOccurrencesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of occurrences in predicted documents.'),
  'recall?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The calculated recall.'),
  'totalDocumentsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of documents that had an occurrence of this label.'),
  'truePositivesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The amount of true positives.'),
})
  .describe('Evaluation metrics, either in aggregate or about a specific entity.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationMetrics =
  typeof GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema = type({
  'confidenceLevel?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence level.'),
  'metrics?': GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.describe(
    'The metrics at the specific confidence level.',
  ),
})
  .describe('Evaluations metrics, at a specific confidence level.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics =
  typeof GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema = type({
  'auprc?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The calculated area under the precision recall curve (AUPRC), computed by integrating over all confidence thresholds.',
    ),
  'auprcExact?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The AUPRC for metrics with fuzzy matching disabled, i.e., exact matching only.'),
  'confidenceLevelMetrics?': type(
    GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema,
  )
    .array()
    .describe('Metrics across confidence levels with fuzzy matching enabled.'),
  'confidenceLevelMetricsExact?': type(
    GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema,
  )
    .array()
    .describe('Metrics across confidence levels with only exact matching.'),
  'estimatedCalibrationError?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The Estimated Calibration Error (ECE) of the confidence of the predicted entities.'),
  'estimatedCalibrationErrorExact?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The ECE for the predicted entities with fuzzy matching disabled, i.e., exact matching only.',
    ),
  'metricsType?': type("'METRICS_TYPE_UNSPECIFIED' | 'AGGREGATE'").describe(
    'The metrics type for the label.',
  ),
})
  .describe('Metrics across multiple confidence levels.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics =
  typeof GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationCountersSchema = type({
  'evaluatedDocumentsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('How many documents were used in the evaluation.'),
  'failedDocumentsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'How many documents were not included in the evaluation as Document AI failed to process them.',
  ),
  'inputDocumentsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('How many documents were sent for evaluation.'),
  'invalidDocumentsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many documents were not included in the evaluation as they didn't pass validation.",
  ),
})
  .describe('Evaluation counters for the documents that were used.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationCounters' })

export type GoogleCloudDocumentaiV1beta3EvaluationCounters =
  typeof GoogleCloudDocumentaiV1beta3EvaluationCountersSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationSchema = type({
  'allEntitiesMetrics?':
    GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema.describe(
      'Metrics for all the entities in aggregate.',
    ),
  'createTime?': type('string').describe('The time that the evaluation was created.'),
  'documentCounters?': GoogleCloudDocumentaiV1beta3EvaluationCountersSchema.describe(
    'Counters for the documents used in the evaluation.',
  ),
  'entityMetrics?': type({
    '[string]': GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
  }).describe('Metrics across confidence levels, for different entities.'),
  'kmsKeyName?': type('string').describe('The KMS key name used for encryption.'),
  'kmsKeyVersionName?': type('string').describe(
    'The KMS key version with which data is encrypted.',
  ),
  'name?': type('string').describe(
    'The resource name of the evaluation. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}/evaluations/{evaluation}`',
  ),
})
  .describe("An evaluation of a ProcessorVersion's performance.")
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3Evaluation' })

export type GoogleCloudDocumentaiV1beta3Evaluation =
  typeof GoogleCloudDocumentaiV1beta3EvaluationSchema.infer

export const GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema = type({
  'aggregateMetrics?': GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.describe(
    'An aggregate of the statistics for the evaluation with fuzzy matching on.',
  ),
  'aggregateMetricsExact?': GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.describe(
    'An aggregate of the statistics for the evaluation with fuzzy matching off.',
  ),
  'evaluation?': type('string').describe('The resource name of the evaluation.'),
  'operation?': type('string').describe(
    'The resource name of the Long Running Operation for the evaluation.',
  ),
})
  .describe('Gives a short summary of an evaluation, and links to the evaluation itself.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationReference' })

export type GoogleCloudDocumentaiV1beta3EvaluationReference =
  typeof GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema = type({
  'locationId?': type('string').describe('The location id, currently must be one of [us, eu].'),
})
  .describe('The location information about where the processor is available.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo' })

export type GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo =
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessorTypeSchema = type({
  'allowCreation?': type('boolean').describe(
    'Whether the processor type allows creation. If true, users can create a processor of this processor type. Otherwise, users need to request access.',
  ),
  'availableLocations?': type(GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema)
    .array()
    .describe('The locations in which this processor is available.'),
  'category?': type('string').describe(
    'The processor category, used by UI to group processor types.',
  ),
  'launchStage?': type(
    "'LAUNCH_STAGE_UNSPECIFIED' | 'UNIMPLEMENTED' | 'PRELAUNCH' | 'EARLY_ACCESS' | 'ALPHA' | 'BETA' | 'GA' | 'DEPRECATED'",
  ).describe('Launch stage of the processor type'),
  'name?': type('string').describe(
    'The resource name of the processor type. Format: `projects/{project}/processorTypes/{processor_type}`',
  ),
  'sampleDocumentUris?': type('string[]').describe(
    'A set of Cloud Storage URIs of sample documents for this processor.',
  ),
  'type?': type('string').describe(
    'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc.',
  ),
})
  .describe(
    'A processor type is responsible for performing a certain document understanding task on a certain type of document.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorType' })

export type GoogleCloudDocumentaiV1beta3ProcessorType =
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeSchema.infer

export const GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema = type({
  'processorTypes?': type(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
    .array()
    .describe('The list of processor types.'),
})
  .describe('Response message for fetch processor types.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse' })

export type GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse =
  typeof GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata for the long running operation.',
  ),
})
  .describe('The long running operation metadata for the ImportProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema = type({
  'processorVersionSource?': type('string').describe(
    'The source processor version to import from.',
  ),
})
  .describe(
    "The request message for the ImportProcessorVersion method. This method requires source processor version and destination processor are in the same location. This method requires Document AI Service Agent of the destination project in the source project's IAM with [Document AI Editor role](https://cloud.google.com/document-ai/docs/access-control/iam-roles). The destination project is specified as part of the `parent` field. The source project is specified as part of `source` field. The Service Agent for Document AI can be found in https://cloud.google.com/iam/docs/service-agents.",
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema = type({
  'processorVersion?': type('string').describe('The destination processor version name.'),
})
  .describe('The response message for the ImportProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema = type({
  'evaluations?': type(GoogleCloudDocumentaiV1beta3EvaluationSchema)
    .array()
    .describe('The evaluations requested.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
})
  .describe('The response from ListEvaluations.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ListEvaluationsResponse' })

export type GoogleCloudDocumentaiV1beta3ListEvaluationsResponse =
  typeof GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema = type({
  'nextPageToken?': type('string').describe('Points to the next page, otherwise empty.'),
  'processorTypes?': type(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
    .array()
    .describe('The processor types.'),
})
  .describe('Response message for list processor types.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse =
  typeof GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema = type({
  'deprecationTime?': type('string').describe(
    'The time at which this processor version will be deprecated.',
  ),
  'replacementProcessorVersion?': type('string').describe(
    'If set, the processor version that will be used as a replacement.',
  ),
})
  .describe('Information about the upcoming deprecation of this processor version.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo' })

export type GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo =
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessorVersionSchema = type({
  'createTime?': type('string').describe('The time the processor version was created.'),
  'deprecationInfo?': GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema.describe(
    'If set, information about the eventual deprecation of this version.',
  ),
  'displayName?': type('string').describe('The display name of the processor version.'),
  'documentSchema?': GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.describe(
    'The schema of the processor version. Describes the output.',
  ),
  'googleManaged?': type('boolean').describe(
    'Denotes that this ProcessorVersion is managed by google.',
  ),
  'kmsKeyName?': type('string').describe('The KMS key name used for encryption.'),
  'kmsKeyVersionName?': type('string').describe(
    'The KMS key version with which data is encrypted.',
  ),
  'latestEvaluation?': GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema.describe(
    'The most recently invoked evaluation for the processor version.',
  ),
  'name?': type('string').describe(
    'The resource name of the processor version. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}`',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'DEPLOYED' | 'DEPLOYING' | 'UNDEPLOYED' | 'UNDEPLOYING' | 'CREATING' | 'DELETING' | 'FAILED' | 'IMPORTING'",
  ).describe('The state of the processor version.'),
})
  .describe(
    "A processor version is an implementation of a processor. Each processor can have multiple versions, pre-trained by Google internally or up-trained by the customer. At a time, a processor can only have one default version version. So the processor's behavior (when processing documents) is defined by a default version",
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersion' })

export type GoogleCloudDocumentaiV1beta3ProcessorVersion =
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionSchema.infer

export const GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe('Points to the next processor, otherwise empty.'),
  'processorVersions?': type(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema)
    .array()
    .describe('The list of processors.'),
})
  .describe('Response message for list processors.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse =
  typeof GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessorSchema = type({
  'createTime?': type('string').describe('The time the processor was created.'),
  'defaultProcessorVersion?': type('string').describe('The default processor version.'),
  'displayName?': type('string').describe('The display name of the processor.'),
  'kmsKeyName?': type('string').describe(
    'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
  ),
  'name?': type('string').describe(
    'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
  ),
  'processEndpoint?': type('string').describe(
    'Output only. Immutable. The http endpoint that can be called to invoke processing.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED' | 'ENABLING' | 'DISABLING' | 'CREATING' | 'FAILED' | 'DELETING'",
  ).describe('Output only. The state of the processor.'),
  'type?': type('string').describe(
    'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
  ),
})
  .describe(
    'The first-class citizen for Document AI. Each processor defines how to extract structural information from a document.',
  )
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3Processor' })

export type GoogleCloudDocumentaiV1beta3Processor =
  typeof GoogleCloudDocumentaiV1beta3ProcessorSchema.infer

export const GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema = type({
  'nextPageToken?': type('string').describe('Points to the next processor, otherwise empty.'),
  'processors?': type(GoogleCloudDocumentaiV1beta3ProcessorSchema)
    .array()
    .describe('The list of processors.'),
})
  .describe('Response message for list processors.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorsResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorsResponse =
  typeof GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3RawDocumentSchema = type({
  'content?': type('string').describe('Inline document content.'),
  'mimeType?': type('string').describe(
    'An IANA MIME type (RFC6838) indicating the nature and format of the content.',
  ),
})
  .describe('Payload message of raw document content (bytes).')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3RawDocument' })

export type GoogleCloudDocumentaiV1beta3RawDocument =
  typeof GoogleCloudDocumentaiV1beta3RawDocumentSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessRequestSchema = type({
  'document?': GoogleCloudDocumentaiV1beta3DocumentSchema.describe(
    'The document payload, the [content] and [mime_type] fields must be set.',
  ),
  'fieldMask?': type('string').describe(
    "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
  ),
  'inlineDocument?': GoogleCloudDocumentaiV1beta3DocumentSchema.describe(
    'An inline document proto.',
  ),
  'processOptions?': GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.describe(
    'Inference-time options for the process API',
  ),
  'rawDocument?': GoogleCloudDocumentaiV1beta3RawDocumentSchema.describe(
    'A raw document content (bytes).',
  ),
  'skipHumanReview?': type('boolean').describe(
    'Whether Human Review feature should be skipped for this request. Default to false.',
  ),
})
  .describe('Request message for the process document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessRequest' })

export type GoogleCloudDocumentaiV1beta3ProcessRequest =
  typeof GoogleCloudDocumentaiV1beta3ProcessRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3ProcessResponseSchema = type({
  'document?': GoogleCloudDocumentaiV1beta3DocumentSchema.describe(
    "The document payload, will populate fields based on the processor's behavior.",
  ),
  'humanReviewOperation?': type('string').describe(
    'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
  ),
  'humanReviewStatus?': GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.describe(
    'The status of human review on the processed document.',
  ),
})
  .describe('Response message for the process document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ProcessResponse' })

export type GoogleCloudDocumentaiV1beta3ProcessResponse =
  typeof GoogleCloudDocumentaiV1beta3ProcessResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'createTime?': type('string').describe('The creation time of the operation.'),
  'questionId?': type('string').describe('The Crowd Compute question ID.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELLING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('Used only when Operation.done is false.'),
  'stateMessage?': type('string').describe(
    'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
  ),
  'updateTime?': type('string').describe('The last update time of the operation.'),
})
  .describe('The long running operation metadata for review document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata =
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema = type({
  'document?': GoogleCloudDocumentaiV1beta3DocumentSchema.describe(
    'The document that needs human review.',
  ),
  'documentSchema?': GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.describe(
    'The document schema of the human review task.',
  ),
  'enableSchemaValidation?': type('boolean').describe(
    'Whether the validation should be performed on the ad-hoc review request.',
  ),
  'inlineDocument?': GoogleCloudDocumentaiV1beta3DocumentSchema.describe(
    'An inline document proto.',
  ),
  'priority?': type("'DEFAULT' | 'URGENT'").describe('The priority of the human review task.'),
})
  .describe('Request message for review document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentRequest' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentRequest =
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema = type({
  'gcsDestination?': type('string').describe(
    'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
  ),
  'rejectionReason?': type('string').describe('The reason why the review is rejected by reviewer.'),
  'state?': type("'STATE_UNSPECIFIED' | 'REJECTED' | 'SUCCEEDED'").describe(
    'The state of the review operation.',
  ),
})
  .describe('Response message for review document method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentResponse' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentResponse =
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema = type({
  'defaultProcessorVersion?': type('string').describe(
    'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
  ),
})
  .describe('Request message for the set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema = type({})
  .describe('Response message for set default processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  type({
    'datasetErrorCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The total number of dataset errors.'),
    'datasetErrors?': type(GoogleRpcStatusSchema)
      .array()
      .describe(
        'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      ),
    'documentErrorCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The total number of document errors.'),
    'documentErrors?': type(GoogleRpcStatusSchema)
      .array()
      .describe(
        'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      ),
  })
    .describe(
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
    )
    .configure({
      ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation',
    })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation =
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.infer

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
  'testDatasetValidation?':
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The test dataset validation information.',
    ),
  'trainingDatasetValidation?':
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.describe(
      'The training dataset validation information.',
    ),
})
  .describe('The metadata that represents a processor version being created.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema = type({
  'testDocuments?': GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.describe(
    'The documents used for testing the trained version.',
  ),
  'trainingDocuments?': GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.describe(
    'The documents used for training the new version.',
  ),
})
  .describe('The input data used to train a new `ProcessorVersion`.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData =
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema.infer

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema = type({
  'baseProcessorVersion?': type('string').describe(
    'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
  ),
  'documentSchema?': GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.describe(
    'Optional. The schema the processor version will be trained with.',
  ),
  'inputData?': GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema.describe(
    'Optional. The input data used to train the `ProcessorVersion`.',
  ),
  'processorVersion?': GoogleCloudDocumentaiV1beta3ProcessorVersionSchema.describe(
    'Required. The processor version to be created.',
  ),
})
  .describe('Request message for the create processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema = type({
  'processorVersion?': type('string').describe(
    'The resource name of the processor version produced by training.',
  ),
})
  .describe('The response for the TrainProcessorVersion method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema.infer

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema = type({
  'commonMetadata?': GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.describe(
    'The basic metadata of the long running operation.',
  ),
})
  .describe('The long running operation metadata for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata =
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema.infer

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema = type({})
  .describe('Request message for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest =
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema.infer

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema = type({})
  .describe('Response message for the undeploy processor version method.')
  .configure({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse =
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema.infer

export const GoogleCloudLocationLocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
})
  .describe('A resource that represents Google Cloud Platform location.')
  .configure({ ref: 'GoogleCloudLocationLocation' })

export type GoogleCloudLocationLocation = typeof GoogleCloudLocationLocationSchema.infer

export const GoogleCloudLocationListLocationsResponseSchema = type({
  'locations?': type(GoogleCloudLocationLocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
})
  .describe('The response message for Locations.ListLocations.')
  .configure({ ref: 'GoogleCloudLocationListLocationsResponse' })

export type GoogleCloudLocationListLocationsResponse =
  typeof GoogleCloudLocationListLocationsResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'GoogleLongrunningOperation' })

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
})
  .describe('The response message for Operations.ListOperations.')
  .configure({ ref: 'GoogleLongrunningListOperationsResponse' })

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'GoogleProtobufEmpty' })

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
