import { t } from 'elysia'

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: t.Optional(
      t.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of a CreateInstruction operation.' },
)

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when export dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ExportData operation.' },
)

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = t.Object(
  {
    exampleCount: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  { description: 'Statistics about annotation specs.' },
)

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = t.Object(
  {
    mimeType: t.Optional(
      t.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: t.Optional(
      t.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  { description: 'Export destination of the data.Only gcs path is allowed in output_uri.' },
)

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = t.Object(
  {
    outputFolderUri: t.Optional(
      t.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  { description: 'Export folder destination of the data.' },
)

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = t.Object(
  {
    gcsDestination: t.Optional(GoogleCloudDatalabelingV1alpha1GcsDestinationSchema),
    gcsFolderDestination: t.Optional(GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema),
  },
  { description: 'The configuration of output data.' },
)

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: t.Optional(
      t.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples exported successfully.',
      }),
    ),
    labelStats: t.Optional(GoogleCloudDatalabelingV1alpha1LabelStatsSchema),
    outputConfig: t.Optional(GoogleCloudDatalabelingV1alpha1OutputConfigSchema),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to export',
      }),
    ),
  },
  { description: 'Response used for ExportDataset longrunning operation.' },
)

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = t.Object(
  {
    annotatedDatasetDescription: t.Optional(
      t.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: t.Optional(
      t.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: t.Optional(t.String({ description: 'Required. Instruction resource name.' })),
    labelGroup: t.Optional(
      t.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: t.Optional(
      t.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Configuration for how human labeling task should be done.' },
)

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when import dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ImportData operation.' },
)

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = t.Object(
  {
    dataset: t.Optional(t.String({ description: 'Ouptut only. The name of imported dataset.' })),
    importCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples imported successfully.',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to import',
      }),
    ),
  },
  { description: 'Response used for ImportData longrunning operation.' },
)

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelImageBoundingBox operation metadata.' },
)

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of LabelImageBoundingPoly operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Metadata of a LabelImageClassification operation.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of LabelImagePolyline operation metadata.' },
)

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageSegmentation operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextEntityExtraction operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelVideoEvent operation metadata.' },
)

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectDetection operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectTracking operation metadata.' },
  )

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Progress of label operation. Range: [0, 100].',
      }),
    ),
    textClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: t.Optional(
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = t.Object(
  {
    exampleCount: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  { description: 'Statistics about annotation specs.' },
)

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    instructionMessage: t.Optional(
      t.String({ description: 'Optional. Instruction message showed on contributors UI.' }),
    ),
  },
  { description: 'Config for image bounding poly (and bounding box) human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = t.Object(
  {
    annotationSpecSets: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
      }),
    ),
    clipLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
      }),
    ),
    overlapLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
      }),
    ),
  },
  { description: 'Config for video event human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = t.Object(
  {
    annotatedDatasetDescription: t.Optional(
      t.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: t.Optional(
      t.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: t.Optional(t.String({ description: 'Required. Instruction resource name.' })),
    labelGroup: t.Optional(
      t.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: t.Optional(
      t.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Configuration for how human labeling task should be done.' },
)

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = t.Object(
  {
    allowMultiLabel: t.Optional(
      t.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
      }),
    ),
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    answerAggregationType: t.Optional(
      t.UnionEnum(
        [
          'STRING_AGGREGATION_TYPE_UNSPECIFIED',
          'MAJORITY_VOTE',
          'UNANIMOUS_VOTE',
          'NO_AGGREGATION',
        ],
        { description: 'Optional. The type of how to aggregate answers.', default: undefined },
      ),
    ),
  },
  { description: 'Config for image classification human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    extractionFrameRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'Required. Number of frames per second to be extracted from the video.',
      }),
    ),
  },
  {
    description:
      'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
  },
)

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    clipLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
      }),
    ),
    overlapLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
      }),
    ),
  },
  { description: 'Config for video object tracking human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    instructionMessage: t.Optional(
      t.String({ description: 'Optional. Instruction message showed on contributors UI.' }),
    ),
  },
  { description: 'Config for image polyline human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({
        description:
          'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
      }),
    ),
    instructionMessage: t.Optional(
      t.String({ description: 'Instruction message showed on labelers UI.' }),
    ),
  },
  { description: 'Config for image segmentation' },
)

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = t.Object(
  {
    enableLabelSentimentSelection: t.Optional(
      t.Boolean({
        description:
          'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
      }),
    ),
  },
  { description: 'Config for setting up sentiments.' },
)

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = t.Object(
  {
    allowMultiLabel: t.Optional(
      t.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
      }),
    ),
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
    sentimentConfig: t.Optional(GoogleCloudDatalabelingV1beta1SentimentConfigSchema),
  },
  { description: 'Config for text classification human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
  },
  { description: 'Config for text entity extraction human labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = t.Object(
  {
    allowMultiLabel: t.Optional(
      t.Boolean({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
      }),
    ),
    annotationSpecSet: t.Optional(
      t.String({ description: 'Required. Annotation spec set resource name.' }),
    ),
  },
  { description: 'Annotation spec set with the setting of allowing multi labels or not.' },
)

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = t.Object(
  {
    annotationSpecSetConfigs: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema, {
        description:
          'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
      }),
    ),
    applyShotDetection: t.Optional(
      t.Boolean({ description: 'Optional. Option to apply shot detection on the video.' }),
    ),
  },
  {
    description:
      'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
  },
)

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = t.Object(
  {
    boundingPolyConfig: t.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    eventConfig: t.Optional(GoogleCloudDatalabelingV1beta1EventConfigSchema),
    humanAnnotationConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    imageClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    objectDetectionConfig: t.Optional(GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema),
    objectTrackingConfig: t.Optional(GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema),
    polylineConfig: t.Optional(GoogleCloudDatalabelingV1beta1PolylineConfigSchema),
    segmentationConfig: t.Optional(GoogleCloudDatalabelingV1beta1SegmentationConfigSchema),
    textClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
    textEntityExtractionConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
    ),
    videoClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
    ),
  },
  { description: 'Metadata on AnnotatedDataset.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = t.Object(
  {
    annotationSource: t.Optional(
      t.UnionEnum(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR'], {
        description: 'Output only. Source of the annotation.',
        default: undefined,
      }),
    ),
    annotationType: t.Optional(
      t.UnionEnum(
        [
          'ANNOTATION_TYPE_UNSPECIFIED',
          'IMAGE_CLASSIFICATION_ANNOTATION',
          'IMAGE_BOUNDING_BOX_ANNOTATION',
          'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
          'IMAGE_BOUNDING_POLY_ANNOTATION',
          'IMAGE_POLYLINE_ANNOTATION',
          'IMAGE_SEGMENTATION_ANNOTATION',
          'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
          'VIDEO_OBJECT_TRACKING_ANNOTATION',
          'VIDEO_OBJECT_DETECTION_ANNOTATION',
          'VIDEO_EVENT_ANNOTATION',
          'TEXT_CLASSIFICATION_ANNOTATION',
          'TEXT_ENTITY_EXTRACTION_ANNOTATION',
          'GENERAL_CLASSIFICATION_ANNOTATION',
        ],
        {
          description:
            'Output only. Type of the annotation. It is specified when starting labeling task.',
          default: undefined,
        },
      ),
    ),
    blockingResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
      }),
    ),
    completedExampleCount: t.Optional(
      t.String({
        description:
          'Output only. Number of examples that have annotation in the annotated dataset.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Time the AnnotatedDataset was created.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
      }),
    ),
    exampleCount: t.Optional(
      t.String({ description: 'Output only. Number of examples in the annotated dataset.' }),
    ),
    labelStats: t.Optional(GoogleCloudDatalabelingV1beta1LabelStatsSchema),
    metadata: t.Optional(GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema),
    name: t.Optional(
      t.String({
        description:
          'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
      }),
    ),
  },
  {
    description:
      'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
  },
)

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = t.Object(
  {
    comments: t.Optional(t.Array(t.String(), { description: 'Comments from contributors.' })),
    labelVotes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of contributors that choose this label.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
      }),
    ),
    totalVotes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of contributors that answer this question.',
      }),
    ),
  },
  { description: 'General information useful for labels coming from contributors.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = t.Object(
  { operatorMetadata: t.Optional(GoogleCloudDatalabelingV1beta1OperatorMetadataSchema) },
  { description: 'Additional information associated with the annotation.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
      }),
    ),
  },
  {
    description:
      'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
  },
)

export const GoogleCloudDatalabelingV1beta1VertexSchema = t.Object(
  {
    x: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X coordinate.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Y coordinate.',
      }),
    ),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  },
)

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1VertexSchema, {
        description: 'The bounding polygon vertices.',
      }),
    ),
  },
  { description: 'A bounding polygon in the image.' },
)

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema, {
        description: 'The bounding polygon normalized vertices.',
      }),
    ),
  },
  { description: 'Normalized bounding polygon.' },
)

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    boundingPoly: t.Optional(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
    normalizedBoundingPoly: t.Optional(GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema),
  },
  {
    description:
      'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
  },
)

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = t.Object(
  { annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema) },
  { description: 'Image classification annotation definition.' },
)

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = t.Object(
  {
    normalizedVertices: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema, {
        description: 'The normalized polyline vertices.',
      }),
    ),
  },
  { description: 'Normalized polyline.' },
)

export const GoogleCloudDatalabelingV1beta1PolylineSchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1VertexSchema, {
        description: 'The polyline vertices.',
      }),
    ),
  },
  { description: 'A line with multiple line segments.' },
)

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    normalizedPolyline: t.Optional(GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema),
    polyline: t.Optional(GoogleCloudDatalabelingV1beta1PolylineSchema),
  },
  { description: 'A polyline for the image annotation.' },
)

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = t.Object(
  {
    annotationColors: t.Optional(
      t.Record(t.String(), GoogleCloudDatalabelingV1beta1AnnotationSpecSchema, {
        description:
          'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
      }),
    ),
    imageBytes: t.Optional(
      t.String({ format: 'byte', description: "A byte string of a full image's color map." }),
    ),
    mimeType: t.Optional(t.String({ description: 'Image format.' })),
  },
  { description: 'Image segmentation annotation.' },
)

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = t.Object(
  { annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema) },
  { description: 'Text classification annotation.' },
)

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = t.Object(
  {
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'End position (exclusive).',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Start position (inclusive).',
      }),
    ),
  },
  { description: 'Start and end position in a sequence (e.g. text segment).' },
)

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    sequentialSegment: t.Optional(GoogleCloudDatalabelingV1beta1SequentialSegmentSchema),
  },
  { description: 'Text entity extraction annotation.' },
)

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'End of the time segment (exclusive), represented as the duration since the example start.',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Start of the time segment (inclusive), represented as the duration since the example start.',
      }),
    ),
  },
  { description: 'A time period inside of an example that has a time dimension (e.g. video).' },
)

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    timeSegment: t.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  { description: 'Video classification annotation.' },
)

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    timeSegment: t.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  { description: 'Video event annotation.' },
)

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = t.Object(
  {
    boundingPoly: t.Optional(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
    normalizedBoundingPoly: t.Optional(GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema),
    timeOffset: t.Optional(
      t.String({
        description: 'The time offset of this frame relative to the beginning of the video.',
      }),
    ),
  },
  { description: 'Video frame level annotation for object detection and tracking.' },
)

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    objectTrackingFrames: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema, {
        description: 'The list of frames where this object track appears.',
      }),
    ),
    timeSegment: t.Optional(GoogleCloudDatalabelingV1beta1TimeSegmentSchema),
  },
  { description: 'Video object tracking annotation.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = t.Object(
  {
    imageBoundingPolyAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema,
    ),
    imageClassificationAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema,
    ),
    imagePolylineAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema,
    ),
    imageSegmentationAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema,
    ),
    textClassificationAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema,
    ),
    textEntityExtractionAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema,
    ),
    videoClassificationAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema,
    ),
    videoEventAnnotation: t.Optional(GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema),
    videoObjectTrackingAnnotation: t.Optional(
      GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema,
    ),
  },
  { description: 'Annotation value for an example.' },
)

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = t.Object(
  {
    annotationMetadata: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema),
    annotationSentiment: t.Optional(
      t.UnionEnum(['ANNOTATION_SENTIMENT_UNSPECIFIED', 'NEGATIVE', 'POSITIVE'], {
        description: 'Output only. Sentiment for this annotation.',
        default: undefined,
      }),
    ),
    annotationSource: t.Optional(
      t.UnionEnum(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR'], {
        description: 'Output only. The source of the annotation.',
        default: undefined,
      }),
    ),
    annotationValue: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationValueSchema),
    name: t.Optional(
      t.String({
        description:
          'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
      }),
    ),
  },
  {
    description:
      'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
  },
)

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = t.Object(
  {
    annotationSpecs: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema, {
        description:
          'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
      }),
    ),
    blockingResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      }),
    ),
  },
  {
    description:
      'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
  },
)

export const GoogleCloudDatalabelingV1beta1AttemptSchema = t.Object(
  {
    attemptTime: t.Optional(t.String()),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, { description: 'Details of errors that occurred.' }),
    ),
  },
  { description: 'Records a failed evaluation job run.' },
)

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = t.Object(
  {
    inputUri: t.Optional(
      t.String({
        description:
          'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
      }),
    ),
  },
  {
    description:
      'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
  },
)

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = t.Object(
  {
    iouThreshold: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
      }),
    ),
  },
  { description: 'Options regarding evaluation between bounding boxes.' },
)

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = t.Object(
  {
    isMultiLabel: t.Optional(
      t.Boolean({ description: 'Whether the classification task is multi-label or not.' }),
    ),
  },
  { description: 'Metadata for classification annotations.' },
)

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = t.Object({
  annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
  itemCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
    }),
  ),
})

export const GoogleCloudDatalabelingV1beta1RowSchema = t.Object(
  {
    annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
    entries: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema, {
        description:
          'A list of the confusion matrix entries. One entry for each possible predicted label.',
      }),
    ),
  },
  {
    description:
      'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
  },
)

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = t.Object(
  { row: t.Optional(t.Array(GoogleCloudDatalabelingV1beta1RowSchema)) },
  {
    description:
      'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
  },
)

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = t.Object({
  confidenceThreshold: t.Optional(
    t.Number({
      format: 'float',
      description:
        "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
    }),
  ),
  f1Score: t.Optional(
    t.Number({ format: 'float', description: 'Harmonic mean of recall and precision.' }),
  ),
  f1ScoreAt1: t.Optional(
    t.Number({
      format: 'float',
      description: 'The harmonic mean of recall_at1 and precision_at1.',
    }),
  ),
  f1ScoreAt5: t.Optional(
    t.Number({
      format: 'float',
      description: 'The harmonic mean of recall_at5 and precision_at5.',
    }),
  ),
  precision: t.Optional(t.Number({ format: 'float', description: 'Precision value.' })),
  precisionAt1: t.Optional(
    t.Number({
      format: 'float',
      description: 'Precision value for entries with label that has highest score.',
    }),
  ),
  precisionAt5: t.Optional(
    t.Number({
      format: 'float',
      description: 'Precision value for entries with label that has highest 5 scores.',
    }),
  ),
  recall: t.Optional(t.Number({ format: 'float', description: 'Recall value.' })),
  recallAt1: t.Optional(
    t.Number({
      format: 'float',
      description: 'Recall value for entries with label that has highest score.',
    }),
  ),
  recallAt5: t.Optional(
    t.Number({
      format: 'float',
      description: 'Recall value for entries with label that has highest 5 scores.',
    }),
  ),
})

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = t.Object({
  annotationSpec: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
  areaUnderCurve: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
    }),
  ),
  confidenceMetricsEntries: t.Optional(
    t.Array(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema, {
      description:
        'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
    }),
  ),
  meanAveragePrecision: t.Optional(
    t.Number({ format: 'float', description: 'Mean average prcision of this curve.' }),
  ),
})

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = t.Object(
  {
    confusionMatrix: t.Optional(GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema),
    prCurve: t.Optional(GoogleCloudDatalabelingV1beta1PrCurveSchema),
  },
  { description: 'Metrics calculated for a classification model.' },
)

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = t.Object(
  { annotationSpecSet: t.Optional(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema) },
  { description: 'Request message for CreateAnnotationSpecSet.' },
)

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = t.Object(
  {
    inputUri: t.Optional(
      t.String({
        description:
          'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description: 'Required. The format of the source file. Only "text/csv" is supported.',
      }),
    ),
  },
  { description: 'Source of the Cloud Storage file to be imported.' },
)

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
      }),
    ),
  },
  { description: 'Metadata for the text.' },
)

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = t.Object(
  {
    annotationType: t.Optional(
      t.UnionEnum(
        [
          'ANNOTATION_TYPE_UNSPECIFIED',
          'IMAGE_CLASSIFICATION_ANNOTATION',
          'IMAGE_BOUNDING_BOX_ANNOTATION',
          'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
          'IMAGE_BOUNDING_POLY_ANNOTATION',
          'IMAGE_POLYLINE_ANNOTATION',
          'IMAGE_SEGMENTATION_ANNOTATION',
          'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
          'VIDEO_OBJECT_TRACKING_ANNOTATION',
          'VIDEO_OBJECT_DETECTION_ANNOTATION',
          'VIDEO_EVENT_ANNOTATION',
          'TEXT_CLASSIFICATION_ANNOTATION',
          'TEXT_ENTITY_EXTRACTION_ANNOTATION',
          'GENERAL_CLASSIFICATION_ANNOTATION',
        ],
        {
          description:
            'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
          default: undefined,
        },
      ),
    ),
    bigquerySource: t.Optional(GoogleCloudDatalabelingV1beta1BigQuerySourceSchema),
    classificationMetadata: t.Optional(GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema),
    dataType: t.Optional(
      t.UnionEnum(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA'], {
        description: 'Required. Data type must be specifed when user tries to import data.',
        default: undefined,
      }),
    ),
    gcsSource: t.Optional(GoogleCloudDatalabelingV1beta1GcsSourceSchema),
    textMetadata: t.Optional(GoogleCloudDatalabelingV1beta1TextMetadataSchema),
  },
  { description: 'The configuration of input data, including data type, location, etc.' },
)

export const GoogleCloudDatalabelingV1beta1DatasetSchema = t.Object(
  {
    blockingResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the dataset.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Output only. Time the dataset is created.' })),
    dataItemCount: t.Optional(
      t.String({ description: 'Output only. The number of data items in the dataset.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The display name of the dataset. Maximum of 64 characters.',
      }),
    ),
    inputConfigs: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1InputConfigSchema, {
        description:
          'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
      }),
    ),
    lastMigrateTime: t.Optional(
      t.String({
        description:
          'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
      }),
    ),
  },
  {
    description:
      'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
  },
)

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = t.Object(
  { dataset: t.Optional(GoogleCloudDatalabelingV1beta1DatasetSchema) },
  { description: 'Request message for CreateDataset.' },
)

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = t.Object(
  {
    boundingBoxEvaluationOptions: t.Optional(
      GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema,
    ),
  },
  {
    description:
      'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
  },
)

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Required. An email address to send alerts to.' })),
    minAcceptableMeanAveragePrecision: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
      }),
    ),
  },
  {
    description:
      'Provides details for how an evaluation job sends email alerts based on the results of a run.',
  },
)

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = t.Object(
  {
    bigqueryImportKeys: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
      }),
    ),
    boundingPolyConfig: t.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    evaluationConfig: t.Optional(GoogleCloudDatalabelingV1beta1EvaluationConfigSchema),
    evaluationJobAlertConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema,
    ),
    exampleCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
      }),
    ),
    exampleSamplePercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
      }),
    ),
    humanAnnotationConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    imageClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    inputConfig: t.Optional(GoogleCloudDatalabelingV1beta1InputConfigSchema),
    textClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
  },
  {
    description:
      'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
  },
)

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = t.Object(
  {
    annotationSpecSet: t.Optional(
      t.String({
        description:
          'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      }),
    ),
    attempts: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AttemptSchema, {
        description:
          'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp of when this evaluation job was created.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Required. Description of the job. The description can be up to 25,000 characters long.',
      }),
    ),
    evaluationJobConfig: t.Optional(GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema),
    labelMissingGroundTruth: t.Optional(
      t.Boolean({
        description:
          "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
      }),
    ),
    modelVersion: t.Optional(
      t.String({
        description:
          'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
      }),
    ),
    schedule: t.Optional(
      t.String({
        description:
          'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'SCHEDULED', 'RUNNING', 'PAUSED', 'STOPPED'], {
        description: 'Output only. Describes the current state of the job.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
  },
)

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = t.Object(
  { job: t.Optional(GoogleCloudDatalabelingV1beta1EvaluationJobSchema) },
  { description: 'Request message for CreateEvaluationJob.' },
)

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: t.Optional(
      t.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of a CreateInstruction operation.' },
)

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = t.Object(
  {
    gcsFileUri: t.Optional(
      t.String({ description: 'CSV file for the instruction. Only gcs path is allowed.' }),
    ),
  },
  {
    description:
      'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
  },
)

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = t.Object(
  {
    gcsFileUri: t.Optional(
      t.String({ description: 'PDF file for the instruction. Only gcs path is allowed.' }),
    ),
  },
  { description: 'Instruction from a PDF file.' },
)

export const GoogleCloudDatalabelingV1beta1InstructionSchema = t.Object(
  {
    blockingResources: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. The names of any related resources that are blocking changes to the instruction.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Output only. Creation time of instruction.' })),
    csvInstruction: t.Optional(GoogleCloudDatalabelingV1beta1CsvInstructionSchema),
    dataType: t.Optional(
      t.UnionEnum(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA'], {
        description: 'Required. The data type of this instruction.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The display name of the instruction. Maximum of 64 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    pdfInstruction: t.Optional(GoogleCloudDatalabelingV1beta1PdfInstructionSchema),
    updateTime: t.Optional(
      t.String({ description: 'Output only. Last update time of instruction.' }),
    ),
  },
  {
    description:
      'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
  },
)

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = t.Object(
  { instruction: t.Optional(GoogleCloudDatalabelingV1beta1InstructionSchema) },
  { description: 'Request message for CreateInstruction.' },
)

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = t.Object(
  {
    imageThumbnail: t.Optional(
      t.String({ format: 'byte', description: 'A byte string of a thumbnail image.' }),
    ),
    imageUri: t.Optional(t.String({ description: 'Image uri from the user bucket.' })),
    mimeType: t.Optional(t.String({ description: 'Image format.' })),
    signedUri: t.Optional(
      t.String({ description: 'Signed uri of the image file in the service bucket.' }),
    ),
  },
  { description: 'Container of information about an image.' },
)

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = t.Object(
  { textContent: t.Optional(t.String({ description: 'Text content.' })) },
  { description: 'Container of information about a piece of text.' },
)

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: 'A byte string of the video frame.' }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
      }),
    ),
  },
  { description: 'Container of information of a video thumbnail.' },
)

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = t.Object(
  {
    frameRate: t.Optional(t.Number({ format: 'float', description: 'FPS of the video.' })),
    mimeType: t.Optional(t.String({ description: 'Video format.' })),
    signedUri: t.Optional(
      t.String({ description: 'Signed uri of the video file in the service bucket.' }),
    ),
    videoThumbnails: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema, {
        description: 'The list of video thumbnails.',
      }),
    ),
    videoUri: t.Optional(t.String({ description: 'Video uri from the user bucket.' })),
  },
  { description: 'Container of information of a video.' },
)

export const GoogleCloudDatalabelingV1beta1DataItemSchema = t.Object(
  {
    imagePayload: t.Optional(GoogleCloudDatalabelingV1beta1ImagePayloadSchema),
    name: t.Optional(
      t.String({
        description:
          'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
      }),
    ),
    textPayload: t.Optional(GoogleCloudDatalabelingV1beta1TextPayloadSchema),
    videoPayload: t.Optional(GoogleCloudDatalabelingV1beta1VideoPayloadSchema),
  },
  { description: 'DataItem is a piece of data, without annotation. For example, an image.' },
)

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = t.Object(
  { prCurve: t.Optional(GoogleCloudDatalabelingV1beta1PrCurveSchema) },
  { description: 'Metrics calculated for an image object detection (bounding box) model.' },
)

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = t.Object({
  classificationMetrics: t.Optional(GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema),
  objectDetectionMetrics: t.Optional(GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema),
})

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = t.Object(
  {
    annotationType: t.Optional(
      t.UnionEnum(
        [
          'ANNOTATION_TYPE_UNSPECIFIED',
          'IMAGE_CLASSIFICATION_ANNOTATION',
          'IMAGE_BOUNDING_BOX_ANNOTATION',
          'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
          'IMAGE_BOUNDING_POLY_ANNOTATION',
          'IMAGE_POLYLINE_ANNOTATION',
          'IMAGE_SEGMENTATION_ANNOTATION',
          'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
          'VIDEO_OBJECT_TRACKING_ANNOTATION',
          'VIDEO_OBJECT_DETECTION_ANNOTATION',
          'VIDEO_EVENT_ANNOTATION',
          'TEXT_CLASSIFICATION_ANNOTATION',
          'TEXT_ENTITY_EXTRACTION_ANNOTATION',
          'GENERAL_CLASSIFICATION_ANNOTATION',
        ],
        {
          description:
            'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
          default: undefined,
        },
      ),
    ),
    config: t.Optional(GoogleCloudDatalabelingV1beta1EvaluationConfigSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp for when this evaluation was created.' }),
    ),
    evaluatedItemCount: t.Optional(
      t.String({
        description:
          'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
      }),
    ),
    evaluationJobRunTime: t.Optional(
      t.String({
        description:
          'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
      }),
    ),
    evaluationMetrics: t.Optional(GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema),
    name: t.Optional(
      t.String({
        description:
          'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
      }),
    ),
  },
  {
    description:
      "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
  },
)

export const GoogleCloudDatalabelingV1beta1ExampleSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AnnotationSchema, {
        description:
          'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
      }),
    ),
    imagePayload: t.Optional(GoogleCloudDatalabelingV1beta1ImagePayloadSchema),
    name: t.Optional(
      t.String({
        description:
          'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
      }),
    ),
    textPayload: t.Optional(GoogleCloudDatalabelingV1beta1TextPayloadSchema),
    videoPayload: t.Optional(GoogleCloudDatalabelingV1beta1VideoPayloadSchema),
  },
  {
    description:
      'An Example is a piece of data and its annotation. For example, an image with label "house".',
  },
)

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = t.Object(
  {
    groundTruthExample: t.Optional(GoogleCloudDatalabelingV1beta1ExampleSchema),
    modelCreatedExamples: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1ExampleSchema, {
        description: 'Predictions by the model for the input.',
      }),
    ),
  },
  {
    description:
      'Example comparisons comparing ground truth output and predictions for a specific input.',
  },
)

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when export dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ExportData operation.' },
)

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = t.Object(
  {
    mimeType: t.Optional(
      t.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: t.Optional(
      t.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  { description: 'Export destination of the data.Only gcs path is allowed in output_uri.' },
)

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = t.Object(
  {
    outputFolderUri: t.Optional(
      t.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  { description: 'Export folder destination of the data.' },
)

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = t.Object(
  {
    gcsDestination: t.Optional(GoogleCloudDatalabelingV1beta1GcsDestinationSchema),
    gcsFolderDestination: t.Optional(GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema),
  },
  { description: 'The configuration of output data.' },
)

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: t.Optional(
      t.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples exported successfully.',
      }),
    ),
    labelStats: t.Optional(GoogleCloudDatalabelingV1beta1LabelStatsSchema),
    outputConfig: t.Optional(GoogleCloudDatalabelingV1beta1OutputConfigSchema),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to export',
      }),
    ),
  },
  { description: 'Response used for ExportDataset longrunning operation.' },
)

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
      }),
    ),
    filter: t.Optional(
      t.String({ description: 'Optional. Filter is not supported at this moment.' }),
    ),
    outputConfig: t.Optional(GoogleCloudDatalabelingV1beta1OutputConfigSchema),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Request message for ExportData API.' },
)

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = t.Object(
  {},
  { description: 'Metadata describing the feedback from the operator.' },
)

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = t.Object(
  {},
  { description: 'Metadata describing the feedback from the labeling task requester.' },
)

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = t.Object(
  {
    body: t.Optional(
      t.String({ description: 'String content of the feedback. Maximum of 10000 characters.' }),
    ),
    createTime: t.Optional(t.String({ description: 'Create time.' })),
    image: t.Optional(
      t.String({
        format: 'byte',
        description:
          "The image storing this feedback if the feedback is an image representing operator's comments.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
      }),
    ),
    operatorFeedbackMetadata: t.Optional(
      GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
    ),
    requesterFeedbackMetadata: t.Optional(
      GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
    ),
  },
  { description: 'A feedback message inside a feedback thread.' },
)

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = t.Object({
  createTime: t.Optional(t.String({ description: 'When the thread is created' })),
  lastUpdateTime: t.Optional(t.String({ description: 'When the thread is last updated.' })),
  status: t.Optional(
    t.UnionEnum(['FEEDBACK_THREAD_STATUS_UNSPECIFIED', 'NEW', 'REPLIED'], { default: undefined }),
  ),
  thumbnail: t.Optional(
    t.String({ format: 'byte', description: 'An image thumbnail of this thread.' }),
  ),
})

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = t.Object(
  {
    feedbackThreadMetadata: t.Optional(GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema),
    name: t.Optional(
      t.String({
        description:
          "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
      }),
    ),
  },
  { description: 'A feedback thread of a certain labeling task on a certain annotated dataset.' },
)

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when import dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ImportData operation.' },
)

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = t.Object(
  {
    dataset: t.Optional(t.String({ description: 'Ouptut only. The name of imported dataset.' })),
    importCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples imported successfully.',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to import',
      }),
    ),
  },
  { description: 'Response used for ImportData longrunning operation.' },
)

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = t.Object(
  {
    inputConfig: t.Optional(GoogleCloudDatalabelingV1beta1InputConfigSchema),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Request message for ImportData API.' },
)

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelImageBoundingBox operation metadata.' },
)

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  { description: 'Details of LabelImageBoundingPoly operation metadata.' },
)

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Metadata of a LabelImageClassification operation.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  { description: 'Details of LabelImagePolyline operation metadata.' },
)

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = t.Object(
  {
    basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    boundingPolyConfig: t.Optional(GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema),
    feature: t.Optional(
      t.UnionEnum(
        [
          'FEATURE_UNSPECIFIED',
          'CLASSIFICATION',
          'BOUNDING_BOX',
          'ORIENTED_BOUNDING_BOX',
          'BOUNDING_POLY',
          'POLYLINE',
          'SEGMENTATION',
        ],
        { description: 'Required. The type of image labeling task.', default: undefined },
      ),
    ),
    imageClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    ),
    polylineConfig: t.Optional(GoogleCloudDatalabelingV1beta1PolylineConfigSchema),
    segmentationConfig: t.Optional(GoogleCloudDatalabelingV1beta1SegmentationConfigSchema),
  },
  { description: 'Request message for starting an image labeling task.' },
)

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelImageSegmentation operation metadata.' },
)

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextEntityExtraction operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelVideoEvent operation metadata.' },
)

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectDetection operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectTracking operation metadata.' },
  )

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Progress of label operation. Range: [0, 100].',
      }),
    ),
    textClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: t.Optional(
      GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = t.Object(
  {
    basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    feature: t.Optional(
      t.UnionEnum(['FEATURE_UNSPECIFIED', 'TEXT_CLASSIFICATION', 'TEXT_ENTITY_EXTRACTION'], {
        description: 'Required. The type of text labeling task.',
        default: undefined,
      }),
    ),
    textClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    ),
    textEntityExtractionConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
    ),
  },
  { description: 'Request message for LabelText.' },
)

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = t.Object(
  {
    basicConfig: t.Optional(GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema),
    eventConfig: t.Optional(GoogleCloudDatalabelingV1beta1EventConfigSchema),
    feature: t.Optional(
      t.UnionEnum(
        ['FEATURE_UNSPECIFIED', 'CLASSIFICATION', 'OBJECT_DETECTION', 'OBJECT_TRACKING', 'EVENT'],
        { description: 'Required. The type of video labeling task.', default: undefined },
      ),
    ),
    objectDetectionConfig: t.Optional(GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema),
    objectTrackingConfig: t.Optional(GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema),
    videoClassificationConfig: t.Optional(
      GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
    ),
  },
  { description: 'Request message for LabelVideo.' },
)

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = t.Object(
  {
    annotatedDatasets: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema, {
        description: 'The list of annotated datasets to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing annotated datasets for a dataset.' },
)

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = t.Object(
  {
    annotationSpecSets: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema, {
        description: 'The list of annotation spec sets.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing annotation spec set under a project.' },
)

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = t.Object(
  {
    dataItems: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1DataItemSchema, {
        description: 'The list of data items to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing data items in a dataset.' },
)

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = t.Object(
  {
    datasets: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1DatasetSchema, {
        description: 'The list of datasets to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing datasets within a project.' },
)

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = t.Object(
  {
    evaluationJobs: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1EvaluationJobSchema, {
        description: 'The list of evaluation jobs to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results for listing evaluation jobs.' },
)

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = t.Object(
  {
    examples: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1ExampleSchema, {
        description: 'The list of examples to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing Examples in and annotated dataset.' },
)

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = t.Object(
  {
    feedbackMessages: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema, {
        description: 'The list of feedback messages to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results for listing FeedbackMessages.' },
)

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = t.Object(
  {
    feedbackThreads: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema, {
        description: 'The list of feedback threads to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results for listing FeedbackThreads.' },
)

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = t.Object(
  {
    instructions: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1InstructionSchema, {
        description: 'The list of Instructions to return.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of listing instructions under a project.' },
)

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = t.Object(
  {},
  { description: 'Request message for PauseEvaluationJob.' },
)

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = t.Object(
  {},
  { description: 'Request message ResumeEvaluationJob.' },
)

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = t.Object(
  {
    evaluations: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1EvaluationSchema, {
        description: 'The list of evaluations matching the search.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of searching evaluations.' },
)

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
      }),
    ),
  },
  { description: 'Request message of SearchExampleComparisons.' },
)

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = t.Object(
  {
    exampleComparisons: t.Optional(
      t.Array(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema, {
        description: 'A list of example comparisons matching the search criteria.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve next page of results.' }),
    ),
  },
  { description: 'Results of searching example comparisons.' },
)

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: t.Optional(
      t.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of a CreateInstruction operation.' },
)

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when export dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ExportData operation.' },
)

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = t.Object(
  {
    exampleCount: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  { description: 'Statistics about annotation specs.' },
)

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = t.Object(
  {
    mimeType: t.Optional(
      t.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: t.Optional(
      t.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  { description: 'Export destination of the data.Only gcs path is allowed in output_uri.' },
)

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = t.Object(
  {
    outputFolderUri: t.Optional(
      t.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  { description: 'Export folder destination of the data.' },
)

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = t.Object(
  {
    gcsDestination: t.Optional(GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema),
    gcsFolderDestination: t.Optional(GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema),
  },
  { description: 'The configuration of output data.' },
)

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: t.Optional(
      t.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples exported successfully.',
      }),
    ),
    labelStats: t.Optional(GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema),
    outputConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to export',
      }),
    ),
  },
  { description: 'Response used for ExportDataset longrunning operation.' },
)

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema =
  t.Object(
    {
      createTime: t.Optional(
        t.String({ description: 'Timestamp when generate report request was created.' }),
      ),
      dataset: t.Optional(
        t.String({
          description:
            'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
        }),
      ),
    },
    { description: 'Metadata of an GenerateAnalysisReport operation.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = t.Object(
  {
    annotatedDatasetDescription: t.Optional(
      t.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: t.Optional(
      t.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: t.Optional(t.String({ description: 'Required. Instruction resource name.' })),
    labelGroup: t.Optional(
      t.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: t.Optional(
      t.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Configuration for how human labeling task should be done.' },
)

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when import dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ImportData operation.' },
)

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = t.Object(
  {
    dataset: t.Optional(t.String({ description: 'Ouptut only. The name of imported dataset.' })),
    importCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples imported successfully.',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to import',
      }),
    ),
  },
  { description: 'Response used for ImportData longrunning operation.' },
)

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of LabelImageBoundingPoly operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Metadata of a LabelImageClassification operation.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of LabelImagePolyline operation metadata.' },
)

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageSegmentation operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextEntityExtraction operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelVideoEvent operation metadata.' },
)

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectDetection operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectTracking operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Progress of label operation. Range: [0, 100].',
      }),
    ),
    textClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: t.Optional(
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Timestamp when create instruction request was created.' }),
    ),
    instruction: t.Optional(
      t.String({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of a CreateInstruction operation.' },
)

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when export dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ExportData operation.' },
)

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = t.Object(
  {
    exampleCount: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      }),
    ),
  },
  { description: 'Statistics about annotation specs.' },
)

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = t.Object(
  {
    mimeType: t.Optional(
      t.String({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      }),
    ),
    outputUri: t.Optional(
      t.String({ description: 'Required. The output uri of destination file.' }),
    ),
  },
  { description: 'Export destination of the data.Only gcs path is allowed in output_uri.' },
)

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = t.Object(
  {
    outputFolderUri: t.Optional(
      t.String({ description: 'Required. Cloud Storage directory to export data to.' }),
    ),
  },
  { description: 'Export folder destination of the data.' },
)

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = t.Object(
  {
    gcsDestination: t.Optional(GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema),
    gcsFolderDestination: t.Optional(GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema),
  },
  { description: 'The configuration of output data.' },
)

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    dataset: t.Optional(
      t.String({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' }),
    ),
    exportCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples exported successfully.',
      }),
    ),
    labelStats: t.Optional(GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema),
    outputConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to export',
      }),
    ),
  },
  { description: 'Response used for ExportDataset longrunning operation.' },
)

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = t.Object(
  {
    annotatedDatasetDescription: t.Optional(
      t.String({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      }),
    ),
    annotatedDatasetDisplayName: t.Optional(
      t.String({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      }),
    ),
    contributorEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      }),
    ),
    instruction: t.Optional(t.String({ description: 'Required. Instruction resource name.' })),
    labelGroup: t.Optional(
      t.String({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      }),
    ),
    questionDuration: t.Optional(
      t.String({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      }),
    ),
    replicaCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      }),
    ),
    userEmailAddress: t.Optional(
      t.String({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      }),
    ),
  },
  { description: 'Configuration for how human labeling task should be done.' },
)

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when import dataset request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
      }),
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
  },
  { description: 'Metadata of an ImportData operation.' },
)

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = t.Object(
  {
    dataset: t.Optional(t.String({ description: 'Ouptut only. The name of imported dataset.' })),
    importCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples imported successfully.',
      }),
    ),
    totalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of examples requested to import',
      }),
    ),
  },
  { description: 'Response used for ImportData longrunning operation.' },
)

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of LabelImageBoundingPoly operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Metadata of a LabelImageClassification operation.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of LabelImagePolyline operation metadata.' },
)

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelImageSegmentation operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelTextEntityExtraction operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoClassification operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema = t.Object(
  { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
  { description: 'Details of a LabelVideoEvent operation metadata.' },
)

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectDetection operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  t.Object(
    { basicConfig: t.Optional(GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema) },
    { description: 'Details of a LabelVideoObjectTracking operation metadata.' },
  )

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = t.Object(
  {
    annotatedDataset: t.Optional(
      t.String({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'Output only. Timestamp when labeling request was created.' }),
    ),
    dataset: t.Optional(
      t.String({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      }),
    ),
    imageBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema,
    ),
    imageBoundingPolyDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema,
    ),
    imageClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema,
    ),
    imageOrientedBoundingBoxDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
    ),
    imagePolylineDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema,
    ),
    imageSegmentationDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema,
    ),
    partialFailures: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Progress of label operation. Range: [0, 100].',
      }),
    ),
    textClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema,
    ),
    textEntityExtractionDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema,
    ),
    videoClassificationDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema,
    ),
    videoEventDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema,
    ),
    videoObjectDetectionDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema,
    ),
    videoObjectTrackingDetails: t.Optional(
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema,
    ),
  },
  {
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
