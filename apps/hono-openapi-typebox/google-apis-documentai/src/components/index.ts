import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    resource: Type.Optional(Type.String({ description: 'A related resource to this operation.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the operation.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the current state of processing.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata',
    description: 'The common metadata for long running operations.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3CommonOperationMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema =
  Type.Object(
    {
      gcsUri: Type.Optional(
        Type.String({
          description:
            'The gcs_uri of the auto-labeling document, which uniquely identifies a dataset document.',
        }),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus',
      description: 'The status of individual documents in the auto-labeling process.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatus =
  Static<
    typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    individualAutoLabelStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataIndividualAutoLabelStatusSchema,
        { description: 'The list of individual auto-labeling statuses of the dataset documents.' },
      ),
    ),
    totalDocumentCount: Type.Optional(
      Type.Integer({ description: 'Total number of the auto-labeling documents.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata',
    description: 'Metadata of the auto-labeling documents operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse',
    description: 'The response proto of AutoLabelDocuments method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3AutoLabelDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema = Type.Object(
  {
    cwDocId: Type.Optional(
      Type.String({ description: 'Id of the document (indexed) managed by Content Warehouse.' }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description: 'Required. The Cloud Storage uri where the actual document is stored.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId',
    description:
      'Identifies a document uniquely within the scope of a dataset in the Cloud Storage option.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentId = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3RevisionRefSchema = Type.Object(
  {
    latestProcessorVersion: Type.Optional(
      Type.String({
        description:
          'Reads the revision generated by the processor version. The format takes the full resource name of processor version. `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`',
      }),
    ),
    revisionCase: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVISION_CASE_UNSPECIFIED'),
          Type.Literal('LATEST_HUMAN_REVIEW'),
          Type.Literal('LATEST_TIMESTAMP'),
          Type.Literal('BASE_OCR_REVISION'),
        ],
        { description: 'Reads the revision by the predefined case.' },
      ),
    ),
    revisionId: Type.Optional(Type.String({ description: 'Reads the revision given by the id.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3RevisionRef',
    description: 'The revision reference specifies which revision on the document to read.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3RevisionRef = Static<
  typeof GoogleCloudDocumentaiUiv1beta3RevisionRefSchema
>

export const GoogleCloudDocumentaiUiv1beta3DocumentIdSchema = Type.Object(
  {
    gcsManagedDocId: Type.Optional(
      GoogleCloudDocumentaiUiv1beta3DocumentIdGCSManagedDocumentIdSchema,
    ),
    revisionRef: Type.Optional(GoogleCloudDocumentaiUiv1beta3RevisionRefSchema),
  },
  { ref: 'GoogleCloudDocumentaiUiv1beta3DocumentId', description: 'Document Identifier.' },
)

export type GoogleCloudDocumentaiUiv1beta3DocumentId = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DocumentIdSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema =
  Type.Object(
    {
      documentId: Type.Optional(GoogleCloudDocumentaiUiv1beta3DocumentIdSchema),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus',
      description: 'The status of each individual document in the batch delete process.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatus =
  Static<
    typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    errorDocumentCount: Type.Optional(
      Type.Integer({
        description: 'Total number of documents that failed to be deleted in storage.',
      }),
    ),
    individualBatchDeleteStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataIndividualBatchDeleteStatusSchema,
        { description: 'The list of response details of each document.' },
      ),
    ),
    totalDocumentCount: Type.Optional(
      Type.Integer({ description: 'Total number of documents deleting from dataset.' }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata' },
)

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse',
    description: 'Response of the delete documents operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3BatchDeleteDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema =
  Type.Object(
    {
      documentId: Type.Optional(GoogleCloudDocumentaiUiv1beta3DocumentIdSchema),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus',
      description: 'The status of each individual document in the batch move process.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatus =
  Static<
    typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    destDatasetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATASET_SPLIT_TYPE_UNSPECIFIED'),
          Type.Literal('DATASET_SPLIT_TRAIN'),
          Type.Literal('DATASET_SPLIT_TEST'),
          Type.Literal('DATASET_SPLIT_UNASSIGNED'),
        ],
        { description: 'The destination dataset split type.' },
      ),
    ),
    destSplitType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATASET_SPLIT_TYPE_UNSPECIFIED'),
          Type.Literal('DATASET_SPLIT_TRAIN'),
          Type.Literal('DATASET_SPLIT_TEST'),
          Type.Literal('DATASET_SPLIT_UNASSIGNED'),
        ],
        { description: 'The destination dataset split type.' },
      ),
    ),
    individualBatchMoveStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataIndividualBatchMoveStatusSchema,
        { description: 'The list of response details of each document.' },
      ),
    ),
  },
  { ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata' },
)

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse',
    description: 'Response of the batch move documents operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3BatchMoveDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata',
    description: 'The long running operation metadata for CreateLabelerPool.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3CreateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata',
    description: 'The long running operation metadata for DeleteLabelerPool.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata',
    description: 'The long running operation metadata for delete processor method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata',
    description: 'The long running operation metadata for delete processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata',
    description: 'The long running operation metadata for deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse',
    description: 'Response message for the deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata',
    description: 'The long running operation metadata for disable processor method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse',
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3DisableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata',
    description: 'The long running operation metadata for enable processor method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse',
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3EnableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema = Type.Object(
  {
    evaluation: Type.Optional(
      Type.String({ description: 'The resource name of the created evaluation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema =
  Type.Object(
    {
      documentId: Type.Optional(GoogleCloudDocumentaiUiv1beta3DocumentIdSchema),
      outputGcsDestination: Type.Optional(
        Type.String({
          description:
            'The output_gcs_destination of the exported document if it was successful, otherwise empty.',
        }),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus',
      description: 'The status of each individual document in the export process.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatus = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema =
  Type.Object(
    {
      splitType: Type.Optional(
        Type.Union(
          [
            Type.Literal('DATASET_SPLIT_TYPE_UNSPECIFIED'),
            Type.Literal('DATASET_SPLIT_TRAIN'),
            Type.Literal('DATASET_SPLIT_TEST'),
            Type.Literal('DATASET_SPLIT_UNASSIGNED'),
          ],
          { description: 'The dataset split type.' },
        ),
      ),
      totalDocumentCount: Type.Optional(
        Type.Integer({
          description:
            'Total number of documents with the given dataset split type to be exported.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat',
      description: 'The statistic representing a dataset split type for this export.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStat = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    individualExportStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataIndividualExportStatusSchema,
        { description: 'The list of response details of each document.' },
      ),
    ),
    splitExportStats: Type.Optional(
      Type.Array(GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSplitExportStatSchema, {
        description: 'The list of statistics for each dataset split type.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata',
    description: 'Metadata of the batch export documents operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse',
    description: 'The response proto of ExportDocuments method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata',
    description: 'Metadata message associated with the ExportProcessorVersion operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema = Type.Object(
  {
    gcsUri: Type.Optional(
      Type.String({ description: 'The Cloud Storage URI containing the output artifacts.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse',
    description: 'Response message associated with the ExportProcessorVersion operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ExportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema =
  Type.Object(
    {
      inputGcsSource: Type.Optional(
        Type.String({
          description: 'The source Cloud Storage URI specified in the import config.',
        }),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult',
      description:
        'The validation status of each import config. Status is set to errors if there is no documents to import in the import_config, or OK if the operation will try to proceed at least one document.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResult =
  Static<
    typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema =
  Type.Object(
    {
      inputGcsSource: Type.Optional(
        Type.String({ description: 'The source Cloud Storage URI of the document.' }),
      ),
      outputGcsDestination: Type.Optional(
        Type.String({
          description:
            'The output_gcs_destination of the processed document if it was successful, otherwise empty.',
        }),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus',
      description: 'The status of each individual document in the import process.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatus = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    importConfigValidationResults: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataImportConfigValidationResultSchema,
        { description: 'Validation statuses of the batch documents import config.' },
      ),
    ),
    individualImportStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataIndividualImportStatusSchema,
        { description: 'The list of response details of each document.' },
      ),
    ),
    totalDocumentCount: Type.Optional(
      Type.Integer({
        description: 'Total number of the documents that are qualified for importing.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata',
    description: 'Metadata of the import document operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse',
    description: 'Response of the import document operation.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ImportDocumentsResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata',
    description: 'The long running operation metadata for the ImportProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema = Type.Object(
  {
    processorVersion: Type.Optional(
      Type.String({ description: 'The destination processor version name.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse',
    description: 'The response message for the ImportProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema =
  Type.Object(
    {
      datasetInconsistencyType: Type.Optional(
        Type.Union(
          [
            Type.Literal('DATASET_INCONSISTENCY_TYPE_UNSPECIFIED'),
            Type.Literal('DATASET_INCONSISTENCY_TYPE_NO_STORAGE_MARKER'),
          ],
          { description: 'The type of the inconsistency of the dataset.' },
        ),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus',
      description: 'Resync status against inconsistency types on the dataset level.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatus = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema =
  Type.Object(
    {
      documentId: Type.Optional(GoogleCloudDocumentaiUiv1beta3DocumentIdSchema),
      documentInconsistencyType: Type.Optional(
        Type.Union(
          [
            Type.Literal('DOCUMENT_INCONSISTENCY_TYPE_UNSPECIFIED'),
            Type.Literal('DOCUMENT_INCONSISTENCY_TYPE_INVALID_DOCPROTO'),
            Type.Literal('DOCUMENT_INCONSISTENCY_TYPE_MISMATCHED_METADATA'),
            Type.Literal('DOCUMENT_INCONSISTENCY_TYPE_NO_PAGE_IMAGE'),
          ],
          { description: 'The type of document inconsistency.' },
        ),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus',
      description: 'Resync status for each document per inconsistency type.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatus =
  Static<
    typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema
  >

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    datasetResyncStatuses: Type.Optional(
      Type.Array(GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataDatasetResyncStatusSchema, {
        description:
          'The list of dataset resync statuses. Not checked when `dataset_documents` is specified in ResyncRequest.',
      }),
    ),
    individualDocumentResyncStatuses: Type.Optional(
      Type.Array(
        GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataIndividualDocumentResyncStatusSchema,
        {
          description:
            'The list of document resync statuses. The same document could have multiple `individual_document_resync_statuses` if it has multiple inconsistencies.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata',
    description: 'The metadata proto of ResyncDataset method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse',
    description: 'The response proto of ResyncDataset method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3ResyncDatasetResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata',
    description: 'The long running operation metadata for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse',
    description: 'Response message for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  Type.Object(
    {
      datasetErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of dataset errors.' }),
      ),
      datasetErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
        }),
      ),
      documentErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of document errors.' }),
      ),
      documentErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation',
      description:
        'The dataset validation information. This includes any and all errors with documents and the dataset.',
    },
  )

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidation = Static<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema),
    testDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
    trainingDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata',
    description: 'The metadata that represents a processor version being created.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema = Type.Object(
  {
    processorVersion: Type.Optional(
      Type.String({
        description: 'The resource name of the processor version produced by training.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse',
    description: 'The response for the TrainProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata',
    description: 'The long running operation metadata for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse',
    description: 'Response message for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiUiv1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  { ref: 'GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata' },
)

export type GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateDatasetOperationMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata',
    description: 'The long running operation metadata for updating the human review configuration.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateHumanReviewConfigMetadataSchema
>

export const GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiUiv1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata',
    description: 'The long running operation metadata for UpdateLabelerPool.',
  },
)

export type GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadata = Static<
  typeof GoogleCloudDocumentaiUiv1beta3UpdateLabelerPoolOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1HumanReviewStatusSchema = Type.Object(
  {
    humanReviewOperation: Type.Optional(
      Type.String({
        description:
          'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SKIPPED'),
          Type.Literal('VALIDATION_PASSED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('ERROR'),
        ],
        { description: 'The state of human review on the processing request.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the human review state.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1HumanReviewStatus',
    description: 'The status of human review on a processed document.',
  },
)

export type GoogleCloudDocumentaiV1HumanReviewStatus = Static<
  typeof GoogleCloudDocumentaiV1HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema = Type.Object(
  {
    humanReviewStatus: Type.Optional(GoogleCloudDocumentaiV1HumanReviewStatusSchema),
    inputGcsSource: Type.Optional(
      Type.String({
        description:
          'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
      }),
    ),
    outputGcsDestination: Type.Optional(
      Type.String({
        description:
          'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
      }),
    ),
    status: Type.Optional(GoogleRpcStatusSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus',
    description: 'The status of a each individual document in the batch process.',
  },
)

export type GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatus = Static<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1BatchProcessMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    individualProcessStatuses: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1BatchProcessMetadataIndividualProcessStatusSchema, {
        description: 'The list of response details of each document.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('WAITING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the current batch processing.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1BatchProcessMetadata',
    description: 'The long running operation metadata for batch process method.',
  },
)

export type GoogleCloudDocumentaiV1BatchProcessMetadata = Static<
  typeof GoogleCloudDocumentaiV1BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1BatchProcessResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1BatchProcessResponse',
    description: 'Response message for batch process document method.',
  },
)

export type GoogleCloudDocumentaiV1BatchProcessResponse = Static<
  typeof GoogleCloudDocumentaiV1BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1CommonOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    resource: Type.Optional(Type.String({ description: 'A related resource to this operation.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the operation.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the current state of processing.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1CommonOperationMetadata',
    description: 'The common metadata for long running operations.',
  },
)

export type GoogleCloudDocumentaiV1CommonOperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1DeleteProcessorMetadata',
    description: 'The long running operation metadata for delete processor method.',
  },
)

export type GoogleCloudDocumentaiV1DeleteProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata',
    description: 'The long running operation metadata for delete processor version method.',
  },
)

export type GoogleCloudDocumentaiV1DeleteProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionMetadata',
    description: 'The long running operation metadata for deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1DeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1DeployProcessorVersionResponse',
    description: 'Response message for the deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1DeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1DisableProcessorMetadata',
    description: 'The long running operation metadata for disable processor method.',
  },
)

export type GoogleCloudDocumentaiV1DisableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1DisableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1DisableProcessorResponse',
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiV1DisableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiV1DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1EnableProcessorMetadata',
    description: 'The long running operation metadata for enable processor method.',
  },
)

export type GoogleCloudDocumentaiV1EnableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1EnableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1EnableProcessorResponse',
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiV1EnableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiV1EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema = Type.Object(
  {
    evaluation: Type.Optional(
      Type.String({ description: 'The resource name of the created evaluation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1EvaluateProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema),
    questionId: Type.Optional(Type.String({ description: 'The Crowd Compute question ID.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata',
    description: 'The long running operation metadata for review document method.',
  },
)

export type GoogleCloudDocumentaiV1ReviewDocumentOperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1ReviewDocumentResponseSchema = Type.Object(
  {
    gcsDestination: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
      }),
    ),
    rejectionReason: Type.Optional(
      Type.String({ description: 'The reason why the review is rejected by reviewer.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('REJECTED'), Type.Literal('SUCCEEDED')],
        { description: 'The state of the review operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1ReviewDocumentResponse',
    description: 'Response message for review document method.',
  },
)

export type GoogleCloudDocumentaiV1ReviewDocumentResponse = Static<
  typeof GoogleCloudDocumentaiV1ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata',
    description: 'The long running operation metadata for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse',
    description: 'Response message for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema =
  Type.Object(
    {
      datasetErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of dataset errors.' }),
      ),
      datasetErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
        }),
      ),
      documentErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of document errors.' }),
      ),
      documentErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation',
      description:
        'The dataset validation information. This includes any and all errors with documents and the dataset.',
    },
  )

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidation = Static<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema),
    testDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
    trainingDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiV1TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionMetadata',
    description: 'The metadata that represents a processor version being created.',
  },
)

export type GoogleCloudDocumentaiV1TrainProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema = Type.Object(
  {
    processorVersion: Type.Optional(
      Type.String({
        description: 'The resource name of the processor version produced by training.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1TrainProcessorVersionResponse',
    description: 'The response for the TrainProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1TrainProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata',
    description: 'The long running operation metadata for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1UndeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1UndeployProcessorVersionResponse',
    description: 'Response message for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1UndeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1UndeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BarcodeSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      }),
    ),
    rawValue: Type.Optional(
      Type.String({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      }),
    ),
    valueFormat: Type.Optional(
      Type.String({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1Barcode',
    description: 'Encodes the detailed information of a barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta1Barcode = Static<
  typeof GoogleCloudDocumentaiV1beta1BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1GcsSourceSchema = Type.Object(
  { uri: Type.Optional(Type.String()) },
  {
    ref: 'GoogleCloudDocumentaiV1beta1GcsSource',
    description: 'The Google Cloud Storage location where the input file will be read from.',
  },
)

export type GoogleCloudDocumentaiV1beta1GcsSource = Static<
  typeof GoogleCloudDocumentaiV1beta1GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta1InputConfigSchema = Type.Object(
  {
    gcsSource: Type.Optional(GoogleCloudDocumentaiV1beta1GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudDocumentaiV1beta1InputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta1InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1GcsDestinationSchema = Type.Object(
  { uri: Type.Optional(Type.String()) },
  {
    ref: 'GoogleCloudDocumentaiV1beta1GcsDestination',
    description: 'The Google Cloud Storage location where the output file will be written to.',
  },
)

export type GoogleCloudDocumentaiV1beta1GcsDestination = Static<
  typeof GoogleCloudDocumentaiV1beta1GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta1OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDocumentaiV1beta1GcsDestinationSchema),
    pagesPerShard: Type.Optional(
      Type.Integer({
        description:
          'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudDocumentaiV1beta1OutputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta1OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema = Type.Object(
  {
    inputConfig: Type.Optional(GoogleCloudDocumentaiV1beta1InputConfigSchema),
    outputConfig: Type.Optional(GoogleCloudDocumentaiV1beta1OutputConfigSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1ProcessDocumentResponse',
    description: 'Response to a single document processing request.',
  },
)

export type GoogleCloudDocumentaiV1beta1ProcessDocumentResponse = Static<
  typeof GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1ProcessDocumentResponseSchema, {
        description: 'Responses for each individual document.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse',
    description:
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  },
)

export type GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiV1beta1BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Number({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudDocumentaiV1beta1NormalizedVertex = Static<
  typeof GoogleCloudDocumentaiV1beta1NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Integer({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudDocumentaiV1beta1Vertex = Static<
  typeof GoogleCloudDocumentaiV1beta1VertexSchema
>

export const GoogleCloudDocumentaiV1beta1BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudDocumentaiV1beta1BoundingPoly = Static<
  typeof GoogleCloudDocumentaiV1beta1BoundingPolySchema
>

export const GoogleTypePostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'GoogleTypePostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type GoogleTypePostalAddress = Static<typeof GoogleTypePostalAddressSchema>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'GoogleTypeTimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type GoogleTypeTimeZone = Static<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: Type.Optional(GoogleTypeTimeZoneSchema),
    utcOffset: Type.Optional(
      Type.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDateTime',
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export type GoogleTypeDateTime = Static<typeof GoogleTypeDateTimeSchema>

export const GoogleTypeMoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'GoogleTypeMoney', description: 'Represents an amount of money with its currency type.' },
)

export type GoogleTypeMoney = Static<typeof GoogleTypeMoneySchema>

export const GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema = Type.Object(
  {
    addressValue: Type.Optional(GoogleTypePostalAddressSchema),
    booleanValue: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      }),
    ),
    dateValue: Type.Optional(GoogleTypeDateSchema),
    datetimeValue: Type.Optional(GoogleTypeDateTimeSchema),
    floatValue: Type.Optional(Type.Number({ description: 'Float value.' })),
    integerValue: Type.Optional(Type.Integer({ description: 'Integer value.' })),
    moneyValue: Type.Optional(GoogleTypeMoneySchema),
    text: Type.Optional(
      Type.String({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue',
    description: 'Parsed and normalized entity value.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValue = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      }),
    ),
    layoutId: Type.Optional(
      Type.String({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' }),
    ),
    layoutType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAYOUT_TYPE_UNSPECIFIED'),
          Type.Literal('BLOCK'),
          Type.Literal('PARAGRAPH'),
          Type.Literal('LINE'),
          Type.Literal('TOKEN'),
          Type.Literal('VISUAL_ELEMENT'),
          Type.Literal('TABLE'),
          Type.Literal('FORM_FIELD'),
        ],
        {
          description: 'Optional. The type of the layout element that is being referenced if any.',
        },
      ),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef',
    description: 'Represents a weak reference to a page element within a document.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRef = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema = Type.Object(
  {
    pageRefs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageAnchorPageRefSchema, {
        description: 'One or more references to visual page elements',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageAnchor',
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the parent provenance.' })),
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description: "The index of the index into current revision's parent_ids list.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenanceParent',
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentProvenanceParent = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      }),
    ),
    parents: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentProvenanceParentSchema, {
        description: 'References to the original elements that are replaced.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({ description: 'The index of the revision that produced this element.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('ADD'),
          Type.Literal('REMOVE'),
          Type.Literal('UPDATE'),
          Type.Literal('REPLACE'),
          Type.Literal('EVAL_REQUESTED'),
          Type.Literal('EVAL_APPROVED'),
          Type.Literal('EVAL_SKIPPED'),
        ],
        { description: 'The type of provenance operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentProvenance',
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentProvenance = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema = Type.Object(
  {
    endIndex: Type.Optional(
      Type.String({
        description: 'TextSegment half open end UTF-8 char index in the Document.text.',
      }),
    ),
    startIndex: Type.Optional(
      Type.String({ description: 'TextSegment start UTF-8 char index in the Document.text.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment',
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegment = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      }),
    ),
    textSegments: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentTextAnchorTextSegmentSchema, {
        description: 'The text segments from the Document.text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentTextAnchor',
    description: 'Text reference indexing into the Document.text.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentTextAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentEntitySchema = Type.Cyclic(
  {
    GoogleCloudDocumentaiV1beta1DocumentEntitySchema: Type.Object(
      {
        confidence: Type.Optional(
          Type.Number({
            description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.',
          }),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
          }),
        ),
        mentionId: Type.Optional(
          Type.String({ description: 'Optional. Deprecated. Use `id` field instead.' }),
        ),
        mentionText: Type.Optional(
          Type.String({
            description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
          }),
        ),
        normalizedValue: Type.Optional(
          GoogleCloudDocumentaiV1beta1DocumentEntityNormalizedValueSchema,
        ),
        pageAnchor: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageAnchorSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDocumentaiV1beta1DocumentEntitySchema'), {
            description:
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
          }),
        ),
        provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
        redacted: Type.Optional(
          Type.Boolean({
            description:
              'Optional. Whether the entity will be redacted for de-identification purposes.',
          }),
        ),
        textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema),
        type: Type.Optional(
          Type.String({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
        ),
      },
      {
        description:
          'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      },
    ),
  },
  'GoogleCloudDocumentaiV1beta1DocumentEntitySchema',
  { ref: 'GoogleCloudDocumentaiV1beta1DocumentEntity' },
)

export type GoogleCloudDocumentaiV1beta1DocumentEntity = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'Object entity id.' })),
    relation: Type.Optional(Type.String({ description: 'Relationship description.' })),
    subjectId: Type.Optional(Type.String({ description: 'Subject entity id.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentEntityRelation',
    description: 'Relationship between Entities.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentEntityRelation = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguage = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta1BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      }),
    ),
    orientation: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORIENTATION_UNSPECIFIED'),
          Type.Literal('PAGE_UP'),
          Type.Literal('PAGE_RIGHT'),
          Type.Literal('PAGE_DOWN'),
          Type.Literal('PAGE_LEFT'),
        ],
        { description: 'Detected orientation for the Layout.' },
      ),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLayout',
    description: 'Visual element describing a layout unit on a page.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageLayout = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageBlock',
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageBlock = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema = Type.Object(
  {
    barcode: Type.Optional(GoogleCloudDocumentaiV1beta1BarcodeSchema),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode',
    description: 'A detected barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcode = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema = Type.Object(
  {
    height: Type.Optional(Type.Number({ description: 'Page height.' })),
    unit: Type.Optional(Type.String({ description: 'Dimension unit.' })),
    width: Type.Optional(Type.Number({ description: 'Page width.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageDimension',
    description: 'Dimension for the page.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageDimension = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema = Type.Object(
  {
    correctedKeyText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      }),
    ),
    correctedValueText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      }),
    ),
    fieldName: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    fieldValue: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    nameDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for name together with confidence.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
    valueDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for value together with confidence.',
      }),
    ),
    valueType: Type.Optional(
      Type.String({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageFormField',
    description: 'A form field detected on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageFormField = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Raw byte content of the image.' })),
    height: Type.Optional(Type.Integer({ description: 'Height of the image in pixels.' })),
    mimeType: Type.Optional(Type.String({ description: 'Encoding mime type for the image.' })),
    width: Type.Optional(Type.Integer({ description: 'Width of the image in pixels.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImage',
    description: 'Rendered image contents for this page.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageImage = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema =
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect',
      description: 'Image Quality Defects',
    },
  )

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefect = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema = Type.Object(
  {
    detectedDefects: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresDetectedDefectSchema, {
        description: 'A list of detected defects.',
      }),
    ),
    qualityScore: Type.Optional(
      Type.Number({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores',
    description: 'Image Quality Scores for the page image',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScores = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageLineSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageLine',
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageLine = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageParagraph',
    description: 'A collection of lines that a human would perceive as a paragraph.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageParagraph = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta1DocumentPageSymbol', description: 'A detected symbol.' },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageSymbol = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema = Type.Object(
  {
    colSpan: Type.Optional(Type.Integer({ description: 'How many columns this cell spans.' })),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    rowSpan: Type.Optional(Type.Integer({ description: 'How many rows this cell spans.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell',
    description: 'A cell representation inside the table.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableCell = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableCellSchema, {
        description: 'Cells that make up this row.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow',
    description: 'A row of table cells.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTableTableRow = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTableSchema = Type.Object(
  {
    bodyRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema, {
        description: 'Body rows of the table.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableTableRowSchema, {
        description: 'Header rows of the table.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTable',
    description: 'A table representation similar to HTML table structure.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTable = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('SPACE'),
          Type.Literal('WIDE_SPACE'),
          Type.Literal('HYPHEN'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak',
    description: 'Detected break at the end of a Token.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreak = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageTokenDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta1DocumentPageToken', description: 'A detected token.' },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageToken = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema = Type.Object(
  {
    cols: Type.Optional(Type.Integer({ description: 'Number of columns in the matrix.' })),
    data: Type.Optional(Type.String({ description: 'The matrix data.' })),
    rows: Type.Optional(Type.Integer({ description: 'Number of rows in the matrix.' })),
    type: Type.Optional(
      Type.Integer({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageMatrix',
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageMatrix = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    type: Type.Optional(Type.String({ description: 'Type of the VisualElement.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentPageVisualElement',
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentPageVisualElement = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentPageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageBlockSchema, {
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      }),
    ),
    detectedBarcodes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedBarcodeSchema, {
        description: 'A list of detected barcodes.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    dimension: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageDimensionSchema),
    formFields: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageFormFieldSchema, {
        description: 'A list of visually detected form fields on the page.',
      }),
    ),
    image: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageImageSchema),
    imageQualityScores: Type.Optional(
      GoogleCloudDocumentaiV1beta1DocumentPageImageQualityScoresSchema,
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentPageLayoutSchema),
    lines: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageLineSchema, {
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      }),
    ),
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageParagraphSchema, {
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageSymbolSchema, {
        description: 'A list of visually detected symbols on the page.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageTableSchema, {
        description: 'A list of visually detected tables on the page.',
      }),
    ),
    tokens: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageTokenSchema, {
        description: 'A list of visually detected tokens on the page.',
      }),
    ),
    transforms: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageMatrixSchema, {
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      }),
    ),
    visualElements: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageVisualElementSchema, {
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta1DocumentPage', description: 'A page in a Document.' },
)

export type GoogleCloudDocumentaiV1beta1DocumentPage = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
      }),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview',
    description: 'Human Review information of the document.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReview = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentRevisionSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({
        description: 'If the change was made by a person specify the name or id of that person.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      }),
    ),
    humanReview: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentRevisionHumanReviewSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      }),
    ),
    parent: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      }),
    ),
    parentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      }),
    ),
    processor: Type.Optional(
      Type.String({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentRevision',
    description: 'Contains past or forward revisions of this document.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentRevision = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema = Type.Object(
  {
    shardCount: Type.Optional(Type.String({ description: 'Total number of shards.' })),
    shardIndex: Type.Optional(Type.String({ description: 'The 0-based index of this shard.' })),
    textOffset: Type.Optional(
      Type.String({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentShardInfo',
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentShardInfo = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema = Type.Object(
  {
    changedText: Type.Optional(
      Type.String({
        description: 'The text that replaces the text identified in the `text_anchor`.',
      }),
    ),
    provenance: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentProvenanceSchema, {
        description: 'The history of this annotation.',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentTextChange',
    description: 'This message is used for text changes aka. OCR corrections.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentTextChange = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema
>

export const GoogleTypeColorSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    ref: 'GoogleTypeColor',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type GoogleTypeColor = Static<typeof GoogleTypeColorSchema>

export const GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema = Type.Object(
  {
    size: Type.Optional(Type.Number({ description: 'Font size for the text.' })),
    unit: Type.Optional(
      Type.String({
        description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta1DocumentStyleFontSize', description: 'Font size with unit.' },
)

export type GoogleCloudDocumentaiV1beta1DocumentStyleFontSize = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(GoogleTypeColorSchema),
    color: Type.Optional(GoogleTypeColorSchema),
    fontFamily: Type.Optional(
      Type.String({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      }),
    ),
    fontSize: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentStyleFontSizeSchema),
    fontWeight: Type.Optional(
      Type.String({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentTextAnchorSchema),
    textDecoration: Type.Optional(
      Type.String({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      }),
    ),
    textStyle: Type.Optional(
      Type.String({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1DocumentStyle',
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  },
)

export type GoogleCloudDocumentaiV1beta1DocumentStyle = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta1DocumentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentEntitySchema, {
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      }),
    ),
    entityRelations: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentEntityRelationSchema, {
        description: 'Placeholder. Relationship among Document.entities.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      }),
    ),
    pages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentPageSchema, {
        description: 'Visual page layout for the Document.',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentRevisionSchema, {
        description: 'Placeholder. Revision history of this document.',
      }),
    ),
    shardInfo: Type.Optional(GoogleCloudDocumentaiV1beta1DocumentShardInfoSchema),
    text: Type.Optional(
      Type.String({
        description: 'Optional. UTF-8 encoded text in reading order from the document.',
      }),
    ),
    textChanges: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentTextChangeSchema, {
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      }),
    ),
    textStyles: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta1DocumentStyleSchema, {
        description: 'Styles for the Document.text.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1Document',
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  },
)

export type GoogleCloudDocumentaiV1beta1Document = Static<
  typeof GoogleCloudDocumentaiV1beta1DocumentSchema
>

export const GoogleCloudDocumentaiV1beta1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('WAITING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the current batch processing.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the current state of processing.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta1OperationMetadata',
    description: 'Contains metadata for the BatchProcessDocuments operation.',
  },
)

export type GoogleCloudDocumentaiV1beta1OperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta1OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta2BarcodeSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      }),
    ),
    rawValue: Type.Optional(
      Type.String({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      }),
    ),
    valueFormat: Type.Optional(
      Type.String({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2Barcode',
    description: 'Encodes the detailed information of a barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta2Barcode = Static<
  typeof GoogleCloudDocumentaiV1beta2BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2GcsSourceSchema = Type.Object(
  { uri: Type.Optional(Type.String()) },
  {
    ref: 'GoogleCloudDocumentaiV1beta2GcsSource',
    description: 'The Google Cloud Storage location where the input file will be read from.',
  },
)

export type GoogleCloudDocumentaiV1beta2GcsSource = Static<
  typeof GoogleCloudDocumentaiV1beta2GcsSourceSchema
>

export const GoogleCloudDocumentaiV1beta2InputConfigSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.String({
        description:
          'Content in bytes, represented as a stream of bytes. Note: As with all `bytes` fields, proto buffer messages use a pure binary representation, whereas JSON representations use base64. This field only works for synchronous ProcessDocument method.',
      }),
    ),
    gcsSource: Type.Optional(GoogleCloudDocumentaiV1beta2GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. Mimetype of the input. Current supported mimetypes are application/pdf, image/tiff, and image/gif. In addition, application/json type is supported for requests with ProcessDocumentRequest.automl_params field set. The JSON file needs to be in Document format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2InputConfig',
    description: 'The desired input location and metadata.',
  },
)

export type GoogleCloudDocumentaiV1beta2InputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta2InputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2GcsDestinationSchema = Type.Object(
  { uri: Type.Optional(Type.String()) },
  {
    ref: 'GoogleCloudDocumentaiV1beta2GcsDestination',
    description: 'The Google Cloud Storage location where the output file will be written to.',
  },
)

export type GoogleCloudDocumentaiV1beta2GcsDestination = Static<
  typeof GoogleCloudDocumentaiV1beta2GcsDestinationSchema
>

export const GoogleCloudDocumentaiV1beta2OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDocumentaiV1beta2GcsDestinationSchema),
    pagesPerShard: Type.Optional(
      Type.Integer({
        description:
          'The max number of pages to include into each output Document shard JSON on Google Cloud Storage. The valid range is [1, 100]. If not specified, the default value is 20. For example, for one pdf file with 100 pages, 100 parsed pages will be produced. If `pages_per_shard` = 20, then 5 Document shard JSON files each containing 20 parsed pages will be written under the prefix OutputConfig.gcs_destination.uri and suffix pages-x-to-y.json where x and y are 1-indexed page numbers. Example GCS outputs with 157 pages and pages_per_shard = 50: pages-001-to-050.json pages-051-to-100.json pages-101-to-150.json pages-151-to-157.json',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2OutputConfig',
    description: 'The desired output location and metadata.',
  },
)

export type GoogleCloudDocumentaiV1beta2OutputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta2OutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema = Type.Object(
  {
    inputConfig: Type.Optional(GoogleCloudDocumentaiV1beta2InputConfigSchema),
    outputConfig: Type.Optional(GoogleCloudDocumentaiV1beta2OutputConfigSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2ProcessDocumentResponse',
    description: 'Response to a single document processing request.',
  },
)

export type GoogleCloudDocumentaiV1beta2ProcessDocumentResponse = Static<
  typeof GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema = Type.Object(
  {
    responses: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2ProcessDocumentResponseSchema, {
        description: 'Responses for each individual document.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse',
    description:
      'Response to an batch document processing request. This is returned in the LRO Operation after the operation is complete.',
  },
)

export type GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponse = Static<
  typeof GoogleCloudDocumentaiV1beta2BatchProcessDocumentsResponseSchema
>

export const GoogleCloudDocumentaiV1beta2NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Number({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudDocumentaiV1beta2NormalizedVertex = Static<
  typeof GoogleCloudDocumentaiV1beta2NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta2VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Integer({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudDocumentaiV1beta2Vertex = Static<
  typeof GoogleCloudDocumentaiV1beta2VertexSchema
>

export const GoogleCloudDocumentaiV1beta2BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudDocumentaiV1beta2BoundingPoly = Static<
  typeof GoogleCloudDocumentaiV1beta2BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema = Type.Object(
  {
    addressValue: Type.Optional(GoogleTypePostalAddressSchema),
    booleanValue: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      }),
    ),
    dateValue: Type.Optional(GoogleTypeDateSchema),
    datetimeValue: Type.Optional(GoogleTypeDateTimeSchema),
    floatValue: Type.Optional(Type.Number({ description: 'Float value.' })),
    integerValue: Type.Optional(Type.Integer({ description: 'Integer value.' })),
    moneyValue: Type.Optional(GoogleTypeMoneySchema),
    text: Type.Optional(
      Type.String({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue',
    description: 'Parsed and normalized entity value.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValue = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta2BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      }),
    ),
    layoutId: Type.Optional(
      Type.String({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' }),
    ),
    layoutType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAYOUT_TYPE_UNSPECIFIED'),
          Type.Literal('BLOCK'),
          Type.Literal('PARAGRAPH'),
          Type.Literal('LINE'),
          Type.Literal('TOKEN'),
          Type.Literal('VISUAL_ELEMENT'),
          Type.Literal('TABLE'),
          Type.Literal('FORM_FIELD'),
        ],
        {
          description: 'Optional. The type of the layout element that is being referenced if any.',
        },
      ),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef',
    description: 'Represents a weak reference to a page element within a document.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRef = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema = Type.Object(
  {
    pageRefs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageAnchorPageRefSchema, {
        description: 'One or more references to visual page elements',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageAnchor',
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the parent provenance.' })),
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description: "The index of the index into current revision's parent_ids list.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenanceParent',
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentProvenanceParent = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      }),
    ),
    parents: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentProvenanceParentSchema, {
        description: 'References to the original elements that are replaced.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({ description: 'The index of the revision that produced this element.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('ADD'),
          Type.Literal('REMOVE'),
          Type.Literal('UPDATE'),
          Type.Literal('REPLACE'),
          Type.Literal('EVAL_REQUESTED'),
          Type.Literal('EVAL_APPROVED'),
          Type.Literal('EVAL_SKIPPED'),
        ],
        { description: 'The type of provenance operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentProvenance',
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentProvenance = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema = Type.Object(
  {
    endIndex: Type.Optional(
      Type.String({
        description: 'TextSegment half open end UTF-8 char index in the Document.text.',
      }),
    ),
    startIndex: Type.Optional(
      Type.String({ description: 'TextSegment start UTF-8 char index in the Document.text.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment',
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegment = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      }),
    ),
    textSegments: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentTextAnchorTextSegmentSchema, {
        description: 'The text segments from the Document.text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentTextAnchor',
    description: 'Text reference indexing into the Document.text.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentTextAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntitySchema = Type.Cyclic(
  {
    GoogleCloudDocumentaiV1beta2DocumentEntitySchema: Type.Object(
      {
        confidence: Type.Optional(
          Type.Number({
            description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.',
          }),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
          }),
        ),
        mentionId: Type.Optional(
          Type.String({ description: 'Optional. Deprecated. Use `id` field instead.' }),
        ),
        mentionText: Type.Optional(
          Type.String({
            description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
          }),
        ),
        normalizedValue: Type.Optional(
          GoogleCloudDocumentaiV1beta2DocumentEntityNormalizedValueSchema,
        ),
        pageAnchor: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageAnchorSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDocumentaiV1beta2DocumentEntitySchema'), {
            description:
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
          }),
        ),
        provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
        redacted: Type.Optional(
          Type.Boolean({
            description:
              'Optional. Whether the entity will be redacted for de-identification purposes.',
          }),
        ),
        textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema),
        type: Type.Optional(
          Type.String({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
        ),
      },
      {
        description:
          'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      },
    ),
  },
  'GoogleCloudDocumentaiV1beta2DocumentEntitySchema',
  { ref: 'GoogleCloudDocumentaiV1beta2DocumentEntity' },
)

export type GoogleCloudDocumentaiV1beta2DocumentEntity = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'Object entity id.' })),
    relation: Type.Optional(Type.String({ description: 'Relationship description.' })),
    subjectId: Type.Optional(Type.String({ description: 'Subject entity id.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentEntityRelation',
    description: 'Relationship between Entities.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentEntityRelation = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentLabelSchema = Type.Object(
  {
    automlModel: Type.Optional(
      Type.String({
        description:
          'Label is generated AutoML model. This field stores the full resource name of the AutoML model. Format: `projects/{project-id}/locations/{location-id}/models/{model-id}`',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence score between 0 and 1 for label assignment.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the label. When the label is generated from AutoML Text Classification model, this field represents the name of the category.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentLabel',
    description:
      'Label attaches schema information and/or other metadata to segments within a Document. Multiple Labels on a single field can denote either different labels, different instances of the same label created at different times, or some combination of both.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentLabel = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentLabelSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguage = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta2BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      }),
    ),
    orientation: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORIENTATION_UNSPECIFIED'),
          Type.Literal('PAGE_UP'),
          Type.Literal('PAGE_RIGHT'),
          Type.Literal('PAGE_DOWN'),
          Type.Literal('PAGE_LEFT'),
        ],
        { description: 'Detected orientation for the Layout.' },
      ),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLayout',
    description: 'Visual element describing a layout unit on a page.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageLayout = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageBlock',
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageBlock = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema = Type.Object(
  {
    barcode: Type.Optional(GoogleCloudDocumentaiV1beta2BarcodeSchema),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode',
    description: 'A detected barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcode = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema = Type.Object(
  {
    height: Type.Optional(Type.Number({ description: 'Page height.' })),
    unit: Type.Optional(Type.String({ description: 'Dimension unit.' })),
    width: Type.Optional(Type.Number({ description: 'Page width.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageDimension',
    description: 'Dimension for the page.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageDimension = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema = Type.Object(
  {
    correctedKeyText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      }),
    ),
    correctedValueText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      }),
    ),
    fieldName: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    fieldValue: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    nameDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for name together with confidence.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
    valueDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for value together with confidence.',
      }),
    ),
    valueType: Type.Optional(
      Type.String({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageFormField',
    description: 'A form field detected on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageFormField = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Raw byte content of the image.' })),
    height: Type.Optional(Type.Integer({ description: 'Height of the image in pixels.' })),
    mimeType: Type.Optional(Type.String({ description: 'Encoding mime type for the image.' })),
    width: Type.Optional(Type.Integer({ description: 'Width of the image in pixels.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImage',
    description: 'Rendered image contents for this page.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageImage = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema =
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect',
      description: 'Image Quality Defects',
    },
  )

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefect = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema = Type.Object(
  {
    detectedDefects: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresDetectedDefectSchema, {
        description: 'A list of detected defects.',
      }),
    ),
    qualityScore: Type.Optional(
      Type.Number({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores',
    description: 'Image Quality Scores for the page image',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScores = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageLineSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageLine',
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageLine = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageParagraph',
    description: 'A collection of lines that a human would perceive as a paragraph.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageParagraph = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta2DocumentPageSymbol', description: 'A detected symbol.' },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageSymbol = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema = Type.Object(
  {
    colSpan: Type.Optional(Type.Integer({ description: 'How many columns this cell spans.' })),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    rowSpan: Type.Optional(Type.Integer({ description: 'How many rows this cell spans.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell',
    description: 'A cell representation inside the table.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableCell = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableCellSchema, {
        description: 'Cells that make up this row.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow',
    description: 'A row of table cells.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTableTableRow = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTableSchema = Type.Object(
  {
    bodyRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema, {
        description: 'Body rows of the table.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableTableRowSchema, {
        description: 'Header rows of the table.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTable',
    description: 'A table representation similar to HTML table structure.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTable = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('SPACE'),
          Type.Literal('WIDE_SPACE'),
          Type.Literal('HYPHEN'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak',
    description: 'Detected break at the end of a Token.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreak = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageTokenDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta2DocumentPageToken', description: 'A detected token.' },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageToken = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema = Type.Object(
  {
    cols: Type.Optional(Type.Integer({ description: 'Number of columns in the matrix.' })),
    data: Type.Optional(Type.String({ description: 'The matrix data.' })),
    rows: Type.Optional(Type.Integer({ description: 'Number of rows in the matrix.' })),
    type: Type.Optional(
      Type.Integer({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageMatrix',
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageMatrix = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    type: Type.Optional(Type.String({ description: 'Type of the VisualElement.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentPageVisualElement',
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentPageVisualElement = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentPageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageBlockSchema, {
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      }),
    ),
    detectedBarcodes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedBarcodeSchema, {
        description: 'A list of detected barcodes.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    dimension: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageDimensionSchema),
    formFields: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageFormFieldSchema, {
        description: 'A list of visually detected form fields on the page.',
      }),
    ),
    image: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageImageSchema),
    imageQualityScores: Type.Optional(
      GoogleCloudDocumentaiV1beta2DocumentPageImageQualityScoresSchema,
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentPageLayoutSchema),
    lines: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageLineSchema, {
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      }),
    ),
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageParagraphSchema, {
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageSymbolSchema, {
        description: 'A list of visually detected symbols on the page.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageTableSchema, {
        description: 'A list of visually detected tables on the page.',
      }),
    ),
    tokens: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageTokenSchema, {
        description: 'A list of visually detected tokens on the page.',
      }),
    ),
    transforms: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageMatrixSchema, {
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      }),
    ),
    visualElements: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageVisualElementSchema, {
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta2DocumentPage', description: 'A page in a Document.' },
)

export type GoogleCloudDocumentaiV1beta2DocumentPage = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
      }),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview',
    description: 'Human Review information of the document.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReview = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentRevisionSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({
        description: 'If the change was made by a person specify the name or id of that person.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      }),
    ),
    humanReview: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentRevisionHumanReviewSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      }),
    ),
    parent: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      }),
    ),
    parentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      }),
    ),
    processor: Type.Optional(
      Type.String({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentRevision',
    description: 'Contains past or forward revisions of this document.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentRevision = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema = Type.Object(
  {
    shardCount: Type.Optional(Type.String({ description: 'Total number of shards.' })),
    shardIndex: Type.Optional(Type.String({ description: 'The 0-based index of this shard.' })),
    textOffset: Type.Optional(
      Type.String({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentShardInfo',
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentShardInfo = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema = Type.Object(
  {
    changedText: Type.Optional(
      Type.String({
        description: 'The text that replaces the text identified in the `text_anchor`.',
      }),
    ),
    provenance: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentProvenanceSchema, {
        description: 'The history of this annotation.',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentTextChange',
    description: 'This message is used for text changes aka. OCR corrections.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentTextChange = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema = Type.Object(
  {
    size: Type.Optional(Type.Number({ description: 'Font size for the text.' })),
    unit: Type.Optional(
      Type.String({
        description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta2DocumentStyleFontSize', description: 'Font size with unit.' },
)

export type GoogleCloudDocumentaiV1beta2DocumentStyleFontSize = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(GoogleTypeColorSchema),
    color: Type.Optional(GoogleTypeColorSchema),
    fontFamily: Type.Optional(
      Type.String({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      }),
    ),
    fontSize: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentStyleFontSizeSchema),
    fontWeight: Type.Optional(
      Type.String({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentTextAnchorSchema),
    textDecoration: Type.Optional(
      Type.String({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      }),
    ),
    textStyle: Type.Optional(
      Type.String({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2DocumentStyle',
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  },
)

export type GoogleCloudDocumentaiV1beta2DocumentStyle = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta2DocumentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentEntitySchema, {
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      }),
    ),
    entityRelations: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentEntityRelationSchema, {
        description: 'Placeholder. Relationship among Document.entities.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    labels: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentLabelSchema, {
        description: 'Labels for this document.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      }),
    ),
    pages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentPageSchema, {
        description: 'Visual page layout for the Document.',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentRevisionSchema, {
        description: 'Placeholder. Revision history of this document.',
      }),
    ),
    shardInfo: Type.Optional(GoogleCloudDocumentaiV1beta2DocumentShardInfoSchema),
    text: Type.Optional(
      Type.String({
        description: 'Optional. UTF-8 encoded text in reading order from the document.',
      }),
    ),
    textChanges: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentTextChangeSchema, {
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      }),
    ),
    textStyles: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta2DocumentStyleSchema, {
        description: 'Styles for the Document.text.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2Document',
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  },
)

export type GoogleCloudDocumentaiV1beta2Document = Static<
  typeof GoogleCloudDocumentaiV1beta2DocumentSchema
>

export const GoogleCloudDocumentaiV1beta2OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('WAITING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the current batch processing.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the current state of processing.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta2OperationMetadata',
    description: 'Contains metadata for the BatchProcessDocuments operation.',
  },
)

export type GoogleCloudDocumentaiV1beta2OperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta2OperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3BarcodeSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description:
          'Format of a barcode. The supported formats are: - `CODE_128`: Code 128 type. - `CODE_39`: Code 39 type. - `CODE_93`: Code 93 type. - `CODABAR`: Codabar type. - `DATA_MATRIX`: 2D Data Matrix type. - `ITF`: ITF type. - `EAN_13`: EAN-13 type. - `EAN_8`: EAN-8 type. - `QR_CODE`: 2D QR code type. - `UPC_A`: UPC-A type. - `UPC_E`: UPC-E type. - `PDF417`: PDF417 type. - `AZTEC`: 2D Aztec code type. - `DATABAR`: GS1 DataBar code type.',
      }),
    ),
    rawValue: Type.Optional(
      Type.String({
        description:
          "Raw value encoded in the barcode. For example: `'MEBKM:TITLE:Google;URL:https://www.google.com;;'`.",
      }),
    ),
    valueFormat: Type.Optional(
      Type.String({
        description:
          "Value format describes the format of the value that a barcode encodes. The supported formats are: - `CONTACT_INFO`: Contact information. - `EMAIL`: Email address. - `ISBN`: ISBN identifier. - `PHONE`: Phone number. - `PRODUCT`: Product. - `SMS`: SMS message. - `TEXT`: Text string. - `URL`: URL address. - `WIFI`: Wifi information. - `GEO`: Geo-localization. - `CALENDAR_EVENT`: Calendar event. - `DRIVER_LICENSE`: Driver's license.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3Barcode',
    description: 'Encodes the detailed information of a barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta3Barcode = Static<
  typeof GoogleCloudDocumentaiV1beta3BarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentSchema = Type.Object(
  {
    gcsUri: Type.Optional(Type.String({ description: 'The Cloud Storage object uri.' })),
    mimeType: Type.Optional(
      Type.String({ description: 'An IANA MIME type (RFC6838) of the content.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3GcsDocument',
    description: 'Specifies a document stored on Cloud Storage.',
  },
)

export type GoogleCloudDocumentaiV1beta3GcsDocument = Static<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3GcsDocumentsSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3GcsDocumentSchema, {
        description: 'The list of documents.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3GcsDocuments',
    description: 'Specifies a set of documents on Cloud Storage.',
  },
)

export type GoogleCloudDocumentaiV1beta3GcsDocuments = Static<
  typeof GoogleCloudDocumentaiV1beta3GcsDocumentsSchema
>

export const GoogleCloudDocumentaiV1beta3GcsPrefixSchema = Type.Object(
  { gcsUriPrefix: Type.Optional(Type.String({ description: 'The URI prefix.' })) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3GcsPrefix',
    description: 'Specifies all documents on Cloud Storage with a common prefix.',
  },
)

export type GoogleCloudDocumentaiV1beta3GcsPrefix = Static<
  typeof GoogleCloudDocumentaiV1beta3GcsPrefixSchema
>

export const GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema = Type.Object(
  {
    gcsDocuments: Type.Optional(GoogleCloudDocumentaiV1beta3GcsDocumentsSchema),
    gcsPrefix: Type.Optional(GoogleCloudDocumentaiV1beta3GcsPrefixSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig',
    description: 'The common config to specify a set of documents used as input.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema = Type.Object(
  {
    humanReviewOperation: Type.Optional(
      Type.String({
        description:
          'The name of the operation triggered by the processed document. This field is populated only when the [state] is [HUMAN_REVIEW_IN_PROGRESS]. It has the same response type and metadata as the long running operation returned by [ReviewDocument] method.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SKIPPED'),
          Type.Literal('VALIDATION_PASSED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('ERROR'),
        ],
        { description: 'The state of human review on the processing request.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the human review state.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3HumanReviewStatus',
    description: 'The status of human review on a processed document.',
  },
)

export type GoogleCloudDocumentaiV1beta3HumanReviewStatus = Static<
  typeof GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema =
  Type.Object(
    {
      humanReviewOperation: Type.Optional(
        Type.String({
          description:
            'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
        }),
      ),
      humanReviewStatus: Type.Optional(GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema),
      inputGcsSource: Type.Optional(
        Type.String({
          description:
            'The source of the document, same as the [input_gcs_source] field in the request when the batch process started. The batch process is started by take snapshot of that document, since a user can move or change that document during the process.',
        }),
      ),
      outputGcsDestination: Type.Optional(
        Type.String({
          description:
            'The output_gcs_destination (in the request as `output_gcs_destination`) of the processed document if it was successful, otherwise empty.',
        }),
      ),
      status: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus',
      description: 'The status of a each individual document in the batch process.',
    },
  )

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatus = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    individualProcessStatuses: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3BatchProcessMetadataIndividualProcessStatusSchema, {
        description: 'The list of response details of each document.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('WAITING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the current batch processing.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchProcessMetadata',
    description: 'The long running operation metadata for batch process method.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchProcessMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema =
  Type.Object(
    {
      pagesOverlap: Type.Optional(
        Type.Integer({
          description: 'The number of overlapping pages between consecutive shards.',
        }),
      ),
      pagesPerShard: Type.Optional(Type.Integer({ description: 'The number of pages per shard.' })),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig',
      description: 'The sharding config for the output document.',
    },
  )

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema = Type.Object(
  {
    fieldMask: Type.Optional(
      Type.String({
        description:
          'Specifies which fields to include in the output documents. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.',
      }),
    ),
    gcsUri: Type.Optional(
      Type.String({ description: 'The Cloud Storage uri (a directory) of the output.' }),
    ),
    shardingConfig: Type.Optional(
      GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigShardingConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig',
    description: 'The configuration used when outputting documents.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema = Type.Object(
  {
    gcsOutputConfig: Type.Optional(
      GoogleCloudDocumentaiV1beta3DocumentOutputConfigGcsOutputConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentOutputConfig',
    description:
      'Config that controls the output of documents. All documents will be written as a JSON file.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentOutputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema = Type.Object(
  {
    gcsSource: Type.Optional(
      Type.String({ description: 'The Cloud Storage location as the source of the document.' }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Mimetype of the input. If the input is a raw document, the supported mimetypes are application/pdf, image/tiff, and image/gif. If the input is a [Document] proto, the type should be application/json.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig',
    description: 'The message for input config in batch process.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(
      Type.String({
        description: 'The output Cloud Storage directory to put the processed documents.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig',
    description: 'The message for output config in batch process.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema = Type.Object(
  {
    languageHints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of BCP-47 language codes to use for OCR. In most cases, not specifying it yields the best results since it enables automatic language detection. For languages based on the Latin alphabet, setting hints is not needed. In rare cases, when the language of the text in the image is known, setting a hint will help get better results (although it will be a significant hindrance if the hint is wrong).',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3OcrConfigHints', description: 'Hints for OCR Engine' },
)

export type GoogleCloudDocumentaiV1beta3OcrConfigHints = Static<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema
>

export const GoogleCloudDocumentaiV1beta3OcrConfigSchema = Type.Object(
  {
    advancedOcrOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of advanced OCR options to further fine-tune OCR behavior. Current valid values are: - `legacy_layout`: a heuristics layout detection algorithm, which serves as an alternative to the current ML-based layout detection algorithm. Customers can choose the best suitable layout algorithm based on their situation.',
      }),
    ),
    enableImageQualityScores: Type.Optional(
      Type.Boolean({
        description:
          'Enables intelligent document quality scores after OCR. Can help with diagnosing why OCR responses are of poor quality for a given input. Adds additional latency comparable to regular OCR to the process call.',
      }),
    ),
    enableNativePdfParsing: Type.Optional(
      Type.Boolean({
        description:
          'Enables special handling for PDFs with existing text information. Results in better text extraction quality in such PDF inputs.',
      }),
    ),
    enableSymbol: Type.Optional(
      Type.Boolean({ description: 'Includes symbol level OCR information if set to true.' }),
    ),
    hints: Type.Optional(GoogleCloudDocumentaiV1beta3OcrConfigHintsSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3OcrConfig', description: 'Config for Document OCR.' },
)

export type GoogleCloudDocumentaiV1beta3OcrConfig = Static<
  typeof GoogleCloudDocumentaiV1beta3OcrConfigSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessOptionsSchema = Type.Object(
  { ocrConfig: Type.Optional(GoogleCloudDocumentaiV1beta3OcrConfigSchema) },
  { ref: 'GoogleCloudDocumentaiV1beta3ProcessOptions', description: 'Options for Process API' },
)

export type GoogleCloudDocumentaiV1beta3ProcessOptions = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessOptionsSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema = Type.Object(
  {
    documentOutputConfig: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentOutputConfigSchema),
    inputConfigs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchInputConfigSchema, {
        description: 'The input config for each single document in the batch process.',
      }),
    ),
    inputDocuments: Type.Optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
    outputConfig: Type.Optional(
      GoogleCloudDocumentaiV1beta3BatchProcessRequestBatchOutputConfigSchema,
    ),
    processOptions: Type.Optional(GoogleCloudDocumentaiV1beta3ProcessOptionsSchema),
    skipHumanReview: Type.Optional(
      Type.Boolean({
        description:
          'Whether Human Review feature should be skipped for this request. Default to false.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchProcessRequest',
    description: 'Request message for batch process document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchProcessRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3BatchProcessResponse',
    description: 'Response message for batch process document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3BatchProcessResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3BatchProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Number({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudDocumentaiV1beta3NormalizedVertex = Static<
  typeof GoogleCloudDocumentaiV1beta3NormalizedVertexSchema
>

export const GoogleCloudDocumentaiV1beta3VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(
      Type.Integer({ description: 'Y coordinate (starts from the top of the image).' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudDocumentaiV1beta3Vertex = Static<
  typeof GoogleCloudDocumentaiV1beta3VertexSchema
>

export const GoogleCloudDocumentaiV1beta3BoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
    vertices: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3BoundingPoly',
    description: 'A bounding polygon for the detected image annotation.',
  },
)

export type GoogleCloudDocumentaiV1beta3BoundingPoly = Static<
  typeof GoogleCloudDocumentaiV1beta3BoundingPolySchema
>

export const GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    resource: Type.Optional(Type.String({ description: 'A related resource to this operation.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the operation.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'A message providing more details about the current state of processing.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3CommonOperationMetadata',
    description: 'The common metadata for long running operations.',
  },
)

export type GoogleCloudDocumentaiV1beta3CommonOperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata',
    description: 'The long running operation metadata for delete processor method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DeleteProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata',
    description: 'The long running operation metadata for delete processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3DeleteProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata',
    description: 'The long running operation metadata for deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest',
    description: 'Request message for the deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse',
    description: 'Response message for the deploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3DeployProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorMetadata',
    description: 'The long running operation metadata for disable processor method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorRequest',
    description: 'Request message for the disable processor method.',
  },
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3DisableProcessorResponse',
    description:
      'Response message for the disable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiV1beta3DisableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3DisableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema = Type.Object(
  {
    addressValue: Type.Optional(GoogleTypePostalAddressSchema),
    booleanValue: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value. Can be used for entities with binary values, or for checkboxes.',
      }),
    ),
    dateValue: Type.Optional(GoogleTypeDateSchema),
    datetimeValue: Type.Optional(GoogleTypeDateTimeSchema),
    floatValue: Type.Optional(Type.Number({ description: 'Float value.' })),
    integerValue: Type.Optional(Type.Integer({ description: 'Integer value.' })),
    moneyValue: Type.Optional(GoogleTypeMoneySchema),
    text: Type.Optional(
      Type.String({
        description:
          'Optional. An optional field to store a normalized string. For some entity types, one of respective `structured_value` fields may also be populated. Also not all the types of `structured_value` will be normalized. For example, some processors may not generate `float` or `integer` normalized text by default. Below are sample formats mapped to structured values. - Money/Currency type (`money_value`) is in the ISO 4217 text format. - Date type (`date_value`) is in the ISO 8601 text format. - Datetime type (`datetime_value`) is in the ISO 8601 text format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue',
    description: 'Parsed and normalized entity value.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValue = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta3BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Optional. Confidence of detected page element, if applicable. Range `[0, 1]`.',
      }),
    ),
    layoutId: Type.Optional(
      Type.String({ description: 'Optional. Deprecated. Use PageRef.bounding_poly instead.' }),
    ),
    layoutType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAYOUT_TYPE_UNSPECIFIED'),
          Type.Literal('BLOCK'),
          Type.Literal('PARAGRAPH'),
          Type.Literal('LINE'),
          Type.Literal('TOKEN'),
          Type.Literal('VISUAL_ELEMENT'),
          Type.Literal('TABLE'),
          Type.Literal('FORM_FIELD'),
        ],
        {
          description: 'Optional. The type of the layout element that is being referenced if any.',
        },
      ),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'Required. Index into the Document.pages element, for example using `Document.pages` to locate the related page element. This field is skipped when its value is the default `0`. See https://developers.google.com/protocol-buffers/docs/proto3#json.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef',
    description: 'Represents a weak reference to a page element within a document.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRef = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema = Type.Object(
  {
    pageRefs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageAnchorPageRefSchema, {
        description: 'One or more references to visual page elements',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageAnchor',
    description:
      'Referencing the visual context of the entity in the Document.pages. Page anchors can be cross-page, consist of multiple bounding polygons and optionally reference specific layout element types.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the parent provenance.' })),
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of the parent item in the corresponding item list (eg. list of entities, properties within entities, etc.) in the parent revision.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description: "The index of the index into current revision's parent_ids list.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenanceParent',
    description:
      'The parent element the current element is based on. Used for referencing/aligning, removal and replacement operations.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentProvenanceParent = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The Id of this operation. Needs to be unique within the scope of the revision.',
      }),
    ),
    parents: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentProvenanceParentSchema, {
        description: 'References to the original elements that are replaced.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({ description: 'The index of the revision that produced this element.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('ADD'),
          Type.Literal('REMOVE'),
          Type.Literal('UPDATE'),
          Type.Literal('REPLACE'),
          Type.Literal('EVAL_REQUESTED'),
          Type.Literal('EVAL_APPROVED'),
          Type.Literal('EVAL_SKIPPED'),
        ],
        { description: 'The type of provenance operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentProvenance',
    description:
      'Structure to identify provenance relationships between annotations in different revisions.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentProvenance = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema = Type.Object(
  {
    endIndex: Type.Optional(
      Type.String({
        description: 'TextSegment half open end UTF-8 char index in the Document.text.',
      }),
    ),
    startIndex: Type.Optional(
      Type.String({ description: 'TextSegment start UTF-8 char index in the Document.text.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment',
    description:
      'A text segment in the Document.text. The indices may be out of bounds which indicate that the text extends into another document shard for large sharded documents. See ShardInfo.text_offset',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegment = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Contains the content of the text span so that users do not have to look it up in the text_segments. It is always populated for formFields.',
      }),
    ),
    textSegments: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentTextAnchorTextSegmentSchema, {
        description: 'The text segments from the Document.text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentTextAnchor',
    description: 'Text reference indexing into the Document.text.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentTextAnchor = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntitySchema = Type.Cyclic(
  {
    GoogleCloudDocumentaiV1beta3DocumentEntitySchema: Type.Object(
      {
        confidence: Type.Optional(
          Type.Number({
            description: 'Optional. Confidence of detected Schema entity. Range `[0, 1]`.',
          }),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'Optional. Canonical id. This will be a unique value in the entity list for this document.',
          }),
        ),
        mentionId: Type.Optional(
          Type.String({ description: 'Optional. Deprecated. Use `id` field instead.' }),
        ),
        mentionText: Type.Optional(
          Type.String({
            description: 'Optional. Text value of the entity e.g. `1600 Amphitheatre Pkwy`.',
          }),
        ),
        normalizedValue: Type.Optional(
          GoogleCloudDocumentaiV1beta3DocumentEntityNormalizedValueSchema,
        ),
        pageAnchor: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageAnchorSchema),
        properties: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDocumentaiV1beta3DocumentEntitySchema'), {
            description:
              'Optional. Entities can be nested to form a hierarchical data structure representing the content in the document.',
          }),
        ),
        provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
        redacted: Type.Optional(
          Type.Boolean({
            description:
              'Optional. Whether the entity will be redacted for de-identification purposes.',
          }),
        ),
        textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema),
        type: Type.Optional(
          Type.String({ description: 'Required. Entity type from a schema e.g. `Address`.' }),
        ),
      },
      {
        description:
          'An entity that could be a phrase in the text or a property that belongs to the document. It is a known entity type, such as a person, an organization, or location.',
      },
    ),
  },
  'GoogleCloudDocumentaiV1beta3DocumentEntitySchema',
  { ref: 'GoogleCloudDocumentaiV1beta3DocumentEntity' },
)

export type GoogleCloudDocumentaiV1beta3DocumentEntity = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntitySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema = Type.Object(
  {
    objectId: Type.Optional(Type.String({ description: 'Object entity id.' })),
    relation: Type.Optional(Type.String({ description: 'Relationship description.' })),
    subjectId: Type.Optional(Type.String({ description: 'Subject entity id.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentEntityRelation',
    description: 'Relationship between Entities.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentEntityRelation = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence of detected language. Range `[0, 1]`.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as `en-US` or `sr-Latn`. For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage',
    description: 'Detected language for a structural component.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguage = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDocumentaiV1beta3BoundingPolySchema),
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence of the current Layout within context of the object this layout is for. e.g. confidence can be for a single token, a table, a visual element, etc. depending on context. Range `[0, 1]`.',
      }),
    ),
    orientation: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORIENTATION_UNSPECIFIED'),
          Type.Literal('PAGE_UP'),
          Type.Literal('PAGE_RIGHT'),
          Type.Literal('PAGE_DOWN'),
          Type.Literal('PAGE_LEFT'),
        ],
        { description: 'Detected orientation for the Layout.' },
      ),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLayout',
    description: 'Visual element describing a layout unit on a page.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageLayout = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageBlock',
    description:
      'A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageBlock = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema = Type.Object(
  {
    barcode: Type.Optional(GoogleCloudDocumentaiV1beta3BarcodeSchema),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode',
    description: 'A detected barcode.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcode = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema = Type.Object(
  {
    height: Type.Optional(Type.Number({ description: 'Page height.' })),
    unit: Type.Optional(Type.String({ description: 'Dimension unit.' })),
    width: Type.Optional(Type.Number({ description: 'Page width.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageDimension',
    description: 'Dimension for the page.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageDimension = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema = Type.Object(
  {
    correctedKeyText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export key text. If corrections were made to the text identified by the `field_name.text_anchor`, this field will contain the correction.',
      }),
    ),
    correctedValueText: Type.Optional(
      Type.String({
        description:
          'Created for Labeling UI to export value text. If corrections were made to the text identified by the `field_value.text_anchor`, this field will contain the correction.',
      }),
    ),
    fieldName: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    fieldValue: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    nameDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for name together with confidence.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
    valueDetectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages for value together with confidence.',
      }),
    ),
    valueType: Type.Optional(
      Type.String({
        description:
          'If the value is non-textual, this field represents the type. Current valid values are: - blank (this indicates the `field_value` is normal text) - `unfilled_checkbox` - `filled_checkbox`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageFormField',
    description: 'A form field detected on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageFormField = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Raw byte content of the image.' })),
    height: Type.Optional(Type.Integer({ description: 'Height of the image in pixels.' })),
    mimeType: Type.Optional(Type.String({ description: 'Encoding mime type for the image.' })),
    width: Type.Optional(Type.Integer({ description: 'Width of the image in pixels.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImage',
    description: 'Rendered image contents for this page.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageImage = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema =
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'Confidence of detected defect. Range `[0, 1]` where 1 indicates strong confidence of that the defect exists.',
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'Name of the defect type. Supported values are: - `quality/defect_blurry` - `quality/defect_noisy` - `quality/defect_dark` - `quality/defect_faint` - `quality/defect_text_too_small` - `quality/defect_document_cutoff` - `quality/defect_text_cutoff` - `quality/defect_glare`',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect',
      description: 'Image Quality Defects',
    },
  )

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefect = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema = Type.Object(
  {
    detectedDefects: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresDetectedDefectSchema, {
        description: 'A list of detected defects.',
      }),
    ),
    qualityScore: Type.Optional(
      Type.Number({
        description: 'The overall quality score. Range `[0, 1]` where 1 is perfect quality.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores',
    description: 'Image Quality Scores for the page image',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScores = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageLineSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageLine',
    description:
      'A collection of tokens that a human would perceive as a line. Does not cross column boundaries, can be horizontal, vertical, etc.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageLine = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageLineSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageParagraph',
    description: 'A collection of lines that a human would perceive as a paragraph.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageParagraph = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3DocumentPageSymbol', description: 'A detected symbol.' },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageSymbol = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema = Type.Object(
  {
    colSpan: Type.Optional(Type.Integer({ description: 'How many columns this cell spans.' })),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    rowSpan: Type.Optional(Type.Integer({ description: 'How many rows this cell spans.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell',
    description: 'A cell representation inside the table.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableCell = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableCellSchema, {
        description: 'Cells that make up this row.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow',
    description: 'A row of table cells.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTableTableRow = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTableSchema = Type.Object(
  {
    bodyRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema, {
        description: 'Body rows of the table.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableTableRowSchema, {
        description: 'Header rows of the table.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTable',
    description: 'A table representation similar to HTML table structure.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTable = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTableSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('SPACE'),
          Type.Literal('WIDE_SPACE'),
          Type.Literal('HYPHEN'),
        ],
        { description: 'Detected break type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak',
    description: 'Detected break at the end of a Token.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreak = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema = Type.Object(
  {
    detectedBreak: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageTokenDetectedBreakSchema),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3DocumentPageToken', description: 'A detected token.' },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageToken = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema = Type.Object(
  {
    cols: Type.Optional(Type.Integer({ description: 'Number of columns in the matrix.' })),
    data: Type.Optional(Type.String({ description: 'The matrix data.' })),
    rows: Type.Optional(Type.Integer({ description: 'Number of rows in the matrix.' })),
    type: Type.Optional(
      Type.Integer({
        description:
          'This encodes information about what data type the matrix uses. For example, 0 (CV_8U) is an unsigned 8-bit image. For the full list of OpenCV primitive data types, please refer to https://docs.opencv.org/4.3.0/d1/d1b/group__core__hal__interface.html',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageMatrix',
    description:
      'Representation for transformation matrix, intended to be compatible and used with OpenCV format for image manipulation.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageMatrix = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema = Type.Object(
  {
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    type: Type.Optional(Type.String({ description: 'Type of the VisualElement.' })),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentPageVisualElement',
    description: 'Detected non-text visual elements e.g. checkbox, signature etc. on the page.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentPageVisualElement = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentPageSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageBlockSchema, {
        description:
          'A list of visually detected text blocks on the page. A block has a set of lines (collected into paragraphs) that have a common line-spacing and orientation.',
      }),
    ),
    detectedBarcodes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedBarcodeSchema, {
        description: 'A list of detected barcodes.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageDetectedLanguageSchema, {
        description: 'A list of detected languages together with confidence.',
      }),
    ),
    dimension: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageDimensionSchema),
    formFields: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageFormFieldSchema, {
        description: 'A list of visually detected form fields on the page.',
      }),
    ),
    image: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageImageSchema),
    imageQualityScores: Type.Optional(
      GoogleCloudDocumentaiV1beta3DocumentPageImageQualityScoresSchema,
    ),
    layout: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentPageLayoutSchema),
    lines: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageLineSchema, {
        description:
          'A list of visually detected text lines on the page. A collection of tokens that a human would perceive as a line.',
      }),
    ),
    pageNumber: Type.Optional(
      Type.Integer({
        description:
          '1-based index for current Page in a parent Document. Useful when a page is taken out of a Document for individual processing.',
      }),
    ),
    paragraphs: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageParagraphSchema, {
        description:
          'A list of visually detected text paragraphs on the page. A collection of lines that a human would perceive as a paragraph.',
      }),
    ),
    provenance: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema),
    symbols: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageSymbolSchema, {
        description: 'A list of visually detected symbols on the page.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageTableSchema, {
        description: 'A list of visually detected tables on the page.',
      }),
    ),
    tokens: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageTokenSchema, {
        description: 'A list of visually detected tokens on the page.',
      }),
    ),
    transforms: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageMatrixSchema, {
        description:
          'Transformation matrices that were applied to the original document image to produce Page.image.',
      }),
    ),
    visualElements: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageVisualElementSchema, {
        description:
          'A list of detected non-text visual elements e.g. checkbox, signature etc. on the page.',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3DocumentPage', description: 'A page in a Document.' },
)

export type GoogleCloudDocumentaiV1beta3DocumentPage = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentPageSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description: 'Human review state. e.g. `requested`, `succeeded`, `rejected`.',
      }),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the rejection reason when the state is `rejected`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview',
    description: 'Human Review information of the document.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReview = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentRevisionSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({
        description: 'If the change was made by a person specify the name or id of that person.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'The time that the revision was created, internally generated by doc proto storage at the time of create.',
      }),
    ),
    humanReview: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentRevisionHumanReviewSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Id of the revision, internally generated by doc proto storage. Unique within the context of the document.',
      }),
    ),
    parent: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The revisions that this revision is based on. This can include one or more parent (when documents are merged.) This field represents the index into the `revisions` field.',
      }),
    ),
    parentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The revisions that this revision is based on. Must include all the ids that have anything to do with this revision - eg. there are `provenance.parent.revision` fields that index into this field.',
      }),
    ),
    processor: Type.Optional(
      Type.String({
        description:
          'If the annotation was made by processor identify the processor by its resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentRevision',
    description: 'Contains past or forward revisions of this document.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentRevision = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentRevisionSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema = Type.Object(
  {
    shardCount: Type.Optional(Type.String({ description: 'Total number of shards.' })),
    shardIndex: Type.Optional(Type.String({ description: 'The 0-based index of this shard.' })),
    textOffset: Type.Optional(
      Type.String({
        description:
          'The index of the first character in Document.text in the overall document global text.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentShardInfo',
    description:
      'For a large document, sharding may be performed to produce several document shards. Each document shard contains this field to detail which shard it is.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentShardInfo = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema = Type.Object(
  {
    changedText: Type.Optional(
      Type.String({
        description: 'The text that replaces the text identified in the `text_anchor`.',
      }),
    ),
    provenance: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentProvenanceSchema, {
        description: 'The history of this annotation.',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentTextChange',
    description: 'This message is used for text changes aka. OCR corrections.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentTextChange = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema = Type.Object(
  {
    size: Type.Optional(Type.Number({ description: 'Font size for the text.' })),
    unit: Type.Optional(
      Type.String({
        description: 'Unit for the font size. Follows CSS naming (in, px, pt, etc.).',
      }),
    ),
  },
  { ref: 'GoogleCloudDocumentaiV1beta3DocumentStyleFontSize', description: 'Font size with unit.' },
)

export type GoogleCloudDocumentaiV1beta3DocumentStyleFontSize = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentStyleSchema = Type.Object(
  {
    backgroundColor: Type.Optional(GoogleTypeColorSchema),
    color: Type.Optional(GoogleTypeColorSchema),
    fontFamily: Type.Optional(
      Type.String({
        description:
          'Font family such as `Arial`, `Times New Roman`. https://www.w3schools.com/cssref/pr_font_font-family.asp',
      }),
    ),
    fontSize: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentStyleFontSizeSchema),
    fontWeight: Type.Optional(
      Type.String({
        description:
          'Font weight. Possible values are normal, bold, bolder, and lighter. https://www.w3schools.com/cssref/pr_font_weight.asp',
      }),
    ),
    textAnchor: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentTextAnchorSchema),
    textDecoration: Type.Optional(
      Type.String({
        description:
          'Text decoration. Follows CSS standard. https://www.w3schools.com/cssref/pr_text_text-decoration.asp',
      }),
    ),
    textStyle: Type.Optional(
      Type.String({
        description:
          'Text style. Possible values are normal, italic, and oblique. https://www.w3schools.com/cssref/pr_font_font-style.asp',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentStyle',
    description:
      'Annotation for common text style attributes. This adheres to CSS conventions as much as possible.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentStyle = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentStyleSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Optional. Inline document content, represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      }),
    ),
    entities: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentEntitySchema, {
        description:
          'A list of entities detected on Document.text. For document shards, entities in this list may cross shard boundaries.',
      }),
    ),
    entityRelations: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentEntityRelationSchema, {
        description: 'Placeholder. Relationship among Document.entities.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'An IANA published MIME type (also referred to as media type). For more information, see https://www.iana.org/assignments/media-types/media-types.xhtml.',
      }),
    ),
    pages: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentPageSchema, {
        description: 'Visual page layout for the Document.',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentRevisionSchema, {
        description: 'Placeholder. Revision history of this document.',
      }),
    ),
    shardInfo: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentShardInfoSchema),
    text: Type.Optional(
      Type.String({
        description: 'Optional. UTF-8 encoded text in reading order from the document.',
      }),
    ),
    textChanges: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentTextChangeSchema, {
        description:
          'Placeholder. A list of text corrections made to Document.text. This is usually used for annotating corrections to OCR mistakes. Text changes for a given revision may not overlap with each other.',
      }),
    ),
    textStyles: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentStyleSchema, {
        description: 'Styles for the Document.text.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Optional. Currently supports Google Cloud Storage URI of the form `gs://bucket_name/object_name`. Object versioning is not supported. See [Google Cloud Storage Request URIs](https://cloud.google.com/storage/docs/reference-uris) for more info.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3Document',
    description:
      'Document represents the canonical document resource in Document AI. It is an interchange format that provides insights into documents and allows for collaboration between users and Document AI to iterate and optimize for quality.',
  },
)

export type GoogleCloudDocumentaiV1beta3Document = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The individual values that this enum values type can include.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues',
    description: 'Defines the a list of enum values.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the property. Follows the same guidelines as the EntityType name.',
      }),
    ),
    occurrenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OCCURRENCE_TYPE_UNSPECIFIED'),
          Type.Literal('OPTIONAL_ONCE'),
          Type.Literal('OPTIONAL_MULTIPLE'),
          Type.Literal('REQUIRED_ONCE'),
          Type.Literal('REQUIRED_MULTIPLE'),
        ],
        {
          description:
            'Occurrence type limits the number of instances an entity type appears in the document.',
        },
      ),
    ),
    valueType: Type.Optional(
      Type.String({
        description:
          'A reference to the value type of the property. This type is subject to the same conventions as the `Entity.base_types` field.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty',
    description: 'Defines properties that can be part of the entity type.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema = Type.Object(
  {
    baseTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The entity type that this type is derived from. For now, one and only one should be set.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'User defined name for the type.' })),
    enumValues: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema),
    name: Type.Optional(
      Type.String({
        description:
          "Name of the type. It must be unique within the schema file and cannot be a 'Common Type'. Besides that we use the following naming conventions: - *use `snake_casing`* - name matching is case-sensitive - Maximum 64 characters. - Must start with a letter. - Allowed characters: ASCII letters `[a-z0-9_-]`. (For backward compatibility internal infrastructure and tooling can handle any ascii character) - The `/` is sometimes used to denote a property of a type. For example `line_item/amount`. This convention is deprecated, but will still be honored for backward compatibility.",
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema, {
        description: 'Description the nested structure, or composition of an entity.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType',
    description:
      'EntityType is the wrapper of a label of the corresponding model with detailed attributes and limitations for entity-based processors. Multiple types can also compose a dependency tree to represent nested types.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema = Type.Object(
  {
    documentAllowMultipleLabels: Type.Optional(
      Type.Boolean({
        description:
          'If true, on a given page, there can be multiple `document` annotations covering it.',
      }),
    ),
    documentSplitter: Type.Optional(
      Type.Boolean({
        description:
          'If true, a `document` entity type can be applied to subdocument ( splitting). Otherwise, it can only be applied to the entire document (classification).',
      }),
    ),
    prefixedNamingOnProperties: Type.Optional(
      Type.Boolean({
        description: 'If set, all the nested entities must be prefixed with the parents.',
      }),
    ),
    skipNamingValidation: Type.Optional(
      Type.Boolean({
        description:
          'If set, we will skip the naming format validation in the schema. So the string values in `DocumentSchema.EntityType.name` and `DocumentSchema.EntityType.Property.name` will not be checked.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata',
    description: 'Metadata for global schema behavior.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3DocumentSchemaSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the schema.' })),
    displayName: Type.Optional(Type.String({ description: 'Display name to show to users.' })),
    entityTypes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema, {
        description: 'Entity types of the schema.',
      }),
    ),
    metadata: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3DocumentSchema',
    description: 'The schema defines the output of the processed document by a processor.',
  },
)

export type GoogleCloudDocumentaiV1beta3DocumentSchema = Static<
  typeof GoogleCloudDocumentaiV1beta3DocumentSchemaSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorMetadata',
    description: 'The long running operation metadata for enable processor method.',
  },
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorRequest',
    description: 'Request message for the enable processor method.',
  },
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3EnableProcessorResponse',
    description:
      'Response message for the enable processor method. Intentionally empty proto for adding fields in future.',
  },
)

export type GoogleCloudDocumentaiV1beta3EnableProcessorResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3EnableProcessorResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema = Type.Object(
  {
    evaluationDocuments: Type.Optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest',
    description: 'Evaluates the given ProcessorVersion against the supplied documents.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema = Type.Object(
  {
    evaluation: Type.Optional(
      Type.String({ description: 'The resource name of the created evaluation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse',
    description: 'Metadata of the EvaluateProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluateProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema = Type.Object(
  {
    f1Score: Type.Optional(Type.Number({ description: 'The calculated f1 score.' })),
    falseNegativesCount: Type.Optional(
      Type.Integer({ description: 'The amount of false negatives.' }),
    ),
    falsePositivesCount: Type.Optional(
      Type.Integer({ description: 'The amount of false positives.' }),
    ),
    groundTruthDocumentCount: Type.Optional(
      Type.Integer({ description: 'The amount of documents with a ground truth occurrence.' }),
    ),
    groundTruthOccurrencesCount: Type.Optional(
      Type.Integer({ description: 'The amount of occurrences in ground truth documents.' }),
    ),
    precision: Type.Optional(Type.Number({ description: 'The calculated precision.' })),
    predictedDocumentCount: Type.Optional(
      Type.Integer({ description: 'The amount of documents with a predicted occurrence.' }),
    ),
    predictedOccurrencesCount: Type.Optional(
      Type.Integer({ description: 'The amount of occurrences in predicted documents.' }),
    ),
    recall: Type.Optional(Type.Number({ description: 'The calculated recall.' })),
    totalDocumentsCount: Type.Optional(
      Type.Integer({
        description: 'The amount of documents that had an occurrence of this label.',
      }),
    ),
    truePositivesCount: Type.Optional(
      Type.Integer({ description: 'The amount of true positives.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluationMetrics',
    description: 'Evaluation metrics, either in aggregate or about a specific entity.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluationMetrics = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema = Type.Object(
  {
    confidenceLevel: Type.Optional(Type.Number({ description: 'The confidence level.' })),
    metrics: Type.Optional(GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics',
    description: 'Evaluations metrics, at a specific confidence level.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema = Type.Object(
  {
    auprc: Type.Optional(
      Type.Number({
        description:
          'The calculated area under the precision recall curve (AUPRC), computed by integrating over all confidence thresholds.',
      }),
    ),
    auprcExact: Type.Optional(
      Type.Number({
        description:
          'The AUPRC for metrics with fuzzy matching disabled, i.e., exact matching only.',
      }),
    ),
    confidenceLevelMetrics: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema, {
        description: 'Metrics across confidence levels with fuzzy matching enabled.',
      }),
    ),
    confidenceLevelMetricsExact: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema, {
        description: 'Metrics across confidence levels with only exact matching.',
      }),
    ),
    estimatedCalibrationError: Type.Optional(
      Type.Number({
        description:
          'The Estimated Calibration Error (ECE) of the confidence of the predicted entities.',
      }),
    ),
    estimatedCalibrationErrorExact: Type.Optional(
      Type.Number({
        description:
          'The ECE for the predicted entities with fuzzy matching disabled, i.e., exact matching only.',
      }),
    ),
    metricsType: Type.Optional(
      Type.Union([Type.Literal('METRICS_TYPE_UNSPECIFIED'), Type.Literal('AGGREGATE')], {
        description: 'The metrics type for the label.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics',
    description: 'Metrics across multiple confidence levels.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationCountersSchema = Type.Object(
  {
    evaluatedDocumentsCount: Type.Optional(
      Type.Integer({ description: 'How many documents were used in the evaluation.' }),
    ),
    failedDocumentsCount: Type.Optional(
      Type.Integer({
        description:
          'How many documents were not included in the evaluation as Document AI failed to process them.',
      }),
    ),
    inputDocumentsCount: Type.Optional(
      Type.Integer({ description: 'How many documents were sent for evaluation.' }),
    ),
    invalidDocumentsCount: Type.Optional(
      Type.Integer({
        description:
          "How many documents were not included in the evaluation as they didn't pass validation.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluationCounters',
    description: 'Evaluation counters for the documents that were used.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluationCounters = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationCountersSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationSchema = Type.Object(
  {
    allEntitiesMetrics: Type.Optional(
      GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The time that the evaluation was created.' }),
    ),
    documentCounters: Type.Optional(GoogleCloudDocumentaiV1beta3EvaluationCountersSchema),
    entityMetrics: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
        { description: 'Metrics across confidence levels, for different entities.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({ description: 'The KMS key name used for encryption.' }),
    ),
    kmsKeyVersionName: Type.Optional(
      Type.String({ description: 'The KMS key version with which data is encrypted.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the evaluation. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}/evaluations/{evaluation}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3Evaluation',
    description: "An evaluation of a ProcessorVersion's performance.",
  },
)

export type GoogleCloudDocumentaiV1beta3Evaluation = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationSchema
>

export const GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema = Type.Object(
  {
    aggregateMetrics: Type.Optional(GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema),
    aggregateMetricsExact: Type.Optional(GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema),
    evaluation: Type.Optional(Type.String({ description: 'The resource name of the evaluation.' })),
    operation: Type.Optional(
      Type.String({
        description: 'The resource name of the Long Running Operation for the evaluation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3EvaluationReference',
    description: 'Gives a short summary of an evaluation, and links to the evaluation itself.',
  },
)

export type GoogleCloudDocumentaiV1beta3EvaluationReference = Static<
  typeof GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema = Type.Object(
  {
    locationId: Type.Optional(
      Type.String({ description: 'The location id, currently must be one of [us, eu].' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo',
    description: 'The location information about where the processor is available.',
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorTypeSchema = Type.Object(
  {
    allowCreation: Type.Optional(
      Type.Boolean({
        description:
          'Whether the processor type allows creation. If true, users can create a processor of this processor type. Otherwise, users need to request access.',
      }),
    ),
    availableLocations: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema, {
        description: 'The locations in which this processor is available.',
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'The processor category, used by UI to group processor types.' }),
    ),
    launchStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAUNCH_STAGE_UNSPECIFIED'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('PRELAUNCH'),
          Type.Literal('EARLY_ACCESS'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
        ],
        { description: 'Launch stage of the processor type' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the processor type. Format: `projects/{project}/processorTypes/{processor_type}`',
      }),
    ),
    sampleDocumentUris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A set of Cloud Storage URIs of sample documents for this processor.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessorType',
    description:
      'A processor type is responsible for performing a certain document understanding task on a certain type of document.',
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessorType = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessorTypeSchema
>

export const GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema = Type.Object(
  {
    processorTypes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema, {
        description: 'The list of processor types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse',
    description: 'Response message for fetch processor types.',
  },
)

export type GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3FetchProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata',
    description: 'The long running operation metadata for the ImportProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema = Type.Object(
  {
    processorVersionSource: Type.Optional(
      Type.String({ description: 'The source processor version to import from.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest',
    description:
      "The request message for the ImportProcessorVersion method. This method requires source processor version and destination processor are in the same location. This method requires Document AI Service Agent of the destination project in the source project's IAM with [Document AI Editor role](https://cloud.google.com/document-ai/docs/access-control/iam-roles). The destination project is specified as part of the `parent` field. The source project is specified as part of `source` field. The Service Agent for Document AI can be found in https://cloud.google.com/iam/docs/service-agents.",
  },
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema = Type.Object(
  {
    processorVersion: Type.Optional(
      Type.String({ description: 'The destination processor version name.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse',
    description: 'The response message for the ImportProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ImportProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema = Type.Object(
  {
    evaluations: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3EvaluationSchema, {
        description: 'The evaluations requested.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ListEvaluationsResponse',
    description: 'The response from ListEvaluations.',
  },
)

export type GoogleCloudDocumentaiV1beta3ListEvaluationsResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Points to the next page, otherwise empty.' }),
    ),
    processorTypes: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3ProcessorTypeSchema, {
        description: 'The processor types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse',
    description: 'Response message for list processor types.',
  },
)

export type GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema = Type.Object(
  {
    deprecationTime: Type.Optional(
      Type.String({ description: 'The time at which this processor version will be deprecated.' }),
    ),
    replacementProcessorVersion: Type.Optional(
      Type.String({
        description: 'If set, the processor version that will be used as a replacement.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo',
    description: 'Information about the upcoming deprecation of this processor version.',
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorVersionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time the processor version was created.' }),
    ),
    deprecationInfo: Type.Optional(
      GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema,
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display name of the processor version.' }),
    ),
    documentSchema: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchemaSchema),
    googleManaged: Type.Optional(
      Type.Boolean({ description: 'Denotes that this ProcessorVersion is managed by google.' }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({ description: 'The KMS key name used for encryption.' }),
    ),
    kmsKeyVersionName: Type.Optional(
      Type.String({ description: 'The KMS key version with which data is encrypted.' }),
    ),
    latestEvaluation: Type.Optional(GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the processor version. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processor_version}`',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DEPLOYED'),
          Type.Literal('DEPLOYING'),
          Type.Literal('UNDEPLOYED'),
          Type.Literal('UNDEPLOYING'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('FAILED'),
          Type.Literal('IMPORTING'),
        ],
        { description: 'The state of the processor version.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessorVersion',
    description:
      "A processor version is an implementation of a processor. Each processor can have multiple versions, pre-trained by Google internally or up-trained by the customer. At a time, a processor can only have one default version version. So the processor's behavior (when processing documents) is defined by a default version",
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessorVersion = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessorVersionSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Points to the next processor, otherwise empty.' }),
    ),
    processorVersions: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema, {
        description: 'The list of processors.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse',
    description: 'Response message for list processors.',
  },
)

export type GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessorSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The time the processor was created.' })),
    defaultProcessorVersion: Type.Optional(
      Type.String({ description: 'The default processor version.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the processor.' })),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'The KMS key used for encryption/decryption in CMEK scenarios. See https://cloud.google.com/security-key-management.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The resource name of the processor. Format: `projects/{project}/locations/{location}/processors/{processor}`',
        readOnly: true,
      }),
    ),
    processEndpoint: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The http endpoint that can be called to invoke processing.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLING'),
          Type.Literal('DISABLING'),
          Type.Literal('CREATING'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The state of the processor.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The processor type, e.g., `OCR_PROCESSOR`, `INVOICE_PROCESSOR`, etc. To get a list of processors types, see FetchProcessorTypes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3Processor',
    description:
      'The first-class citizen for Document AI. Each processor defines how to extract structural information from a document.',
  },
)

export type GoogleCloudDocumentaiV1beta3Processor = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessorSchema
>

export const GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Points to the next processor, otherwise empty.' }),
    ),
    processors: Type.Optional(
      Type.Array(GoogleCloudDocumentaiV1beta3ProcessorSchema, {
        description: 'The list of processors.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ListProcessorsResponse',
    description: 'Response message for list processors.',
  },
)

export type GoogleCloudDocumentaiV1beta3ListProcessorsResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema
>

export const GoogleCloudDocumentaiV1beta3RawDocumentSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'Inline document content.' })),
    mimeType: Type.Optional(
      Type.String({
        description: 'An IANA MIME type (RFC6838) indicating the nature and format of the content.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3RawDocument',
    description: 'Payload message of raw document content (bytes).',
  },
)

export type GoogleCloudDocumentaiV1beta3RawDocument = Static<
  typeof GoogleCloudDocumentaiV1beta3RawDocumentSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessRequestSchema = Type.Object(
  {
    document: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
    fieldMask: Type.Optional(
      Type.String({
        description:
          "Specifies which fields to include in ProcessResponse's document. Only supports top level document and pages field so it must be in the form of `{document_field_name}` or `pages.{page_field_name}`.",
      }),
    ),
    inlineDocument: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
    processOptions: Type.Optional(GoogleCloudDocumentaiV1beta3ProcessOptionsSchema),
    rawDocument: Type.Optional(GoogleCloudDocumentaiV1beta3RawDocumentSchema),
    skipHumanReview: Type.Optional(
      Type.Boolean({
        description:
          'Whether Human Review feature should be skipped for this request. Default to false.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessRequest',
    description: 'Request message for the process document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ProcessResponseSchema = Type.Object(
  {
    document: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
    humanReviewOperation: Type.Optional(
      Type.String({
        description:
          'The name of the operation triggered by the processed document. If the human review process is not triggered, this field will be empty. It has the same response type and metadata as the long running operation returned by ReviewDocument method.',
      }),
    ),
    humanReviewStatus: Type.Optional(GoogleCloudDocumentaiV1beta3HumanReviewStatusSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ProcessResponse',
    description: 'Response message for the process document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ProcessResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ProcessResponseSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema),
    createTime: Type.Optional(Type.String({ description: 'The creation time of the operation.' })),
    questionId: Type.Optional(Type.String({ description: 'The Crowd Compute question ID.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Used only when Operation.done is false.' },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'A message providing more details about the current state of processing. For example, the error message if the operation is failed.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The last update time of the operation.' }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata',
    description: 'The long running operation metadata for review document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentOperationMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema = Type.Object(
  {
    document: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
    documentSchema: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchemaSchema),
    enableSchemaValidation: Type.Optional(
      Type.Boolean({
        description: 'Whether the validation should be performed on the ad-hoc review request.',
      }),
    ),
    inlineDocument: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchema),
    priority: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('URGENT')], {
        description: 'The priority of the human review task.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentRequest',
    description: 'Request message for review document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentRequestSchema
>

export const GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema = Type.Object(
  {
    gcsDestination: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage uri for the human reviewed document if the review is succeeded.',
      }),
    ),
    rejectionReason: Type.Optional(
      Type.String({ description: 'The reason why the review is rejected by reviewer.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('REJECTED'), Type.Literal('SUCCEEDED')],
        { description: 'The state of the review operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3ReviewDocumentResponse',
    description: 'Response message for review document method.',
  },
)

export type GoogleCloudDocumentaiV1beta3ReviewDocumentResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3ReviewDocumentResponseSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata',
    description: 'The long running operation metadata for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema = Type.Object(
  {
    defaultProcessorVersion: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of child ProcessorVersion to use as default. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{version}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest',
    description: 'Request message for the set default processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse',
    description: 'Response message for set default processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3SetDefaultProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema =
  Type.Object(
    {
      datasetErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of dataset errors.' }),
      ),
      datasetErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information for the dataset as a whole. A maximum of 10 dataset errors will be returned. A single dataset error is terminal for training.',
        }),
      ),
      documentErrorCount: Type.Optional(
        Type.Integer({ description: 'The total number of document errors.' }),
      ),
      documentErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Error information pertaining to specific documents. A maximum of 10 document errors will be returned. Any document with errors will not be used throughout training.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation',
      description:
        'The dataset validation information. This includes any and all errors with documents and the dataset.',
    },
  )

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidation = Static<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema = Type.Object(
  {
    commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema),
    testDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
    trainingDatasetValidation: Type.Optional(
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataDatasetValidationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata',
    description: 'The metadata that represents a processor version being created.',
  },
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema = Type.Object(
  {
    testDocuments: Type.Optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
    trainingDocuments: Type.Optional(GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData',
    description: 'The input data used to train a new `ProcessorVersion`.',
  },
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData = Static<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema = Type.Object(
  {
    baseProcessorVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The processor version to use as a base for training. This processor version must be a child of `parent`. Format: `projects/{project}/locations/{location}/processors/{processor}/processorVersions/{processorVersion}`.',
      }),
    ),
    documentSchema: Type.Optional(GoogleCloudDocumentaiV1beta3DocumentSchemaSchema),
    inputData: Type.Optional(
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
    ),
    processorVersion: Type.Optional(GoogleCloudDocumentaiV1beta3ProcessorVersionSchema),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest',
    description: 'Request message for the create processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema = Type.Object(
  {
    processorVersion: Type.Optional(
      Type.String({
        description: 'The resource name of the processor version produced by training.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse',
    description: 'The response for the TrainProcessorVersion method.',
  },
)

export type GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3TrainProcessorVersionResponseSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema = Type.Object(
  { commonMetadata: Type.Optional(GoogleCloudDocumentaiV1beta3CommonOperationMetadataSchema) },
  {
    ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata',
    description: 'The long running operation metadata for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadata = Static<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionMetadataSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest',
    description: 'Request message for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequest = Static<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionRequestSchema
>

export const GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse',
    description: 'Response message for the undeploy processor version method.',
  },
)

export type GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponse = Static<
  typeof GoogleCloudDocumentaiV1beta3UndeployProcessorVersionResponseSchema
>

export const GoogleCloudLocationLocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudLocationLocation',
    description: 'A resource that represents Google Cloud Platform location.',
  },
)

export type GoogleCloudLocationLocation = Static<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(GoogleCloudLocationLocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'GoogleCloudLocationListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type GoogleCloudLocationListLocationsResponse = Static<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
