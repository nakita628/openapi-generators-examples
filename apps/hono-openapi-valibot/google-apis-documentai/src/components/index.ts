import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        resource: v.pipe(v.string(), v.description('A related resource to this operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'RUNNING',
            'CANCELLING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('The state of the operation.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the current state of processing.'),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The common metadata for long running operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'GoogleRpcStatus' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          gcsUri: v.pipe(
            v.string(),
            v.description(
              'The gcs_uri of the auto-labeling document, which uniquely identifies a dataset document.',
            ),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The status of the document auto-labeling.'),
          ),
        }),
      ),
      v.description('The status of individual documents in the auto-labeling process.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        individualAutoLabelStatuses: v.pipe(
          v.array(
            GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema,
          ),
          v.description('The list of individual auto-labeling statuses of the dataset documents.'),
        ),
        totalDocumentCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of the auto-labeling documents.'),
        ),
      }),
    ),
    v.description('Metadata of the auto-labeling documents operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response proto of AutoLabelDocuments method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cwDocId: v.pipe(
          v.string(),
          v.description('Id of the document (indexed) managed by Content Warehouse.'),
        ),
        gcsUri: v.pipe(
          v.string(),
          v.description('Required. The Cloud Storage uri where the actual document is stored.'),
        ),
      }),
    ),
    v.description(
      'Identifies a document uniquely within the scope of a dataset in the Cloud Storage option.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId' }),
)

export type GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3RevisionRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latestProcessorVersion: v.pipe(
          v.string(),
          v.description(
            'Reads the revision generated by the processor version. The format takes the full resource name of processor version. `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`',
          ),
        ),
        revisionCase: v.pipe(
          v.picklist([
            'REVISION_CASE_UNSPECIFIED',
            'LATEST_HUMAN_REVIEW',
            'LATEST_TIMESTAMP',
            'BASE_OCR_REVISION',
          ]),
          v.description('Reads the revision by the predefined case.'),
        ),
        revisionId: v.pipe(v.string(), v.description('Reads the revision given by the id.')),
      }),
    ),
    v.description('The revision reference specifies which revision on the document to read.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3RevisionRef' }),
)

export type GoogleCloudDocumentaiUiv1beta3RevisionRef = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3RevisionRefSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsManagedDocId: GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema,
        revisionRef: v.pipe(
          GoogleCloudDocumentaiUiv1beta3RevisionRefSchema,
          v.description('Points to a specific revision of the document if set.'),
        ),
      }),
    ),
    v.description('Document Identifier.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentId' }),
)

export type GoogleCloudDocumentaiUiv1beta3DocumentId = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          documentId: v.pipe(
            GoogleCloudDocumentaiUiv1beta3DocumentIdSchema,
            v.description('The document id of the document.'),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The status of deleting the document in storage.'),
          ),
        }),
      ),
      v.description('The status of each individual document in the batch delete process.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      commonMetadata: v.pipe(
        GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
        v.description('The basic metadata of the long running operation.'),
      ),
      errorDocumentCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of documents that failed to be deleted in storage.'),
      ),
      individualBatchDeleteStatuses: v.pipe(
        v.array(
          GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema,
        ),
        v.description('The list of response details of each document.'),
      ),
      totalDocumentCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of documents deleting from dataset.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Response of the delete documents operation.')),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          documentId: v.pipe(
            GoogleCloudDocumentaiUiv1beta3DocumentIdSchema,
            v.description('The document id of the document.'),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The status of moving the document.'),
          ),
        }),
      ),
      v.description('The status of each individual document in the batch move process.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      commonMetadata: v.pipe(
        GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
        v.description('The basic metadata of the long running operation.'),
      ),
      destDatasetType: v.pipe(
        v.picklist([
          'DATASET_SPLIT_TYPE_UNSPECIFIED',
          'DATASET_SPLIT_TRAIN',
          'DATASET_SPLIT_TEST',
          'DATASET_SPLIT_UNASSIGNED',
        ]),
        v.description('The destination dataset split type.'),
      ),
      destSplitType: v.pipe(
        v.picklist([
          'DATASET_SPLIT_TYPE_UNSPECIFIED',
          'DATASET_SPLIT_TRAIN',
          'DATASET_SPLIT_TEST',
          'DATASET_SPLIT_UNASSIGNED',
        ]),
        v.description('The destination dataset split type.'),
      ),
      individualBatchMoveStatuses: v.pipe(
        v.array(
          GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema,
        ),
        v.description('The list of response details of each document.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Response of the batch move documents operation.')),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for CreateLabelerPool.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for DeleteLabelerPool.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for disable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for enable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluation: v.pipe(
          v.string(),
          v.description('The resource name of the created evaluation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          documentId: v.pipe(
            GoogleCloudDocumentaiUiv1beta3DocumentIdSchema,
            v.description('The path to source docproto of the document.'),
          ),
          outputGcsDestination: v.pipe(
            v.string(),
            v.description(
              'The output_gcs_destination of the exported document if it was successful, otherwise empty.',
            ),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The status of the exporting of the document.'),
          ),
        }),
      ),
      v.description('The status of each individual document in the export process.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        splitType: v.pipe(
          v.picklist([
            'DATASET_SPLIT_TYPE_UNSPECIFIED',
            'DATASET_SPLIT_TRAIN',
            'DATASET_SPLIT_TEST',
            'DATASET_SPLIT_UNASSIGNED',
          ]),
          v.description('The dataset split type.'),
        ),
        totalDocumentCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Total number of documents with the given dataset split type to be exported.',
          ),
        ),
      }),
    ),
    v.description('The statistic representing a dataset split type for this export.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat' }),
)

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        individualExportStatuses: v.pipe(
          v.array(
            GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema,
          ),
          v.description('The list of response details of each document.'),
        ),
        splitExportStats: v.pipe(
          v.array(GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema),
          v.description('The list of statistics for each dataset split type.'),
        ),
      }),
    ),
    v.description('Metadata of the batch export documents operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response proto of ExportDocuments method.')),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The common metadata about the operation.'),
        ),
      }),
    ),
    v.description('Metadata message associated with the ExportProcessorVersion operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsUri: v.pipe(
          v.string(),
          v.description('The Cloud Storage URI containing the output artifacts.'),
        ),
      }),
    ),
    v.description('Response message associated with the ExportProcessorVersion operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          inputGcsSource: v.pipe(
            v.string(),
            v.description('The source Cloud Storage URI specified in the import config.'),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The validation status of import config.'),
          ),
        }),
      ),
      v.description(
        'The validation status of each import config. Status is set to errors if there is no documents to import in the import_config, or OK if the operation will try to proceed at least one document.',
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          inputGcsSource: v.pipe(
            v.string(),
            v.description('The source Cloud Storage URI of the document.'),
          ),
          outputGcsDestination: v.pipe(
            v.string(),
            v.description(
              'The output_gcs_destination of the processed document if it was successful, otherwise empty.',
            ),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description('The status of the importing of the document.'),
          ),
        }),
      ),
      v.description('The status of each individual document in the import process.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        importConfigValidationResults: v.pipe(
          v.array(
            GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema,
          ),
          v.description('Validation statuses of the batch documents import config.'),
        ),
        individualImportStatuses: v.pipe(
          v.array(
            GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema,
          ),
          v.description('The list of response details of each document.'),
        ),
        totalDocumentCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of the documents that are qualified for importing.'),
        ),
      }),
    ),
    v.description('Metadata of the import document operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Response of the import document operation.')),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata for the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for the ImportProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersion: v.pipe(
          v.string(),
          v.description('The destination processor version name.'),
        ),
      }),
    ),
    v.description('The response message for the ImportProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetInconsistencyType: v.pipe(
          v.picklist([
            'DATASET_INCONSISTENCY_TYPE_UNSPECIFIED',
            'DATASET_INCONSISTENCY_TYPE_NO_STORAGE_MARKER',
          ]),
          v.description('The type of the inconsistency of the dataset.'),
        ),
        status: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'The status of resyncing the dataset with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
          ),
        ),
      }),
    ),
    v.description('Resync status against inconsistency types on the dataset level.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus' }),
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          documentId: v.pipe(
            GoogleCloudDocumentaiUiv1beta3DocumentIdSchema,
            v.description('The document identifier.'),
          ),
          documentInconsistencyType: v.pipe(
            v.picklist([
              'DOCUMENT_INCONSISTENCY_TYPE_UNSPECIFIED',
              'DOCUMENT_INCONSISTENCY_TYPE_INVALID_DOCPROTO',
              'DOCUMENT_INCONSISTENCY_TYPE_MISMATCHED_METADATA',
              'DOCUMENT_INCONSISTENCY_TYPE_NO_PAGE_IMAGE',
            ]),
            v.description('The type of document inconsistency.'),
          ),
          status: v.pipe(
            GoogleRpcStatusSchema,
            v.description(
              'The status of resyncing the document with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
            ),
          ),
        }),
      ),
      v.description('Resync status for each document per inconsistency type.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        datasetResyncStatuses: v.pipe(
          v.array(GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema),
          v.description(
            'The list of dataset resync statuses. Not checked when `dataset_documents` is specified in ResyncRequest.',
          ),
        ),
        individualDocumentResyncStatuses: v.pipe(
          v.array(
            GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema,
          ),
          v.description(
            'The list of document resync statuses. The same document could have multiple `individual_document_resync_statuses` if it has multiple inconsistencies.',
          ),
        ),
      }),
    ),
    v.description('The metadata proto of ResyncDataset method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response proto of ResyncDataset method.')),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          datasetErrorCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The total number of dataset errors.'),
          ),
          datasetErrors: v.pipe(
            v.array(GoogleRpcStatusSchema),
            v.description(
              'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
            ),
          ),
          documentErrorCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The total number of document errors.'),
          ),
          documentErrors: v.pipe(
            v.array(GoogleRpcStatusSchema),
            v.description(
              'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
            ),
          ),
        }),
      ),
      v.description(
        'The dataset validation information. This includes any and all errors with documents and the dataset.',
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation',
    }),
  )

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation =
  v.InferOutput<
    typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema
  >

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        testDatasetValidation: v.pipe(
          GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The test dataset validation information.'),
        ),
        trainingDatasetValidation: v.pipe(
          GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The training dataset validation information.'),
        ),
      }),
    ),
    v.description('The metadata that represents a processor version being created.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersion: v.pipe(
          v.string(),
          v.description('The resource name of the processor version produced by training.'),
        ),
      }),
    ),
    v.description('The response for the TrainProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      commonMetadata: v.pipe(
        GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
        v.description('The basic metadata of the long running operation.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description(
      'The long running operation metadata for updating the human review configuration.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for UpdateLabelerPool.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata' }),
)

export type GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1HumanReviewStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        humanReviewOperation: v.pipe(
          v.string(),
          v.description(
            'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'SKIPPED', 'VALIDATION_PASSED', 'IN_PROGRESS', 'ERROR']),
          v.description('The state of human review on the processing request.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the human review state.'),
        ),
      }),
    ),
    v.description('The status of human review on a processed document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1HumanReviewStatus' }),
)

export type GoogleCloudDocumentaiV1HumanReviewStatus = v.InferOutput<
  typeof GoogleCloudDocumentaiV1HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        humanReviewStatus: v.pipe(
          GoogleCloudDocumentaiV1HumanReviewStatusSchema,
          v.description('The status of human review on the processed document.'),
        ),
        inputGcsSource: v.pipe(
          v.string(),
          v.description(
            'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
          ),
        ),
        outputGcsDestination: v.pipe(
          v.string(),
          v.description(
            'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
          ),
        ),
        status: v.pipe(GoogleRpcStatusSchema, v.description('The status processing the document.')),
      }),
    ),
    v.description('The status of a each individual document in the batch process.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus' }),
)

export type GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus = v.InferOutput<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        individualProcessStatuses: v.pipe(
          v.array(GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema),
          v.description('The list of response details of each document.'),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'WAITING',
            'RUNNING',
            'SUCCEEDED',
            'CANCELLING',
            'CANCELLED',
            'FAILED',
          ]),
          v.description('The state of the current batch processing.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
          ),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The long running operation metadata for batch process method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadata' }),
)

export type GoogleCloudDocumentaiV1BatchProcessMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1BatchProcessResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for batch process document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1BatchProcessResponse' }),
)

export type GoogleCloudDocumentaiV1BatchProcessResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1CommonOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        resource: v.pipe(v.string(), v.description('A related resource to this operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'RUNNING',
            'CANCELLING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('The state of the operation.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the current state of processing.'),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The common metadata for long running operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1CommonOperationMetadata' }),
)

export type GoogleCloudDocumentaiV1CommonOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1DeleteProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1DeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1DeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for disable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DisableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1DisableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1DisableProcessorResponse' }),
)

export type GoogleCloudDocumentaiV1DisableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for enable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1EnableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1EnableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1EnableProcessorResponse' }),
)

export type GoogleCloudDocumentaiV1EnableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluation: v.pipe(
          v.string(),
          v.description('The resource name of the created evaluation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        questionId: v.pipe(v.string(), v.description('The Crowd Compute question ID.')),
      }),
    ),
    v.description('The long running operation metadata for review document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata' }),
)

export type GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          v.string(),
          v.description(
            'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
          ),
        ),
        rejectionReason: v.pipe(
          v.string(),
          v.description('The reason why the review is rejected by reviewer.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED']),
          v.description('The state of the review operation.'),
        ),
      }),
    ),
    v.description('Response message for review document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentResponse' }),
)

export type GoogleCloudDocumentaiV1ReviewDocumentResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetErrorCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of dataset errors.'),
        ),
        datasetErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
          ),
        ),
        documentErrorCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of document errors.'),
        ),
        documentErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
          ),
        ),
      }),
    ),
    v.description(
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation' }),
)

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation = v.InferOutput<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        testDatasetValidation: v.pipe(
          GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The test dataset validation information.'),
        ),
        trainingDatasetValidation: v.pipe(
          GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The training dataset validation information.'),
        ),
      }),
    ),
    v.description('The metadata that represents a processor version being created.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersion: v.pipe(
          v.string(),
          v.description('The resource name of the processor version produced by training.'),
        ),
      }),
    ),
    v.description('The response for the TrainProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1TrainProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1UndeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          v.string(),
          v.description(
            'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
          ),
        ),
        rawValue: v.pipe(
          v.string(),
          v.description(
            "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
          ),
        ),
        valueFormat: v.pipe(
          v.string(),
          v.description(
            "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
          ),
        ),
      }),
    ),
    v.description('Encodes the detailed information of a barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1Barcode' }),
)

export type GoogleCloudDocumentaiV1beta1Barcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ uri: v.string() })),
    v.description('The Google Cloud Storage location where the input file will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1GcsSource' }),
)

export type GoogleCloudDocumentaiV1beta1GcsSource = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsSource: v.pipe(
          GoogleCloudDocumentaiV1beta1GcsSourceSchema,
          v.description(
            'The Google Cloud Storage location to read the input from. This must be a single file.',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1InputConfig' }),
)

export type GoogleCloudDocumentaiV1beta1InputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ uri: v.string() })),
    v.description('The Google Cloud Storage location where the output file will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1GcsDestination' }),
)

export type GoogleCloudDocumentaiV1beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDocumentaiV1beta1GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output to.'),
        ),
        pagesPerShard: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
          ),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1OutputConfig' }),
)

export type GoogleCloudDocumentaiV1beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta1InputConfigSchema,
          v.description(
            'Information about the input file. This is the same as the corresponding input config in the request.',
          ),
        ),
        outputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta1OutputConfigSchema,
          v.description(
            'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
          ),
        ),
      }),
    ),
    v.description('Response to a single document processing request.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1ProcessDocumentResponse' }),
)

export type GoogleCloudDocumentaiV1beta1ProcessDocumentResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema),
          v.description('Responses for each individual document.'),
        ),
      }),
    ),
    v.description(
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse' }),
)

export type GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1NormalizedVertex' }),
)

export type GoogleCloudDocumentaiV1beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1Vertex' }),
)

export type GoogleCloudDocumentaiV1beta1Vertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1VertexSchema
>

export const GoogleCloudDocumentaiV1beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1BoundingPoly' }),
)

export type GoogleCloudDocumentaiV1beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1BoundingPolySchema
>

export const GoogleTypePostalAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressLines: v.pipe(
          v.array(v.string()),
          v.description(
            'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
          ),
        ),
        administrativeArea: v.pipe(
          v.string(),
          v.description(
            'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
          ),
        ),
        locality: v.pipe(
          v.string(),
          v.description(
            'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
          ),
        ),
        organization: v.pipe(
          v.string(),
          v.description('Optional. The name of the organization at the address.'),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
          ),
        ),
        recipients: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
          ),
        ),
        sortingCode: v.pipe(
          v.string(),
          v.description(
            'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
          ),
        ),
        sublocality: v.pipe(
          v.string(),
          v.description(
            'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
    ),
  ),
  v.metadata({ ref: 'GoogleTypePostalAddress' }),
)

export type GoogleTypePostalAddress = v.InferOutput<typeof GoogleTypePostalAddressSchema>

export const GoogleTypeDateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeDate' }),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeZoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
        ),
        version: v.pipe(
          v.string(),
          v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
        ),
      }),
    ),
    v.description(
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeTimeZone' }),
)

export type GoogleTypeTimeZone = v.InferOutput<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
          ),
        ),
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.'),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
          ),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
          ),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
        timeZone: v.pipe(GoogleTypeTimeZoneSchema, v.description('Time zone.')),
        utcOffset: v.pipe(
          v.string(),
          v.description(
            'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
          ),
        ),
      }),
    ),
    v.description(
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
    ),
  ),
  v.metadata({ ref: 'GoogleTypeDateTime' }),
)

export type GoogleTypeDateTime = v.InferOutput<typeof GoogleTypeDateTimeSchema>

export const GoogleTypeMoneySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('The three-letter currency code defined in ISO 4217.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
          ),
        ),
        units: v.pipe(
          v.string(),
          v.description(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ),
        ),
      }),
    ),
    v.description('Represents an amount of money with its currency type.'),
  ),
  v.metadata({ ref: 'GoogleTypeMoney' }),
)

export type GoogleTypeMoney = v.InferOutput<typeof GoogleTypeMoneySchema>

export const GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressValue: v.pipe(
          GoogleTypePostalAddressSchema,
          v.description(
            'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
          ),
        ),
        booleanValue: v.pipe(
          v.boolean(),
          v.description(
            'Boolean value. Can be used for entities with binary values, or for checkboxes.',
          ),
        ),
        dateValue: v.pipe(
          GoogleTypeDateSchema,
          v.description(
            'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
          ),
        ),
        datetimeValue: v.pipe(
          GoogleTypeDateTimeSchema,
          v.description(
            'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
          ),
        ),
        floatValue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Float value.'),
        ),
        integerValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Integer value.'),
        ),
        moneyValue: v.pipe(
          GoogleTypeMoneySchema,
          v.description(
            'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
          ),
        ),
      }),
    ),
    v.description('Parsed and normalized entity value.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta1BoundingPolySchema,
          v.description(
            'Optional. Identifies the bounding polygon of a layout element on the page.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
          ),
        ),
        layoutId: v.pipe(
          v.string(),
          v.description('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
        ),
        layoutType: v.pipe(
          v.picklist([
            'LAYOUT_TYPE_UNSPECIFIED',
            'BLOCK',
            'PARAGRAPH',
            'LINE',
            'TOKEN',
            'VISUAL_ELEMENT',
            'TABLE',
            'FORM_FIELD',
          ]),
          v.description(
            'Optional. The type of the layout element that is being referenced if any.',
          ),
        ),
        page: v.pipe(
          v.string(),
          v.description(
            'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
          ),
        ),
      }),
    ),
    v.description('Represents a weak reference to a page element within a document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageRefs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema),
          v.description('One or more references to visual page elements'),
        ),
      }),
    ),
    v.description(
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchor' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the parent provenance.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("The index of the index into current revision's parent_ids list."),
        ),
      }),
    ),
    v.description(
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenanceParent' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentProvenanceParent = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The Id of this operation. Needs to be unique within the scope of the revision.',
          ),
        ),
        parents: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema),
          v.description('References to the original elements that are replaced.'),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the revision that produced this element.'),
        ),
        type: v.pipe(
          v.picklist([
            'OPERATION_TYPE_UNSPECIFIED',
            'ADD',
            'REMOVE',
            'UPDATE',
            'REPLACE',
            'EVAL_REQUESTED',
            'EVAL_APPROVED',
            'EVAL_SKIPPED',
          ]),
          v.description('The type of provenance operation.'),
        ),
      }),
    ),
    v.description(
      'Structure to identify provenance relationships between annotations in different revisions.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenance' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentProvenance = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.string(),
          v.description('TextSegment half open end UTF-8 char index in the Document.text.'),
        ),
        startIndex: v.pipe(
          v.string(),
          v.description('TextSegment start UTF-8 char index in the Document.text.'),
        ),
      }),
    ),
    v.description(
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
          ),
        ),
        textSegments: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema),
          v.description('The text segments from the Document.text.'),
        ),
      }),
    ),
    v.description('Text reference indexing into the Document.text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchor' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta1DocumentEntityType = {
  confidence?: number | undefined
  id?: string | undefined
  mentionId?: string | undefined
  mentionText?: string | undefined
  normalizedValue?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema>
    | undefined
  pageAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema>
    | undefined
  properties?: GoogleCloudDocumentaiV1beta1DocumentEntityType[] | undefined
  provenance?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema>
    | undefined
  redacted?: boolean | undefined
  textAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema>
    | undefined
  type?: string | undefined
}

export const GoogleCloudDocumentaiV1beta1DocumentEntitySchema: v.GenericSchema<GoogleCloudDocumentaiV1beta1DocumentEntityType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
            ),
          ),
          mentionId: v.pipe(
            v.string(),
            v.description('Optional. Deprecated. Use `id` field instead.'),
          ),
          mentionText: v.pipe(
            v.string(),
            v.description('Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.'),
          ),
          normalizedValue: v.pipe(
            GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema,
            v.description(
              'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
            ),
          ),
          pageAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema,
            v.description(
              'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
            ),
          ),
          properties: v.pipe(
            v.array(v.lazy(() => GoogleCloudDocumentaiV1beta1DocumentEntitySchema)),
            v.description(
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
            ),
          ),
          provenance: v.pipe(
            GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
            v.description('Optional. The history of this annotation.'),
          ),
          redacted: v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether the entity will be redacted for de-identification purposes.',
            ),
          ),
          textAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema,
            v.description(
              'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Required. Entity type from a schema e.g. `Address`.'),
          ),
        }),
      ),
      v.description(
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntity' }),
  )

export type GoogleCloudDocumentaiV1beta1DocumentEntity = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('Object entity id.')),
        relation: v.pipe(v.string(), v.description('Relationship description.')),
        subjectId: v.pipe(v.string(), v.description('Subject entity id.')),
      }),
    ),
    v.description('Relationship between Entities.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityRelation' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentEntityRelation = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range `[0, 1]`.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta1BoundingPolySchema,
          v.description('The bounding polygon for the Layout.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
          ),
        ),
        orientation: v.pipe(
          v.picklist([
            'ORIENTATION_UNSPECIFIED',
            'PAGE_UP',
            'PAGE_RIGHT',
            'PAGE_DOWN',
            'PAGE_LEFT',
          ]),
          v.description('Detected orientation for the Layout.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
      }),
    ),
    v.description('Visual element describing a layout unit on a page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLayout' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageLayout = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Block.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageBlock' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageBlock = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        barcode: v.pipe(
          GoogleCloudDocumentaiV1beta1BarcodeSchema,
          v.description('Detailed barcode information of the DetectedBarcode.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for DetectedBarcode.'),
        ),
      }),
    ),
    v.description('A detected barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page height.'),
        ),
        unit: v.pipe(v.string(), v.description('Dimension unit.')),
        width: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page width.'),
        ),
      }),
    ),
    v.description('Dimension for the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDimension' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDimension = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correctedKeyText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
          ),
        ),
        correctedValueText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
          ),
        ),
        fieldName: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description(
            'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
          ),
        ),
        fieldValue: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for the FormField value.'),
        ),
        nameDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for name together with confidence.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
        valueDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for value together with confidence.'),
        ),
        valueType: v.pipe(
          v.string(),
          v.description(
            'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
          ),
        ),
      }),
    ),
    v.description('A form field detected on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageFormField' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageFormField = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Raw byte content of the image.')),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height of the image in pixels.'),
        ),
        mimeType: v.pipe(v.string(), v.description('Encoding mime type for the image.')),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width of the image in pixels.'),
        ),
      }),
    ),
    v.description('Rendered image contents for this page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImage' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageImage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
            ),
          ),
        }),
      ),
      v.description('Image Quality Defects'),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect' }),
  )

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect =
  v.InferOutput<
    typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedDefects: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema),
          v.description('A list of detected defects.'),
        ),
        qualityScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
        ),
      }),
    ),
    v.description('Image Quality Scores for the page image'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Line.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLine' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageLine = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Paragraph.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A collection of lines that a human would perceive as a paragraph.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageParagraph' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageParagraph = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Symbol.'),
        ),
      }),
    ),
    v.description('A detected symbol.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageSymbol' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageSymbol = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many columns this cell spans.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for TableCell.'),
        ),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many rows this cell spans.'),
        ),
      }),
    ),
    v.description('A cell representation inside the table.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cells: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema),
          v.description('Cells that make up this row.'),
        ),
      }),
    ),
    v.description('A row of table cells.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bodyRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema),
          v.description('Body rows of the table.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        headerRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema),
          v.description('Header rows of the table.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Table.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this table.'),
        ),
      }),
    ),
    v.description('A table representation similar to HTML table structure.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTable' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTable = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected break at the end of a Token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema,
          v.description('Detected break at the end of a Token.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for Token.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A detected token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageToken' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageToken = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cols: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of columns in the matrix.'),
        ),
        data: v.pipe(v.string(), v.description('The matrix data.')),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the matrix.'),
        ),
        type: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
          ),
        ),
      }),
    ),
    v.description(
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageMatrix' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageMatrix = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for VisualElement.'),
        ),
        type: v.pipe(v.string(), v.description('Type of the VisualElement.')),
      }),
    ),
    v.description('Detected non-text visual elements e.g. checkbox, signature etc. on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageVisualElement' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPageVisualElement = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema),
          v.description(
            'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
          ),
        ),
        detectedBarcodes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema),
          v.description('A list of detected barcodes.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        dimension: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema,
          v.description('Physical dimension of the page.'),
        ),
        formFields: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema),
          v.description('A list of visually detected form fields on the page.'),
        ),
        image: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageImageSchema,
          v.description(
            'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
          ),
        ),
        imageQualityScores: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema,
          v.description('Image Quality Scores.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema,
          v.description('Layout for the page.'),
        ),
        lines: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageLineSchema),
          v.description(
            'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
          ),
        ),
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
          ),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema),
          v.description(
            'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
          ),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema,
          v.description('The history of this page.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema),
          v.description('A list of visually detected symbols on the page.'),
        ),
        tables: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageTableSchema),
          v.description('A list of visually detected tables on the page.'),
        ),
        tokens: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema),
          v.description('A list of visually detected tokens on the page.'),
        ),
        transforms: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema),
          v.description(
            'Transformation matrices that were applied to the original document image to produce Page.image.',
          ),
        ),
        visualElements: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema),
          v.description(
            'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
          ),
        ),
      }),
    ),
    v.description('A page in a Document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPage' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentPage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.string(),
          v.description('Human review state. e.g. `requested`, `succeeded`, `rejected`.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
          ),
        ),
      }),
    ),
    v.description('Human Review information of the document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agent: v.pipe(
          v.string(),
          v.description(
            'If the change was made by a person specify the name or id of that person.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'The time that the revision was created, internally generated by doc proto storage at the time of create.',
          ),
        ),
        humanReview: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema,
          v.description('Human Review information of this revision.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
          ),
        ),
        parent: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
          ),
        ),
        parentIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
          ),
        ),
        processor: v.pipe(
          v.string(),
          v.description(
            'If the annotation was made by processor identify the processor by its resource name.',
          ),
        ),
      }),
    ),
    v.description('Contains past or forward revisions of this document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevision' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentRevision = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shardCount: v.pipe(v.string(), v.description('Total number of shards.')),
        shardIndex: v.pipe(v.string(), v.description('The 0-based index of this shard.')),
        textOffset: v.pipe(
          v.string(),
          v.description(
            'The index of the first character in Document.text in the overall document global text.',
          ),
        ),
      }),
    ),
    v.description(
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentShardInfo' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentShardInfo = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        changedText: v.pipe(
          v.string(),
          v.description('The text that replaces the text identified in the `text_anchor`.'),
        ),
        provenance: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
          v.description('The history of this annotation.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema,
          v.description(
            'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
          ),
        ),
      }),
    ),
    v.description('This message is used for text changes aka. OCR corrections.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextChange' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentTextChange = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema
>

export const GoogleTypeColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
          ),
        ),
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of blue in the color as a value in the interval [0, 1].'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of green in the color as a value in the interval [0, 1].'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of red in the color as a value in the interval [0, 1].'),
        ),
      }),
    ),
    v.description(
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
    ),
  ),
  v.metadata({ ref: 'GoogleTypeColor' }),
)

export type GoogleTypeColor = v.InferOutput<typeof GoogleTypeColorSchema>

export const GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        size: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Font size for the text.'),
        ),
        unit: v.pipe(
          v.string(),
          v.description('Unit for the font size. Follows CSS naming (in, px, pt, etc.).'),
        ),
      }),
    ),
    v.description('Font size with unit.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyleFontSize' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentStyleFontSize = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(GoogleTypeColorSchema, v.description('Text background color.')),
        color: v.pipe(GoogleTypeColorSchema, v.description('Text color.')),
        fontFamily: v.pipe(
          v.string(),
          v.description(
            'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
          ),
        ),
        fontSize: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema,
          v.description('Font size.'),
        ),
        fontWeight: v.pipe(
          v.string(),
          v.description(
            'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
          ),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
        textDecoration: v.pipe(
          v.string(),
          v.description(
            'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
          ),
        ),
        textStyle: v.pipe(
          v.string(),
          v.description(
            'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
          ),
        ),
      }),
    ),
    v.description(
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyle' }),
)

export type GoogleCloudDocumentaiV1beta1DocumentStyle = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
          ),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentEntitySchema),
          v.description(
            'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
          ),
        ),
        entityRelations: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema),
          v.description('Placeholder. Relationship among Document.entities.'),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('Any error that occurred while processing this document.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
          ),
        ),
        pages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentPageSchema),
          v.description('Visual page layout for the Document.'),
        ),
        revisions: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentRevisionSchema),
          v.description('Placeholder. Revision history of this document.'),
        ),
        shardInfo: v.pipe(
          GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema,
          v.description(
            'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Optional. UTF-8 encoded text in reading order from the document.'),
        ),
        textChanges: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema),
          v.description(
            'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
          ),
        ),
        textStyles: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta1DocumentStyleSchema),
          v.description('Styles for the Document.text.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
          ),
        ),
      }),
    ),
    v.description(
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1Document' }),
)

export type GoogleCloudDocumentaiV1beta1Document = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1DocumentSchema
>

export const GoogleCloudDocumentaiV1beta1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'ACCEPTED',
            'WAITING',
            'RUNNING',
            'SUCCEEDED',
            'CANCELLED',
            'FAILED',
          ]),
          v.description('The state of the current batch processing.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the current state of processing.'),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('Contains metadata for the BatchProcessDocuments operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta1OperationMetadata' }),
)

export type GoogleCloudDocumentaiV1beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta1OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta2BarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          v.string(),
          v.description(
            'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
          ),
        ),
        rawValue: v.pipe(
          v.string(),
          v.description(
            "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
          ),
        ),
        valueFormat: v.pipe(
          v.string(),
          v.description(
            "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
          ),
        ),
      }),
    ),
    v.description('Encodes the detailed information of a barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2Barcode' }),
)

export type GoogleCloudDocumentaiV1beta2Barcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ uri: v.string() })),
    v.description('The Google Cloud Storage location where the input file will be read from.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2GcsSource' }),
)

export type GoogleCloudDocumentaiV1beta2GcsSource = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta2InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contents: v.pipe(
          v.string(),
          v.description(
            'Content in bytes, represented as a stream of bytes. Note: As with all `bytes` fields, proto buffer messages use a pure binary representation, whereas JSON representations use base64. This field only works for synchronous ProcessDocument method.',
          ),
        ),
        gcsSource: v.pipe(
          GoogleCloudDocumentaiV1beta2GcsSourceSchema,
          v.description(
            'The Google Cloud Storage location to read the input from. This must be a single file.',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
          ),
        ),
      }),
    ),
    v.description('The desired input location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2InputConfig' }),
)

export type GoogleCloudDocumentaiV1beta2InputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ uri: v.string() })),
    v.description('The Google Cloud Storage location where the output file will be written to.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2GcsDestination' }),
)

export type GoogleCloudDocumentaiV1beta2GcsDestination = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta2OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDocumentaiV1beta2GcsDestinationSchema,
          v.description('The Google Cloud Storage location to write the output to.'),
        ),
        pagesPerShard: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
          ),
        ),
      }),
    ),
    v.description('The desired output location and metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2OutputConfig' }),
)

export type GoogleCloudDocumentaiV1beta2OutputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta2InputConfigSchema,
          v.description(
            'Information about the input file. This is the same as the corresponding input config in the request.',
          ),
        ),
        outputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta2OutputConfigSchema,
          v.description(
            'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
          ),
        ),
      }),
    ),
    v.description('Response to a single document processing request.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2ProcessDocumentResponse' }),
)

export type GoogleCloudDocumentaiV1beta2ProcessDocumentResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        responses: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema),
          v.description('Responses for each individual document.'),
        ),
      }),
    ),
    v.description(
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse' }),
)

export type GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta2NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2NormalizedVertex' }),
)

export type GoogleCloudDocumentaiV1beta2NormalizedVertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta2VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2Vertex' }),
)

export type GoogleCloudDocumentaiV1beta2Vertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2VertexSchema
>

export const GoogleCloudDocumentaiV1beta2BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2BoundingPoly' }),
)

export type GoogleCloudDocumentaiV1beta2BoundingPoly = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressValue: v.pipe(
          GoogleTypePostalAddressSchema,
          v.description(
            'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
          ),
        ),
        booleanValue: v.pipe(
          v.boolean(),
          v.description(
            'Boolean value. Can be used for entities with binary values, or for checkboxes.',
          ),
        ),
        dateValue: v.pipe(
          GoogleTypeDateSchema,
          v.description(
            'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
          ),
        ),
        datetimeValue: v.pipe(
          GoogleTypeDateTimeSchema,
          v.description(
            'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
          ),
        ),
        floatValue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Float value.'),
        ),
        integerValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Integer value.'),
        ),
        moneyValue: v.pipe(
          GoogleTypeMoneySchema,
          v.description(
            'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
          ),
        ),
      }),
    ),
    v.description('Parsed and normalized entity value.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta2BoundingPolySchema,
          v.description(
            'Optional. Identifies the bounding polygon of a layout element on the page.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
          ),
        ),
        layoutId: v.pipe(
          v.string(),
          v.description('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
        ),
        layoutType: v.pipe(
          v.picklist([
            'LAYOUT_TYPE_UNSPECIFIED',
            'BLOCK',
            'PARAGRAPH',
            'LINE',
            'TOKEN',
            'VISUAL_ELEMENT',
            'TABLE',
            'FORM_FIELD',
          ]),
          v.description(
            'Optional. The type of the layout element that is being referenced if any.',
          ),
        ),
        page: v.pipe(
          v.string(),
          v.description(
            'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
          ),
        ),
      }),
    ),
    v.description('Represents a weak reference to a page element within a document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageRefs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema),
          v.description('One or more references to visual page elements'),
        ),
      }),
    ),
    v.description(
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchor' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the parent provenance.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("The index of the index into current revision's parent_ids list."),
        ),
      }),
    ),
    v.description(
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenanceParent' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentProvenanceParent = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The Id of this operation. Needs to be unique within the scope of the revision.',
          ),
        ),
        parents: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema),
          v.description('References to the original elements that are replaced.'),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the revision that produced this element.'),
        ),
        type: v.pipe(
          v.picklist([
            'OPERATION_TYPE_UNSPECIFIED',
            'ADD',
            'REMOVE',
            'UPDATE',
            'REPLACE',
            'EVAL_REQUESTED',
            'EVAL_APPROVED',
            'EVAL_SKIPPED',
          ]),
          v.description('The type of provenance operation.'),
        ),
      }),
    ),
    v.description(
      'Structure to identify provenance relationships between annotations in different revisions.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenance' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentProvenance = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.string(),
          v.description('TextSegment half open end UTF-8 char index in the Document.text.'),
        ),
        startIndex: v.pipe(
          v.string(),
          v.description('TextSegment start UTF-8 char index in the Document.text.'),
        ),
      }),
    ),
    v.description(
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
          ),
        ),
        textSegments: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema),
          v.description('The text segments from the Document.text.'),
        ),
      }),
    ),
    v.description('Text reference indexing into the Document.text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchor' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta2DocumentEntityType = {
  confidence?: number | undefined
  id?: string | undefined
  mentionId?: string | undefined
  mentionText?: string | undefined
  normalizedValue?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema>
    | undefined
  pageAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema>
    | undefined
  properties?: GoogleCloudDocumentaiV1beta2DocumentEntityType[] | undefined
  provenance?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema>
    | undefined
  redacted?: boolean | undefined
  textAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema>
    | undefined
  type?: string | undefined
}

export const GoogleCloudDocumentaiV1beta2DocumentEntitySchema: v.GenericSchema<GoogleCloudDocumentaiV1beta2DocumentEntityType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
            ),
          ),
          mentionId: v.pipe(
            v.string(),
            v.description('Optional. Deprecated. Use `id` field instead.'),
          ),
          mentionText: v.pipe(
            v.string(),
            v.description('Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.'),
          ),
          normalizedValue: v.pipe(
            GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema,
            v.description(
              'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
            ),
          ),
          pageAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema,
            v.description(
              'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
            ),
          ),
          properties: v.pipe(
            v.array(v.lazy(() => GoogleCloudDocumentaiV1beta2DocumentEntitySchema)),
            v.description(
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
            ),
          ),
          provenance: v.pipe(
            GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
            v.description('Optional. The history of this annotation.'),
          ),
          redacted: v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether the entity will be redacted for de-identification purposes.',
            ),
          ),
          textAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema,
            v.description(
              'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Required. Entity type from a schema e.g. `Address`.'),
          ),
        }),
      ),
      v.description(
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntity' }),
  )

export type GoogleCloudDocumentaiV1beta2DocumentEntity = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('Object entity id.')),
        relation: v.pipe(v.string(), v.description('Relationship description.')),
        subjectId: v.pipe(v.string(), v.description('Subject entity id.')),
      }),
    ),
    v.description('Relationship between Entities.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityRelation' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentEntityRelation = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        automlModel: v.pipe(
          v.string(),
          v.description(
            'Label is generated AutoML model. This field stores the full resource name of the AutoML model. Format: `projects/{project-id}/locations/{location-id}/models/{model-id}`',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence score between 0 and 1 for label assignment.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the label. When the label is generated from AutoML Text Classification model, this field represents the name of the category.',
          ),
        ),
      }),
    ),
    v.description(
      'Label attaches schema information and/or other metadata to segments within a Document. Multiple Labels on a single field can denote either different labels, different instances of the same label created at different times, or some combination of both.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentLabel' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentLabel = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentLabelSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range `[0, 1]`.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta2BoundingPolySchema,
          v.description('The bounding polygon for the Layout.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
          ),
        ),
        orientation: v.pipe(
          v.picklist([
            'ORIENTATION_UNSPECIFIED',
            'PAGE_UP',
            'PAGE_RIGHT',
            'PAGE_DOWN',
            'PAGE_LEFT',
          ]),
          v.description('Detected orientation for the Layout.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
      }),
    ),
    v.description('Visual element describing a layout unit on a page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLayout' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageLayout = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Block.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageBlock' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageBlock = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        barcode: v.pipe(
          GoogleCloudDocumentaiV1beta2BarcodeSchema,
          v.description('Detailed barcode information of the DetectedBarcode.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for DetectedBarcode.'),
        ),
      }),
    ),
    v.description('A detected barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page height.'),
        ),
        unit: v.pipe(v.string(), v.description('Dimension unit.')),
        width: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page width.'),
        ),
      }),
    ),
    v.description('Dimension for the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDimension' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDimension = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correctedKeyText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
          ),
        ),
        correctedValueText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
          ),
        ),
        fieldName: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description(
            'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
          ),
        ),
        fieldValue: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for the FormField value.'),
        ),
        nameDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for name together with confidence.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
        valueDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for value together with confidence.'),
        ),
        valueType: v.pipe(
          v.string(),
          v.description(
            'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
          ),
        ),
      }),
    ),
    v.description('A form field detected on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageFormField' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageFormField = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Raw byte content of the image.')),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height of the image in pixels.'),
        ),
        mimeType: v.pipe(v.string(), v.description('Encoding mime type for the image.')),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width of the image in pixels.'),
        ),
      }),
    ),
    v.description('Rendered image contents for this page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImage' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageImage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
            ),
          ),
        }),
      ),
      v.description('Image Quality Defects'),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect' }),
  )

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect =
  v.InferOutput<
    typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedDefects: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema),
          v.description('A list of detected defects.'),
        ),
        qualityScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
        ),
      }),
    ),
    v.description('Image Quality Scores for the page image'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Line.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLine' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageLine = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Paragraph.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A collection of lines that a human would perceive as a paragraph.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageParagraph' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageParagraph = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Symbol.'),
        ),
      }),
    ),
    v.description('A detected symbol.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageSymbol' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageSymbol = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many columns this cell spans.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for TableCell.'),
        ),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many rows this cell spans.'),
        ),
      }),
    ),
    v.description('A cell representation inside the table.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cells: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema),
          v.description('Cells that make up this row.'),
        ),
      }),
    ),
    v.description('A row of table cells.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bodyRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema),
          v.description('Body rows of the table.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        headerRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema),
          v.description('Header rows of the table.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Table.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this table.'),
        ),
      }),
    ),
    v.description('A table representation similar to HTML table structure.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTable' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTable = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected break at the end of a Token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema,
          v.description('Detected break at the end of a Token.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for Token.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A detected token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageToken' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageToken = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cols: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of columns in the matrix.'),
        ),
        data: v.pipe(v.string(), v.description('The matrix data.')),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the matrix.'),
        ),
        type: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
          ),
        ),
      }),
    ),
    v.description(
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageMatrix' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageMatrix = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for VisualElement.'),
        ),
        type: v.pipe(v.string(), v.description('Type of the VisualElement.')),
      }),
    ),
    v.description('Detected non-text visual elements e.g. checkbox, signature etc. on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageVisualElement' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPageVisualElement = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema),
          v.description(
            'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
          ),
        ),
        detectedBarcodes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema),
          v.description('A list of detected barcodes.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        dimension: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema,
          v.description('Physical dimension of the page.'),
        ),
        formFields: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema),
          v.description('A list of visually detected form fields on the page.'),
        ),
        image: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageImageSchema,
          v.description(
            'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
          ),
        ),
        imageQualityScores: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema,
          v.description('Image Quality Scores.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema,
          v.description('Layout for the page.'),
        ),
        lines: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageLineSchema),
          v.description(
            'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
          ),
        ),
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
          ),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema),
          v.description(
            'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
          ),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema,
          v.description('The history of this page.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema),
          v.description('A list of visually detected symbols on the page.'),
        ),
        tables: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageTableSchema),
          v.description('A list of visually detected tables on the page.'),
        ),
        tokens: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema),
          v.description('A list of visually detected tokens on the page.'),
        ),
        transforms: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema),
          v.description(
            'Transformation matrices that were applied to the original document image to produce Page.image.',
          ),
        ),
        visualElements: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema),
          v.description(
            'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
          ),
        ),
      }),
    ),
    v.description('A page in a Document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPage' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentPage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.string(),
          v.description('Human review state. e.g. `requested`, `succeeded`, `rejected`.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
          ),
        ),
      }),
    ),
    v.description('Human Review information of the document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agent: v.pipe(
          v.string(),
          v.description(
            'If the change was made by a person specify the name or id of that person.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'The time that the revision was created, internally generated by doc proto storage at the time of create.',
          ),
        ),
        humanReview: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema,
          v.description('Human Review information of this revision.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
          ),
        ),
        parent: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
          ),
        ),
        parentIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
          ),
        ),
        processor: v.pipe(
          v.string(),
          v.description(
            'If the annotation was made by processor identify the processor by its resource name.',
          ),
        ),
      }),
    ),
    v.description('Contains past or forward revisions of this document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevision' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentRevision = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shardCount: v.pipe(v.string(), v.description('Total number of shards.')),
        shardIndex: v.pipe(v.string(), v.description('The 0-based index of this shard.')),
        textOffset: v.pipe(
          v.string(),
          v.description(
            'The index of the first character in Document.text in the overall document global text.',
          ),
        ),
      }),
    ),
    v.description(
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentShardInfo' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentShardInfo = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        changedText: v.pipe(
          v.string(),
          v.description('The text that replaces the text identified in the `text_anchor`.'),
        ),
        provenance: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
          v.description('The history of this annotation.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema,
          v.description(
            'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
          ),
        ),
      }),
    ),
    v.description('This message is used for text changes aka. OCR corrections.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextChange' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentTextChange = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        size: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Font size for the text.'),
        ),
        unit: v.pipe(
          v.string(),
          v.description('Unit for the font size. Follows CSS naming (in, px, pt, etc.).'),
        ),
      }),
    ),
    v.description('Font size with unit.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyleFontSize' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentStyleFontSize = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(GoogleTypeColorSchema, v.description('Text background color.')),
        color: v.pipe(GoogleTypeColorSchema, v.description('Text color.')),
        fontFamily: v.pipe(
          v.string(),
          v.description(
            'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
          ),
        ),
        fontSize: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema,
          v.description('Font size.'),
        ),
        fontWeight: v.pipe(
          v.string(),
          v.description(
            'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
          ),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
        textDecoration: v.pipe(
          v.string(),
          v.description(
            'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
          ),
        ),
        textStyle: v.pipe(
          v.string(),
          v.description(
            'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
          ),
        ),
      }),
    ),
    v.description(
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyle' }),
)

export type GoogleCloudDocumentaiV1beta2DocumentStyle = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
          ),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentEntitySchema),
          v.description(
            'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
          ),
        ),
        entityRelations: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema),
          v.description('Placeholder. Relationship among Document.entities.'),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('Any error that occurred while processing this document.'),
        ),
        labels: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentLabelSchema),
          v.description('Labels for this document.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
          ),
        ),
        pages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentPageSchema),
          v.description('Visual page layout for the Document.'),
        ),
        revisions: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentRevisionSchema),
          v.description('Placeholder. Revision history of this document.'),
        ),
        shardInfo: v.pipe(
          GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema,
          v.description(
            'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Optional. UTF-8 encoded text in reading order from the document.'),
        ),
        textChanges: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema),
          v.description(
            'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
          ),
        ),
        textStyles: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta2DocumentStyleSchema),
          v.description('Styles for the Document.text.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
          ),
        ),
      }),
    ),
    v.description(
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2Document' }),
)

export type GoogleCloudDocumentaiV1beta2Document = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2DocumentSchema
>

export const GoogleCloudDocumentaiV1beta2OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'ACCEPTED',
            'WAITING',
            'RUNNING',
            'SUCCEEDED',
            'CANCELLED',
            'FAILED',
          ]),
          v.description('The state of the current batch processing.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the current state of processing.'),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('Contains metadata for the BatchProcessDocuments operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta2OperationMetadata' }),
)

export type GoogleCloudDocumentaiV1beta2OperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta2OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3BarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          v.string(),
          v.description(
            'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
          ),
        ),
        rawValue: v.pipe(
          v.string(),
          v.description(
            "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
          ),
        ),
        valueFormat: v.pipe(
          v.string(),
          v.description(
            "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
          ),
        ),
      }),
    ),
    v.description('Encodes the detailed information of a barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3Barcode' }),
)

export type GoogleCloudDocumentaiV1beta3Barcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsUri: v.pipe(v.string(), v.description('The Cloud Storage object uri.')),
        mimeType: v.pipe(v.string(), v.description('An IANA MIME type (RFC6838) of the content.')),
      }),
    ),
    v.description('Specifies a document stored on Cloud Storage.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocument' }),
)

export type GoogleCloudDocumentaiV1beta3GcsDocument = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documents: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3GcsDocumentSchema),
          v.description('The list of documents.'),
        ),
      }),
    ),
    v.description('Specifies a set of documents on Cloud Storage.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocuments' }),
)

export type GoogleCloudDocumentaiV1beta3GcsDocuments = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentsSchema
>

export const GoogleCloudDocumentaiV1beta3GcsPrefixSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ gcsUriPrefix: v.pipe(v.string(), v.description('The URI prefix.')) })),
    v.description('Specifies all documents on Cloud Storage with a common prefix.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3GcsPrefix' }),
)

export type GoogleCloudDocumentaiV1beta3GcsPrefix = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3GcsPrefixSchema
>

export const GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDocuments: v.pipe(
          GoogleCloudDocumentaiV1beta3GcsDocumentsSchema,
          v.description('The set of documents individually specified on Cloud Storage.'),
        ),
        gcsPrefix: v.pipe(
          GoogleCloudDocumentaiV1beta3GcsPrefixSchema,
          v.description(
            'The set of documents that match the specified Cloud Storage `gcs_prefix`.',
          ),
        ),
      }),
    ),
    v.description('The common config to specify a set of documents used as input.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig' }),
)

export type GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        humanReviewOperation: v.pipe(
          v.string(),
          v.description(
            'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'SKIPPED', 'VALIDATION_PASSED', 'IN_PROGRESS', 'ERROR']),
          v.description('The state of human review on the processing request.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the human review state.'),
        ),
      }),
    ),
    v.description('The status of human review on a processed document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3HumanReviewStatus' }),
)

export type GoogleCloudDocumentaiV1beta3HumanReviewStatus = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        humanReviewOperation: v.pipe(
          v.string(),
          v.description(
            'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
          ),
        ),
        humanReviewStatus: v.pipe(
          GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema,
          v.description('The status of human review on the processed document.'),
        ),
        inputGcsSource: v.pipe(
          v.string(),
          v.description(
            'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
          ),
        ),
        outputGcsDestination: v.pipe(
          v.string(),
          v.description(
            'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
          ),
        ),
        status: v.pipe(GoogleRpcStatusSchema, v.description('The status processing the document.')),
      }),
    ),
    v.description('The status of a each individual document in the batch process.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        individualProcessStatuses: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema),
          v.description('The list of response details of each document.'),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'WAITING',
            'RUNNING',
            'SUCCEEDED',
            'CANCELLING',
            'CANCELLED',
            'FAILED',
          ]),
          v.description('The state of the current batch processing.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
          ),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The long running operation metadata for batch process method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          pagesOverlap: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of overlapping pages between consecutive shards.'),
          ),
          pagesPerShard: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of pages per shard.'),
          ),
        }),
      ),
      v.description('The sharding config for the output document.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig',
    }),
  )

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig =
  v.InferOutput<
    typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema
  >

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldMask: v.pipe(
          v.string(),
          v.description(
            'Specifies which fields to include in the output documents. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.',
          ),
        ),
        gcsUri: v.pipe(
          v.string(),
          v.description('The Cloud Storage uri (a directory) of the output.'),
        ),
        shardingConfig: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema,
          v.description('Specifies the sharding config for the output document.'),
        ),
      }),
    ),
    v.description('The configuration used when outputting documents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsOutputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema,
          v.description('Output config to write the results to Cloud Storage.'),
        ),
      }),
    ),
    v.description(
      'Config that controls the output of documents. All documents will be written as a JSON file.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfig' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsSource: v.pipe(
          v.string(),
          v.description('The Cloud Storage location as the source of the document.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Mimetype of the input. If the input is a raw document, the supported mimetypes are application/pdf, image/tiff, and image/gif. If the input is a [Document] proto, the type should be application/json.',
          ),
        ),
      }),
    ),
    v.description('The message for input config in batch process.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          v.string(),
          v.description('The output Cloud Storage directory to put the processed documents.'),
        ),
      }),
    ),
    v.description('The message for output config in batch process.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageHints: v.pipe(
          v.array(v.string()),
          v.description(
            'List of BCP-47 language codes to use for OCR. In most cases, not specifying it yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting hints is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong).',
          ),
        ),
      }),
    ),
    v.description('Hints for OCR Engine'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfigHints' }),
)

export type GoogleCloudDocumentaiV1beta3OcrConfigHints = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        advancedOcrOptions: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
          ),
        ),
        enableImageQualityScores: v.pipe(
          v.boolean(),
          v.description(
            'Enables intelligent document quality scores after OCR. Can help with diagnosing why OCR responses are of poor quality for a given input. Adds additional latency comparable to regular OCR to the process call.',
          ),
        ),
        enableNativePdfParsing: v.pipe(
          v.boolean(),
          v.description(
            'Enables special handling for PDFs with existing text information. Results in better text extraction quality in such PDF inputs.',
          ),
        ),
        enableSymbol: v.pipe(
          v.boolean(),
          v.description('Includes symbol level OCR information if set to true.'),
        ),
        hints: v.pipe(
          GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema,
          v.description('Hints for the OCR model.'),
        ),
      }),
    ),
    v.description('Config for Document OCR.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfig' }),
)

export type GoogleCloudDocumentaiV1beta3OcrConfig = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ocrConfig: v.pipe(
          GoogleCloudDocumentaiV1beta3OcrConfigSchema,
          v.description(
            'Only applicable to "Document OCR Processor". Returns error if set on other processor types.',
          ),
        ),
      }),
    ),
    v.description('Options for Process API'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessOptions' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessOptions = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessOptionsSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentOutputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema,
          v.description('The overall output config for batch process.'),
        ),
        inputConfigs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema),
          v.description('The input config for each single document in the batch process.'),
        ),
        inputDocuments: v.pipe(
          GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
          v.description('The input documents for batch process.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema,
          v.description('The overall output config for batch process.'),
        ),
        processOptions: v.pipe(
          GoogleCloudDocumentaiV1beta3ProcessOptionsSchema,
          v.description('Inference-time options for the process API'),
        ),
        skipHumanReview: v.pipe(
          v.boolean(),
          v.description(
            'Whether Human Review feature should be skipped for this request. Default to false.',
          ),
        ),
      }),
    ),
    v.description('Request message for batch process document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequest' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for batch process document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessResponse' }),
)

export type GoogleCloudDocumentaiV1beta3BatchProcessResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3NormalizedVertex' }),
)

export type GoogleCloudDocumentaiV1beta3NormalizedVertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta3VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate (starts from the top of the image).'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3Vertex' }),
)

export type GoogleCloudDocumentaiV1beta3Vertex = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3VertexSchema
>

export const GoogleCloudDocumentaiV1beta3BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
        vertices: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon for the detected image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3BoundingPoly' }),
)

export type GoogleCloudDocumentaiV1beta3BoundingPoly = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        resource: v.pipe(v.string(), v.description('A related resource to this operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'RUNNING',
            'CANCELLING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('The state of the operation.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description('A message providing more details about the current state of processing.'),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The common metadata for long running operations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3CommonOperationMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3CommonOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for delete processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Request message for the deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the deploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for disable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Request message for the disable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorRequest' }),
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorResponse' }),
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressValue: v.pipe(
          GoogleTypePostalAddressSchema,
          v.description(
            'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
          ),
        ),
        booleanValue: v.pipe(
          v.boolean(),
          v.description(
            'Boolean value. Can be used for entities with binary values, or for checkboxes.',
          ),
        ),
        dateValue: v.pipe(
          GoogleTypeDateSchema,
          v.description(
            'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
          ),
        ),
        datetimeValue: v.pipe(
          GoogleTypeDateTimeSchema,
          v.description(
            'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
          ),
        ),
        floatValue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Float value.'),
        ),
        integerValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Integer value.'),
        ),
        moneyValue: v.pipe(
          GoogleTypeMoneySchema,
          v.description(
            'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
          ),
        ),
      }),
    ),
    v.description('Parsed and normalized entity value.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta3BoundingPolySchema,
          v.description(
            'Optional. Identifies the bounding polygon of a layout element on the page.',
          ),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
          ),
        ),
        layoutId: v.pipe(
          v.string(),
          v.description('Optional. Deprecated. Use PageRef.bounding_poly instead.'),
        ),
        layoutType: v.pipe(
          v.picklist([
            'LAYOUT_TYPE_UNSPECIFIED',
            'BLOCK',
            'PARAGRAPH',
            'LINE',
            'TOKEN',
            'VISUAL_ELEMENT',
            'TABLE',
            'FORM_FIELD',
          ]),
          v.description(
            'Optional. The type of the layout element that is being referenced if any.',
          ),
        ),
        page: v.pipe(
          v.string(),
          v.description(
            'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
          ),
        ),
      }),
    ),
    v.description('Represents a weak reference to a page element within a document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageRefs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema),
          v.description('One or more references to visual page elements'),
        ),
      }),
    ),
    v.description(
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchor' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the parent provenance.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
          ),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("The index of the index into current revision's parent_ids list."),
        ),
      }),
    ),
    v.description(
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenanceParent' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentProvenanceParent = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The Id of this operation. Needs to be unique within the scope of the revision.',
          ),
        ),
        parents: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema),
          v.description('References to the original elements that are replaced.'),
        ),
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the revision that produced this element.'),
        ),
        type: v.pipe(
          v.picklist([
            'OPERATION_TYPE_UNSPECIFIED',
            'ADD',
            'REMOVE',
            'UPDATE',
            'REPLACE',
            'EVAL_REQUESTED',
            'EVAL_APPROVED',
            'EVAL_SKIPPED',
          ]),
          v.description('The type of provenance operation.'),
        ),
      }),
    ),
    v.description(
      'Structure to identify provenance relationships between annotations in different revisions.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenance' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentProvenance = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endIndex: v.pipe(
          v.string(),
          v.description('TextSegment half open end UTF-8 char index in the Document.text.'),
        ),
        startIndex: v.pipe(
          v.string(),
          v.description('TextSegment start UTF-8 char index in the Document.text.'),
        ),
      }),
    ),
    v.description(
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
          ),
        ),
        textSegments: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema),
          v.description('The text segments from the Document.text.'),
        ),
      }),
    ),
    v.description('Text reference indexing into the Document.text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchor' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta3DocumentEntityType = {
  confidence?: number | undefined
  id?: string | undefined
  mentionId?: string | undefined
  mentionText?: string | undefined
  normalizedValue?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema>
    | undefined
  pageAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema>
    | undefined
  properties?: GoogleCloudDocumentaiV1beta3DocumentEntityType[] | undefined
  provenance?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema>
    | undefined
  redacted?: boolean | undefined
  textAnchor?:
    | v.InferOutput<typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema>
    | undefined
  type?: string | undefined
}

export const GoogleCloudDocumentaiV1beta3DocumentEntitySchema: v.GenericSchema<GoogleCloudDocumentaiV1beta3DocumentEntityType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Optional. Confidence of detected Schema entity. Range `[0, 1]`.'),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
            ),
          ),
          mentionId: v.pipe(
            v.string(),
            v.description('Optional. Deprecated. Use `id` field instead.'),
          ),
          mentionText: v.pipe(
            v.string(),
            v.description('Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.'),
          ),
          normalizedValue: v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema,
            v.description(
              'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
            ),
          ),
          pageAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema,
            v.description(
              'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
            ),
          ),
          properties: v.pipe(
            v.array(v.lazy(() => GoogleCloudDocumentaiV1beta3DocumentEntitySchema)),
            v.description(
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
            ),
          ),
          provenance: v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
            v.description('Optional. The history of this annotation.'),
          ),
          redacted: v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether the entity will be redacted for de-identification purposes.',
            ),
          ),
          textAnchor: v.pipe(
            GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema,
            v.description(
              'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Required. Entity type from a schema e.g. `Address`.'),
          ),
        }),
      ),
      v.description(
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      ),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntity' }),
  )

export type GoogleCloudDocumentaiV1beta3DocumentEntity = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectId: v.pipe(v.string(), v.description('Object entity id.')),
        relation: v.pipe(v.string(), v.description('Relationship description.')),
        subjectId: v.pipe(v.string(), v.description('Subject entity id.')),
      }),
    ),
    v.description('Relationship between Entities.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityRelation' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentEntityRelation = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence of detected language. Range `[0, 1]`.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
          ),
        ),
      }),
    ),
    v.description('Detected language for a structural component.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: v.pipe(
          GoogleCloudDocumentaiV1beta3BoundingPolySchema,
          v.description('The bounding polygon for the Layout.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
          ),
        ),
        orientation: v.pipe(
          v.picklist([
            'ORIENTATION_UNSPECIFIED',
            'PAGE_UP',
            'PAGE_RIGHT',
            'PAGE_DOWN',
            'PAGE_LEFT',
          ]),
          v.description('Detected orientation for the Layout.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
      }),
    ),
    v.description('Visual element describing a layout unit on a page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLayout' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageLayout = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Block.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageBlock' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageBlock = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        barcode: v.pipe(
          GoogleCloudDocumentaiV1beta3BarcodeSchema,
          v.description('Detailed barcode information of the DetectedBarcode.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for DetectedBarcode.'),
        ),
      }),
    ),
    v.description('A detected barcode.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page height.'),
        ),
        unit: v.pipe(v.string(), v.description('Dimension unit.')),
        width: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Page width.'),
        ),
      }),
    ),
    v.description('Dimension for the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDimension' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDimension = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correctedKeyText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
          ),
        ),
        correctedValueText: v.pipe(
          v.string(),
          v.description(
            'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
          ),
        ),
        fieldName: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description(
            'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
          ),
        ),
        fieldValue: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for the FormField value.'),
        ),
        nameDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for name together with confidence.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
        valueDetectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages for value together with confidence.'),
        ),
        valueType: v.pipe(
          v.string(),
          v.description(
            'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
          ),
        ),
      }),
    ),
    v.description('A form field detected on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageFormField' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageFormField = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Raw byte content of the image.')),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height of the image in pixels.'),
        ),
        mimeType: v.pipe(v.string(), v.description('Encoding mime type for the image.')),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width of the image in pixels.'),
        ),
      }),
    ),
    v.description('Rendered image contents for this page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImage' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageImage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
            ),
          ),
        }),
      ),
      v.description('Image Quality Defects'),
    ),
    v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect' }),
  )

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect =
  v.InferOutput<
    typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema
  >

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedDefects: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema),
          v.description('A list of detected defects.'),
        ),
        qualityScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The overall quality score. Range `[0, 1]` where 1 is perfect quality.'),
        ),
      }),
    ),
    v.description('Image Quality Scores for the page image'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Line.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description(
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLine' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageLine = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Paragraph.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A collection of lines that a human would perceive as a paragraph.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageParagraph' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageParagraph = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Symbol.'),
        ),
      }),
    ),
    v.description('A detected symbol.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageSymbol' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageSymbol = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        colSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many columns this cell spans.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for TableCell.'),
        ),
        rowSpan: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many rows this cell spans.'),
        ),
      }),
    ),
    v.description('A cell representation inside the table.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cells: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema),
          v.description('Cells that make up this row.'),
        ),
      }),
    ),
    v.description('A row of table cells.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bodyRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema),
          v.description('Body rows of the table.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        headerRows: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema),
          v.description('Header rows of the table.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Table.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this table.'),
        ),
      }),
    ),
    v.description('A table representation similar to HTML table structure.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTable' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTable = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN']),
          v.description('Detected break type.'),
        ),
      }),
    ),
    v.description('Detected break at the end of a Token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedBreak: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema,
          v.description('Detected break at the end of a Token.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for Token.'),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this annotation.'),
        ),
      }),
    ),
    v.description('A detected token.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageToken' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageToken = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cols: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of columns in the matrix.'),
        ),
        data: v.pipe(v.string(), v.description('The matrix data.')),
        rows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of rows in the matrix.'),
        ),
        type: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
          ),
        ),
      }),
    ),
    v.description(
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageMatrix' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageMatrix = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for VisualElement.'),
        ),
        type: v.pipe(v.string(), v.description('Type of the VisualElement.')),
      }),
    ),
    v.description('Detected non-text visual elements e.g. checkbox, signature etc. on the page.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageVisualElement' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPageVisualElement = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blocks: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema),
          v.description(
            'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
          ),
        ),
        detectedBarcodes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema),
          v.description('A list of detected barcodes.'),
        ),
        detectedLanguages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema),
          v.description('A list of detected languages together with confidence.'),
        ),
        dimension: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema,
          v.description('Physical dimension of the page.'),
        ),
        formFields: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema),
          v.description('A list of visually detected form fields on the page.'),
        ),
        image: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageImageSchema,
          v.description(
            'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
          ),
        ),
        imageQualityScores: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema,
          v.description('Image Quality Scores.'),
        ),
        layout: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema,
          v.description('Layout for the page.'),
        ),
        lines: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageLineSchema),
          v.description(
            'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
          ),
        ),
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
          ),
        ),
        paragraphs: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema),
          v.description(
            'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
          ),
        ),
        provenance: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema,
          v.description('The history of this page.'),
        ),
        symbols: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema),
          v.description('A list of visually detected symbols on the page.'),
        ),
        tables: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageTableSchema),
          v.description('A list of visually detected tables on the page.'),
        ),
        tokens: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema),
          v.description('A list of visually detected tokens on the page.'),
        ),
        transforms: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema),
          v.description(
            'Transformation matrices that were applied to the original document image to produce Page.image.',
          ),
        ),
        visualElements: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema),
          v.description(
            'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
          ),
        ),
      }),
    ),
    v.description('A page in a Document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPage' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentPage = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.string(),
          v.description('Human review state. e.g. `requested`, `succeeded`, `rejected`.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
          ),
        ),
      }),
    ),
    v.description('Human Review information of the document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agent: v.pipe(
          v.string(),
          v.description(
            'If the change was made by a person specify the name or id of that person.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'The time that the revision was created, internally generated by doc proto storage at the time of create.',
          ),
        ),
        humanReview: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema,
          v.description('Human Review information of this revision.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
          ),
        ),
        parent: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
          ),
        ),
        parentIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
          ),
        ),
        processor: v.pipe(
          v.string(),
          v.description(
            'If the annotation was made by processor identify the processor by its resource name.',
          ),
        ),
      }),
    ),
    v.description('Contains past or forward revisions of this document.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevision' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentRevision = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shardCount: v.pipe(v.string(), v.description('Total number of shards.')),
        shardIndex: v.pipe(v.string(), v.description('The 0-based index of this shard.')),
        textOffset: v.pipe(
          v.string(),
          v.description(
            'The index of the first character in Document.text in the overall document global text.',
          ),
        ),
      }),
    ),
    v.description(
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentShardInfo' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentShardInfo = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        changedText: v.pipe(
          v.string(),
          v.description('The text that replaces the text identified in the `text_anchor`.'),
        ),
        provenance: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
          v.description('The history of this annotation.'),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema,
          v.description(
            'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
          ),
        ),
      }),
    ),
    v.description('This message is used for text changes aka. OCR corrections.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextChange' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentTextChange = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        size: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Font size for the text.'),
        ),
        unit: v.pipe(
          v.string(),
          v.description('Unit for the font size. Follows CSS naming (in, px, pt, etc.).'),
        ),
      }),
    ),
    v.description('Font size with unit.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyleFontSize' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentStyleFontSize = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(GoogleTypeColorSchema, v.description('Text background color.')),
        color: v.pipe(GoogleTypeColorSchema, v.description('Text color.')),
        fontFamily: v.pipe(
          v.string(),
          v.description(
            'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
          ),
        ),
        fontSize: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema,
          v.description('Font size.'),
        ),
        fontWeight: v.pipe(
          v.string(),
          v.description(
            'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
          ),
        ),
        textAnchor: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema,
          v.description('Text anchor indexing into the Document.text.'),
        ),
        textDecoration: v.pipe(
          v.string(),
          v.description(
            'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
          ),
        ),
        textStyle: v.pipe(
          v.string(),
          v.description(
            'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
          ),
        ),
      }),
    ),
    v.description(
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyle' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentStyle = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
          ),
        ),
        entities: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentEntitySchema),
          v.description(
            'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
          ),
        ),
        entityRelations: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema),
          v.description('Placeholder. Relationship among Document.entities.'),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('Any error that occurred while processing this document.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
          ),
        ),
        pages: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentPageSchema),
          v.description('Visual page layout for the Document.'),
        ),
        revisions: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentRevisionSchema),
          v.description('Placeholder. Revision history of this document.'),
        ),
        shardInfo: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema,
          v.description(
            'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Optional. UTF-8 encoded text in reading order from the document.'),
        ),
        textChanges: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema),
          v.description(
            'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
          ),
        ),
        textStyles: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentStyleSchema),
          v.description('Styles for the Document.text.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
          ),
        ),
      }),
    ),
    v.description(
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3Document' }),
)

export type GoogleCloudDocumentaiV1beta3Document = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(v.string()),
          v.description('The individual values that this enum values type can include.'),
        ),
      }),
    ),
    v.description('Defines the a list of enum values.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the property. Follows the same guidelines as the EntityType name.',
          ),
        ),
        occurrenceType: v.pipe(
          v.picklist([
            'OCCURRENCE_TYPE_UNSPECIFIED',
            'OPTIONAL_ONCE',
            'OPTIONAL_MULTIPLE',
            'REQUIRED_ONCE',
            'REQUIRED_MULTIPLE',
          ]),
          v.description(
            'Occurrence type limits the number of instances an entity type appears in the document.',
          ),
        ),
        valueType: v.pipe(
          v.string(),
          v.description(
            'A reference to the value type of the property. This type is subject to the same conventions as the `Entity.base_types` field.',
          ),
        ),
      }),
    ),
    v.description('Defines properties that can be part of the entity type.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseTypes: v.pipe(
          v.array(v.string()),
          v.description(
            'The entity type that this type is derived from. For now, one and only one should be set.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('User defined name for the type.')),
        enumValues: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema,
          v.description(
            'If specified, lists all the possible values for this entity. This should not be more than a handful of values. If the number of values is >10 or could change frequently use the `EntityType.value_ontology` field and specify a list of all possible values in a value ontology file.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Name of the type. It must be unique within the schema file and cannot be a 'Common Type'. Besides that we use the following naming conventions: - *use `snake_casing`* - name matching is case-sensitive - Maximum 64 characters. - Must start with a letter. - Allowed characters: ASCII letters `[a-z0-9_-]`. (For backward compatibility internal infrastructure and tooling can handle any ascii character) - The `/` is sometimes used to denote a property of a type. For example `line_item/amount`. This convention is deprecated, but will still be honored for backward compatibility.",
          ),
        ),
        properties: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema),
          v.description('Description the nested structure, or composition of an entity.'),
        ),
      }),
    ),
    v.description(
      'EntityType is the wrapper of a label of the corresponding model with detailed attributes and limitations for entity-based processors. Multiple types can also compose a dependency tree to represent nested types.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentAllowMultipleLabels: v.pipe(
          v.boolean(),
          v.description(
            'If true, on a given page, there can be multiple `document` annotations covering it.',
          ),
        ),
        documentSplitter: v.pipe(
          v.boolean(),
          v.description(
            'If true, a `document` entity type can be applied to subdocument ( splitting). Otherwise, it can only be applied to the entire document (classification).',
          ),
        ),
        prefixedNamingOnProperties: v.pipe(
          v.boolean(),
          v.description('If set, all the nested entities must be prefixed with the parents.'),
        ),
        skipNamingValidation: v.pipe(
          v.boolean(),
          v.description(
            'If set, we will skip the naming format validation in the schema. So the string values in `DocumentSchema.EntityType.name` and `DocumentSchema.EntityType.Property.name` will not be checked.',
          ),
        ),
      }),
    ),
    v.description('Metadata for global schema behavior.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the schema.')),
        displayName: v.pipe(v.string(), v.description('Display name to show to users.')),
        entityTypes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema),
          v.description('Entity types of the schema.'),
        ),
        metadata: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema,
          v.description('Metadata of the schema.'),
        ),
      }),
    ),
    v.description('The schema defines the output of the processed document by a processor.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchema' }),
)

export type GoogleCloudDocumentaiV1beta3DocumentSchema = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for enable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Request message for the enable processor method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorRequest' }),
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorResponse' }),
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluationDocuments: v.pipe(
          GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
          v.description(
            "Optional. The documents used in the evaluation. If unspecified, use the processor's dataset as evaluation input.",
          ),
        ),
      }),
    ),
    v.description('Evaluates the given ProcessorVersion against the supplied documents.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluation: v.pipe(
          v.string(),
          v.description('The resource name of the created evaluation.'),
        ),
      }),
    ),
    v.description('Metadata of the EvaluateProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        f1Score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The calculated f1 score.'),
        ),
        falseNegativesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of false negatives.'),
        ),
        falsePositivesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of false positives.'),
        ),
        groundTruthDocumentCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of documents with a ground truth occurrence.'),
        ),
        groundTruthOccurrencesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of occurrences in ground truth documents.'),
        ),
        precision: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The calculated precision.'),
        ),
        predictedDocumentCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of documents with a predicted occurrence.'),
        ),
        predictedOccurrencesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of occurrences in predicted documents.'),
        ),
        recall: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The calculated recall.'),
        ),
        totalDocumentsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of documents that had an occurrence of this label.'),
        ),
        truePositivesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of true positives.'),
        ),
      }),
    ),
    v.description('Evaluation metrics, either in aggregate or about a specific entity.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMetrics' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluationMetrics = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceLevel: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence level.'),
        ),
        metrics: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema,
          v.description('The metrics at the specific confidence level.'),
        ),
      }),
    ),
    v.description('Evaluations metrics, at a specific confidence level.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auprc: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The calculated area under the precision recall curve (AUPRC), computed by integrating over all confidence thresholds.',
          ),
        ),
        auprcExact: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The AUPRC for metrics with fuzzy matching disabled, i.e., exact matching only.',
          ),
        ),
        confidenceLevelMetrics: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema),
          v.description('Metrics across confidence levels with fuzzy matching enabled.'),
        ),
        confidenceLevelMetricsExact: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema),
          v.description('Metrics across confidence levels with only exact matching.'),
        ),
        estimatedCalibrationError: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The Estimated Calibration Error (ECE) of the confidence of the predicted entities.',
          ),
        ),
        estimatedCalibrationErrorExact: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The ECE for the predicted entities with fuzzy matching disabled, i.e., exact matching only.',
          ),
        ),
        metricsType: v.pipe(
          v.picklist(['METRICS_TYPE_UNSPECIFIED', 'AGGREGATE']),
          v.description('The metrics type for the label.'),
        ),
      }),
    ),
    v.description('Metrics across multiple confidence levels.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationCountersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluatedDocumentsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many documents were used in the evaluation.'),
        ),
        failedDocumentsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'How many documents were not included in the evaluation as Document AI failed to process them.',
          ),
        ),
        inputDocumentsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How many documents were sent for evaluation.'),
        ),
        invalidDocumentsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "How many documents were not included in the evaluation as they didn't pass validation.",
          ),
        ),
      }),
    ),
    v.description('Evaluation counters for the documents that were used.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationCounters' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluationCounters = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationCountersSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allEntitiesMetrics: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
          v.description('Metrics for all the entities in aggregate.'),
        ),
        createTime: v.pipe(v.string(), v.description('The time that the evaluation was created.')),
        documentCounters: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationCountersSchema,
          v.description('Counters for the documents used in the evaluation.'),
        ),
        entityMetrics: v.pipe(
          v.record(v.string(), GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema),
          v.description('Metrics across confidence levels, for different entities.'),
        ),
        kmsKeyName: v.pipe(v.string(), v.description('The KMS key name used for encryption.')),
        kmsKeyVersionName: v.pipe(
          v.string(),
          v.description('The KMS key version with which data is encrypted.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the evaluation. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}/evaluations/{evaluation}`',
          ),
        ),
      }),
    ),
    v.description("An evaluation of a ProcessorVersion's performance."),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3Evaluation' }),
)

export type GoogleCloudDocumentaiV1beta3Evaluation = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aggregateMetrics: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema,
          v.description(
            'An aggregate of the statistics for the evaluation with fuzzy matching on.',
          ),
        ),
        aggregateMetricsExact: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema,
          v.description(
            'An aggregate of the statistics for the evaluation with fuzzy matching off.',
          ),
        ),
        evaluation: v.pipe(v.string(), v.description('The resource name of the evaluation.')),
        operation: v.pipe(
          v.string(),
          v.description('The resource name of the Long Running Operation for the evaluation.'),
        ),
      }),
    ),
    v.description('Gives a short summary of an evaluation, and links to the evaluation itself.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationReference' }),
)

export type GoogleCloudDocumentaiV1beta3EvaluationReference = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locationId: v.pipe(
          v.string(),
          v.description('The location id, currently must be one of [us, eu].'),
        ),
      }),
    ),
    v.description('The location information about where the processor is available.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowCreation: v.pipe(
          v.boolean(),
          v.description(
            'Whether the processor type allows creation. If true, users can create a processor of this processor type. Otherwise, users need to request access.',
          ),
        ),
        availableLocations: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema),
          v.description('The locations in which this processor is available.'),
        ),
        category: v.pipe(
          v.string(),
          v.description('The processor category, used by UI to group processor types.'),
        ),
        launchStage: v.pipe(
          v.picklist([
            'LAUNCH_STAGE_UNSPECIFIED',
            'UNIMPLEMENTED',
            'PRELAUNCH',
            'EARLY_ACCESS',
            'ALPHA',
            'BETA',
            'GA',
            'DEPRECATED',
          ]),
          v.description('Launch stage of the processor type'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the processor type. Format: `projects/{project}/processorTypes/{processor_type}`',
          ),
        ),
        sampleDocumentUris: v.pipe(
          v.array(v.string()),
          v.description('A set of Cloud Storage URIs of sample documents for this processor.'),
        ),
        type: v.pipe(
          v.string(),
          v.description('The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc.'),
        ),
      }),
    ),
    v.description(
      'A processor type is responsible for performing a certain document understanding task on a certain type of document.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorType' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessorType = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeSchema
>

export const GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorTypes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema),
          v.description('The list of processor types.'),
        ),
      }),
    ),
    v.description('Response message for fetch processor types.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse' }),
)

export type GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata for the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for the ImportProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersionSource: v.pipe(
          v.string(),
          v.description('The source processor version to import from.'),
        ),
      }),
    ),
    v.description(
      "The request message for the ImportProcessorVersion method. This method requires source processor version and destination processor are in the same location. This method requires Document AI Service Agent of the destination project in the source project's IAM with [Document AI Editor role](https://cloud.google.com/document-ai/docs/access-control/iam-roles). The destination project is specified as part of the `parent` field. The source project is specified as part of `source` field. The Service Agent for Document AI can be found in https://cloud.google.com/iam/docs/service-agents.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersion: v.pipe(
          v.string(),
          v.description('The destination processor version name.'),
        ),
      }),
    ),
    v.description('The response message for the ImportProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluations: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3EvaluationSchema),
          v.description('The evaluations requested.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description('The response from ListEvaluations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ListEvaluationsResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ListEvaluationsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('Points to the next page, otherwise empty.'),
        ),
        processorTypes: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema),
          v.description('The processor types.'),
        ),
      }),
    ),
    v.description('Response message for list processor types.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deprecationTime: v.pipe(
          v.string(),
          v.description('The time at which this processor version will be deprecated.'),
        ),
        replacementProcessorVersion: v.pipe(
          v.string(),
          v.description('If set, the processor version that will be used as a replacement.'),
        ),
      }),
    ),
    v.description('Information about the upcoming deprecation of this processor version.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The time the processor version was created.'),
        ),
        deprecationInfo: v.pipe(
          GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema,
          v.description('If set, information about the eventual deprecation of this version.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the processor version.'),
        ),
        documentSchema: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
          v.description('The schema of the processor version. Describes the output.'),
        ),
        googleManaged: v.pipe(
          v.boolean(),
          v.description('Denotes that this ProcessorVersion is managed by google.'),
        ),
        kmsKeyName: v.pipe(v.string(), v.description('The KMS key name used for encryption.')),
        kmsKeyVersionName: v.pipe(
          v.string(),
          v.description('The KMS key version with which data is encrypted.'),
        ),
        latestEvaluation: v.pipe(
          GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema,
          v.description('The most recently invoked evaluation for the processor version.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the processor version. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}`',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'DEPLOYED',
            'DEPLOYING',
            'UNDEPLOYED',
            'UNDEPLOYING',
            'CREATING',
            'DELETING',
            'FAILED',
            'IMPORTING',
          ]),
          v.description('The state of the processor version.'),
        ),
      }),
    ),
    v.description(
      "A processor version is an implementation of a processor. Each processor can have multiple versions, pre-trained by Google internally or up-trained by the customer. At a time, a processor can only have one default version version. So the processor's behavior (when processing documents) is defined by a default version",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersion' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessorVersion = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('Points to the next processor, otherwise empty.'),
        ),
        processorVersions: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema),
          v.description('The list of processors.'),
        ),
      }),
    ),
    v.description('Response message for list processors.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The time the processor was created.')),
        defaultProcessorVersion: v.pipe(
          v.string(),
          v.description('The default processor version.'),
        ),
        displayName: v.pipe(v.string(), v.description('The display name of the processor.')),
        kmsKeyName: v.pipe(
          v.string(),
          v.description(
            'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
          ),
          v.metadata({ readOnly: true }),
        ),
        processEndpoint: v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The http endpoint that can be called to invoke processing.',
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'ENABLED',
            'DISABLED',
            'ENABLING',
            'DISABLING',
            'CREATING',
            'FAILED',
            'DELETING',
          ]),
          v.description('Output only. The state of the processor.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
          ),
        ),
      }),
    ),
    v.description(
      'The first-class citizen for Document AI. Each processor defines how to extract structural information from a document.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3Processor' }),
)

export type GoogleCloudDocumentaiV1beta3Processor = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessorSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('Points to the next processor, otherwise empty.'),
        ),
        processors: v.pipe(
          v.array(GoogleCloudDocumentaiV1beta3ProcessorSchema),
          v.description('The list of processors.'),
        ),
      }),
    ),
    v.description('Response message for list processors.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorsResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ListProcessorsResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3RawDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(v.string(), v.description('Inline document content.')),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'An IANA MIME type (RFC6838) indicating the nature and format of the content.',
          ),
        ),
      }),
    ),
    v.description('Payload message of raw document content (bytes).'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3RawDocument' }),
)

export type GoogleCloudDocumentaiV1beta3RawDocument = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3RawDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        document: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchema,
          v.description('The document payload, the [content] and [mime_type] fields must be set.'),
        ),
        fieldMask: v.pipe(
          v.string(),
          v.description(
            "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
          ),
        ),
        inlineDocument: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchema,
          v.description('An inline document proto.'),
        ),
        processOptions: v.pipe(
          GoogleCloudDocumentaiV1beta3ProcessOptionsSchema,
          v.description('Inference-time options for the process API'),
        ),
        rawDocument: v.pipe(
          GoogleCloudDocumentaiV1beta3RawDocumentSchema,
          v.description('A raw document content (bytes).'),
        ),
        skipHumanReview: v.pipe(
          v.boolean(),
          v.description(
            'Whether Human Review feature should be skipped for this request. Default to false.',
          ),
        ),
      }),
    ),
    v.description('Request message for the process document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessRequest' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        document: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchema,
          v.description(
            "The document payload, will populate fields based on the processor's behavior.",
          ),
        ),
        humanReviewOperation: v.pipe(
          v.string(),
          v.description(
            'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
          ),
        ),
        humanReviewStatus: v.pipe(
          GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema,
          v.description('The status of human review on the processed document.'),
        ),
      }),
    ),
    v.description('Response message for the process document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ProcessResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ProcessResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        createTime: v.pipe(v.string(), v.description('The creation time of the operation.')),
        questionId: v.pipe(v.string(), v.description('The Crowd Compute question ID.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'RUNNING',
            'CANCELLING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('Used only when Operation.done is false.'),
        ),
        stateMessage: v.pipe(
          v.string(),
          v.description(
            'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
          ),
        ),
        updateTime: v.pipe(v.string(), v.description('The last update time of the operation.')),
      }),
    ),
    v.description('The long running operation metadata for review document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        document: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchema,
          v.description('The document that needs human review.'),
        ),
        documentSchema: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
          v.description('The document schema of the human review task.'),
        ),
        enableSchemaValidation: v.pipe(
          v.boolean(),
          v.description('Whether the validation should be performed on the ad-hoc review request.'),
        ),
        inlineDocument: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchema,
          v.description('An inline document proto.'),
        ),
        priority: v.pipe(
          v.picklist(['DEFAULT', 'URGENT']),
          v.description('The priority of the human review task.'),
        ),
      }),
    ),
    v.description('Request message for review document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentRequest' }),
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          v.string(),
          v.description(
            'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
          ),
        ),
        rejectionReason: v.pipe(
          v.string(),
          v.description('The reason why the review is rejected by reviewer.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED']),
          v.description('The state of the review operation.'),
        ),
      }),
    ),
    v.description('Response message for review document method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentResponse' }),
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultProcessorVersion: v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
          ),
        ),
      }),
    ),
    v.description('Request message for the set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for set default processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          datasetErrorCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The total number of dataset errors.'),
          ),
          datasetErrors: v.pipe(
            v.array(GoogleRpcStatusSchema),
            v.description(
              'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
            ),
          ),
          documentErrorCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The total number of document errors.'),
          ),
          documentErrors: v.pipe(
            v.array(GoogleRpcStatusSchema),
            v.description(
              'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
            ),
          ),
        }),
      ),
      v.description(
        'The dataset validation information. This includes any and all errors with documents and the dataset.',
      ),
    ),
    v.metadata({
      ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation',
    }),
  )

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation =
  v.InferOutput<
    typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema
  >

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
        testDatasetValidation: v.pipe(
          GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The test dataset validation information.'),
        ),
        trainingDatasetValidation: v.pipe(
          GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
          v.description('The training dataset validation information.'),
        ),
      }),
    ),
    v.description('The metadata that represents a processor version being created.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        testDocuments: v.pipe(
          GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
          v.description('The documents used for testing the trained version.'),
        ),
        trainingDocuments: v.pipe(
          GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
          v.description('The documents used for training the new version.'),
        ),
      }),
    ),
    v.description('The input data used to train a new `ProcessorVersion`.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData' }),
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseProcessorVersion: v.pipe(
          v.string(),
          v.description(
            'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
          ),
        ),
        documentSchema: v.pipe(
          GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
          v.description('Optional. The schema the processor version will be trained with.'),
        ),
        inputData: v.pipe(
          GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
          v.description('Optional. The input data used to train the `ProcessorVersion`.'),
        ),
        processorVersion: v.pipe(
          GoogleCloudDocumentaiV1beta3ProcessorVersionSchema,
          v.description('Required. The processor version to be created.'),
        ),
      }),
    ),
    v.description('Request message for the create processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processorVersion: v.pipe(
          v.string(),
          v.description('The resource name of the processor version produced by training.'),
        ),
      }),
    ),
    v.description('The response for the TrainProcessorVersion method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonMetadata: v.pipe(
          GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema,
          v.description('The basic metadata of the long running operation.'),
        ),
      }),
    ),
    v.description('The long running operation metadata for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata' }),
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Request message for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest' }),
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response message for the undeploy processor version method.'),
  ),
  v.metadata({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse' }),
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse = v.InferOutput<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudLocationLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
          ),
        ),
        locationId: v.pipe(
          v.string(),
          v.description('The canonical id for this location. For example: `"us-east1"`.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata. For example the available capacity at the given location.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
          ),
        ),
      }),
    ),
    v.description('A resource that represents Google Cloud Platform location.'),
  ),
  v.metadata({ ref: 'GoogleCloudLocationLocation' }),
)

export type GoogleCloudLocationLocation = v.InferOutput<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locations: v.pipe(
          v.array(GoogleCloudLocationLocationSchema),
          v.description('A list of locations that matches the specified filter in the request.'),
        ),
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      }),
    ),
    v.description('The response message for Locations.ListLocations.'),
  ),
  v.metadata({ ref: 'GoogleCloudLocationListLocationsResponse' }),
)

export type GoogleCloudLocationListLocationsResponse = v.InferOutput<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunningOperation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(GoogleLongrunningOperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'GoogleLongrunningListOperationsResponse' }),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufEmpty' }),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
