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

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: Type.Optional(
      Type.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata',
    description: 'Metadata of a CreateInstruction operation.',
  },
)

export type GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when export dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata',
    description: 'Metadata of an ExportData operation.',
  },
)

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = Type.Object(
  {
    exampleCount: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1LabelStats',
    description: 'Statistics about annotation specs.',
  },
)

export type GoogleCloudDatalabelingV1alpha1LabelStats = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1GcsDestination',
    description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
  },
)

export type GoogleCloudDatalabelingV1alpha1GcsDestination = Static<
  typeof GoogleCloudDatalabelingV1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = Type.Object(
  {
    outputFolderUri: Type.Optional(
      Type.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1GcsFolderDestination',
    description: 'Export folder destination of the data.',
  },
)

export type GoogleCloudDatalabelingV1alpha1GcsFolderDestination = Static<
  typeof GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDatalabelingV1alpha1GcsDestinationSchema),
    gcsFolderDestination: Type.Optional(GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1OutputConfig',
    description: 'The configuration of output data.',
  },
)

export type GoogleCloudDatalabelingV1alpha1OutputConfig = Static<
  typeof GoogleCloudDatalabelingV1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples exported successfully.' }),
    ),
    labelStats: Type.Optional(GoogleCloudDatalabelingV1alpha1LabelStatsSchema),
    outputConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1OutputConfigSchema),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to export' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse',
    description: 'Response used for ExportDataset longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = Type.Object(
  {
    annotatedDatasetDescription: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: Type.Optional(
      Type.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: Type.Optional(
      Type.String({ description: 'Required. Instruction resource name.' }),
    ),
    labelGroup: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: Type.Optional(
      Type.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig',
    description: 'Configuration for how human labeling task should be done.',
  },
)

export type GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig = Static<
  typeof GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when import dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata',
    description: 'Metadata of an ImportData operation.',
  },
)

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of imported dataset.' }),
    ),
    importCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples imported successfully.' }),
    ),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to import' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse',
    description: 'Response used for ImportData longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata',
      description: 'Details of LabelImageBoundingPoly operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata',
      description: 'Metadata of a LabelImageClassification operation.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageOrientedBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata',
    description: 'Details of LabelImagePolyline operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata',
      description: 'Details of a LabelImageSegmentation operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata',
      description: 'Details of a LabelTextClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata',
      description: 'Details of a LabelTextEntityExtraction operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata',
      description: 'Details of a LabelVideoClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata',
    description: 'Details of a LabelVideoEvent operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata',
      description: 'Details of a LabelVideoObjectDetection operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata',
      description: 'Details of a LabelVideoObjectTracking operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({ description: 'Output only. Progress of label operation. Range: [0, 100].' }),
    ),
    textClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: Type.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1alpha1LabelOperationMetadata',
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export type GoogleCloudDatalabelingV1alpha1LabelOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = Type.Object(
  {
    exampleCount: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelStats',
    description: 'Statistics about annotation specs.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelStats = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    instructionMessage: Type.Optional(
      Type.String({ description: 'Optional. Instruction message showed on contributors UI.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1BoundingPolyConfig',
    description: 'Config for image bounding poly (and bounding box) human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1BoundingPolyConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = Type.Object(
  {
    annotationSpecSets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
      }),
    ),
    clipLength: Type.Optional(
      Type.Integer({
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
      }),
    ),
    overlapLength: Type.Optional(
      Type.Integer({
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1EventConfig',
    description: 'Config for video event human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1EventConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1EventConfigSchema
>

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = Type.Object(
  {
    annotatedDatasetDescription: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: Type.Optional(
      Type.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: Type.Optional(
      Type.String({ description: 'Required. Instruction resource name.' }),
    ),
    labelGroup: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: Type.Optional(
      Type.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1HumanAnnotationConfig',
    description: 'Configuration for how human labeling task should be done.',
  },
)

export type GoogleCloudDatalabelingV1beta1HumanAnnotationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = Type.Object(
  {
    allowMultiLabel: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
      }),
    ),
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    answerAggregationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STRING_AGGREGATION_TYPE_UNSPECIFIED'),
          Type.Literal('MAJORITY_VOTE'),
          Type.Literal('UNANIMOUS_VOTE'),
          Type.Literal('NO_AGGREGATION'),
        ],
        { description: 'Optional. The type of how to aggregate answers.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImageClassificationConfig',
    description: 'Config for image classification human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImageClassificationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    extractionFrameRate: Type.Optional(
      Type.Number({
        description: 'Required. Number of frames per second to be extracted from the video.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ObjectDetectionConfig',
    description:
      'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
  },
)

export type GoogleCloudDatalabelingV1beta1ObjectDetectionConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    clipLength: Type.Optional(
      Type.Integer({
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
      }),
    ),
    overlapLength: Type.Optional(
      Type.Integer({
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ObjectTrackingConfig',
    description: 'Config for video object tracking human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1ObjectTrackingConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    instructionMessage: Type.Optional(
      Type.String({ description: 'Optional. Instruction message showed on contributors UI.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1PolylineConfig',
    description: 'Config for image polyline human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1PolylineConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1PolylineConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({
        description:
          'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
      }),
    ),
    instructionMessage: Type.Optional(
      Type.String({ description: 'Instruction message showed on labelers UI.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SegmentationConfig',
    description: 'Config for image segmentation',
  },
)

export type GoogleCloudDatalabelingV1beta1SegmentationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1SegmentationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = Type.Object(
  {
    enableLabelSentimentSelection: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SentimentConfig',
    description: 'Config for setting up sentiments.',
  },
)

export type GoogleCloudDatalabelingV1beta1SentimentConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1SentimentConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = Type.Object(
  {
    allowMultiLabel: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
      }),
    ),
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    sentimentConfig: Type.Optional(GoogleCloudDatalabelingV1beta1SentimentConfigSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TextClassificationConfig',
    description: 'Config for text classification human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1TextClassificationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig',
    description: 'Config for text entity extraction human labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = Type.Object(
  {
    allowMultiLabel: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
      }),
    ),
    annotationSpecSet: Type.Optional(
      Type.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig',
    description: 'Annotation spec set with the setting of allowing multi labels or not.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = Type.Object(
  {
    annotationSpecSetConfigs: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema, {
        description:
          'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
      }),
    ),
    applyShotDetection: Type.Optional(
      Type.Boolean({ description: 'Optional. Option to apply shot detection on the video.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoClassificationConfig',
    description:
      'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoClassificationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = Type.Object(
  {
    boundingPolyConfig: Type.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    eventConfig: Type.Optional(GoogleCloudDatalabelingV1beta1EventConfigSchema),
    humanAnnotationConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    imageClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    objectDetectionConfig: Type.Optional(GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema),
    objectTrackingConfig: Type.Optional(GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema),
    polylineConfig: Type.Optional(GoogleCloudDatalabelingV1beta1PolylineConfigSchema),
    segmentationConfig: Type.Optional(GoogleCloudDatalabelingV1beta1SegmentationConfigSchema),
    textClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
    textEntityExtractionConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
    ),
    videoClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata',
    description: 'Metadata on AnnotatedDataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = Type.Object(
  {
    annotationSource: Type.Optional(
      Type.Union([Type.Literal('ANNOTATION_SOURCE_UNSPECIFIED'), Type.Literal('OPERATOR')], {
        description: 'Output only. Source of the annotation.',
      }),
    ),
    annotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE_CLASSIFICATION_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_POLY_ANNOTATION'),
          Type.Literal('IMAGE_POLYLINE_ANNOTATION'),
          Type.Literal('IMAGE_SEGMENTATION_ANNOTATION'),
          Type.Literal('VIDEO_SHOTS_CLASSIFICATION_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_TRACKING_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_DETECTION_ANNOTATION'),
          Type.Literal('VIDEO_EVENT_ANNOTATION'),
          Type.Literal('TEXT_CLASSIFICATION_ANNOTATION'),
          Type.Literal('TEXT_ENTITY_EXTRACTION_ANNOTATION'),
          Type.Literal('GENERAL_CLASSIFICATION_ANNOTATION'),
        ],
        {
          description:
            'Output only. Type of the annotation. It is specified when starting labeling task.',
        },
      ),
    ),
    blockingResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
      }),
    ),
    completedExampleCount: Type.Optional(
      Type.String({
        description:
          'Output only. Number of examples that have annotation in the annotated dataset.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time the AnnotatedDataset was created.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
      }),
    ),
    exampleCount: Type.Optional(
      Type.String({ description: 'Output only. Number of examples in the annotated dataset.' }),
    ),
    labelStats: Type.Optional(GoogleCloudDatalabelingV1beta1LabelStatsSchema),
    metadata: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotatedDataset',
    description:
      'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotatedDataset = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Array(Type.String(), { description: 'Comments from contributors.' }),
    ),
    labelVotes: Type.Optional(
      Type.Integer({ description: 'The total number of contributors that choose this label.' }),
    ),
    score: Type.Optional(
      Type.Number({
        description:
          'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
      }),
    ),
    totalVotes: Type.Optional(
      Type.Integer({ description: 'The total number of contributors that answer this question.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1OperatorMetadata',
    description: 'General information useful for labels coming from contributors.',
  },
)

export type GoogleCloudDatalabelingV1beta1OperatorMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1OperatorMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = Type.Object(
  { operatorMetadata: Type.Optional(GoogleCloudDatalabelingV1beta1OperatorMetadataSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotationMetadata',
    description: 'Additional information associated with the annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
      }),
    ),
    index: Type.Optional(
      Type.Integer({
        description:
          'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpec',
    description:
      'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpec = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSchema
>

export const GoogleCloudDatalabelingV1beta1VertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Integer({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Integer({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Vertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export type GoogleCloudDatalabelingV1beta1Vertex = Static<
  typeof GoogleCloudDatalabelingV1beta1VertexSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1BoundingPoly',
    description: 'A bounding polygon in the image.',
  },
)

export type GoogleCloudDatalabelingV1beta1BoundingPoly = Static<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudDatalabelingV1beta1NormalizedVertex = Static<
  typeof GoogleCloudDatalabelingV1beta1NormalizedVertexSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly',
    description: 'Normalized bounding polygon.',
  },
)

export type GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly = Static<
  typeof GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    boundingPoly: Type.Optional(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
    normalizedBoundingPoly: Type.Optional(
      GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation',
    description:
      'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = Type.Object(
  { annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation',
    description: 'Image classification annotation definition.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = Type.Object(
  {
    normalizedVertices: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema, {
        description: 'The normalized polyline vertices.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1NormalizedPolyline', description: 'Normalized polyline.' },
)

export type GoogleCloudDatalabelingV1beta1NormalizedPolyline = Static<
  typeof GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineSchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1VertexSchema, {
        description: 'The polyline vertices.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Polyline',
    description: 'A line with multiple line segments.',
  },
)

export type GoogleCloudDatalabelingV1beta1Polyline = Static<
  typeof GoogleCloudDatalabelingV1beta1PolylineSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    normalizedPolyline: Type.Optional(GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema),
    polyline: Type.Optional(GoogleCloudDatalabelingV1beta1PolylineSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation',
    description: 'A polyline for the image annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = Type.Object(
  {
    annotationColors: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatalabelingV1beta1AnnotationSpecSchema, {
        description:
          'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
      }),
    ),
    imageBytes: Type.Optional(
      Type.String({ description: "A byte string of a full image's color map." }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'Image format.' })),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation',
    description: 'Image segmentation annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = Type.Object(
  { annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TextClassificationAnnotation',
    description: 'Text classification annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1TextClassificationAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = Type.Object(
  {
    end: Type.Optional(Type.Integer({ description: 'End position (exclusive).' })),
    start: Type.Optional(Type.Integer({ description: 'Start position (inclusive).' })),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SequentialSegment',
    description: 'Start and end position in a sequence (e.g. text segment).',
  },
)

export type GoogleCloudDatalabelingV1beta1SequentialSegment = Static<
  typeof GoogleCloudDatalabelingV1beta1SequentialSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    sequentialSegment: Type.Optional(GoogleCloudDatalabelingV1beta1SequentialSegmentSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation',
    description: 'Text entity extraction annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'End of the time segment (exclusive), represented as the duration since the example start.',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Start of the time segment (inclusive), represented as the duration since the example start.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TimeSegment',
    description: 'A time period inside of an example that has a time dimension (e.g. video).',
  },
)

export type GoogleCloudDatalabelingV1beta1TimeSegment = Static<
  typeof GoogleCloudDatalabelingV1beta1TimeSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    timeSegment: Type.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation',
    description: 'Video classification annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    timeSegment: Type.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoEventAnnotation',
    description: 'Video event annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoEventAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = Type.Object(
  {
    boundingPoly: Type.Optional(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
    normalizedBoundingPoly: Type.Optional(
      GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: Type.Optional(
      Type.String({
        description: 'The time offset of this frame relative to the beginning of the video.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ObjectTrackingFrame',
    description: 'Video frame level annotation for object detection and tracking.',
  },
)

export type GoogleCloudDatalabelingV1beta1ObjectTrackingFrame = Static<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    objectTrackingFrames: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema, {
        description: 'The list of frames where this object track appears.',
      }),
    ),
    timeSegment: Type.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation',
    description: 'Video object tracking annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = Type.Object(
  {
    imageBoundingPolyAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema,
    ),
    imageClassificationAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema,
    ),
    imagePolylineAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema,
    ),
    imageSegmentationAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema,
    ),
    textClassificationAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema,
    ),
    textEntityExtractionAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema,
    ),
    videoClassificationAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema,
    ),
    videoEventAnnotation: Type.Optional(GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema),
    videoObjectTrackingAnnotation: Type.Optional(
      GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotationValue',
    description: 'Annotation value for an example.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotationValue = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationValueSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = Type.Object(
  {
    annotationMetadata: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema),
    annotationSentiment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_SENTIMENT_UNSPECIFIED'),
          Type.Literal('NEGATIVE'),
          Type.Literal('POSITIVE'),
        ],
        { description: 'Output only. Sentiment for this annotation.' },
      ),
    ),
    annotationSource: Type.Optional(
      Type.Union([Type.Literal('ANNOTATION_SOURCE_UNSPECIFIED'), Type.Literal('OPERATOR')], {
        description: 'Output only. The source of the annotation.',
      }),
    ),
    annotationValue: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationValueSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Annotation',
    description:
      'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
  },
)

export type GoogleCloudDatalabelingV1beta1Annotation = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = Type.Object(
  {
    annotationSpecs: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema, {
        description:
          'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
      }),
    ),
    blockingResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpecSet',
    description:
      'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
  },
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSet = Static<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema
>

export const GoogleCloudDatalabelingV1beta1AttemptSchema = Type.Object(
  {
    attemptTime: Type.Optional(Type.String()),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, { description: 'Details of errors that occurred.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Attempt',
    description: 'Records a failed evaluation job run.',
  },
)

export type GoogleCloudDatalabelingV1beta1Attempt = Static<
  typeof GoogleCloudDatalabelingV1beta1AttemptSchema
>

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = Type.Object(
  {
    inputUri: Type.Optional(
      Type.String({
        description:
          'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1BigQuerySource',
    description:
      'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
  },
)

export type GoogleCloudDatalabelingV1beta1BigQuerySource = Static<
  typeof GoogleCloudDatalabelingV1beta1BigQuerySourceSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = Type.Object(
  {
    iouThreshold: Type.Optional(
      Type.Number({
        description:
          'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions',
    description: 'Options regarding evaluation between bounding boxes.',
  },
)

export type GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions = Static<
  typeof GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = Type.Object(
  {
    isMultiLabel: Type.Optional(
      Type.Boolean({ description: 'Whether the classification task is multi-label or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ClassificationMetadata',
    description: 'Metadata for classification annotations.',
  },
)

export type GoogleCloudDatalabelingV1beta1ClassificationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    itemCount: Type.Optional(
      Type.Integer({
        description:
          "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
      }),
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry' },
)

export type GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry = Static<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema
>

export const GoogleCloudDatalabelingV1beta1RowSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    entries: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema, {
        description:
          'A list of the confusion matrix entries. One entry for each possible predicted label.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Row',
    description:
      'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
  },
)

export type GoogleCloudDatalabelingV1beta1Row = Static<
  typeof GoogleCloudDatalabelingV1beta1RowSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = Type.Object(
  { row: Type.Optional(Type.Array(GoogleCloudDatalabelingV1beta1RowSchema)) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ConfusionMatrix',
    description:
      'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
  },
)

export type GoogleCloudDatalabelingV1beta1ConfusionMatrix = Static<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema
>

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = Type.Object(
  {
    confidenceThreshold: Type.Optional(
      Type.Number({
        description:
          "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
      }),
    ),
    f1Score: Type.Optional(Type.Number({ description: 'Harmonic mean of recall and precision.' })),
    f1ScoreAt1: Type.Optional(
      Type.Number({ description: 'The harmonic mean of recall_at1 and precision_at1.' }),
    ),
    f1ScoreAt5: Type.Optional(
      Type.Number({ description: 'The harmonic mean of recall_at5 and precision_at5.' }),
    ),
    precision: Type.Optional(Type.Number({ description: 'Precision value.' })),
    precisionAt1: Type.Optional(
      Type.Number({
        description: 'Precision value for entries with label that has highest score.',
      }),
    ),
    precisionAt5: Type.Optional(
      Type.Number({
        description: 'Precision value for entries with label that has highest 5 scores.',
      }),
    ),
    recall: Type.Optional(Type.Number({ description: 'Recall value.' })),
    recallAt1: Type.Optional(
      Type.Number({ description: 'Recall value for entries with label that has highest score.' }),
    ),
    recallAt5: Type.Optional(
      Type.Number({
        description: 'Recall value for entries with label that has highest 5 scores.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry' },
)

export type GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry = Static<
  typeof GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema
>

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = Type.Object(
  {
    annotationSpec: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    areaUnderCurve: Type.Optional(
      Type.Number({
        description:
          'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
      }),
    ),
    confidenceMetricsEntries: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema, {
        description:
          'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
      }),
    ),
    meanAveragePrecision: Type.Optional(
      Type.Number({ description: 'Mean average prcision of this curve.' }),
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1PrCurve' },
)

export type GoogleCloudDatalabelingV1beta1PrCurve = Static<
  typeof GoogleCloudDatalabelingV1beta1PrCurveSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = Type.Object(
  {
    confusionMatrix: Type.Optional(GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema),
    prCurve: Type.Optional(GoogleCloudDatalabelingV1beta1PrCurveSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ClassificationMetrics',
    description: 'Metrics calculated for a classification model.',
  },
)

export type GoogleCloudDatalabelingV1beta1ClassificationMetrics = Static<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = Type.Object(
  { annotationSpecSet: Type.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest',
    description: 'Request message for CreateAnnotationSpecSet.',
  },
)

export type GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = Type.Object(
  {
    inputUri: Type.Optional(
      Type.String({
        description:
          'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description: 'Required. The format of the source file. Only "text/csv" is supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1GcsSource',
    description: 'Source of the Cloud Storage file to be imported.',
  },
)

export type GoogleCloudDatalabelingV1beta1GcsSource = Static<
  typeof GoogleCloudDatalabelingV1beta1GcsSourceSchema
>

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1TextMetadata', description: 'Metadata for the text.' },
)

export type GoogleCloudDatalabelingV1beta1TextMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1TextMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE_CLASSIFICATION_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_POLY_ANNOTATION'),
          Type.Literal('IMAGE_POLYLINE_ANNOTATION'),
          Type.Literal('IMAGE_SEGMENTATION_ANNOTATION'),
          Type.Literal('VIDEO_SHOTS_CLASSIFICATION_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_TRACKING_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_DETECTION_ANNOTATION'),
          Type.Literal('VIDEO_EVENT_ANNOTATION'),
          Type.Literal('TEXT_CLASSIFICATION_ANNOTATION'),
          Type.Literal('TEXT_ENTITY_EXTRACTION_ANNOTATION'),
          Type.Literal('GENERAL_CLASSIFICATION_ANNOTATION'),
        ],
        {
          description:
            'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
        },
      ),
    ),
    bigquerySource: Type.Optional(GoogleCloudDatalabelingV1beta1BigQuerySourceSchema),
    classificationMetadata: Type.Optional(
      GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema,
    ),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('TEXT'),
          Type.Literal('GENERAL_DATA'),
        ],
        { description: 'Required. Data type must be specifed when user tries to import data.' },
      ),
    ),
    gcsSource: Type.Optional(GoogleCloudDatalabelingV1beta1GcsSourceSchema),
    textMetadata: Type.Optional(GoogleCloudDatalabelingV1beta1TextMetadataSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1InputConfig',
    description: 'The configuration of input data, including data type, location, etc.',
  },
)

export type GoogleCloudDatalabelingV1beta1InputConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1InputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1DatasetSchema = Type.Object(
  {
    blockingResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the dataset.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time the dataset is created.' }),
    ),
    dataItemCount: Type.Optional(
      Type.String({ description: 'Output only. The number of data items in the dataset.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the dataset. Maximum of 64 characters.',
      }),
    ),
    inputConfigs: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1InputConfigSchema, {
        description:
          'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
      }),
    ),
    lastMigrateTime: Type.Optional(
      Type.String({
        description:
          'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Dataset',
    description:
      'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1Dataset = Static<
  typeof GoogleCloudDatalabelingV1beta1DatasetSchema
>

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = Type.Object(
  { dataset: Type.Optional(GoogleCloudDatalabelingV1beta1DatasetSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CreateDatasetRequest',
    description: 'Request message for CreateDataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1CreateDatasetRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = Type.Object(
  {
    boundingBoxEvaluationOptions: Type.Optional(
      GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1EvaluationConfig',
    description:
      'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
  },
)

export type GoogleCloudDatalabelingV1beta1EvaluationConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'Required. An email address to send alerts to.' }),
    ),
    minAcceptableMeanAveragePrecision: Type.Optional(
      Type.Number({
        description:
          "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig',
    description:
      'Provides details for how an evaluation job sends email alerts based on the results of a run.',
  },
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = Type.Object(
  {
    bigqueryImportKeys: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
      }),
    ),
    boundingPolyConfig: Type.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    evaluationConfig: Type.Optional(GoogleCloudDatalabelingV1beta1EvaluationConfigSchema),
    evaluationJobAlertConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema,
    ),
    exampleCount: Type.Optional(
      Type.Integer({
        description:
          'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
      }),
    ),
    exampleSamplePercentage: Type.Optional(
      Type.Number({
        description:
          'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
      }),
    ),
    humanAnnotationConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    imageClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    inputConfig: Type.Optional(GoogleCloudDatalabelingV1beta1InputConfigSchema),
    textClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1EvaluationJobConfig',
    description:
      'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
  },
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = Type.Object(
  {
    annotationSpecSet: Type.Optional(
      Type.String({
        description:
          'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      }),
    ),
    attempts: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AttemptSchema, {
        description:
          'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when this evaluation job was created.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Required. Description of the job. The description can be up to 25,000 characters long.',
      }),
    ),
    evaluationJobConfig: Type.Optional(GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema),
    labelMissingGroundTruth: Type.Optional(
      Type.Boolean({
        description:
          "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
      }),
    ),
    modelVersion: Type.Optional(
      Type.String({
        description:
          'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description:
          'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('STOPPED'),
        ],
        { description: 'Output only. Describes the current state of the job.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1EvaluationJob',
    description:
      'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
  },
)

export type GoogleCloudDatalabelingV1beta1EvaluationJob = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobSchema
>

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = Type.Object(
  { job: Type.Optional(GoogleCloudDatalabelingV1beta1EvaluationJobSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest',
    description: 'Request message for CreateEvaluationJob.',
  },
)

export type GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: Type.Optional(
      Type.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CreateInstructionMetadata',
    description: 'Metadata of a CreateInstruction operation.',
  },
)

export type GoogleCloudDatalabelingV1beta1CreateInstructionMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = Type.Object(
  {
    gcsFileUri: Type.Optional(
      Type.String({ description: 'CSV file for the instruction. Only gcs path is allowed.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CsvInstruction',
    description:
      'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
  },
)

export type GoogleCloudDatalabelingV1beta1CsvInstruction = Static<
  typeof GoogleCloudDatalabelingV1beta1CsvInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = Type.Object(
  {
    gcsFileUri: Type.Optional(
      Type.String({ description: 'PDF file for the instruction. Only gcs path is allowed.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1PdfInstruction',
    description: 'Instruction from a PDF file.',
  },
)

export type GoogleCloudDatalabelingV1beta1PdfInstruction = Static<
  typeof GoogleCloudDatalabelingV1beta1PdfInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1InstructionSchema = Type.Object(
  {
    blockingResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the instruction.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time of instruction.' }),
    ),
    csvInstruction: Type.Optional(GoogleCloudDatalabelingV1beta1CsvInstructionSchema),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('TEXT'),
          Type.Literal('GENERAL_DATA'),
        ],
        { description: 'Required. The data type of this instruction.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the instruction. Maximum of 64 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    pdfInstruction: Type.Optional(GoogleCloudDatalabelingV1beta1PdfInstructionSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update time of instruction.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Instruction',
    description:
      'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
  },
)

export type GoogleCloudDatalabelingV1beta1Instruction = Static<
  typeof GoogleCloudDatalabelingV1beta1InstructionSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = Type.Object(
  { instruction: Type.Optional(GoogleCloudDatalabelingV1beta1InstructionSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1CreateInstructionRequest',
    description: 'Request message for CreateInstruction.',
  },
)

export type GoogleCloudDatalabelingV1beta1CreateInstructionRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = Type.Object(
  {
    imageThumbnail: Type.Optional(
      Type.String({ description: 'A byte string of a thumbnail image.' }),
    ),
    imageUri: Type.Optional(Type.String({ description: 'Image uri from the user bucket.' })),
    mimeType: Type.Optional(Type.String({ description: 'Image format.' })),
    signedUri: Type.Optional(
      Type.String({ description: 'Signed uri of the image file in the service bucket.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImagePayload',
    description: 'Container of information about an image.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImagePayload = Static<
  typeof GoogleCloudDatalabelingV1beta1ImagePayloadSchema
>

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = Type.Object(
  { textContent: Type.Optional(Type.String({ description: 'Text content.' })) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1TextPayload',
    description: 'Container of information about a piece of text.',
  },
)

export type GoogleCloudDatalabelingV1beta1TextPayload = Static<
  typeof GoogleCloudDatalabelingV1beta1TextPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: 'A byte string of the video frame.' })),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoThumbnail',
    description: 'Container of information of a video thumbnail.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoThumbnail = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoThumbnailSchema
>

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = Type.Object(
  {
    frameRate: Type.Optional(Type.Number({ description: 'FPS of the video.' })),
    mimeType: Type.Optional(Type.String({ description: 'Video format.' })),
    signedUri: Type.Optional(
      Type.String({ description: 'Signed uri of the video file in the service bucket.' }),
    ),
    videoThumbnails: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema, {
        description: 'The list of video thumbnails.',
      }),
    ),
    videoUri: Type.Optional(Type.String({ description: 'Video uri from the user bucket.' })),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1VideoPayload',
    description: 'Container of information of a video.',
  },
)

export type GoogleCloudDatalabelingV1beta1VideoPayload = Static<
  typeof GoogleCloudDatalabelingV1beta1VideoPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1DataItemSchema = Type.Object(
  {
    imagePayload: Type.Optional(GoogleCloudDatalabelingV1beta1ImagePayloadSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
      }),
    ),
    textPayload: Type.Optional(GoogleCloudDatalabelingV1beta1TextPayloadSchema),
    videoPayload: Type.Optional(GoogleCloudDatalabelingV1beta1VideoPayloadSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1DataItem',
    description: 'DataItem is a piece of data, without annotation. For example, an image.',
  },
)

export type GoogleCloudDatalabelingV1beta1DataItem = Static<
  typeof GoogleCloudDatalabelingV1beta1DataItemSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = Type.Object(
  { prCurve: Type.Optional(GoogleCloudDatalabelingV1beta1PrCurveSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics',
    description: 'Metrics calculated for an image object detection (bounding box) model.',
  },
)

export type GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics = Static<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = Type.Object(
  {
    classificationMetrics: Type.Optional(GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema),
    objectDetectionMetrics: Type.Optional(
      GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
    ),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1EvaluationMetrics' },
)

export type GoogleCloudDatalabelingV1beta1EvaluationMetrics = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNOTATION_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE_CLASSIFICATION_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION'),
          Type.Literal('IMAGE_BOUNDING_POLY_ANNOTATION'),
          Type.Literal('IMAGE_POLYLINE_ANNOTATION'),
          Type.Literal('IMAGE_SEGMENTATION_ANNOTATION'),
          Type.Literal('VIDEO_SHOTS_CLASSIFICATION_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_TRACKING_ANNOTATION'),
          Type.Literal('VIDEO_OBJECT_DETECTION_ANNOTATION'),
          Type.Literal('VIDEO_EVENT_ANNOTATION'),
          Type.Literal('TEXT_CLASSIFICATION_ANNOTATION'),
          Type.Literal('TEXT_ENTITY_EXTRACTION_ANNOTATION'),
          Type.Literal('GENERAL_CLASSIFICATION_ANNOTATION'),
        ],
        {
          description:
            'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
        },
      ),
    ),
    config: Type.Optional(GoogleCloudDatalabelingV1beta1EvaluationConfigSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp for when this evaluation was created.' }),
    ),
    evaluatedItemCount: Type.Optional(
      Type.String({
        description:
          'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
      }),
    ),
    evaluationJobRunTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
      }),
    ),
    evaluationMetrics: Type.Optional(GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Evaluation',
    description:
      "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
  },
)

export type GoogleCloudDatalabelingV1beta1Evaluation = Static<
  typeof GoogleCloudDatalabelingV1beta1EvaluationSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AnnotationSchema, {
        description:
          'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
      }),
    ),
    imagePayload: Type.Optional(GoogleCloudDatalabelingV1beta1ImagePayloadSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
      }),
    ),
    textPayload: Type.Optional(GoogleCloudDatalabelingV1beta1TextPayloadSchema),
    videoPayload: Type.Optional(GoogleCloudDatalabelingV1beta1VideoPayloadSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1Example',
    description:
      'An Example is a piece of data and its annotation. For example, an image with label "house".',
  },
)

export type GoogleCloudDatalabelingV1beta1Example = Static<
  typeof GoogleCloudDatalabelingV1beta1ExampleSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = Type.Object(
  {
    groundTruthExample: Type.Optional(GoogleCloudDatalabelingV1beta1ExampleSchema),
    modelCreatedExamples: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ExampleSchema, {
        description: 'Predictions by the model for the input.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ExampleComparison',
    description:
      'Example comparisons comparing ground truth output and predictions for a specific input.',
  },
)

export type GoogleCloudDatalabelingV1beta1ExampleComparison = Static<
  typeof GoogleCloudDatalabelingV1beta1ExampleComparisonSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when export dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata',
    description: 'Metadata of an ExportData operation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1GcsDestination',
    description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
  },
)

export type GoogleCloudDatalabelingV1beta1GcsDestination = Static<
  typeof GoogleCloudDatalabelingV1beta1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = Type.Object(
  {
    outputFolderUri: Type.Optional(
      Type.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1GcsFolderDestination',
    description: 'Export folder destination of the data.',
  },
)

export type GoogleCloudDatalabelingV1beta1GcsFolderDestination = Static<
  typeof GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDatalabelingV1beta1GcsDestinationSchema),
    gcsFolderDestination: Type.Optional(GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1OutputConfig',
    description: 'The configuration of output data.',
  },
)

export type GoogleCloudDatalabelingV1beta1OutputConfig = Static<
  typeof GoogleCloudDatalabelingV1beta1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples exported successfully.' }),
    ),
    labelStats: Type.Optional(GoogleCloudDatalabelingV1beta1LabelStatsSchema),
    outputConfig: Type.Optional(GoogleCloudDatalabelingV1beta1OutputConfigSchema),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to export' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ExportDataOperationResponse',
    description: 'Response used for ExportDataset longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ExportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
      }),
    ),
    filter: Type.Optional(
      Type.String({ description: 'Optional. Filter is not supported at this moment.' }),
    ),
    outputConfig: Type.Optional(GoogleCloudDatalabelingV1beta1OutputConfigSchema),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ExportDataRequest',
    description: 'Request message for ExportData API.',
  },
)

export type GoogleCloudDatalabelingV1beta1ExportDataRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1ExportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata',
    description: 'Metadata describing the feedback from the operator.',
  },
)

export type GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata',
    description: 'Metadata describing the feedback from the labeling task requester.',
  },
)

export type GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'String content of the feedback. Maximum of 10000 characters.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Create time.' })),
    image: Type.Optional(
      Type.String({
        description:
          "The image storing this feedback if the feedback is an image representing operator's comments.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
      }),
    ),
    operatorFeedbackMetadata: Type.Optional(
      GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
    ),
    requesterFeedbackMetadata: Type.Optional(
      GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1FeedbackMessage',
    description: 'A feedback message inside a feedback thread.',
  },
)

export type GoogleCloudDatalabelingV1beta1FeedbackMessage = Static<
  typeof GoogleCloudDatalabelingV1beta1FeedbackMessageSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'When the thread is created' })),
    lastUpdateTime: Type.Optional(Type.String({ description: 'When the thread is last updated.' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('FEEDBACK_THREAD_STATUS_UNSPECIFIED'),
        Type.Literal('NEW'),
        Type.Literal('REPLIED'),
      ]),
    ),
    thumbnail: Type.Optional(Type.String({ description: 'An image thumbnail of this thread.' })),
  },
  { ref: 'GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata' },
)

export type GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = Type.Object(
  {
    feedbackThreadMetadata: Type.Optional(
      GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1FeedbackThread',
    description: 'A feedback thread of a certain labeling task on a certain annotated dataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1FeedbackThread = Static<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when import dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata',
    description: 'Metadata of an ImportData operation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of imported dataset.' }),
    ),
    importCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples imported successfully.' }),
    ),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to import' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImportDataOperationResponse',
    description: 'Response used for ImportData longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = Type.Object(
  {
    inputConfig: Type.Optional(GoogleCloudDatalabelingV1beta1InputConfigSchema),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ImportDataRequest',
    description: 'Request message for ImportData API.',
  },
)

export type GoogleCloudDatalabelingV1beta1ImportDataRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1ImportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata',
      description: 'Details of LabelImageBoundingPoly operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata',
      description: 'Metadata of a LabelImageClassification operation.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageOrientedBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata',
    description: 'Details of LabelImagePolyline operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = Type.Object(
  {
    basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    boundingPolyConfig: Type.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('CLASSIFICATION'),
          Type.Literal('BOUNDING_BOX'),
          Type.Literal('ORIENTED_BOUNDING_BOX'),
          Type.Literal('BOUNDING_POLY'),
          Type.Literal('POLYLINE'),
          Type.Literal('SEGMENTATION'),
        ],
        { description: 'Required. The type of image labeling task.' },
      ),
    ),
    imageClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    polylineConfig: Type.Optional(GoogleCloudDatalabelingV1beta1PolylineConfigSchema),
    segmentationConfig: Type.Optional(GoogleCloudDatalabelingV1beta1SegmentationConfigSchema),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelImageRequest',
    description: 'Request message for starting an image labeling task.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelImageRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata',
      description: 'Details of a LabelImageSegmentation operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata',
      description: 'Details of a LabelTextClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata',
      description: 'Details of a LabelTextEntityExtraction operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata',
      description: 'Details of a LabelVideoClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata',
    description: 'Details of a LabelVideoEvent operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata',
      description: 'Details of a LabelVideoObjectDetection operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata',
      description: 'Details of a LabelVideoObjectTracking operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({ description: 'Output only. Progress of label operation. Range: [0, 100].' }),
    ),
    textClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: Type.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelOperationMetadata',
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = Type.Object(
  {
    basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('TEXT_CLASSIFICATION'),
          Type.Literal('TEXT_ENTITY_EXTRACTION'),
        ],
        { description: 'Required. The type of text labeling task.' },
      ),
    ),
    textClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
    textEntityExtractionConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelTextRequest',
    description: 'Request message for LabelText.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelTextRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelTextRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = Type.Object(
  {
    basicConfig: Type.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    eventConfig: Type.Optional(GoogleCloudDatalabelingV1beta1EventConfigSchema),
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('CLASSIFICATION'),
          Type.Literal('OBJECT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('EVENT'),
        ],
        { description: 'Required. The type of video labeling task.' },
      ),
    ),
    objectDetectionConfig: Type.Optional(GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema),
    objectTrackingConfig: Type.Optional(GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema),
    videoClassificationConfig: Type.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1LabelVideoRequest',
    description: 'Request message for LabelVideo.',
  },
)

export type GoogleCloudDatalabelingV1beta1LabelVideoRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = Type.Object(
  {
    annotatedDatasets: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema, {
        description: 'The list of annotated datasets to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse',
    description: 'Results of listing annotated datasets for a dataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = Type.Object(
  {
    annotationSpecSets: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema, {
        description: 'The list of annotation spec sets.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse',
    description: 'Results of listing annotation spec set under a project.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = Type.Object(
  {
    dataItems: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1DataItemSchema, {
        description: 'The list of data items to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListDataItemsResponse',
    description: 'Results of listing data items in a dataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListDataItemsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1DatasetSchema, {
        description: 'The list of datasets to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListDatasetsResponse',
    description: 'Results of listing datasets within a project.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListDatasetsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = Type.Object(
  {
    evaluationJobs: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1EvaluationJobSchema, {
        description: 'The list of evaluation jobs to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse',
    description: 'Results for listing evaluation jobs.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = Type.Object(
  {
    examples: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ExampleSchema, {
        description: 'The list of examples to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListExamplesResponse',
    description: 'Results of listing Examples in and annotated dataset.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListExamplesResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = Type.Object(
  {
    feedbackMessages: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema, {
        description: 'The list of feedback messages to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse',
    description: 'Results for listing FeedbackMessages.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = Type.Object(
  {
    feedbackThreads: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema, {
        description: 'The list of feedback threads to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse',
    description: 'Results for listing FeedbackThreads.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1InstructionSchema, {
        description: 'The list of Instructions to return.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1ListInstructionsResponse',
    description: 'Results of listing instructions under a project.',
  },
)

export type GoogleCloudDatalabelingV1beta1ListInstructionsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest',
    description: 'Request message for PauseEvaluationJob.',
  },
)

export type GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest',
    description: 'Request message ResumeEvaluationJob.',
  },
)

export type GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = Type.Object(
  {
    evaluations: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1EvaluationSchema, {
        description: 'The list of evaluations matching the search.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse',
    description: 'Results of searching evaluations.',
  },
)

export type GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest',
    description: 'Request message of SearchExampleComparisons.',
  },
)

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest = Static<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = Type.Object(
  {
    exampleComparisons: Type.Optional(
      Type.Array(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema, {
        description: 'A list of example comparisons matching the search criteria.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse',
    description: 'Results of searching example comparisons.',
  },
)

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse = Static<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: Type.Optional(
      Type.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata',
    description: 'Metadata of a CreateInstruction operation.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when export dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata',
    description: 'Metadata of an ExportData operation.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = Type.Object(
  {
    exampleCount: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1LabelStats',
    description: 'Statistics about annotation specs.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1LabelStats = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1GcsDestination',
    description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1GcsDestination = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = Type.Object(
  {
    outputFolderUri: Type.Optional(
      Type.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination',
    description: 'Export folder destination of the data.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema),
    gcsFolderDestination: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1OutputConfig',
    description: 'The configuration of output data.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1OutputConfig = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples exported successfully.' }),
    ),
    labelStats: Type.Optional(GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema),
    outputConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to export' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse',
    description: 'Response used for ExportDataset longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema =
  Type.Object(
    {
      createTime: Type.Optional(
        Type.String({ description: 'Timestamp when generate report request was created.' }),
      ),
      dataset: Type.Optional(
        Type.String({
          description:
            'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata',
      description: 'Metadata of an GenerateAnalysisReport operation.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = Type.Object(
  {
    annotatedDatasetDescription: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: Type.Optional(
      Type.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: Type.Optional(
      Type.String({ description: 'Required. Instruction resource name.' }),
    ),
    labelGroup: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: Type.Optional(
      Type.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig',
    description: 'Configuration for how human labeling task should be done.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when import dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata',
    description: 'Metadata of an ImportData operation.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of imported dataset.' }),
    ),
    importCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples imported successfully.' }),
    ),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to import' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse',
    description: 'Response used for ImportData longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata',
      description: 'Details of LabelImageBoundingPoly operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata',
      description: 'Metadata of a LabelImageClassification operation.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageOrientedBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  Static<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata',
      description: 'Details of LabelImagePolyline operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata',
      description: 'Details of a LabelImageSegmentation operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata',
      description: 'Details of a LabelTextClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata',
      description: 'Details of a LabelTextEntityExtraction operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata',
      description: 'Details of a LabelVideoClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata',
    description: 'Details of a LabelVideoEvent operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata',
      description: 'Details of a LabelVideoObjectDetection operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata',
      description: 'Details of a LabelVideoObjectTracking operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({ description: 'Output only. Progress of label operation. Range: [0, 100].' }),
    ),
    textClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: Type.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata',
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export type GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: Type.Optional(
      Type.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata',
    description: 'Metadata of a CreateInstruction operation.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when export dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata',
    description: 'Metadata of an ExportData operation.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = Type.Object(
  {
    exampleCount: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1LabelStats',
    description: 'Statistics about annotation specs.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1LabelStats = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = Type.Object(
  {
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1GcsDestination',
    description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1GcsDestination = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = Type.Object(
  {
    outputFolderUri: Type.Optional(
      Type.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination',
    description: 'Export folder destination of the data.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema),
    gcsFolderDestination: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1OutputConfig',
    description: 'The configuration of output data.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1OutputConfig = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples exported successfully.' }),
    ),
    labelStats: Type.Optional(GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema),
    outputConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to export' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse',
    description: 'Response used for ExportDataset longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = Type.Object(
  {
    annotatedDatasetDescription: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: Type.Optional(
      Type.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: Type.Optional(
      Type.String({ description: 'Required. Instruction resource name.' }),
    ),
    labelGroup: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: Type.Optional(
      Type.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: Type.Optional(
      Type.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig',
    description: 'Configuration for how human labeling task should be done.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when import dataset request was created.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata',
    description: 'Metadata of an ImportData operation.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({ description: 'Ouptut only. The name of imported dataset.' }),
    ),
    importCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of examples imported successfully.' }),
    ),
    totalCount: Type.Optional(
      Type.Integer({ description: 'Output only. Total number of examples requested to import' }),
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse',
    description: 'Response used for ImportData longrunning operation.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata',
      description: 'Details of LabelImageBoundingPoly operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata',
      description: 'Metadata of a LabelImageClassification operation.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata',
      description: 'Details of a LabelImageOrientedBoundingBox operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  Static<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata',
      description: 'Details of LabelImagePolyline operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata',
      description: 'Details of a LabelImageSegmentation operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata',
      description: 'Details of a LabelTextClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata',
      description: 'Details of a LabelTextEntityExtraction operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata',
      description: 'Details of a LabelVideoClassification operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema = Type.Object(
  { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata',
    description: 'Details of a LabelVideoEvent operation metadata.',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata',
      description: 'Details of a LabelVideoObjectDetection operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Type.Object(
    { basicConfig: Type.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    {
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata',
      description: 'Details of a LabelVideoObjectTracking operation metadata.',
    },
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = Type.Object(
  {
    annotatedDataset: Type.Optional(
      Type.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: Type.Optional(
      Type.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({ description: 'Output only. Progress of label operation. Range: [0, 100].' }),
    ),
    textClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: Type.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata',
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export type GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata = Static<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema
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
