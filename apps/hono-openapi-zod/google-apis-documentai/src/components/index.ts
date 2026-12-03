import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({ description: 'A related resource to this operation.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'CANCELLING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The state of the operation.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'A message providing more details about the current state of processing.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The common metadata for long running operations.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .meta({ ref: 'GoogleRpcStatus' })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema =
  z
    .object({
      gcsUri: z
        .string()
        .meta({
          description:
            'The gcs_uri of the auto-labeling document, which uniquely identifies a dataset document.',
        })
        .exactOptional(),
      status: GoogleRpcStatusSchema.meta({
        description: 'The status of the document auto-labeling.',
      }).exactOptional(),
    })
    .meta({ description: 'The status of individual documents in the auto-labeling process.' })
    .meta({
      ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus =
  z.infer<
    typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    individualAutoLabelStatuses: z
      .array(
        GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema,
      )
      .meta({
        description: 'The list of individual auto-labeling statuses of the dataset documents.',
      })
      .exactOptional(),
    totalDocumentCount: z
      .int32()
      .meta({ description: 'Total number of the auto-labeling documents.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the auto-labeling documents operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema = z
  .object({})
  .meta({ description: 'The response proto of AutoLabelDocuments method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema = z
  .object({
    cwDocId: z
      .string()
      .meta({ description: 'Id of the document (indexed) managed by Content Warehouse.' })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({ description: 'Required. The Cloud Storage uri where the actual document is stored.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies a document uniquely within the scope of a dataset in the Cloud Storage option.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId' })

export type GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3RevisionRefSchema = z
  .object({
    latestProcessorVersion: z
      .string()
      .meta({
        description:
          'Reads the revision generated by the processor version. The format takes the full resource name of processor version. `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`',
      })
      .exactOptional(),
    revisionCase: z
      .enum([
        'REVISION_CASE_UNSPECIFIED',
        'LATEST_HUMAN_REVIEW',
        'LATEST_TIMESTAMP',
        'BASE_OCR_REVISION',
      ])
      .meta({ description: 'Reads the revision by the predefined case.' })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({ description: 'Reads the revision given by the id.' })
      .exactOptional(),
  })
  .meta({ description: 'The revision reference specifies which revision on the document to read.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3RevisionRef' })

export type GoogleCloudDocumentaiUiv1beta3RevisionRef = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3RevisionRefSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdSchema = z
  .object({
    gcsManagedDocId:
      GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema.exactOptional(),
    revisionRef: GoogleCloudDocumentaiUiv1beta3RevisionRefSchema.meta({
      description: 'Points to a specific revision of the document if set.',
    }).exactOptional(),
  })
  .meta({ description: 'Document Identifier.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DocumentId' })

export type GoogleCloudDocumentaiUiv1beta3DocumentId = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema =
  z
    .object({
      documentId: GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.meta({
        description: 'The document id of the document.',
      }).exactOptional(),
      status: GoogleRpcStatusSchema.meta({
        description: 'The status of deleting the document in storage.',
      }).exactOptional(),
    })
    .meta({ description: 'The status of each individual document in the batch delete process.' })
    .meta({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus =
  z.infer<
    typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    errorDocumentCount: z
      .int32()
      .meta({ description: 'Total number of documents that failed to be deleted in storage.' })
      .exactOptional(),
    individualBatchDeleteStatuses: z
      .array(
        GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema,
      )
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
    totalDocumentCount: z
      .int32()
      .meta({ description: 'Total number of documents deleting from dataset.' })
      .exactOptional(),
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema = z
  .object({})
  .meta({ description: 'Response of the delete documents operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema =
  z
    .object({
      documentId: GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.meta({
        description: 'The document id of the document.',
      }).exactOptional(),
      status: GoogleRpcStatusSchema.meta({
        description: 'The status of moving the document.',
      }).exactOptional(),
    })
    .meta({ description: 'The status of each individual document in the batch move process.' })
    .meta({
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus =
  z.infer<
    typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    destDatasetType: z
      .enum([
        'DATASET_SPLIT_TYPE_UNSPECIFIED',
        'DATASET_SPLIT_TRAIN',
        'DATASET_SPLIT_TEST',
        'DATASET_SPLIT_UNASSIGNED',
      ])
      .meta({ description: 'The destination dataset split type.' })
      .exactOptional(),
    destSplitType: z
      .enum([
        'DATASET_SPLIT_TYPE_UNSPECIFIED',
        'DATASET_SPLIT_TRAIN',
        'DATASET_SPLIT_TEST',
        'DATASET_SPLIT_UNASSIGNED',
      ])
      .meta({ description: 'The destination dataset split type.' })
      .exactOptional(),
    individualBatchMoveStatuses: z
      .array(
        GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema,
      )
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema = z
  .object({})
  .meta({ description: 'Response of the batch move documents operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for CreateLabelerPool.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for DeleteLabelerPool.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for disable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse' })

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for enable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata' })

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse' })

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema = z
  .object({
    evaluation: z
      .string()
      .meta({ description: 'The resource name of the created evaluation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema = z
  .object({
    documentId: GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.meta({
      description: 'The path to source docproto of the document.',
    }).exactOptional(),
    outputGcsDestination: z
      .string()
      .meta({
        description:
          'The output_gcs_destination of the exported document if it was successful, otherwise empty.',
      })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description: 'The status of the exporting of the document.',
    }).exactOptional(),
  })
  .meta({ description: 'The status of each individual document in the export process.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema = z
  .object({
    splitType: z
      .enum([
        'DATASET_SPLIT_TYPE_UNSPECIFIED',
        'DATASET_SPLIT_TRAIN',
        'DATASET_SPLIT_TEST',
        'DATASET_SPLIT_UNASSIGNED',
      ])
      .meta({ description: 'The dataset split type.' })
      .exactOptional(),
    totalDocumentCount: z
      .int32()
      .meta({
        description: 'Total number of documents with the given dataset split type to be exported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The statistic representing a dataset split type for this export.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    individualExportStatuses: z
      .array(GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema)
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
    splitExportStats: z
      .array(GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema)
      .meta({ description: 'The list of statistics for each dataset split type.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the batch export documents operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema = z
  .object({})
  .meta({ description: 'The response proto of ExportDocuments method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The common metadata about the operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata message associated with the ExportProcessorVersion operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema = z
  .object({
    gcsUri: z
      .string()
      .meta({ description: 'The Cloud Storage URI containing the output artifacts.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message associated with the ExportProcessorVersion operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema =
  z
    .object({
      inputGcsSource: z
        .string()
        .meta({ description: 'The source Cloud Storage URI specified in the import config.' })
        .exactOptional(),
      status: GoogleRpcStatusSchema.meta({
        description: 'The validation status of import config.',
      }).exactOptional(),
    })
    .meta({
      description:
        'The validation status of each import config. Status is set to errors if there is no documents to import in the import_config, or OK if the operation will try to proceed at least one document.',
    })
    .meta({
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult',
    })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult =
  z.infer<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema = z
  .object({
    inputGcsSource: z
      .string()
      .meta({ description: 'The source Cloud Storage URI of the document.' })
      .exactOptional(),
    outputGcsDestination: z
      .string()
      .meta({
        description:
          'The output_gcs_destination of the processed document if it was successful, otherwise empty.',
      })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description: 'The status of the importing of the document.',
    }).exactOptional(),
  })
  .meta({ description: 'The status of each individual document in the import process.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    importConfigValidationResults: z
      .array(
        GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema,
      )
      .meta({ description: 'Validation statuses of the batch documents import config.' })
      .exactOptional(),
    individualImportStatuses: z
      .array(GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema)
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
    totalDocumentCount: z
      .int32()
      .meta({ description: 'Total number of the documents that are qualified for importing.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the import document operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema = z
  .object({})
  .meta({ description: 'Response of the import document operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse' })

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata for the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for the ImportProcessorVersion method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema = z
  .object({
    processorVersion: z
      .string()
      .meta({ description: 'The destination processor version name.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ImportProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema = z
  .object({
    datasetInconsistencyType: z
      .enum([
        'DATASET_INCONSISTENCY_TYPE_UNSPECIFIED',
        'DATASET_INCONSISTENCY_TYPE_NO_STORAGE_MARKER',
      ])
      .meta({ description: 'The type of the inconsistency of the dataset.' })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description:
        'The status of resyncing the dataset with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
    }).exactOptional(),
  })
  .meta({ description: 'Resync status against inconsistency types on the dataset level.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema =
  z
    .object({
      documentId: GoogleCloudDocumentaiUiv1beta3DocumentIdSchema.meta({
        description: 'The document identifier.',
      }).exactOptional(),
      documentInconsistencyType: z
        .enum([
          'DOCUMENT_INCONSISTENCY_TYPE_UNSPECIFIED',
          'DOCUMENT_INCONSISTENCY_TYPE_INVALID_DOCPROTO',
          'DOCUMENT_INCONSISTENCY_TYPE_MISMATCHED_METADATA',
          'DOCUMENT_INCONSISTENCY_TYPE_NO_PAGE_IMAGE',
        ])
        .meta({ description: 'The type of document inconsistency.' })
        .exactOptional(),
      status: GoogleRpcStatusSchema.meta({
        description:
          'The status of resyncing the document with regards to the detected inconsistency. Empty if `validate_only` is true in the request.',
      }).exactOptional(),
    })
    .meta({ description: 'Resync status for each document per inconsistency type.' })
    .meta({
      ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus',
    })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus =
  z.infer<
    typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    datasetResyncStatuses: z
      .array(GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema)
      .meta({
        description:
          'The list of dataset resync statuses. Not checked when `dataset_documents` is specified in ResyncRequest.',
      })
      .exactOptional(),
    individualDocumentResyncStatuses: z
      .array(
        GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema,
      )
      .meta({
        description:
          'The list of document resync statuses. The same document could have multiple `individual_document_resync_statuses` if it has multiple inconsistencies.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata proto of ResyncDataset method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema = z
  .object({})
  .meta({ description: 'The response proto of ResyncDataset method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse' })

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for set default processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for set default processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema = z
  .object({
    datasetErrorCount: z
      .int32()
      .meta({ description: 'The total number of dataset errors.' })
      .exactOptional(),
    datasetErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      })
      .exactOptional(),
    documentErrorCount: z
      .int32()
      .meta({ description: 'The total number of document errors.' })
      .exactOptional(),
    documentErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    testDatasetValidation:
      GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The test dataset validation information.',
      }).exactOptional(),
    trainingDatasetValidation:
      GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The training dataset validation information.',
      }).exactOptional(),
  })
  .meta({ description: 'The metadata that represents a processor version being created.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema = z
  .object({
    processorVersion: z
      .string()
      .meta({ description: 'The resource name of the processor version produced by training.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for the TrainProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for the undeploy processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the undeploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for updating the human review configuration.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for UpdateLabelerPool.' })
  .meta({ ref: 'GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata' })

export type GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1HumanReviewStatusSchema = z
  .object({
    humanReviewOperation: z
      .string()
      .meta({
        description:
          'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SKIPPED', 'VALIDATION_PASSED', 'IN_PROGRESS', 'ERROR'])
      .meta({ description: 'The state of human review on the processing request.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({ description: 'A message providing more details about the human review state.' })
      .exactOptional(),
  })
  .meta({ description: 'The status of human review on a processed document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1HumanReviewStatus' })

export type GoogleCloudDocumentaiV1HumanReviewStatus = z.infer<
  typeof GoogleCloudDocumentaiV1HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema = z
  .object({
    humanReviewStatus: GoogleCloudDocumentaiV1HumanReviewStatusSchema.meta({
      description: 'The status of human review on the processed document.',
    }).exactOptional(),
    inputGcsSource: z
      .string()
      .meta({
        description:
          'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
      })
      .exactOptional(),
    outputGcsDestination: z
      .string()
      .meta({
        description:
          'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
      })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description: 'The status processing the document.',
    }).exactOptional(),
  })
  .meta({ description: 'The status of a each individual document in the batch process.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus' })

export type GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus = z.infer<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    individualProcessStatuses: z
      .array(GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema)
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'WAITING',
        'RUNNING',
        'SUCCEEDED',
        'CANCELLING',
        'CANCELLED',
        'FAILED',
      ])
      .meta({ description: 'The state of the current batch processing.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for batch process method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1BatchProcessMetadata' })

export type GoogleCloudDocumentaiV1BatchProcessMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1BatchProcessResponseSchema = z
  .object({})
  .meta({ description: 'Response message for batch process document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1BatchProcessResponse' })

export type GoogleCloudDocumentaiV1BatchProcessResponse = z.infer<
  typeof GoogleCloudDocumentaiV1BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1CommonOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({ description: 'A related resource to this operation.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'CANCELLING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The state of the operation.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'A message providing more details about the current state of processing.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The common metadata for long running operations.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1CommonOperationMetadata' })

export type GoogleCloudDocumentaiV1CommonOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiV1DeleteProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1DeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1DeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for disable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1DisableProcessorMetadata' })

export type GoogleCloudDocumentaiV1DisableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1DisableProcessorResponse' })

export type GoogleCloudDocumentaiV1DisableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiV1DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for enable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1EnableProcessorMetadata' })

export type GoogleCloudDocumentaiV1EnableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1EnableProcessorResponse' })

export type GoogleCloudDocumentaiV1EnableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiV1EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema = z
  .object({
    evaluation: z
      .string()
      .meta({ description: 'The resource name of the created evaluation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    questionId: z.string().meta({ description: 'The Crowd Compute question ID.' }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for review document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata' })

export type GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentResponseSchema = z
  .object({
    gcsDestination: z
      .string()
      .meta({
        description:
          'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
      })
      .exactOptional(),
    rejectionReason: z
      .string()
      .meta({ description: 'The reason why the review is rejected by reviewer.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED'])
      .meta({ description: 'The state of the review operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for review document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1ReviewDocumentResponse' })

export type GoogleCloudDocumentaiV1ReviewDocumentResponse = z.infer<
  typeof GoogleCloudDocumentaiV1ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for set default processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for set default processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema = z
  .object({
    datasetErrorCount: z
      .int32()
      .meta({ description: 'The total number of dataset errors.' })
      .exactOptional(),
    datasetErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      })
      .exactOptional(),
    documentErrorCount: z
      .int32()
      .meta({ description: 'The total number of document errors.' })
      .exactOptional(),
    documentErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation = z.infer<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    testDatasetValidation:
      GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The test dataset validation information.',
      }).exactOptional(),
    trainingDatasetValidation:
      GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The training dataset validation information.',
      }).exactOptional(),
  })
  .meta({ description: 'The metadata that represents a processor version being created.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema = z
  .object({
    processorVersion: z
      .string()
      .meta({ description: 'The resource name of the processor version produced by training.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for the TrainProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1TrainProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for the undeploy processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the undeploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1UndeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BarcodeSchema = z
  .object({
    format: z
      .string()
      .meta({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      })
      .exactOptional(),
    rawValue: z
      .string()
      .meta({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      })
      .exactOptional(),
    valueFormat: z
      .string()
      .meta({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Encodes the detailed information of a barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1Barcode' })

export type GoogleCloudDocumentaiV1beta1Barcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta1BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1GcsSourceSchema = z
  .object({ uri: z.string().exactOptional() })
  .meta({
    description: 'The Google Cloud Storage location where the input file will be read from.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1GcsSource' })

export type GoogleCloudDocumentaiV1beta1GcsSource = z.infer<
  typeof GoogleCloudDocumentaiV1beta1GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta1InputConfigSchema = z
  .object({
    gcsSource: GoogleCloudDocumentaiV1beta1GcsSourceSchema.meta({
      description:
        'The Google Cloud Storage location to read the input from. This must be a single file.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1InputConfig' })

export type GoogleCloudDocumentaiV1beta1InputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta1InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1GcsDestinationSchema = z
  .object({ uri: z.string().exactOptional() })
  .meta({
    description: 'The Google Cloud Storage location where the output file will be written to.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1GcsDestination' })

export type GoogleCloudDocumentaiV1beta1GcsDestination = z.infer<
  typeof GoogleCloudDocumentaiV1beta1GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta1OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDocumentaiV1beta1GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output to.',
    }).exactOptional(),
    pagesPerShard: z
      .int32()
      .meta({
        description:
          'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1OutputConfig' })

export type GoogleCloudDocumentaiV1beta1OutputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta1OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema = z
  .object({
    inputConfig: GoogleCloudDocumentaiV1beta1InputConfigSchema.meta({
      description:
        'Information about the input file. This is the same as the corresponding input config in the request.',
    }).exactOptional(),
    outputConfig: GoogleCloudDocumentaiV1beta1OutputConfigSchema.meta({
      description:
        'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to a single document processing request.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1ProcessDocumentResponse' })

export type GoogleCloudDocumentaiV1beta1ProcessDocumentResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema)
      .meta({ description: 'Responses for each individual document.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse' })

export type GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .float32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta1NormalizedVertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta1NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .int32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1Vertex' })

export type GoogleCloudDocumentaiV1beta1Vertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta1VertexSchema
>

export const GoogleCloudDocumentaiV1beta1BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudDocumentaiV1beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudDocumentaiV1beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1BoundingPoly' })

export type GoogleCloudDocumentaiV1beta1BoundingPoly = z.infer<
  typeof GoogleCloudDocumentaiV1beta1BoundingPolySchema
>

export const GoogleTypePostalAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'Optional. The name of the organization at the address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      })
      .exactOptional(),
    sortingCode: z
      .string()
      .meta({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })
  .meta({ ref: 'GoogleTypePostalAddress' })

export type GoogleTypePostalAddress = z.infer<typeof GoogleTypePostalAddressSchema>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })
  .meta({ ref: 'GoogleTypeDate' })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })
  .meta({ ref: 'GoogleTypeTimeZone' })

export type GoogleTypeTimeZone = z.infer<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
    timeZone: GoogleTypeTimeZoneSchema.meta({ description: 'Time zone.' }).exactOptional(),
    utcOffset: z
      .string()
      .meta({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  })
  .meta({ ref: 'GoogleTypeDateTime' })

export type GoogleTypeDateTime = z.infer<typeof GoogleTypeDateTimeSchema>

export const GoogleTypeMoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })
  .meta({ ref: 'GoogleTypeMoney' })

export type GoogleTypeMoney = z.infer<typeof GoogleTypeMoneySchema>

export const GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema = z
  .object({
    addressValue: GoogleTypePostalAddressSchema.meta({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }).exactOptional(),
    booleanValue: z
      .boolean()
      .meta({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      })
      .exactOptional(),
    dateValue: GoogleTypeDateSchema.meta({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }).exactOptional(),
    datetimeValue: GoogleTypeDateTimeSchema.meta({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }).exactOptional(),
    floatValue: z.float32().meta({ description: 'Float value.' }).exactOptional(),
    integerValue: z.int32().meta({ description: 'Integer value.' }).exactOptional(),
    moneyValue: GoogleTypeMoneySchema.meta({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parsed and normalized entity value.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta1BoundingPolySchema.meta({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      })
      .exactOptional(),
    layoutId: z
      .string()
      .meta({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' })
      .exactOptional(),
    layoutType: z
      .enum([
        'LAYOUT_TYPE_UNSPECIFIED',
        'BLOCK',
        'PARAGRAPH',
        'LINE',
        'TOKEN',
        'VISUAL_ELEMENT',
        'TABLE',
        'FORM_FIELD',
      ])
      .meta({
        description: 'Optional. The type of the layout element that is being referenced if any.',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a weak reference to a page element within a document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema = z
  .object({
    pageRefs: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema)
      .meta({ description: 'One or more references to visual page elements' })
      .exactOptional(),
  })
  .meta({
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema = z
  .object({
    id: z.int32().meta({ description: 'The id of the parent provenance.' }).exactOptional(),
    index: z
      .int32()
      .meta({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: "The index of the index into current revision's parent_ids list." })
      .exactOptional(),
  })
  .meta({
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta1DocumentProvenanceParent = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema = z
  .object({
    id: z
      .int32()
      .meta({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      })
      .exactOptional(),
    parents: z
      .array(GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema)
      .meta({ description: 'References to the original elements that are replaced.' })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: 'The index of the revision that produced this element.' })
      .exactOptional(),
    type: z
      .enum([
        'OPERATION_TYPE_UNSPECIFIED',
        'ADD',
        'REMOVE',
        'UPDATE',
        'REPLACE',
        'EVAL_REQUESTED',
        'EVAL_APPROVED',
        'EVAL_SKIPPED',
      ])
      .meta({ description: 'The type of provenance operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta1DocumentProvenance = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema = z
  .object({
    endIndex: z
      .string()
      .meta({ description: 'TextSegment half open end UTF-8 char index in the Document.text.' })
      .exactOptional(),
    startIndex: z
      .string()
      .meta({ description: 'TextSegment start UTF-8 char index in the Document.text.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      })
      .exactOptional(),
    textSegments: z
      .array(GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema)
      .meta({ description: 'The text segments from the Document.text.' })
      .exactOptional(),
  })
  .meta({ description: 'Text reference indexing into the Document.text.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta1DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: z.infer<typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema>
  pageAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema>
  properties?: GoogleCloudDocumentaiV1beta1DocumentEntityType[]
  provenance?: z.infer<typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta1DocumentEntitySchema: z.ZodType<GoogleCloudDocumentaiV1beta1DocumentEntityType> =
  z
    .object({
      confidence: z
        .float32()
        .meta({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Optional. Canonical id. This will be a unique value in the entity list for this document.',
        })
        .exactOptional(),
      mentionId: z
        .string()
        .meta({ description: 'Optional. Deprecated. Use `id` field instead.' })
        .exactOptional(),
      mentionText: z
        .string()
        .meta({ description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.' })
        .exactOptional(),
      normalizedValue: GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema.meta({
        description:
          'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      }).exactOptional(),
      pageAnchor: GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema.meta({
        description:
          'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      }).exactOptional(),
      properties: z
        .array(z.lazy(() => GoogleCloudDocumentaiV1beta1DocumentEntitySchema))
        .meta({
          description:
            'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
        })
        .exactOptional(),
      provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
        description: 'Optional. The history of this annotation.',
      }).exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'Optional. Whether the entity will be redacted for de-identification purposes.',
        })
        .exactOptional(),
      textAnchor: GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.meta({
        description:
          'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      }).exactOptional(),
      type: z
        .string()
        .meta({ description: 'Required. Entity type from a schema e.g. `Address`.' })
        .exactOptional(),
    })
    .meta({
      description:
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
    })
    .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntity' })

export type GoogleCloudDocumentaiV1beta1DocumentEntity = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema = z
  .object({
    objectId: z.string().meta({ description: 'Object entity id.' }).exactOptional(),
    relation: z.string().meta({ description: 'Relationship description.' }).exactOptional(),
    subjectId: z.string().meta({ description: 'Subject entity id.' }).exactOptional(),
  })
  .meta({ description: 'Relationship between Entities.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta1DocumentEntityRelation = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range `[0, 1]`.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta1BoundingPolySchema.meta({
      description: 'The bounding polygon for the Layout.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      })
      .exactOptional(),
    orientation: z
      .enum(['ORIENTATION_UNSPECIFIED', 'PAGE_UP', 'PAGE_RIGHT', 'PAGE_DOWN', 'PAGE_LEFT'])
      .meta({ description: 'Detected orientation for the Layout.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
  })
  .meta({ description: 'Visual element describing a layout unit on a page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta1DocumentPageLayout = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Block.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta1DocumentPageBlock = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema = z
  .object({
    barcode: GoogleCloudDocumentaiV1beta1BarcodeSchema.meta({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for DetectedBarcode.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema = z
  .object({
    height: z.float32().meta({ description: 'Page height.' }).exactOptional(),
    unit: z.string().meta({ description: 'Dimension unit.' }).exactOptional(),
    width: z.float32().meta({ description: 'Page width.' }).exactOptional(),
  })
  .meta({ description: 'Dimension for the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta1DocumentPageDimension = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema = z
  .object({
    correctedKeyText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    correctedValueText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    fieldName: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }).exactOptional(),
    fieldValue: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for the FormField value.',
    }).exactOptional(),
    nameDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for name together with confidence.' })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
    valueDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for value together with confidence.' })
      .exactOptional(),
    valueType: z
      .string()
      .meta({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A form field detected on the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta1DocumentPageFormField = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageSchema = z
  .object({
    content: z.string().meta({ description: 'Raw byte content of the image.' }).exactOptional(),
    height: z.int32().meta({ description: 'Height of the image in pixels.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'Encoding mime type for the image.' }).exactOptional(),
    width: z.int32().meta({ description: 'Width of the image in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Rendered image contents for this page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImage = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Defects' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema = z
  .object({
    detectedDefects: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema)
      .meta({ description: 'A list of detected defects.' })
      .exactOptional(),
    qualityScore: z
      .float32()
      .meta({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Scores for the page image' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLineSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Line.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta1DocumentPageLine = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Paragraph.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A collection of lines that a human would perceive as a paragraph.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta1DocumentPageParagraph = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Symbol.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected symbol.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta1DocumentPageSymbol = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema = z
  .object({
    colSpan: z.int32().meta({ description: 'How many columns this cell spans.' }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for TableCell.',
    }).exactOptional(),
    rowSpan: z.int32().meta({ description: 'How many rows this cell spans.' }).exactOptional(),
  })
  .meta({ description: 'A cell representation inside the table.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema = z
  .object({
    cells: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema)
      .meta({ description: 'Cells that make up this row.' })
      .exactOptional(),
  })
  .meta({ description: 'A row of table cells.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableSchema = z
  .object({
    bodyRows: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema)
      .meta({ description: 'Body rows of the table.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    headerRows: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema)
      .meta({ description: 'Header rows of the table.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Table.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this table.',
    }).exactOptional(),
  })
  .meta({ description: 'A table representation similar to HTML table structure.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTable = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected break at the end of a Token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema = z
  .object({
    detectedBreak: GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema.meta({
      description: 'Detected break at the end of a Token.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for Token.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta1DocumentPageToken = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema = z
  .object({
    cols: z.int32().meta({ description: 'Number of columns in the matrix.' }).exactOptional(),
    data: z.string().meta({ description: 'The matrix data.' }).exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the matrix.' }).exactOptional(),
    type: z
      .int32()
      .meta({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta1DocumentPageMatrix = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for VisualElement.',
    }).exactOptional(),
    type: z.string().meta({ description: 'Type of the VisualElement.' }).exactOptional(),
  })
  .meta({
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta1DocumentPageVisualElement = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema)
      .meta({
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      })
      .exactOptional(),
    detectedBarcodes: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema)
      .meta({ description: 'A list of detected barcodes.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    dimension: GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema.meta({
      description: 'Physical dimension of the page.',
    }).exactOptional(),
    formFields: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema)
      .meta({ description: 'A list of visually detected form fields on the page.' })
      .exactOptional(),
    image: GoogleCloudDocumentaiV1beta1DocumentPageImageSchema.meta({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }).exactOptional(),
    imageQualityScores: GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema.meta({
      description: 'Image Quality Scores.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema.meta({
      description: 'Layout for the page.',
    }).exactOptional(),
    lines: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageLineSchema)
      .meta({
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      })
      .exactOptional(),
    pageNumber: z
      .int32()
      .meta({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema)
      .meta({
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema.meta({
      description: 'The history of this page.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema)
      .meta({ description: 'A list of visually detected symbols on the page.' })
      .exactOptional(),
    tables: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageTableSchema)
      .meta({ description: 'A list of visually detected tables on the page.' })
      .exactOptional(),
    tokens: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema)
      .meta({ description: 'A list of visually detected tokens on the page.' })
      .exactOptional(),
    transforms: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema)
      .meta({
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      })
      .exactOptional(),
    visualElements: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema)
      .meta({
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A page in a Document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentPage' })

export type GoogleCloudDocumentaiV1beta1DocumentPage = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema = z
  .object({
    state: z
      .string()
      .meta({ description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Human Review information of the document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionSchema = z
  .object({
    agent: z
      .string()
      .meta({
        description: 'If the change was made by a person specify the name or id of that person.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      })
      .exactOptional(),
    humanReview: GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema.meta({
      description: 'Human Review information of this revision.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      })
      .exactOptional(),
    parent: z
      .array(z.int32())
      .meta({
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      })
      .exactOptional(),
    parentIds: z
      .array(z.string())
      .meta({
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      })
      .exactOptional(),
    processor: z
      .string()
      .meta({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains past or forward revisions of this document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentRevision' })

export type GoogleCloudDocumentaiV1beta1DocumentRevision = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema = z
  .object({
    shardCount: z.string().meta({ description: 'Total number of shards.' }).exactOptional(),
    shardIndex: z
      .string()
      .meta({ description: 'The 0-based index of this shard.' })
      .exactOptional(),
    textOffset: z
      .string()
      .meta({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta1DocumentShardInfo = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema = z
  .object({
    changedText: z
      .string()
      .meta({ description: 'The text that replaces the text identified in the `text_anchor`.' })
      .exactOptional(),
    provenance: z
      .array(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema)
      .meta({ description: 'The history of this annotation.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.meta({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }).exactOptional(),
  })
  .meta({ description: 'This message is used for text changes aka. OCR corrections.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta1DocumentTextChange = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema
>

export const GoogleTypeColorSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      })
      .exactOptional(),
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })
  .meta({ ref: 'GoogleTypeColor' })

export type GoogleTypeColor = z.infer<typeof GoogleTypeColorSchema>

export const GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema = z
  .object({
    size: z.float32().meta({ description: 'Font size for the text.' }).exactOptional(),
    unit: z
      .string()
      .meta({ description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).' })
      .exactOptional(),
  })
  .meta({ description: 'Font size with unit.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta1DocumentStyleFontSize = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentStyleSchema = z
  .object({
    backgroundColor: GoogleTypeColorSchema.meta({
      description: 'Text background color.',
    }).exactOptional(),
    color: GoogleTypeColorSchema.meta({ description: 'Text color.' }).exactOptional(),
    fontFamily: z
      .string()
      .meta({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      })
      .exactOptional(),
    fontSize: GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema.meta({
      description: 'Font size.',
    }).exactOptional(),
    fontWeight: z
      .string()
      .meta({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
    textDecoration: z
      .string()
      .meta({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      })
      .exactOptional(),
    textStyle: z
      .string()
      .meta({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1DocumentStyle' })

export type GoogleCloudDocumentaiV1beta1DocumentStyle = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDocumentaiV1beta1DocumentEntitySchema)
      .meta({
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      })
      .exactOptional(),
    entityRelations: z
      .array(GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema)
      .meta({ description: 'Placeholder. Relationship among Document.entities.' })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'Any error that occurred while processing this document.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      })
      .exactOptional(),
    pages: z
      .array(GoogleCloudDocumentaiV1beta1DocumentPageSchema)
      .meta({ description: 'Visual page layout for the Document.' })
      .exactOptional(),
    revisions: z
      .array(GoogleCloudDocumentaiV1beta1DocumentRevisionSchema)
      .meta({ description: 'Placeholder. Revision history of this document.' })
      .exactOptional(),
    shardInfo: GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema.meta({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Optional. UTF-8 encoded text in reading order from the document.' })
      .exactOptional(),
    textChanges: z
      .array(GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema)
      .meta({
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      })
      .exactOptional(),
    textStyles: z
      .array(GoogleCloudDocumentaiV1beta1DocumentStyleSchema)
      .meta({ description: 'Styles for the Document.text.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1Document' })

export type GoogleCloudDocumentaiV1beta1Document = z.infer<
  typeof GoogleCloudDocumentaiV1beta1DocumentSchema
>

export const GoogleCloudDocumentaiV1beta1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'ACCEPTED',
        'WAITING',
        'RUNNING',
        'SUCCEEDED',
        'CANCELLED',
        'FAILED',
      ])
      .meta({ description: 'The state of the current batch processing.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'A message providing more details about the current state of processing.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchProcessDocuments operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta1OperationMetadata' })

export type GoogleCloudDocumentaiV1beta1OperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta1OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta2BarcodeSchema = z
  .object({
    format: z
      .string()
      .meta({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      })
      .exactOptional(),
    rawValue: z
      .string()
      .meta({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      })
      .exactOptional(),
    valueFormat: z
      .string()
      .meta({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Encodes the detailed information of a barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2Barcode' })

export type GoogleCloudDocumentaiV1beta2Barcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta2BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2GcsSourceSchema = z
  .object({ uri: z.string().exactOptional() })
  .meta({
    description: 'The Google Cloud Storage location where the input file will be read from.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2GcsSource' })

export type GoogleCloudDocumentaiV1beta2GcsSource = z.infer<
  typeof GoogleCloudDocumentaiV1beta2GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta2InputConfigSchema = z
  .object({
    contents: z
      .string()
      .meta({
        description:
          'Content in bytes, represented as a stream of bytes. Note: As with all `bytes` fields, proto buffer messages use a pure binary representation, whereas JSON representations use base64. This field only works for synchronous ProcessDocument method.',
      })
      .exactOptional(),
    gcsSource: GoogleCloudDocumentaiV1beta2GcsSourceSchema.meta({
      description:
        'The Google Cloud Storage location to read the input from. This must be a single file.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired input location and metadata.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2InputConfig' })

export type GoogleCloudDocumentaiV1beta2InputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta2InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2GcsDestinationSchema = z
  .object({ uri: z.string().exactOptional() })
  .meta({
    description: 'The Google Cloud Storage location where the output file will be written to.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2GcsDestination' })

export type GoogleCloudDocumentaiV1beta2GcsDestination = z.infer<
  typeof GoogleCloudDocumentaiV1beta2GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta2OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDocumentaiV1beta2GcsDestinationSchema.meta({
      description: 'The Google Cloud Storage location to write the output to.',
    }).exactOptional(),
    pagesPerShard: z
      .int32()
      .meta({
        description:
          'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired output location and metadata.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2OutputConfig' })

export type GoogleCloudDocumentaiV1beta2OutputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta2OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema = z
  .object({
    inputConfig: GoogleCloudDocumentaiV1beta2InputConfigSchema.meta({
      description:
        'Information about the input file. This is the same as the corresponding input config in the request.',
    }).exactOptional(),
    outputConfig: GoogleCloudDocumentaiV1beta2OutputConfigSchema.meta({
      description:
        'The output location of the parsed responses. The responses are written to this location as JSON-serialized `Document` objects.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to a single document processing request.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2ProcessDocumentResponse' })

export type GoogleCloudDocumentaiV1beta2ProcessDocumentResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema = z
  .object({
    responses: z
      .array(GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema)
      .meta({ description: 'Responses for each individual document.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse' })

export type GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta2NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .float32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta2NormalizedVertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta2NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta2VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .int32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2Vertex' })

export type GoogleCloudDocumentaiV1beta2Vertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta2VertexSchema
>

export const GoogleCloudDocumentaiV1beta2BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudDocumentaiV1beta2NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudDocumentaiV1beta2VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2BoundingPoly' })

export type GoogleCloudDocumentaiV1beta2BoundingPoly = z.infer<
  typeof GoogleCloudDocumentaiV1beta2BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema = z
  .object({
    addressValue: GoogleTypePostalAddressSchema.meta({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }).exactOptional(),
    booleanValue: z
      .boolean()
      .meta({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      })
      .exactOptional(),
    dateValue: GoogleTypeDateSchema.meta({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }).exactOptional(),
    datetimeValue: GoogleTypeDateTimeSchema.meta({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }).exactOptional(),
    floatValue: z.float32().meta({ description: 'Float value.' }).exactOptional(),
    integerValue: z.int32().meta({ description: 'Integer value.' }).exactOptional(),
    moneyValue: GoogleTypeMoneySchema.meta({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parsed and normalized entity value.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta2BoundingPolySchema.meta({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      })
      .exactOptional(),
    layoutId: z
      .string()
      .meta({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' })
      .exactOptional(),
    layoutType: z
      .enum([
        'LAYOUT_TYPE_UNSPECIFIED',
        'BLOCK',
        'PARAGRAPH',
        'LINE',
        'TOKEN',
        'VISUAL_ELEMENT',
        'TABLE',
        'FORM_FIELD',
      ])
      .meta({
        description: 'Optional. The type of the layout element that is being referenced if any.',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a weak reference to a page element within a document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema = z
  .object({
    pageRefs: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema)
      .meta({ description: 'One or more references to visual page elements' })
      .exactOptional(),
  })
  .meta({
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema = z
  .object({
    id: z.int32().meta({ description: 'The id of the parent provenance.' }).exactOptional(),
    index: z
      .int32()
      .meta({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: "The index of the index into current revision's parent_ids list." })
      .exactOptional(),
  })
  .meta({
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta2DocumentProvenanceParent = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema = z
  .object({
    id: z
      .int32()
      .meta({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      })
      .exactOptional(),
    parents: z
      .array(GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema)
      .meta({ description: 'References to the original elements that are replaced.' })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: 'The index of the revision that produced this element.' })
      .exactOptional(),
    type: z
      .enum([
        'OPERATION_TYPE_UNSPECIFIED',
        'ADD',
        'REMOVE',
        'UPDATE',
        'REPLACE',
        'EVAL_REQUESTED',
        'EVAL_APPROVED',
        'EVAL_SKIPPED',
      ])
      .meta({ description: 'The type of provenance operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta2DocumentProvenance = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema = z
  .object({
    endIndex: z
      .string()
      .meta({ description: 'TextSegment half open end UTF-8 char index in the Document.text.' })
      .exactOptional(),
    startIndex: z
      .string()
      .meta({ description: 'TextSegment start UTF-8 char index in the Document.text.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      })
      .exactOptional(),
    textSegments: z
      .array(GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema)
      .meta({ description: 'The text segments from the Document.text.' })
      .exactOptional(),
  })
  .meta({ description: 'Text reference indexing into the Document.text.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta2DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: z.infer<typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema>
  pageAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema>
  properties?: GoogleCloudDocumentaiV1beta2DocumentEntityType[]
  provenance?: z.infer<typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta2DocumentEntitySchema: z.ZodType<GoogleCloudDocumentaiV1beta2DocumentEntityType> =
  z
    .object({
      confidence: z
        .float32()
        .meta({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Optional. Canonical id. This will be a unique value in the entity list for this document.',
        })
        .exactOptional(),
      mentionId: z
        .string()
        .meta({ description: 'Optional. Deprecated. Use `id` field instead.' })
        .exactOptional(),
      mentionText: z
        .string()
        .meta({ description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.' })
        .exactOptional(),
      normalizedValue: GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema.meta({
        description:
          'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      }).exactOptional(),
      pageAnchor: GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema.meta({
        description:
          'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      }).exactOptional(),
      properties: z
        .array(z.lazy(() => GoogleCloudDocumentaiV1beta2DocumentEntitySchema))
        .meta({
          description:
            'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
        })
        .exactOptional(),
      provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
        description: 'Optional. The history of this annotation.',
      }).exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'Optional. Whether the entity will be redacted for de-identification purposes.',
        })
        .exactOptional(),
      textAnchor: GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.meta({
        description:
          'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      }).exactOptional(),
      type: z
        .string()
        .meta({ description: 'Required. Entity type from a schema e.g. `Address`.' })
        .exactOptional(),
    })
    .meta({
      description:
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
    })
    .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntity' })

export type GoogleCloudDocumentaiV1beta2DocumentEntity = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema = z
  .object({
    objectId: z.string().meta({ description: 'Object entity id.' }).exactOptional(),
    relation: z.string().meta({ description: 'Relationship description.' }).exactOptional(),
    subjectId: z.string().meta({ description: 'Subject entity id.' }).exactOptional(),
  })
  .meta({ description: 'Relationship between Entities.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta2DocumentEntityRelation = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentLabelSchema = z
  .object({
    automlModel: z
      .string()
      .meta({
        description:
          'Label is generated AutoML model. This field stores the full resource name of the AutoML model. Format: `projects/{project-id}/locations/{location-id}/models/{model-id}`',
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Confidence score between 0 and 1 for label assignment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the label. When the label is generated from AutoML Text Classification model, this field represents the name of the category.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Label attaches schema information and/or other metadata to segments within a Document. Multiple Labels on a single field can denote either different labels, different instances of the same label created at different times, or some combination of both.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentLabel' })

export type GoogleCloudDocumentaiV1beta2DocumentLabel = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentLabelSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range `[0, 1]`.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta2BoundingPolySchema.meta({
      description: 'The bounding polygon for the Layout.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      })
      .exactOptional(),
    orientation: z
      .enum(['ORIENTATION_UNSPECIFIED', 'PAGE_UP', 'PAGE_RIGHT', 'PAGE_DOWN', 'PAGE_LEFT'])
      .meta({ description: 'Detected orientation for the Layout.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
  })
  .meta({ description: 'Visual element describing a layout unit on a page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta2DocumentPageLayout = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Block.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta2DocumentPageBlock = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema = z
  .object({
    barcode: GoogleCloudDocumentaiV1beta2BarcodeSchema.meta({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for DetectedBarcode.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema = z
  .object({
    height: z.float32().meta({ description: 'Page height.' }).exactOptional(),
    unit: z.string().meta({ description: 'Dimension unit.' }).exactOptional(),
    width: z.float32().meta({ description: 'Page width.' }).exactOptional(),
  })
  .meta({ description: 'Dimension for the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta2DocumentPageDimension = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema = z
  .object({
    correctedKeyText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    correctedValueText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    fieldName: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }).exactOptional(),
    fieldValue: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for the FormField value.',
    }).exactOptional(),
    nameDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for name together with confidence.' })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
    valueDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for value together with confidence.' })
      .exactOptional(),
    valueType: z
      .string()
      .meta({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A form field detected on the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta2DocumentPageFormField = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageSchema = z
  .object({
    content: z.string().meta({ description: 'Raw byte content of the image.' }).exactOptional(),
    height: z.int32().meta({ description: 'Height of the image in pixels.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'Encoding mime type for the image.' }).exactOptional(),
    width: z.int32().meta({ description: 'Width of the image in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Rendered image contents for this page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImage = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Defects' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema = z
  .object({
    detectedDefects: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema)
      .meta({ description: 'A list of detected defects.' })
      .exactOptional(),
    qualityScore: z
      .float32()
      .meta({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Scores for the page image' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLineSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Line.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta2DocumentPageLine = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Paragraph.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A collection of lines that a human would perceive as a paragraph.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta2DocumentPageParagraph = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Symbol.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected symbol.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta2DocumentPageSymbol = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema = z
  .object({
    colSpan: z.int32().meta({ description: 'How many columns this cell spans.' }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for TableCell.',
    }).exactOptional(),
    rowSpan: z.int32().meta({ description: 'How many rows this cell spans.' }).exactOptional(),
  })
  .meta({ description: 'A cell representation inside the table.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema = z
  .object({
    cells: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema)
      .meta({ description: 'Cells that make up this row.' })
      .exactOptional(),
  })
  .meta({ description: 'A row of table cells.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableSchema = z
  .object({
    bodyRows: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema)
      .meta({ description: 'Body rows of the table.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    headerRows: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema)
      .meta({ description: 'Header rows of the table.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Table.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this table.',
    }).exactOptional(),
  })
  .meta({ description: 'A table representation similar to HTML table structure.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTable = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected break at the end of a Token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema = z
  .object({
    detectedBreak: GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema.meta({
      description: 'Detected break at the end of a Token.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for Token.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta2DocumentPageToken = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema = z
  .object({
    cols: z.int32().meta({ description: 'Number of columns in the matrix.' }).exactOptional(),
    data: z.string().meta({ description: 'The matrix data.' }).exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the matrix.' }).exactOptional(),
    type: z
      .int32()
      .meta({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta2DocumentPageMatrix = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for VisualElement.',
    }).exactOptional(),
    type: z.string().meta({ description: 'Type of the VisualElement.' }).exactOptional(),
  })
  .meta({
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta2DocumentPageVisualElement = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema)
      .meta({
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      })
      .exactOptional(),
    detectedBarcodes: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema)
      .meta({ description: 'A list of detected barcodes.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    dimension: GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema.meta({
      description: 'Physical dimension of the page.',
    }).exactOptional(),
    formFields: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema)
      .meta({ description: 'A list of visually detected form fields on the page.' })
      .exactOptional(),
    image: GoogleCloudDocumentaiV1beta2DocumentPageImageSchema.meta({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }).exactOptional(),
    imageQualityScores: GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema.meta({
      description: 'Image Quality Scores.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema.meta({
      description: 'Layout for the page.',
    }).exactOptional(),
    lines: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageLineSchema)
      .meta({
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      })
      .exactOptional(),
    pageNumber: z
      .int32()
      .meta({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema)
      .meta({
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema.meta({
      description: 'The history of this page.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema)
      .meta({ description: 'A list of visually detected symbols on the page.' })
      .exactOptional(),
    tables: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageTableSchema)
      .meta({ description: 'A list of visually detected tables on the page.' })
      .exactOptional(),
    tokens: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema)
      .meta({ description: 'A list of visually detected tokens on the page.' })
      .exactOptional(),
    transforms: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema)
      .meta({
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      })
      .exactOptional(),
    visualElements: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema)
      .meta({
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A page in a Document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentPage' })

export type GoogleCloudDocumentaiV1beta2DocumentPage = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema = z
  .object({
    state: z
      .string()
      .meta({ description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Human Review information of the document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionSchema = z
  .object({
    agent: z
      .string()
      .meta({
        description: 'If the change was made by a person specify the name or id of that person.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      })
      .exactOptional(),
    humanReview: GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema.meta({
      description: 'Human Review information of this revision.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      })
      .exactOptional(),
    parent: z
      .array(z.int32())
      .meta({
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      })
      .exactOptional(),
    parentIds: z
      .array(z.string())
      .meta({
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      })
      .exactOptional(),
    processor: z
      .string()
      .meta({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains past or forward revisions of this document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentRevision' })

export type GoogleCloudDocumentaiV1beta2DocumentRevision = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema = z
  .object({
    shardCount: z.string().meta({ description: 'Total number of shards.' }).exactOptional(),
    shardIndex: z
      .string()
      .meta({ description: 'The 0-based index of this shard.' })
      .exactOptional(),
    textOffset: z
      .string()
      .meta({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta2DocumentShardInfo = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema = z
  .object({
    changedText: z
      .string()
      .meta({ description: 'The text that replaces the text identified in the `text_anchor`.' })
      .exactOptional(),
    provenance: z
      .array(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema)
      .meta({ description: 'The history of this annotation.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.meta({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }).exactOptional(),
  })
  .meta({ description: 'This message is used for text changes aka. OCR corrections.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta2DocumentTextChange = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema = z
  .object({
    size: z.float32().meta({ description: 'Font size for the text.' }).exactOptional(),
    unit: z
      .string()
      .meta({ description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).' })
      .exactOptional(),
  })
  .meta({ description: 'Font size with unit.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta2DocumentStyleFontSize = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleSchema = z
  .object({
    backgroundColor: GoogleTypeColorSchema.meta({
      description: 'Text background color.',
    }).exactOptional(),
    color: GoogleTypeColorSchema.meta({ description: 'Text color.' }).exactOptional(),
    fontFamily: z
      .string()
      .meta({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      })
      .exactOptional(),
    fontSize: GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema.meta({
      description: 'Font size.',
    }).exactOptional(),
    fontWeight: z
      .string()
      .meta({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
    textDecoration: z
      .string()
      .meta({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      })
      .exactOptional(),
    textStyle: z
      .string()
      .meta({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2DocumentStyle' })

export type GoogleCloudDocumentaiV1beta2DocumentStyle = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDocumentaiV1beta2DocumentEntitySchema)
      .meta({
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      })
      .exactOptional(),
    entityRelations: z
      .array(GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema)
      .meta({ description: 'Placeholder. Relationship among Document.entities.' })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'Any error that occurred while processing this document.',
    }).exactOptional(),
    labels: z
      .array(GoogleCloudDocumentaiV1beta2DocumentLabelSchema)
      .meta({ description: 'Labels for this document.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      })
      .exactOptional(),
    pages: z
      .array(GoogleCloudDocumentaiV1beta2DocumentPageSchema)
      .meta({ description: 'Visual page layout for the Document.' })
      .exactOptional(),
    revisions: z
      .array(GoogleCloudDocumentaiV1beta2DocumentRevisionSchema)
      .meta({ description: 'Placeholder. Revision history of this document.' })
      .exactOptional(),
    shardInfo: GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema.meta({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Optional. UTF-8 encoded text in reading order from the document.' })
      .exactOptional(),
    textChanges: z
      .array(GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema)
      .meta({
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      })
      .exactOptional(),
    textStyles: z
      .array(GoogleCloudDocumentaiV1beta2DocumentStyleSchema)
      .meta({ description: 'Styles for the Document.text.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2Document' })

export type GoogleCloudDocumentaiV1beta2Document = z.infer<
  typeof GoogleCloudDocumentaiV1beta2DocumentSchema
>

export const GoogleCloudDocumentaiV1beta2OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'ACCEPTED',
        'WAITING',
        'RUNNING',
        'SUCCEEDED',
        'CANCELLED',
        'FAILED',
      ])
      .meta({ description: 'The state of the current batch processing.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'A message providing more details about the current state of processing.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for the BatchProcessDocuments operation.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta2OperationMetadata' })

export type GoogleCloudDocumentaiV1beta2OperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta2OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3BarcodeSchema = z
  .object({
    format: z
      .string()
      .meta({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      })
      .exactOptional(),
    rawValue: z
      .string()
      .meta({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      })
      .exactOptional(),
    valueFormat: z
      .string()
      .meta({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Encodes the detailed information of a barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3Barcode' })

export type GoogleCloudDocumentaiV1beta3Barcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentSchema = z
  .object({
    gcsUri: z.string().meta({ description: 'The Cloud Storage object uri.' }).exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'An IANA MIME type (RFC6838) of the content.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a document stored on Cloud Storage.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocument' })

export type GoogleCloudDocumentaiV1beta3GcsDocument = z.infer<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentsSchema = z
  .object({
    documents: z
      .array(GoogleCloudDocumentaiV1beta3GcsDocumentSchema)
      .meta({ description: 'The list of documents.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a set of documents on Cloud Storage.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3GcsDocuments' })

export type GoogleCloudDocumentaiV1beta3GcsDocuments = z.infer<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentsSchema
>

export const GoogleCloudDocumentaiV1beta3GcsPrefixSchema = z
  .object({ gcsUriPrefix: z.string().meta({ description: 'The URI prefix.' }).exactOptional() })
  .meta({ description: 'Specifies all documents on Cloud Storage with a common prefix.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3GcsPrefix' })

export type GoogleCloudDocumentaiV1beta3GcsPrefix = z.infer<
  typeof GoogleCloudDocumentaiV1beta3GcsPrefixSchema
>

export const GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema = z
  .object({
    gcsDocuments: GoogleCloudDocumentaiV1beta3GcsDocumentsSchema.meta({
      description: 'The set of documents individually specified on Cloud Storage.',
    }).exactOptional(),
    gcsPrefix: GoogleCloudDocumentaiV1beta3GcsPrefixSchema.meta({
      description: 'The set of documents that match the specified Cloud Storage `gcs_prefix`.',
    }).exactOptional(),
  })
  .meta({ description: 'The common config to specify a set of documents used as input.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema = z
  .object({
    humanReviewOperation: z
      .string()
      .meta({
        description:
          'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SKIPPED', 'VALIDATION_PASSED', 'IN_PROGRESS', 'ERROR'])
      .meta({ description: 'The state of human review on the processing request.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({ description: 'A message providing more details about the human review state.' })
      .exactOptional(),
  })
  .meta({ description: 'The status of human review on a processed document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3HumanReviewStatus' })

export type GoogleCloudDocumentaiV1beta3HumanReviewStatus = z.infer<
  typeof GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema = z
  .object({
    humanReviewOperation: z
      .string()
      .meta({
        description:
          'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
      })
      .exactOptional(),
    humanReviewStatus: GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.meta({
      description: 'The status of human review on the processed document.',
    }).exactOptional(),
    inputGcsSource: z
      .string()
      .meta({
        description:
          'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
      })
      .exactOptional(),
    outputGcsDestination: z
      .string()
      .meta({
        description:
          'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
      })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description: 'The status processing the document.',
    }).exactOptional(),
  })
  .meta({ description: 'The status of a each individual document in the batch process.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    individualProcessStatuses: z
      .array(GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema)
      .meta({ description: 'The list of response details of each document.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'WAITING',
        'RUNNING',
        'SUCCEEDED',
        'CANCELLING',
        'CANCELLED',
        'FAILED',
      ])
      .meta({ description: 'The state of the current batch processing.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for batch process method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadata' })

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema = z
  .object({
    pagesOverlap: z
      .int32()
      .meta({ description: 'The number of overlapping pages between consecutive shards.' })
      .exactOptional(),
    pagesPerShard: z
      .int32()
      .meta({ description: 'The number of pages per shard.' })
      .exactOptional(),
  })
  .meta({ description: 'The sharding config for the output document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema = z
  .object({
    fieldMask: z
      .string()
      .meta({
        description:
          'Specifies which fields to include in the output documents. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.',
      })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({ description: 'The Cloud Storage uri (a directory) of the output.' })
      .exactOptional(),
    shardingConfig:
      GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema.meta({
        description: 'Specifies the sharding config for the output document.',
      }).exactOptional(),
  })
  .meta({ description: 'The configuration used when outputting documents.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema = z
  .object({
    gcsOutputConfig: GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema.meta({
      description: 'Output config to write the results to Cloud Storage.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Config that controls the output of documents. All documents will be written as a JSON file.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfig' })

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema = z
  .object({
    gcsSource: z
      .string()
      .meta({ description: 'The Cloud Storage location as the source of the document.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Mimetype of the input. If the input is a raw document, the supported mimetypes are application/pdf, image/tiff, and image/gif. If the input is a [Document] proto, the type should be application/json.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The message for input config in batch process.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema = z
  .object({
    gcsDestination: z
      .string()
      .meta({ description: 'The output Cloud Storage directory to put the processed documents.' })
      .exactOptional(),
  })
  .meta({ description: 'The message for output config in batch process.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema = z
  .object({
    languageHints: z
      .array(z.string())
      .meta({
        description:
          'List of BCP-47 language codes to use for OCR. In most cases, not specifying it yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting hints is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Hints for OCR Engine' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfigHints' })

export type GoogleCloudDocumentaiV1beta3OcrConfigHints = z.infer<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigSchema = z
  .object({
    advancedOcrOptions: z
      .array(z.string())
      .meta({
        description:
          'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
      })
      .exactOptional(),
    enableImageQualityScores: z
      .boolean()
      .meta({
        description:
          'Enables intelligent document quality scores after OCR. Can help with diagnosing why OCR responses are of poor quality for a given input. Adds additional latency comparable to regular OCR to the process call.',
      })
      .exactOptional(),
    enableNativePdfParsing: z
      .boolean()
      .meta({
        description:
          'Enables special handling for PDFs with existing text information. Results in better text extraction quality in such PDF inputs.',
      })
      .exactOptional(),
    enableSymbol: z
      .boolean()
      .meta({ description: 'Includes symbol level OCR information if set to true.' })
      .exactOptional(),
    hints: GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema.meta({
      description: 'Hints for the OCR model.',
    }).exactOptional(),
  })
  .meta({ description: 'Config for Document OCR.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3OcrConfig' })

export type GoogleCloudDocumentaiV1beta3OcrConfig = z.infer<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessOptionsSchema = z
  .object({
    ocrConfig: GoogleCloudDocumentaiV1beta3OcrConfigSchema.meta({
      description:
        'Only applicable to "Document OCR Processor". Returns error if set on other processor types.',
    }).exactOptional(),
  })
  .meta({ description: 'Options for Process API' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessOptions' })

export type GoogleCloudDocumentaiV1beta3ProcessOptions = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessOptionsSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema = z
  .object({
    documentOutputConfig: GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema.meta({
      description: 'The overall output config for batch process.',
    }).exactOptional(),
    inputConfigs: z
      .array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema)
      .meta({ description: 'The input config for each single document in the batch process.' })
      .exactOptional(),
    inputDocuments: GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.meta({
      description: 'The input documents for batch process.',
    }).exactOptional(),
    outputConfig: GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema.meta({
      description: 'The overall output config for batch process.',
    }).exactOptional(),
    processOptions: GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.meta({
      description: 'Inference-time options for the process API',
    }).exactOptional(),
    skipHumanReview: z
      .boolean()
      .meta({
        description:
          'Whether Human Review feature should be skipped for this request. Default to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for batch process document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequest' })

export type GoogleCloudDocumentaiV1beta3BatchProcessRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema = z
  .object({})
  .meta({ description: 'Response message for batch process document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BatchProcessResponse' })

export type GoogleCloudDocumentaiV1beta3BatchProcessResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .float32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3NormalizedVertex' })

export type GoogleCloudDocumentaiV1beta3NormalizedVertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta3NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta3VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z
      .int32()
      .meta({ description: 'Y coordinate (starts from the top of the image).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3Vertex' })

export type GoogleCloudDocumentaiV1beta3Vertex = z.infer<
  typeof GoogleCloudDocumentaiV1beta3VertexSchema
>

export const GoogleCloudDocumentaiV1beta3BoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudDocumentaiV1beta3NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
    vertices: z
      .array(GoogleCloudDocumentaiV1beta3VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon for the detected image annotation.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3BoundingPoly' })

export type GoogleCloudDocumentaiV1beta3BoundingPoly = z.infer<
  typeof GoogleCloudDocumentaiV1beta3BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({ description: 'A related resource to this operation.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'CANCELLING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The state of the operation.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'A message providing more details about the current state of processing.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The common metadata for long running operations.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3CommonOperationMetadata' })

export type GoogleCloudDocumentaiV1beta3CommonOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for delete processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the deploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for disable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the disable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorRequest' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorResponse' })

export type GoogleCloudDocumentaiV1beta3DisableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema = z
  .object({
    addressValue: GoogleTypePostalAddressSchema.meta({
      description:
        'Postal address. See also: https://github.com/googleapis/googleapis/blob/master/google/type/postal_address.proto',
    }).exactOptional(),
    booleanValue: z
      .boolean()
      .meta({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      })
      .exactOptional(),
    dateValue: GoogleTypeDateSchema.meta({
      description:
        'Date value. Includes year, month, day. See also: https://github.com/googleapis/googleapis/blob/master/google/type/date.proto',
    }).exactOptional(),
    datetimeValue: GoogleTypeDateTimeSchema.meta({
      description:
        'DateTime value. Includes date, time, and timezone. See also: https://github.com/googleapis/googleapis/blob/master/google/type/datetime.proto',
    }).exactOptional(),
    floatValue: z.float32().meta({ description: 'Float value.' }).exactOptional(),
    integerValue: z.int32().meta({ description: 'Integer value.' }).exactOptional(),
    moneyValue: GoogleTypeMoneySchema.meta({
      description:
        'Money value. See also: https://github.com/googleapis/googleapis/blob/master/google/type/money.proto',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parsed and normalized entity value.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta3BoundingPolySchema.meta({
      description: 'Optional. Identifies the bounding polygon of a layout element on the page.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      })
      .exactOptional(),
    layoutId: z
      .string()
      .meta({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' })
      .exactOptional(),
    layoutType: z
      .enum([
        'LAYOUT_TYPE_UNSPECIFIED',
        'BLOCK',
        'PARAGRAPH',
        'LINE',
        'TOKEN',
        'VISUAL_ELEMENT',
        'TABLE',
        'FORM_FIELD',
      ])
      .meta({
        description: 'Optional. The type of the layout element that is being referenced if any.',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a weak reference to a page element within a document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef' })

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema = z
  .object({
    pageRefs: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema)
      .meta({ description: 'One or more references to visual page elements' })
      .exactOptional(),
  })
  .meta({
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchor' })

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema = z
  .object({
    id: z.int32().meta({ description: 'The id of the parent provenance.' }).exactOptional(),
    index: z
      .int32()
      .meta({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: "The index of the index into current revision's parent_ids list." })
      .exactOptional(),
  })
  .meta({
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenanceParent' })

export type GoogleCloudDocumentaiV1beta3DocumentProvenanceParent = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema = z
  .object({
    id: z
      .int32()
      .meta({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      })
      .exactOptional(),
    parents: z
      .array(GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema)
      .meta({ description: 'References to the original elements that are replaced.' })
      .exactOptional(),
    revision: z
      .int32()
      .meta({ description: 'The index of the revision that produced this element.' })
      .exactOptional(),
    type: z
      .enum([
        'OPERATION_TYPE_UNSPECIFIED',
        'ADD',
        'REMOVE',
        'UPDATE',
        'REPLACE',
        'EVAL_REQUESTED',
        'EVAL_APPROVED',
        'EVAL_SKIPPED',
      ])
      .meta({ description: 'The type of provenance operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenance' })

export type GoogleCloudDocumentaiV1beta3DocumentProvenance = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema = z
  .object({
    endIndex: z
      .string()
      .meta({ description: 'TextSegment half open end UTF-8 char index in the Document.text.' })
      .exactOptional(),
    startIndex: z
      .string()
      .meta({ description: 'TextSegment start UTF-8 char index in the Document.text.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment' })

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      })
      .exactOptional(),
    textSegments: z
      .array(GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema)
      .meta({ description: 'The text segments from the Document.text.' })
      .exactOptional(),
  })
  .meta({ description: 'Text reference indexing into the Document.text.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchor' })

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchor = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema
>

type GoogleCloudDocumentaiV1beta3DocumentEntityType = {
  confidence?: number
  id?: string
  mentionId?: string
  mentionText?: string
  normalizedValue?: z.infer<typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema>
  pageAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema>
  properties?: GoogleCloudDocumentaiV1beta3DocumentEntityType[]
  provenance?: z.infer<typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema>
  redacted?: boolean
  textAnchor?: z.infer<typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema>
  type?: string
}

export const GoogleCloudDocumentaiV1beta3DocumentEntitySchema: z.ZodType<GoogleCloudDocumentaiV1beta3DocumentEntityType> =
  z
    .object({
      confidence: z
        .float32()
        .meta({ description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Optional. Canonical id. This will be a unique value in the entity list for this document.',
        })
        .exactOptional(),
      mentionId: z
        .string()
        .meta({ description: 'Optional. Deprecated. Use `id` field instead.' })
        .exactOptional(),
      mentionText: z
        .string()
        .meta({ description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.' })
        .exactOptional(),
      normalizedValue: GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema.meta({
        description:
          'Optional. Normalized entity value. Absent if the extracted value could not be converted or the type (e.g. address) is not supported for certain parsers. This field is also only populated for certain supported document types.',
      }).exactOptional(),
      pageAnchor: GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema.meta({
        description:
          'Optional. Represents the provenance of this entity wrt. the location on the page where it was found.',
      }).exactOptional(),
      properties: z
        .array(z.lazy(() => GoogleCloudDocumentaiV1beta3DocumentEntitySchema))
        .meta({
          description:
            'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
        })
        .exactOptional(),
      provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
        description: 'Optional. The history of this annotation.',
      }).exactOptional(),
      redacted: z
        .boolean()
        .meta({
          description:
            'Optional. Whether the entity will be redacted for de-identification purposes.',
        })
        .exactOptional(),
      textAnchor: GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.meta({
        description:
          'Optional. Provenance of the entity. Text anchor indexing into the Document.text.',
      }).exactOptional(),
      type: z
        .string()
        .meta({ description: 'Required. Entity type from a schema e.g. `Address`.' })
        .exactOptional(),
    })
    .meta({
      description:
        'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
    })
    .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntity' })

export type GoogleCloudDocumentaiV1beta3DocumentEntity = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema = z
  .object({
    objectId: z.string().meta({ description: 'Object entity id.' }).exactOptional(),
    relation: z.string().meta({ description: 'Relationship description.' }).exactOptional(),
    subjectId: z.string().meta({ description: 'Subject entity id.' }).exactOptional(),
  })
  .meta({ description: 'Relationship between Entities.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityRelation' })

export type GoogleCloudDocumentaiV1beta3DocumentEntityRelation = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence of detected language. Range `[0, 1]`.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected language for a structural component.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema = z
  .object({
    boundingPoly: GoogleCloudDocumentaiV1beta3BoundingPolySchema.meta({
      description: 'The bounding polygon for the Layout.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      })
      .exactOptional(),
    orientation: z
      .enum(['ORIENTATION_UNSPECIFIED', 'PAGE_UP', 'PAGE_RIGHT', 'PAGE_DOWN', 'PAGE_LEFT'])
      .meta({ description: 'Detected orientation for the Layout.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
  })
  .meta({ description: 'Visual element describing a layout unit on a page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLayout' })

export type GoogleCloudDocumentaiV1beta3DocumentPageLayout = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Block.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageBlock' })

export type GoogleCloudDocumentaiV1beta3DocumentPageBlock = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema = z
  .object({
    barcode: GoogleCloudDocumentaiV1beta3BarcodeSchema.meta({
      description: 'Detailed barcode information of the DetectedBarcode.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for DetectedBarcode.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected barcode.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema = z
  .object({
    height: z.float32().meta({ description: 'Page height.' }).exactOptional(),
    unit: z.string().meta({ description: 'Dimension unit.' }).exactOptional(),
    width: z.float32().meta({ description: 'Page width.' }).exactOptional(),
  })
  .meta({ description: 'Dimension for the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDimension' })

export type GoogleCloudDocumentaiV1beta3DocumentPageDimension = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema = z
  .object({
    correctedKeyText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    correctedValueText: z
      .string()
      .meta({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      })
      .exactOptional(),
    fieldName: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description:
        'Layout for the FormField name. e.g. `Address`, `Email`, `Grand total`, `Phone number`, etc.',
    }).exactOptional(),
    fieldValue: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for the FormField value.',
    }).exactOptional(),
    nameDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for name together with confidence.' })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
    valueDetectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages for value together with confidence.' })
      .exactOptional(),
    valueType: z
      .string()
      .meta({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A form field detected on the page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageFormField' })

export type GoogleCloudDocumentaiV1beta3DocumentPageFormField = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageSchema = z
  .object({
    content: z.string().meta({ description: 'Raw byte content of the image.' }).exactOptional(),
    height: z.int32().meta({ description: 'Height of the image in pixels.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'Encoding mime type for the image.' }).exactOptional(),
    width: z.int32().meta({ description: 'Width of the image in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Rendered image contents for this page.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImage' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImage = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Defects' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema = z
  .object({
    detectedDefects: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema)
      .meta({ description: 'A list of detected defects.' })
      .exactOptional(),
    qualityScore: z
      .float32()
      .meta({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Quality Scores for the page image' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores' })

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLineSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Line.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLine' })

export type GoogleCloudDocumentaiV1beta3DocumentPageLine = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Paragraph.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A collection of lines that a human would perceive as a paragraph.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageParagraph' })

export type GoogleCloudDocumentaiV1beta3DocumentPageParagraph = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Symbol.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected symbol.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageSymbol' })

export type GoogleCloudDocumentaiV1beta3DocumentPageSymbol = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema = z
  .object({
    colSpan: z.int32().meta({ description: 'How many columns this cell spans.' }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for TableCell.',
    }).exactOptional(),
    rowSpan: z.int32().meta({ description: 'How many rows this cell spans.' }).exactOptional(),
  })
  .meta({ description: 'A cell representation inside the table.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema = z
  .object({
    cells: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema)
      .meta({ description: 'Cells that make up this row.' })
      .exactOptional(),
  })
  .meta({ description: 'A row of table cells.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableSchema = z
  .object({
    bodyRows: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema)
      .meta({ description: 'Body rows of the table.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    headerRows: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema)
      .meta({ description: 'Header rows of the table.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Table.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this table.',
    }).exactOptional(),
  })
  .meta({ description: 'A table representation similar to HTML table structure.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTable' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTable = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'SPACE', 'WIDE_SPACE', 'HYPHEN'])
      .meta({ description: 'Detected break type.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected break at the end of a Token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak' })

export type GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema = z
  .object({
    detectedBreak: GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema.meta({
      description: 'Detected break at the end of a Token.',
    }).exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for Token.',
    }).exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this annotation.',
    }).exactOptional(),
  })
  .meta({ description: 'A detected token.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageToken' })

export type GoogleCloudDocumentaiV1beta3DocumentPageToken = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema = z
  .object({
    cols: z.int32().meta({ description: 'Number of columns in the matrix.' }).exactOptional(),
    data: z.string().meta({ description: 'The matrix data.' }).exactOptional(),
    rows: z.int32().meta({ description: 'Number of rows in the matrix.' }).exactOptional(),
    type: z
      .int32()
      .meta({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageMatrix' })

export type GoogleCloudDocumentaiV1beta3DocumentPageMatrix = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema = z
  .object({
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for VisualElement.',
    }).exactOptional(),
    type: z.string().meta({ description: 'Type of the VisualElement.' }).exactOptional(),
  })
  .meta({
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPageVisualElement' })

export type GoogleCloudDocumentaiV1beta3DocumentPageVisualElement = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSchema = z
  .object({
    blocks: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema)
      .meta({
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      })
      .exactOptional(),
    detectedBarcodes: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema)
      .meta({ description: 'A list of detected barcodes.' })
      .exactOptional(),
    detectedLanguages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema)
      .meta({ description: 'A list of detected languages together with confidence.' })
      .exactOptional(),
    dimension: GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema.meta({
      description: 'Physical dimension of the page.',
    }).exactOptional(),
    formFields: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema)
      .meta({ description: 'A list of visually detected form fields on the page.' })
      .exactOptional(),
    image: GoogleCloudDocumentaiV1beta3DocumentPageImageSchema.meta({
      description:
        'Rendered image for this page. This image is preprocessed to remove any skew, rotation, and distortions such that the annotation bounding boxes can be upright and axis-aligned.',
    }).exactOptional(),
    imageQualityScores: GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema.meta({
      description: 'Image Quality Scores.',
    }).exactOptional(),
    layout: GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema.meta({
      description: 'Layout for the page.',
    }).exactOptional(),
    lines: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageLineSchema)
      .meta({
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      })
      .exactOptional(),
    pageNumber: z
      .int32()
      .meta({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      })
      .exactOptional(),
    paragraphs: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema)
      .meta({
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      })
      .exactOptional(),
    provenance: GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema.meta({
      description: 'The history of this page.',
    }).exactOptional(),
    symbols: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema)
      .meta({ description: 'A list of visually detected symbols on the page.' })
      .exactOptional(),
    tables: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageTableSchema)
      .meta({ description: 'A list of visually detected tables on the page.' })
      .exactOptional(),
    tokens: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema)
      .meta({ description: 'A list of visually detected tokens on the page.' })
      .exactOptional(),
    transforms: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema)
      .meta({
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      })
      .exactOptional(),
    visualElements: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema)
      .meta({
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A page in a Document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentPage' })

export type GoogleCloudDocumentaiV1beta3DocumentPage = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema = z
  .object({
    state: z
      .string()
      .meta({ description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Human Review information of the document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview' })

export type GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionSchema = z
  .object({
    agent: z
      .string()
      .meta({
        description: 'If the change was made by a person specify the name or id of that person.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      })
      .exactOptional(),
    humanReview: GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema.meta({
      description: 'Human Review information of this revision.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      })
      .exactOptional(),
    parent: z
      .array(z.int32())
      .meta({
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      })
      .exactOptional(),
    parentIds: z
      .array(z.string())
      .meta({
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      })
      .exactOptional(),
    processor: z
      .string()
      .meta({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains past or forward revisions of this document.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentRevision' })

export type GoogleCloudDocumentaiV1beta3DocumentRevision = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema = z
  .object({
    shardCount: z.string().meta({ description: 'Total number of shards.' }).exactOptional(),
    shardIndex: z
      .string()
      .meta({ description: 'The 0-based index of this shard.' })
      .exactOptional(),
    textOffset: z
      .string()
      .meta({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentShardInfo' })

export type GoogleCloudDocumentaiV1beta3DocumentShardInfo = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema = z
  .object({
    changedText: z
      .string()
      .meta({ description: 'The text that replaces the text identified in the `text_anchor`.' })
      .exactOptional(),
    provenance: z
      .array(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema)
      .meta({ description: 'The history of this annotation.' })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.meta({
      description:
        'Provenance of the correction. Text anchor indexing into the Document.text. There can only be a single `TextAnchor.text_segments` element. If the start and end index of the text segment are the same, the text change is inserted before that index.',
    }).exactOptional(),
  })
  .meta({ description: 'This message is used for text changes aka. OCR corrections.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentTextChange' })

export type GoogleCloudDocumentaiV1beta3DocumentTextChange = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema = z
  .object({
    size: z.float32().meta({ description: 'Font size for the text.' }).exactOptional(),
    unit: z
      .string()
      .meta({ description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).' })
      .exactOptional(),
  })
  .meta({ description: 'Font size with unit.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyleFontSize' })

export type GoogleCloudDocumentaiV1beta3DocumentStyleFontSize = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleSchema = z
  .object({
    backgroundColor: GoogleTypeColorSchema.meta({
      description: 'Text background color.',
    }).exactOptional(),
    color: GoogleTypeColorSchema.meta({ description: 'Text color.' }).exactOptional(),
    fontFamily: z
      .string()
      .meta({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      })
      .exactOptional(),
    fontSize: GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema.meta({
      description: 'Font size.',
    }).exactOptional(),
    fontWeight: z
      .string()
      .meta({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      })
      .exactOptional(),
    textAnchor: GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema.meta({
      description: 'Text anchor indexing into the Document.text.',
    }).exactOptional(),
    textDecoration: z
      .string()
      .meta({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      })
      .exactOptional(),
    textStyle: z
      .string()
      .meta({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentStyle' })

export type GoogleCloudDocumentaiV1beta3DocumentStyle = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      })
      .exactOptional(),
    entities: z
      .array(GoogleCloudDocumentaiV1beta3DocumentEntitySchema)
      .meta({
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      })
      .exactOptional(),
    entityRelations: z
      .array(GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema)
      .meta({ description: 'Placeholder. Relationship among Document.entities.' })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'Any error that occurred while processing this document.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      })
      .exactOptional(),
    pages: z
      .array(GoogleCloudDocumentaiV1beta3DocumentPageSchema)
      .meta({ description: 'Visual page layout for the Document.' })
      .exactOptional(),
    revisions: z
      .array(GoogleCloudDocumentaiV1beta3DocumentRevisionSchema)
      .meta({ description: 'Placeholder. Revision history of this document.' })
      .exactOptional(),
    shardInfo: GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema.meta({
      description:
        'Information about the sharding if this document is sharded part of a larger document. If the document is not sharded, this message is not specified.',
    }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Optional. UTF-8 encoded text in reading order from the document.' })
      .exactOptional(),
    textChanges: z
      .array(GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema)
      .meta({
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      })
      .exactOptional(),
    textStyles: z
      .array(GoogleCloudDocumentaiV1beta3DocumentStyleSchema)
      .meta({ description: 'Styles for the Document.text.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3Document' })

export type GoogleCloudDocumentaiV1beta3Document = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'The individual values that this enum values type can include.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the a list of enum values.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the property. Follows the same guidelines as the EntityType name.',
      })
      .exactOptional(),
    occurrenceType: z
      .enum([
        'OCCURRENCE_TYPE_UNSPECIFIED',
        'OPTIONAL_ONCE',
        'OPTIONAL_MULTIPLE',
        'REQUIRED_ONCE',
        'REQUIRED_MULTIPLE',
      ])
      .meta({
        description:
          'Occurrence type limits the number of instances an entity type appears in the document.',
      })
      .exactOptional(),
    valueType: z
      .string()
      .meta({
        description:
          'A reference to the value type of the property. This type is subject to the same conventions as the `Entity.base_types` field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines properties that can be part of the entity type.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema = z
  .object({
    baseTypes: z
      .array(z.string())
      .meta({
        description:
          'The entity type that this type is derived from. For now, one and only one should be set.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User defined name for the type.' })
      .exactOptional(),
    enumValues: GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema.meta({
      description:
        'If specified, lists all the possible values for this entity. This should not be more than a handful of values. If the number of values is >10 or could change frequently use the `EntityType.value_ontology` field and specify a list of all possible values in a value ontology file.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Name of the type. It must be unique within the schema file and cannot be a 'Common Type'. Besides that we use the following naming conventions: - *use `snake_casing`* - name matching is case-sensitive - Maximum 64 characters. - Must start with a letter. - Allowed characters: ASCII letters `[a-z0-9_-]`. (For backward compatibility internal infrastructure and tooling can handle any ascii character) - The `/` is sometimes used to denote a property of a type. For example `line_item/amount`. This convention is deprecated, but will still be honored for backward compatibility.",
      })
      .exactOptional(),
    properties: z
      .array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema)
      .meta({ description: 'Description the nested structure, or composition of an entity.' })
      .exactOptional(),
  })
  .meta({
    description:
      'EntityType is the wrapper of a label of the corresponding model with detailed attributes and limitations for entity-based processors. Multiple types can also compose a dependency tree to represent nested types.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema = z
  .object({
    documentAllowMultipleLabels: z
      .boolean()
      .meta({
        description:
          'If true, on a given page, there can be multiple `document` annotations covering it.',
      })
      .exactOptional(),
    documentSplitter: z
      .boolean()
      .meta({
        description:
          'If true, a `document` entity type can be applied to subdocument ( splitting). Otherwise, it can only be applied to the entire document (classification).',
      })
      .exactOptional(),
    prefixedNamingOnProperties: z
      .boolean()
      .meta({ description: 'If set, all the nested entities must be prefixed with the parents.' })
      .exactOptional(),
    skipNamingValidation: z
      .boolean()
      .meta({
        description:
          'If set, we will skip the naming format validation in the schema. So the string values in `DocumentSchema.EntityType.name` and `DocumentSchema.EntityType.Property.name` will not be checked.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for global schema behavior.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata' })

export type GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the schema.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Display name to show to users.' }).exactOptional(),
    entityTypes: z
      .array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema)
      .meta({ description: 'Entity types of the schema.' })
      .exactOptional(),
    metadata: GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema.meta({
      description: 'Metadata of the schema.',
    }).exactOptional(),
  })
  .meta({ description: 'The schema defines the output of the processed document by a processor.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3DocumentSchema' })

export type GoogleCloudDocumentaiV1beta3DocumentSchema = z.infer<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for enable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorMetadata' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the enable processor method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorRequest' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema = z
  .object({})
  .meta({
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorResponse' })

export type GoogleCloudDocumentaiV1beta3EnableProcessorResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema = z
  .object({
    evaluationDocuments: GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.meta({
      description:
        "Optional. The documents used in the evaluation. If unspecified, use the processor's dataset as evaluation input.",
    }).exactOptional(),
  })
  .meta({ description: 'Evaluates the given ProcessorVersion against the supplied documents.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema = z
  .object({
    evaluation: z
      .string()
      .meta({ description: 'The resource name of the created evaluation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the EvaluateProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema = z
  .object({
    f1Score: z.float32().meta({ description: 'The calculated f1 score.' }).exactOptional(),
    falseNegativesCount: z
      .int32()
      .meta({ description: 'The amount of false negatives.' })
      .exactOptional(),
    falsePositivesCount: z
      .int32()
      .meta({ description: 'The amount of false positives.' })
      .exactOptional(),
    groundTruthDocumentCount: z
      .int32()
      .meta({ description: 'The amount of documents with a ground truth occurrence.' })
      .exactOptional(),
    groundTruthOccurrencesCount: z
      .int32()
      .meta({ description: 'The amount of occurrences in ground truth documents.' })
      .exactOptional(),
    precision: z.float32().meta({ description: 'The calculated precision.' }).exactOptional(),
    predictedDocumentCount: z
      .int32()
      .meta({ description: 'The amount of documents with a predicted occurrence.' })
      .exactOptional(),
    predictedOccurrencesCount: z
      .int32()
      .meta({ description: 'The amount of occurrences in predicted documents.' })
      .exactOptional(),
    recall: z.float32().meta({ description: 'The calculated recall.' }).exactOptional(),
    totalDocumentsCount: z
      .int32()
      .meta({ description: 'The amount of documents that had an occurrence of this label.' })
      .exactOptional(),
    truePositivesCount: z
      .int32()
      .meta({ description: 'The amount of true positives.' })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation metrics, either in aggregate or about a specific entity.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationMetrics = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema = z
  .object({
    confidenceLevel: z.float32().meta({ description: 'The confidence level.' }).exactOptional(),
    metrics: GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.meta({
      description: 'The metrics at the specific confidence level.',
    }).exactOptional(),
  })
  .meta({ description: 'Evaluations metrics, at a specific confidence level.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema = z
  .object({
    auprc: z
      .float32()
      .meta({
        description:
          'The calculated area under the precision recall curve (AUPRC), computed by integrating over all confidence thresholds.',
      })
      .exactOptional(),
    auprcExact: z
      .float32()
      .meta({
        description:
          'The AUPRC for metrics with fuzzy matching disabled, i.e., exact matching only.',
      })
      .exactOptional(),
    confidenceLevelMetrics: z
      .array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema)
      .meta({ description: 'Metrics across confidence levels with fuzzy matching enabled.' })
      .exactOptional(),
    confidenceLevelMetricsExact: z
      .array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema)
      .meta({ description: 'Metrics across confidence levels with only exact matching.' })
      .exactOptional(),
    estimatedCalibrationError: z
      .float32()
      .meta({
        description:
          'The Estimated Calibration Error (ECE) of the confidence of the predicted entities.',
      })
      .exactOptional(),
    estimatedCalibrationErrorExact: z
      .float32()
      .meta({
        description:
          'The ECE for the predicted entities with fuzzy matching disabled, i.e., exact matching only.',
      })
      .exactOptional(),
    metricsType: z
      .enum(['METRICS_TYPE_UNSPECIFIED', 'AGGREGATE'])
      .meta({ description: 'The metrics type for the label.' })
      .exactOptional(),
  })
  .meta({ description: 'Metrics across multiple confidence levels.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics' })

export type GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationCountersSchema = z
  .object({
    evaluatedDocumentsCount: z
      .int32()
      .meta({ description: 'How many documents were used in the evaluation.' })
      .exactOptional(),
    failedDocumentsCount: z
      .int32()
      .meta({
        description:
          'How many documents were not included in the evaluation as Document AI failed to process them.',
      })
      .exactOptional(),
    inputDocumentsCount: z
      .int32()
      .meta({ description: 'How many documents were sent for evaluation.' })
      .exactOptional(),
    invalidDocumentsCount: z
      .int32()
      .meta({
        description:
          "How many documents were not included in the evaluation as they didn't pass validation.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation counters for the documents that were used.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationCounters' })

export type GoogleCloudDocumentaiV1beta3EvaluationCounters = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationCountersSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationSchema = z
  .object({
    allEntitiesMetrics: GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema.meta({
      description: 'Metrics for all the entities in aggregate.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time that the evaluation was created.' })
      .exactOptional(),
    documentCounters: GoogleCloudDocumentaiV1beta3EvaluationCountersSchema.meta({
      description: 'Counters for the documents used in the evaluation.',
    }).exactOptional(),
    entityMetrics: z
      .record(z.string(), GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema)
      .meta({ description: 'Metrics across confidence levels, for different entities.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({ description: 'The KMS key name used for encryption.' })
      .exactOptional(),
    kmsKeyVersionName: z
      .string()
      .meta({ description: 'The KMS key version with which data is encrypted.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the evaluation. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}/evaluations/{evaluation}`',
      })
      .exactOptional(),
  })
  .meta({ description: "An evaluation of a ProcessorVersion's performance." })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3Evaluation' })

export type GoogleCloudDocumentaiV1beta3Evaluation = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema = z
  .object({
    aggregateMetrics: GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.meta({
      description: 'An aggregate of the statistics for the evaluation with fuzzy matching on.',
    }).exactOptional(),
    aggregateMetricsExact: GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema.meta({
      description: 'An aggregate of the statistics for the evaluation with fuzzy matching off.',
    }).exactOptional(),
    evaluation: z
      .string()
      .meta({ description: 'The resource name of the evaluation.' })
      .exactOptional(),
    operation: z
      .string()
      .meta({ description: 'The resource name of the Long Running Operation for the evaluation.' })
      .exactOptional(),
  })
  .meta({
    description: 'Gives a short summary of an evaluation, and links to the evaluation itself.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3EvaluationReference' })

export type GoogleCloudDocumentaiV1beta3EvaluationReference = z.infer<
  typeof GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema = z
  .object({
    locationId: z
      .string()
      .meta({ description: 'The location id, currently must be one of [us, eu].' })
      .exactOptional(),
  })
  .meta({ description: 'The location information about where the processor is available.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo' })

export type GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeSchema = z
  .object({
    allowCreation: z
      .boolean()
      .meta({
        description:
          'Whether the processor type allows creation. If true, users can create a processor of this processor type. Otherwise, users need to request access.',
      })
      .exactOptional(),
    availableLocations: z
      .array(GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema)
      .meta({ description: 'The locations in which this processor is available.' })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'The processor category, used by UI to group processor types.' })
      .exactOptional(),
    launchStage: z
      .enum([
        'LAUNCH_STAGE_UNSPECIFIED',
        'UNIMPLEMENTED',
        'PRELAUNCH',
        'EARLY_ACCESS',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
      ])
      .meta({ description: 'Launch stage of the processor type' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the processor type. Format: `projects/{project}/processorTypes/{processor_type}`',
      })
      .exactOptional(),
    sampleDocumentUris: z
      .array(z.string())
      .meta({ description: 'A set of Cloud Storage URIs of sample documents for this processor.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A processor type is responsible for performing a certain document understanding task on a certain type of document.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorType' })

export type GoogleCloudDocumentaiV1beta3ProcessorType = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeSchema
>

export const GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema = z
  .object({
    processorTypes: z
      .array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
      .meta({ description: 'The list of processor types.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for fetch processor types.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse' })

export type GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata for the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for the ImportProcessorVersion method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema = z
  .object({
    processorVersionSource: z
      .string()
      .meta({ description: 'The source processor version to import from.' })
      .exactOptional(),
  })
  .meta({
    description:
      "The request message for the ImportProcessorVersion method. This method requires source processor version and destination processor are in the same location. This method requires Document AI Service Agent of the destination project in the source project's IAM with [Document AI Editor role](https://cloud.google.com/document-ai/docs/access-control/iam-roles). The destination project is specified as part of the `parent` field. The source project is specified as part of `source` field. The Service Agent for Document AI can be found in https://cloud.google.com/iam/docs/service-agents.",
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema = z
  .object({
    processorVersion: z
      .string()
      .meta({ description: 'The destination processor version name.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ImportProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema = z
  .object({
    evaluations: z
      .array(GoogleCloudDocumentaiV1beta3EvaluationSchema)
      .meta({ description: 'The evaluations requested.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response from ListEvaluations.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ListEvaluationsResponse' })

export type GoogleCloudDocumentaiV1beta3ListEvaluationsResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Points to the next page, otherwise empty.' })
      .exactOptional(),
    processorTypes: z
      .array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema)
      .meta({ description: 'The processor types.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for list processor types.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema = z
  .object({
    deprecationTime: z
      .string()
      .meta({ description: 'The time at which this processor version will be deprecated.' })
      .exactOptional(),
    replacementProcessorVersion: z
      .string()
      .meta({ description: 'If set, the processor version that will be used as a replacement.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the upcoming deprecation of this processor version.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo' })

export type GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time the processor version was created.' })
      .exactOptional(),
    deprecationInfo: GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema.meta({
      description: 'If set, information about the eventual deprecation of this version.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the processor version.' })
      .exactOptional(),
    documentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.meta({
      description: 'The schema of the processor version. Describes the output.',
    }).exactOptional(),
    googleManaged: z
      .boolean()
      .meta({ description: 'Denotes that this ProcessorVersion is managed by google.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({ description: 'The KMS key name used for encryption.' })
      .exactOptional(),
    kmsKeyVersionName: z
      .string()
      .meta({ description: 'The KMS key version with which data is encrypted.' })
      .exactOptional(),
    latestEvaluation: GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema.meta({
      description: 'The most recently invoked evaluation for the processor version.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the processor version. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}`',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'DEPLOYED',
        'DEPLOYING',
        'UNDEPLOYED',
        'UNDEPLOYING',
        'CREATING',
        'DELETING',
        'FAILED',
        'IMPORTING',
      ])
      .meta({ description: 'The state of the processor version.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A processor version is an implementation of a processor. Each processor can have multiple versions, pre-trained by Google internally or up-trained by the customer. At a time, a processor can only have one default version version. So the processor's behavior (when processing documents) is defined by a default version",
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersion' })

export type GoogleCloudDocumentaiV1beta3ProcessorVersion = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Points to the next processor, otherwise empty.' })
      .exactOptional(),
    processorVersions: z
      .array(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema)
      .meta({ description: 'The list of processors.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for list processors.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time the processor was created.' })
      .exactOptional(),
    defaultProcessorVersion: z
      .string()
      .meta({ description: 'The default processor version.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the processor.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
        readOnly: true,
      })
      .exactOptional(),
    processEndpoint: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The http endpoint that can be called to invoke processing.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'ENABLED',
        'DISABLED',
        'ENABLING',
        'DISABLING',
        'CREATING',
        'FAILED',
        'DELETING',
      ])
      .meta({ description: 'Output only. The state of the processor.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The first-class citizen for Document AI. Each processor defines how to extract structural information from a document.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3Processor' })

export type GoogleCloudDocumentaiV1beta3Processor = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessorSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Points to the next processor, otherwise empty.' })
      .exactOptional(),
    processors: z
      .array(GoogleCloudDocumentaiV1beta3ProcessorSchema)
      .meta({ description: 'The list of processors.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for list processors.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ListProcessorsResponse' })

export type GoogleCloudDocumentaiV1beta3ListProcessorsResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3RawDocumentSchema = z
  .object({
    content: z.string().meta({ description: 'Inline document content.' }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description: 'An IANA MIME type (RFC6838) indicating the nature and format of the content.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload message of raw document content (bytes).' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3RawDocument' })

export type GoogleCloudDocumentaiV1beta3RawDocument = z.infer<
  typeof GoogleCloudDocumentaiV1beta3RawDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessRequestSchema = z
  .object({
    document: GoogleCloudDocumentaiV1beta3DocumentSchema.meta({
      description: 'The document payload, the [content] and [mime_type] fields must be set.',
    }).exactOptional(),
    fieldMask: z
      .string()
      .meta({
        description:
          "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
      })
      .exactOptional(),
    inlineDocument: GoogleCloudDocumentaiV1beta3DocumentSchema.meta({
      description: 'An inline document proto.',
    }).exactOptional(),
    processOptions: GoogleCloudDocumentaiV1beta3ProcessOptionsSchema.meta({
      description: 'Inference-time options for the process API',
    }).exactOptional(),
    rawDocument: GoogleCloudDocumentaiV1beta3RawDocumentSchema.meta({
      description: 'A raw document content (bytes).',
    }).exactOptional(),
    skipHumanReview: z
      .boolean()
      .meta({
        description:
          'Whether Human Review feature should be skipped for this request. Default to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the process document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessRequest' })

export type GoogleCloudDocumentaiV1beta3ProcessRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessResponseSchema = z
  .object({
    document: GoogleCloudDocumentaiV1beta3DocumentSchema.meta({
      description: "The document payload, will populate fields based on the processor's behavior.",
    }).exactOptional(),
    humanReviewOperation: z
      .string()
      .meta({
        description:
          'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
      })
      .exactOptional(),
    humanReviewStatus: GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema.meta({
      description: 'The status of human review on the processed document.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for the process document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ProcessResponse' })

export type GoogleCloudDocumentaiV1beta3ProcessResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The creation time of the operation.' })
      .exactOptional(),
    questionId: z.string().meta({ description: 'The Crowd Compute question ID.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'CANCELLING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'Used only when Operation.done is false.' })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last update time of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The long running operation metadata for review document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema = z
  .object({
    document: GoogleCloudDocumentaiV1beta3DocumentSchema.meta({
      description: 'The document that needs human review.',
    }).exactOptional(),
    documentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.meta({
      description: 'The document schema of the human review task.',
    }).exactOptional(),
    enableSchemaValidation: z
      .boolean()
      .meta({
        description: 'Whether the validation should be performed on the ad-hoc review request.',
      })
      .exactOptional(),
    inlineDocument: GoogleCloudDocumentaiV1beta3DocumentSchema.meta({
      description: 'An inline document proto.',
    }).exactOptional(),
    priority: z
      .enum(['DEFAULT', 'URGENT'])
      .meta({ description: 'The priority of the human review task.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for review document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentRequest' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema = z
  .object({
    gcsDestination: z
      .string()
      .meta({
        description:
          'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
      })
      .exactOptional(),
    rejectionReason: z
      .string()
      .meta({ description: 'The reason why the review is rejected by reviewer.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'REJECTED', 'SUCCEEDED'])
      .meta({ description: 'The state of the review operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for review document method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentResponse' })

export type GoogleCloudDocumentaiV1beta3ReviewDocumentResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for set default processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema = z
  .object({
    defaultProcessorVersion: z
      .string()
      .meta({
        description:
          'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the set default processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for set default processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema = z
  .object({
    datasetErrorCount: z
      .int32()
      .meta({ description: 'The total number of dataset errors.' })
      .exactOptional(),
    datasetErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
      })
      .exactOptional(),
    documentErrorCount: z
      .int32()
      .meta({ description: 'The total number of document errors.' })
      .exactOptional(),
    documentErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The dataset validation information. This includes any and all errors with documents and the dataset.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation = z.infer<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
    testDatasetValidation:
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The test dataset validation information.',
      }).exactOptional(),
    trainingDatasetValidation:
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema.meta({
        description: 'The training dataset validation information.',
      }).exactOptional(),
  })
  .meta({ description: 'The metadata that represents a processor version being created.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema = z
  .object({
    testDocuments: GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.meta({
      description: 'The documents used for testing the trained version.',
    }).exactOptional(),
    trainingDocuments: GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema.meta({
      description: 'The documents used for training the new version.',
    }).exactOptional(),
  })
  .meta({ description: 'The input data used to train a new `ProcessorVersion`.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData = z.infer<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema = z
  .object({
    baseProcessorVersion: z
      .string()
      .meta({
        description:
          'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
      })
      .exactOptional(),
    documentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema.meta({
      description: 'Optional. The schema the processor version will be trained with.',
    }).exactOptional(),
    inputData: GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema.meta({
      description: 'Optional. The input data used to train the `ProcessorVersion`.',
    }).exactOptional(),
    processorVersion: GoogleCloudDocumentaiV1beta3ProcessorVersionSchema.meta({
      description: 'Required. The processor version to be created.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for the create processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema = z
  .object({
    processorVersion: z
      .string()
      .meta({ description: 'The resource name of the processor version produced by training.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for the TrainProcessorVersion method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema = z
  .object({
    commonMetadata: GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema.meta({
      description: 'The basic metadata of the long running operation.',
    }).exactOptional(),
  })
  .meta({
    description: 'The long running operation metadata for the undeploy processor version method.',
  })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata = z.infer<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the undeploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest = z.infer<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for the undeploy processor version method.' })
  .meta({ ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse' })

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse = z.infer<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudLocationLocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })
  .meta({ ref: 'GoogleCloudLocationLocation' })

export type GoogleCloudLocationLocation = z.infer<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = z
  .object({
    locations: z
      .array(GoogleCloudLocationLocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })
  .meta({ ref: 'GoogleCloudLocationListLocationsResponse' })

export type GoogleCloudLocationListLocationsResponse = z.infer<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .meta({ ref: 'GoogleLongrunningOperation' })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })
  .meta({ ref: 'GoogleLongrunningListOperationsResponse' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'GoogleProtobufEmpty' })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
