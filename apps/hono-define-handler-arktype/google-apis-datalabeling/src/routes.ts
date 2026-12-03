import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = type({
  'createTime?': type('string').describe('Timestamp when create instruction request was created.'),
  'instruction?': type('string').describe(
    'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of a CreateInstruction operation.')

export type GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata =
  typeof GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when export dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ExportData operation.')

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = type({
  'exampleCount?': type({ '[string]': 'string' }).describe(
    "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
  ),
}).describe('Statistics about annotation specs.')

export type GoogleCloudDatalabelingV1alpha1LabelStats =
  typeof GoogleCloudDatalabelingV1alpha1LabelStatsSchema.infer

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = type({
  'mimeType?': type('string').describe(
    'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
  ),
  'outputUri?': type('string').describe('Required. The output uri of destination file.'),
}).describe('Export destination of the data.Only gcs path is allowed in output_uri.')

export type GoogleCloudDatalabelingV1alpha1GcsDestination =
  typeof GoogleCloudDatalabelingV1alpha1GcsDestinationSchema.infer

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = type({
  'outputFolderUri?': type('string').describe(
    'Required. Cloud Storage directory to export data to.',
  ),
}).describe('Export folder destination of the data.')

export type GoogleCloudDatalabelingV1alpha1GcsFolderDestination =
  typeof GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema.infer

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDatalabelingV1alpha1GcsDestinationSchema.describe(
    'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
  ),
  'gcsFolderDestination?': GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema.describe(
    'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
  ),
}).describe('The configuration of output data.')

export type GoogleCloudDatalabelingV1alpha1OutputConfig =
  typeof GoogleCloudDatalabelingV1alpha1OutputConfigSchema.infer

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'dataset?': type('string').describe('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
  'exportCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples exported successfully.',
  ),
  'labelStats?': GoogleCloudDatalabelingV1alpha1LabelStatsSchema.describe(
    'Output only. Statistic infos of labels in the exported dataset.',
  ),
  'outputConfig?': GoogleCloudDatalabelingV1alpha1OutputConfigSchema.describe(
    'Output only. output_config in the ExportData request.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to export',
  ),
}).describe('Response used for ExportDataset longrunning operation.')

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = type({
  'annotatedDatasetDescription?': type('string').describe(
    'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
  ),
  'annotatedDatasetDisplayName?': type('string').describe(
    'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
  ),
  'contributorEmails?': type('string[]').describe(
    'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
  ),
  'instruction?': type('string').describe('Required. Instruction resource name.'),
  'labelGroup?': type('string').describe(
    'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
  ),
  'questionDuration?': type('string').describe(
    'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
  ),
  'replicaCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Configuration for how human labeling task should be done.')

export type GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig =
  typeof GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.infer

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = type({
  'createTime?': type('string').describe(
    'Output only. Timestamp when import dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of imported dataset. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ImportData operation.')

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = type({
  'dataset?': type('string').describe('Ouptut only. The name of imported dataset.'),
  'importCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples imported successfully.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to import',
  ),
}).describe('Response used for ImportData longrunning operation.')

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelImageBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImageBoundingPoly operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Metadata of a LabelImageClassification operation.')

export type GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config.',
    ),
  }).describe('Details of a LabelImageOrientedBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImagePolyline operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config.',
  ),
}).describe('Details of a LabelImageSegmentation operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelTextClassification operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema = type(
  {
    'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  },
).describe('Details of a LabelTextEntityExtraction operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoClassification operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoEvent operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema = type(
  {
    'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  },
).describe('Details of a LabelVideoObjectDetection operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoObjectTracking operation metadata.')

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when labeling request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
  ),
  'imageBoundingBoxDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema.describe(
      'Details of label image bounding box operation.',
    ),
  'imageBoundingPolyDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema.describe(
      'Details of label image bounding poly operation.',
    ),
  'imageClassificationDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema.describe(
      'Details of label image classification operation.',
    ),
  'imageOrientedBoundingBoxDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.describe(
      'Details of label image oriented bounding box operation.',
    ),
  'imagePolylineDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema.describe(
      'Details of label image polyline operation.',
    ),
  'imageSegmentationDetails?':
    GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema.describe(
      'Details of label image segmentation operation.',
    ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Progress of label operation. Range: [0, 100].',
  ),
  'textClassificationDetails?':
    GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema.describe(
      'Details of label text classification operation.',
    ),
  'textEntityExtractionDetails?':
    GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema.describe(
      'Details of label text entity extraction operation.',
    ),
  'videoClassificationDetails?':
    GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema.describe(
      'Details of label video classification operation.',
    ),
  'videoEventDetails?':
    GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema.describe(
      'Details of label video event operation.',
    ),
  'videoObjectDetectionDetails?':
    GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema.describe(
      'Details of label video object detection operation.',
    ),
  'videoObjectTrackingDetails?':
    GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema.describe(
      'Details of label video object tracking operation.',
    ),
}).describe('Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23')

export type GoogleCloudDatalabelingV1alpha1LabelOperationMetadata =
  typeof GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = type({
  'exampleCount?': type({ '[string]': 'string' }).describe(
    "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
  ),
}).describe('Statistics about annotation specs.')

export type GoogleCloudDatalabelingV1beta1LabelStats =
  typeof GoogleCloudDatalabelingV1beta1LabelStatsSchema.infer

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = type({
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'instructionMessage?': type('string').describe(
    'Optional. Instruction message showed on contributors UI.',
  ),
}).describe('Config for image bounding poly (and bounding box) human labeling task.')

export type GoogleCloudDatalabelingV1beta1BoundingPolyConfig =
  typeof GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = type({
  'annotationSpecSets?': type('string[]').describe(
    'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
  ),
  'clipLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
  ),
  'overlapLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
  ),
}).describe('Config for video event human labeling task.')

export type GoogleCloudDatalabelingV1beta1EventConfig =
  typeof GoogleCloudDatalabelingV1beta1EventConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = type({
  'annotatedDatasetDescription?': type('string').describe(
    'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
  ),
  'annotatedDatasetDisplayName?': type('string').describe(
    'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
  ),
  'contributorEmails?': type('string[]').describe(
    'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
  ),
  'instruction?': type('string').describe('Required. Instruction resource name.'),
  'labelGroup?': type('string').describe(
    'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
  ),
  'questionDuration?': type('string').describe(
    'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
  ),
  'replicaCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Configuration for how human labeling task should be done.')

export type GoogleCloudDatalabelingV1beta1HumanAnnotationConfig =
  typeof GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = type({
  'allowMultiLabel?': type('boolean').describe(
    'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
  ),
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'answerAggregationType?': type(
    "'STRING_AGGREGATION_TYPE_UNSPECIFIED' | 'MAJORITY_VOTE' | 'UNANIMOUS_VOTE' | 'NO_AGGREGATION'",
  ).describe('Optional. The type of how to aggregate answers.'),
}).describe('Config for image classification human labeling task.')

export type GoogleCloudDatalabelingV1beta1ImageClassificationConfig =
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = type({
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'extractionFrameRate?': type('number').describe(
    'Required. Number of frames per second to be extracted from the video.',
  ),
}).describe(
  'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
)

export type GoogleCloudDatalabelingV1beta1ObjectDetectionConfig =
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = type({
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'clipLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
  ),
  'overlapLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
  ),
}).describe('Config for video object tracking human labeling task.')

export type GoogleCloudDatalabelingV1beta1ObjectTrackingConfig =
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = type({
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'instructionMessage?': type('string').describe(
    'Optional. Instruction message showed on contributors UI.',
  ),
}).describe('Config for image polyline human labeling task.')

export type GoogleCloudDatalabelingV1beta1PolylineConfig =
  typeof GoogleCloudDatalabelingV1beta1PolylineConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = type({
  'annotationSpecSet?': type('string').describe(
    'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
  ),
  'instructionMessage?': type('string').describe('Instruction message showed on labelers UI.'),
}).describe('Config for image segmentation')

export type GoogleCloudDatalabelingV1beta1SegmentationConfig =
  typeof GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = type({
  'enableLabelSentimentSelection?': type('boolean').describe(
    'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
  ),
}).describe('Config for setting up sentiments.')

export type GoogleCloudDatalabelingV1beta1SentimentConfig =
  typeof GoogleCloudDatalabelingV1beta1SentimentConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = type({
  'allowMultiLabel?': type('boolean').describe(
    'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
  ),
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
  'sentimentConfig?': GoogleCloudDatalabelingV1beta1SentimentConfigSchema.describe(
    'Optional. Configs for sentiment selection. We deprecate sentiment analysis in data labeling side as it is incompatible with uCAIP.',
  ),
}).describe('Config for text classification human labeling task.')

export type GoogleCloudDatalabelingV1beta1TextClassificationConfig =
  typeof GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = type({
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
}).describe('Config for text entity extraction human labeling task.')

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig =
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = type({
  'allowMultiLabel?': type('boolean').describe(
    'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
  ),
  'annotationSpecSet?': type('string').describe('Required. Annotation spec set resource name.'),
}).describe('Annotation spec set with the setting of allowing multi labels or not.')

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig =
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = type({
  'annotationSpecSetConfigs?': type(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema)
    .array()
    .describe(
      'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
    ),
  'applyShotDetection?': type('boolean').describe(
    'Optional. Option to apply shot detection on the video.',
  ),
}).describe(
  'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
)

export type GoogleCloudDatalabelingV1beta1VideoClassificationConfig =
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = type({
  'boundingPolyConfig?': GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.describe(
    'Configuration for image bounding box and bounding poly task.',
  ),
  'eventConfig?': GoogleCloudDatalabelingV1beta1EventConfigSchema.describe(
    'Configuration for video event labeling task.',
  ),
  'humanAnnotationConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'HumanAnnotationConfig used when requesting the human labeling task for this AnnotatedDataset.',
  ),
  'imageClassificationConfig?':
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.describe(
      'Configuration for image classification task.',
    ),
  'objectDetectionConfig?': GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.describe(
    'Configuration for video object detection task.',
  ),
  'objectTrackingConfig?': GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.describe(
    'Configuration for video object tracking task.',
  ),
  'polylineConfig?': GoogleCloudDatalabelingV1beta1PolylineConfigSchema.describe(
    'Configuration for image polyline task.',
  ),
  'segmentationConfig?': GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.describe(
    'Configuration for image segmentation task.',
  ),
  'textClassificationConfig?':
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.describe(
      'Configuration for text classification task.',
    ),
  'textEntityExtractionConfig?':
    GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.describe(
      'Configuration for text entity extraction task.',
    ),
  'videoClassificationConfig?':
    GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.describe(
      'Configuration for video classification task.',
    ),
}).describe('Metadata on AnnotatedDataset.')

export type GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata =
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = type({
  'annotationSource?': type("'ANNOTATION_SOURCE_UNSPECIFIED' | 'OPERATOR'").describe(
    'Output only. Source of the annotation.',
  ),
  'annotationType?': type(
    "'ANNOTATION_TYPE_UNSPECIFIED' | 'IMAGE_CLASSIFICATION_ANNOTATION' | 'IMAGE_BOUNDING_BOX_ANNOTATION' | 'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION' | 'IMAGE_BOUNDING_POLY_ANNOTATION' | 'IMAGE_POLYLINE_ANNOTATION' | 'IMAGE_SEGMENTATION_ANNOTATION' | 'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION' | 'VIDEO_OBJECT_TRACKING_ANNOTATION' | 'VIDEO_OBJECT_DETECTION_ANNOTATION' | 'VIDEO_EVENT_ANNOTATION' | 'TEXT_CLASSIFICATION_ANNOTATION' | 'TEXT_ENTITY_EXTRACTION_ANNOTATION' | 'GENERAL_CLASSIFICATION_ANNOTATION'",
  ).describe('Output only. Type of the annotation. It is specified when starting labeling task.'),
  'blockingResources?': type('string[]').describe(
    'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
  ),
  'completedExampleCount?': type('string').describe(
    'Output only. Number of examples that have annotation in the annotated dataset.',
  ),
  'createTime?': type('string').describe('Output only. Time the AnnotatedDataset was created.'),
  'description?': type('string').describe(
    'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
  ),
  'displayName?': type('string').describe(
    'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
  ),
  'exampleCount?': type('string').describe(
    'Output only. Number of examples in the annotated dataset.',
  ),
  'labelStats?': GoogleCloudDatalabelingV1beta1LabelStatsSchema.describe(
    'Output only. Per label statistics.',
  ),
  'metadata?': GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema.describe(
    'Output only. Additional information about AnnotatedDataset.',
  ),
  'name?': type('string').describe(
    'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
  ),
}).describe(
  'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
)

export type GoogleCloudDatalabelingV1beta1AnnotatedDataset =
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema.infer

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = type({
  'comments?': type('string[]').describe('Comments from contributors.'),
  'labelVotes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of contributors that choose this label.',
  ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
    ),
  'totalVotes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of contributors that answer this question.',
  ),
}).describe('General information useful for labels coming from contributors.')

export type GoogleCloudDatalabelingV1beta1OperatorMetadata =
  typeof GoogleCloudDatalabelingV1beta1OperatorMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = type({
  'operatorMetadata?': GoogleCloudDatalabelingV1beta1OperatorMetadataSchema.describe(
    'Metadata related to human labeling.',
  ),
}).describe('Additional information associated with the annotation.')

export type GoogleCloudDatalabelingV1beta1AnnotationMetadata =
  typeof GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = type({
  'description?': type('string').describe(
    'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
  ),
}).describe(
  'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpec =
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.infer

export const GoogleCloudDatalabelingV1beta1VertexSchema = type({
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X coordinate.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y coordinate.',
  ),
}).describe(
  'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
)

export type GoogleCloudDatalabelingV1beta1Vertex =
  typeof GoogleCloudDatalabelingV1beta1VertexSchema.infer

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = type({
  'vertices?': type(GoogleCloudDatalabelingV1beta1VertexSchema)
    .array()
    .describe('The bounding polygon vertices.'),
}).describe('A bounding polygon in the image.')

export type GoogleCloudDatalabelingV1beta1BoundingPoly =
  typeof GoogleCloudDatalabelingV1beta1BoundingPolySchema.infer

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
}).describe(
  'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
)

export type GoogleCloudDatalabelingV1beta1NormalizedVertex =
  typeof GoogleCloudDatalabelingV1beta1NormalizedVertexSchema.infer

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = type({
  'normalizedVertices?': type(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema)
    .array()
    .describe('The bounding polygon normalized vertices.'),
}).describe('Normalized bounding polygon.')

export type GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly =
  typeof GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema.infer

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'Label of object in this bounding polygon.',
  ),
  'boundingPoly?': GoogleCloudDatalabelingV1beta1BoundingPolySchema,
  'normalizedBoundingPoly?': GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
}).describe(
  'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
)

export type GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation =
  typeof GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe('Label of image.'),
}).describe('Image classification annotation definition.')

export type GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation =
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = type({
  'normalizedVertices?': type(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema)
    .array()
    .describe('The normalized polyline vertices.'),
}).describe('Normalized polyline.')

export type GoogleCloudDatalabelingV1beta1NormalizedPolyline =
  typeof GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema.infer

export const GoogleCloudDatalabelingV1beta1PolylineSchema = type({
  'vertices?': type(GoogleCloudDatalabelingV1beta1VertexSchema)
    .array()
    .describe('The polyline vertices.'),
}).describe('A line with multiple line segments.')

export type GoogleCloudDatalabelingV1beta1Polyline =
  typeof GoogleCloudDatalabelingV1beta1PolylineSchema.infer

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = type({
  'annotationSpec?':
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe('Label of this polyline.'),
  'normalizedPolyline?': GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema,
  'polyline?': GoogleCloudDatalabelingV1beta1PolylineSchema,
}).describe('A polyline for the image annotation.')

export type GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation =
  typeof GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = type({
  'annotationColors?': type({
    '[string]': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
  }).describe(
    'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
  ),
  'imageBytes?': type('string').describe("A byte string of a full image's color map."),
  'mimeType?': type('string').describe('Image format.'),
}).describe('Image segmentation annotation.')

export type GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation =
  typeof GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = type({
  'annotationSpec?':
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe('Label of the text.'),
}).describe('Text classification annotation.')

export type GoogleCloudDatalabelingV1beta1TextClassificationAnnotation =
  typeof GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = type({
  'end?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'End position (exclusive).',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start position (inclusive).',
  ),
}).describe('Start and end position in a sequence (e.g. text segment).')

export type GoogleCloudDatalabelingV1beta1SequentialSegment =
  typeof GoogleCloudDatalabelingV1beta1SequentialSegmentSchema.infer

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'Label of the text entities.',
  ),
  'sequentialSegment?':
    GoogleCloudDatalabelingV1beta1SequentialSegmentSchema.describe('Position of the entity.'),
}).describe('Text entity extraction annotation.')

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation =
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'End of the time segment (exclusive), represented as the duration since the example start.',
  ),
  'startTimeOffset?': type('string').describe(
    'Start of the time segment (inclusive), represented as the duration since the example start.',
  ),
}).describe('A time period inside of an example that has a time dimension (e.g. video).')

export type GoogleCloudDatalabelingV1beta1TimeSegment =
  typeof GoogleCloudDatalabelingV1beta1TimeSegmentSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'Label of the segment specified by time_segment.',
  ),
  'timeSegment?': GoogleCloudDatalabelingV1beta1TimeSegmentSchema.describe(
    'The time segment of the video to which the annotation applies.',
  ),
}).describe('Video classification annotation.')

export type GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation =
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'Label of the event in this annotation.',
  ),
  'timeSegment?': GoogleCloudDatalabelingV1beta1TimeSegmentSchema.describe(
    'The time segment of the video to which the annotation applies.',
  ),
}).describe('Video event annotation.')

export type GoogleCloudDatalabelingV1beta1VideoEventAnnotation =
  typeof GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = type({
  'boundingPoly?': GoogleCloudDatalabelingV1beta1BoundingPolySchema,
  'normalizedBoundingPoly?': GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
  'timeOffset?': type('string').describe(
    'The time offset of this frame relative to the beginning of the video.',
  ),
}).describe('Video frame level annotation for object detection and tracking.')

export type GoogleCloudDatalabelingV1beta1ObjectTrackingFrame =
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'Label of the object tracked in this annotation.',
  ),
  'objectTrackingFrames?': type(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema)
    .array()
    .describe('The list of frames where this object track appears.'),
  'timeSegment?': GoogleCloudDatalabelingV1beta1TimeSegmentSchema.describe(
    'The time segment of the video to which object tracking applies.',
  ),
}).describe('Video object tracking annotation.')

export type GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation =
  typeof GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = type({
  'imageBoundingPolyAnnotation?':
    GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema.describe(
      'Annotation value for image bounding box, oriented bounding box and polygon cases.',
    ),
  'imageClassificationAnnotation?':
    GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema.describe(
      'Annotation value for image classification case.',
    ),
  'imagePolylineAnnotation?': GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema.describe(
    'Annotation value for image polyline cases. Polyline here is different from BoundingPoly. It is formed by line segments connected to each other but not closed form(Bounding Poly). The line segments can cross each other.',
  ),
  'imageSegmentationAnnotation?':
    GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema.describe(
      'Annotation value for image segmentation.',
    ),
  'textClassificationAnnotation?':
    GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema.describe(
      'Annotation value for text classification case.',
    ),
  'textEntityExtractionAnnotation?':
    GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema.describe(
      'Annotation value for text entity extraction case.',
    ),
  'videoClassificationAnnotation?':
    GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema.describe(
      'Annotation value for video classification case.',
    ),
  'videoEventAnnotation?': GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema.describe(
    'Annotation value for video event case.',
  ),
  'videoObjectTrackingAnnotation?':
    GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema.describe(
      'Annotation value for video object detection and tracking case.',
    ),
}).describe('Annotation value for an example.')

export type GoogleCloudDatalabelingV1beta1AnnotationValue =
  typeof GoogleCloudDatalabelingV1beta1AnnotationValueSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = type({
  'annotationMetadata?': GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema.describe(
    'Output only. Annotation metadata, including information like votes for labels.',
  ),
  'annotationSentiment?': type(
    "'ANNOTATION_SENTIMENT_UNSPECIFIED' | 'NEGATIVE' | 'POSITIVE'",
  ).describe('Output only. Sentiment for this annotation.'),
  'annotationSource?': type("'ANNOTATION_SOURCE_UNSPECIFIED' | 'OPERATOR'").describe(
    'Output only. The source of the annotation.',
  ),
  'annotationValue?': GoogleCloudDatalabelingV1beta1AnnotationValueSchema.describe(
    'Output only. This is the actual annotation value, e.g classification, bounding box values are stored here.',
  ),
  'name?': type('string').describe(
    'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
  ),
}).describe(
  'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
)

export type GoogleCloudDatalabelingV1beta1Annotation =
  typeof GoogleCloudDatalabelingV1beta1AnnotationSchema.infer

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = type({
  'annotationSpecs?': type(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema)
    .array()
    .describe(
      'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
    ),
  'blockingResources?': type('string[]').describe(
    'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
  ),
  'description?': type('string').describe(
    'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
  ),
  'name?': type('string').describe(
    'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
  ),
}).describe(
  'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSet =
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema.infer

export const GoogleCloudDatalabelingV1beta1AttemptSchema = type({
  'attemptTime?': 'string',
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe('Details of errors that occurred.'),
}).describe('Records a failed evaluation job run.')

export type GoogleCloudDatalabelingV1beta1Attempt =
  typeof GoogleCloudDatalabelingV1beta1AttemptSchema.infer

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = type({
  'inputUri?': type('string').describe(
    'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
  ),
}).describe(
  'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
)

export type GoogleCloudDatalabelingV1beta1BigQuerySource =
  typeof GoogleCloudDatalabelingV1beta1BigQuerySourceSchema.infer

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = type({
  'iouThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
    ),
}).describe('Options regarding evaluation between bounding boxes.')

export type GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions =
  typeof GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema.infer

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = type({
  'isMultiLabel?': type('boolean').describe(
    'Whether the classification task is multi-label or not.',
  ),
}).describe('Metadata for classification annotations.')

export type GoogleCloudDatalabelingV1beta1ClassificationMetadata =
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'The annotation spec of a predicted label.',
  ),
  'itemCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
  ),
})

export type GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry =
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema.infer

export const GoogleCloudDatalabelingV1beta1RowSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'The annotation spec of the ground truth label for this row.',
  ),
  'entries?': type(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema)
    .array()
    .describe(
      'A list of the confusion matrix entries. One entry for each possible predicted label.',
    ),
}).describe(
  'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
)

export type GoogleCloudDatalabelingV1beta1Row = typeof GoogleCloudDatalabelingV1beta1RowSchema.infer

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = type({
  'row?': type(GoogleCloudDatalabelingV1beta1RowSchema).array(),
}).describe(
  'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
)

export type GoogleCloudDatalabelingV1beta1ConfusionMatrix =
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema.infer

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = type({
  'confidenceThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
    ),
  'f1Score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Harmonic mean of recall and precision.'),
  'f1ScoreAt1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The harmonic mean of recall_at1 and precision_at1.'),
  'f1ScoreAt5?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The harmonic mean of recall_at5 and precision_at5.'),
  'precision?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Precision value.'),
  'precisionAt1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Precision value for entries with label that has highest score.'),
  'precisionAt5?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Precision value for entries with label that has highest 5 scores.'),
  'recall?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Recall value.'),
  'recallAt1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Recall value for entries with label that has highest score.'),
  'recallAt5?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Recall value for entries with label that has highest 5 scores.'),
})

export type GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry =
  typeof GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema.infer

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = type({
  'annotationSpec?': GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.describe(
    'The annotation spec of the label for which the precision-recall curve calculated. If this field is empty, that means the precision-recall curve is an aggregate curve for all labels.',
  ),
  'areaUnderCurve?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
    ),
  'confidenceMetricsEntries?': type(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema)
    .array()
    .describe(
      'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
    ),
  'meanAveragePrecision?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Mean average prcision of this curve.'),
})

export type GoogleCloudDatalabelingV1beta1PrCurve =
  typeof GoogleCloudDatalabelingV1beta1PrCurveSchema.infer

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = type({
  'confusionMatrix?': GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema.describe(
    'Confusion matrix of predicted labels vs. ground truth labels.',
  ),
  'prCurve?': GoogleCloudDatalabelingV1beta1PrCurveSchema.describe(
    'Precision-recall curve based on ground truth labels, predicted labels, and scores for the predicted labels.',
  ),
}).describe('Metrics calculated for a classification model.')

export type GoogleCloudDatalabelingV1beta1ClassificationMetrics =
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema.infer

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = type({
  'annotationSpecSet?': GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema.describe(
    'Required. Annotation spec set to create. Annotation specs must be included. Only one annotation spec will be accepted for annotation specs with same display_name.',
  ),
}).describe('Request message for CreateAnnotationSpecSet.')

export type GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest =
  typeof GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = type({
  'inputUri?': type('string').describe(
    'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
  ),
  'mimeType?': type('string').describe(
    'Required. The format of the source file. Only "text/csv" is supported.',
  ),
}).describe('Source of the Cloud Storage file to be imported.')

export type GoogleCloudDatalabelingV1beta1GcsSource =
  typeof GoogleCloudDatalabelingV1beta1GcsSourceSchema.infer

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = type({
  'languageCode?': type('string').describe(
    'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
  ),
}).describe('Metadata for the text.')

export type GoogleCloudDatalabelingV1beta1TextMetadata =
  typeof GoogleCloudDatalabelingV1beta1TextMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = type({
  'annotationType?': type(
    "'ANNOTATION_TYPE_UNSPECIFIED' | 'IMAGE_CLASSIFICATION_ANNOTATION' | 'IMAGE_BOUNDING_BOX_ANNOTATION' | 'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION' | 'IMAGE_BOUNDING_POLY_ANNOTATION' | 'IMAGE_POLYLINE_ANNOTATION' | 'IMAGE_SEGMENTATION_ANNOTATION' | 'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION' | 'VIDEO_OBJECT_TRACKING_ANNOTATION' | 'VIDEO_OBJECT_DETECTION_ANNOTATION' | 'VIDEO_EVENT_ANNOTATION' | 'TEXT_CLASSIFICATION_ANNOTATION' | 'TEXT_ENTITY_EXTRACTION_ANNOTATION' | 'GENERAL_CLASSIFICATION_ANNOTATION'",
  ).describe(
    'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
  ),
  'bigquerySource?': GoogleCloudDatalabelingV1beta1BigQuerySourceSchema.describe(
    'Source located in BigQuery. You must specify this field if you are using this InputConfig in an EvaluationJob.',
  ),
  'classificationMetadata?': GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema.describe(
    'Optional. Metadata about annotations for the input. You must specify this field if you are using this InputConfig in an EvaluationJob for a model version that performs classification.',
  ),
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'IMAGE' | 'VIDEO' | 'TEXT' | 'GENERAL_DATA'",
  ).describe('Required. Data type must be specifed when user tries to import data.'),
  'gcsSource?': GoogleCloudDatalabelingV1beta1GcsSourceSchema.describe(
    'Source located in Cloud Storage.',
  ),
  'textMetadata?': GoogleCloudDatalabelingV1beta1TextMetadataSchema.describe(
    'Required for text import, as language code must be specified.',
  ),
}).describe('The configuration of input data, including data type, location, etc.')

export type GoogleCloudDatalabelingV1beta1InputConfig =
  typeof GoogleCloudDatalabelingV1beta1InputConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1DatasetSchema = type({
  'blockingResources?': type('string[]').describe(
    'Output only. The names of any related resources that are blocking changes to the dataset.',
  ),
  'createTime?': type('string').describe('Output only. Time the dataset is created.'),
  'dataItemCount?': type('string').describe(
    'Output only. The number of data items in the dataset.',
  ),
  'description?': type('string').describe(
    'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the dataset. Maximum of 64 characters.',
  ),
  'inputConfigs?': type(GoogleCloudDatalabelingV1beta1InputConfigSchema)
    .array()
    .describe(
      'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
    ),
  'lastMigrateTime?': type('string').describe(
    'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
  ),
  'name?': type('string').describe(
    'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
  ),
}).describe(
  'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
)

export type GoogleCloudDatalabelingV1beta1Dataset =
  typeof GoogleCloudDatalabelingV1beta1DatasetSchema.infer

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = type({
  'dataset?': GoogleCloudDatalabelingV1beta1DatasetSchema.describe(
    'Required. The dataset to be created.',
  ),
}).describe('Request message for CreateDataset.')

export type GoogleCloudDatalabelingV1beta1CreateDatasetRequest =
  typeof GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = type({
  'boundingBoxEvaluationOptions?':
    GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema.describe(
      'Only specify this field if the related model performs image object detection (`IMAGE_BOUNDING_BOX_ANNOTATION`). Describes how to evaluate bounding boxes.',
    ),
}).describe(
  'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
)

export type GoogleCloudDatalabelingV1beta1EvaluationConfig =
  typeof GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = type({
  'email?': type('string').describe('Required. An email address to send alerts to.'),
  'minAcceptableMeanAveragePrecision?': type('number').describe(
    "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
  ),
}).describe(
  'Provides details for how an evaluation job sends email alerts based on the results of a run.',
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig =
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = type({
  'bigqueryImportKeys?': type({ '[string]': 'string' }).describe(
    'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
  ),
  'boundingPolyConfig?': GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.describe(
    'Specify this field if your model version performs image object detection (bounding box detection). `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet.',
  ),
  'evaluationConfig?': GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.describe(
    'Required. Details for calculating evaluation metrics and creating Evaulations. If your model version performs image object detection, you must specify the `boundingBoxEvaluationOptions` field within this configuration. Otherwise, provide an empty object for this configuration.',
  ),
  'evaluationJobAlertConfig?':
    GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema.describe(
      'Optional. Configuration details for evaluation job alerts. Specify this field if you want to receive email alerts if the evaluation job finds that your predictions have low mean average precision during a run.',
    ),
  'exampleCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
  ),
  'exampleSamplePercentage?': type('number').describe(
    'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
  ),
  'humanAnnotationConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Optional. Details for human annotation of your data. If you set labelMissingGroundTruth to `true` for this evaluation job, then you must specify this field. If you plan to provide your own ground truth labels, then omit this field. Note that you must create an Instruction resource before you can specify this field. Provide the name of the instruction resource in the `instruction` field within this configuration.',
  ),
  'imageClassificationConfig?':
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.describe(
      'Specify this field if your model version performs image classification or general classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    ),
  'inputConfig?': GoogleCloudDatalabelingV1beta1InputConfigSchema.describe(
    'Rquired. Details for the sampled prediction input. Within this configuration, there are requirements for several fields: * `dataType` must be one of `IMAGE`, `TEXT`, or `GENERAL_DATA`. * `annotationType` must be one of `IMAGE_CLASSIFICATION_ANNOTATION`, `TEXT_CLASSIFICATION_ANNOTATION`, `GENERAL_CLASSIFICATION_ANNOTATION`, or `IMAGE_BOUNDING_BOX_ANNOTATION` (image object detection). * If your machine learning model performs classification, you must specify `classificationMetadata.isMultiLabel`. * You must specify `bigquerySource` (not `gcsSource`).',
  ),
  'textClassificationConfig?':
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.describe(
      'Specify this field if your model version performs text classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    ),
}).describe(
  'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobConfig =
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = type({
  'annotationSpecSet?': type('string').describe(
    'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
  ),
  'attempts?': type(GoogleCloudDatalabelingV1beta1AttemptSchema)
    .array()
    .describe(
      'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
    ),
  'createTime?': type('string').describe(
    'Output only. Timestamp of when this evaluation job was created.',
  ),
  'description?': type('string').describe(
    'Required. Description of the job. The description can be up to 25,000 characters long.',
  ),
  'evaluationJobConfig?': GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema.describe(
    'Required. Configuration details for the evaluation job.',
  ),
  'labelMissingGroundTruth?': type('boolean').describe(
    "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
  ),
  'modelVersion?': type('string').describe(
    'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
  ),
  'name?': type('string').describe(
    'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
  ),
  'schedule?': type('string').describe(
    'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'SCHEDULED' | 'RUNNING' | 'PAUSED' | 'STOPPED'").describe(
    'Output only. Describes the current state of the job.',
  ),
}).describe(
  'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
)

export type GoogleCloudDatalabelingV1beta1EvaluationJob =
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobSchema.infer

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = type({
  'job?': GoogleCloudDatalabelingV1beta1EvaluationJobSchema.describe(
    'Required. The evaluation job to create.',
  ),
}).describe('Request message for CreateEvaluationJob.')

export type GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest =
  typeof GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = type({
  'createTime?': type('string').describe('Timestamp when create instruction request was created.'),
  'instruction?': type('string').describe(
    'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of a CreateInstruction operation.')

export type GoogleCloudDatalabelingV1beta1CreateInstructionMetadata =
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = type({
  'gcsFileUri?': type('string').describe('CSV file for the instruction. Only gcs path is allowed.'),
}).describe(
  'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
)

export type GoogleCloudDatalabelingV1beta1CsvInstruction =
  typeof GoogleCloudDatalabelingV1beta1CsvInstructionSchema.infer

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = type({
  'gcsFileUri?': type('string').describe('PDF file for the instruction. Only gcs path is allowed.'),
}).describe('Instruction from a PDF file.')

export type GoogleCloudDatalabelingV1beta1PdfInstruction =
  typeof GoogleCloudDatalabelingV1beta1PdfInstructionSchema.infer

export const GoogleCloudDatalabelingV1beta1InstructionSchema = type({
  'blockingResources?': type('string[]').describe(
    'Output only. The names of any related resources that are blocking changes to the instruction.',
  ),
  'createTime?': type('string').describe('Output only. Creation time of instruction.'),
  'csvInstruction?': GoogleCloudDatalabelingV1beta1CsvInstructionSchema.describe(
    'Deprecated: this instruction format is not supported any more. Instruction from a CSV file, such as for classification task. The CSV file should have exact two columns, in the following format: * The first column is labeled data, such as an image reference, text. * The second column is comma separated labels associated with data.',
  ),
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'IMAGE' | 'VIDEO' | 'TEXT' | 'GENERAL_DATA'",
  ).describe('Required. The data type of this instruction.'),
  'description?': type('string').describe(
    'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the instruction. Maximum of 64 characters.',
  ),
  'name?': type('string').describe(
    'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
  ),
  'pdfInstruction?': GoogleCloudDatalabelingV1beta1PdfInstructionSchema.describe(
    'Instruction from a PDF document. The PDF should be in a Cloud Storage bucket.',
  ),
  'updateTime?': type('string').describe('Output only. Last update time of instruction.'),
}).describe(
  'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
)

export type GoogleCloudDatalabelingV1beta1Instruction =
  typeof GoogleCloudDatalabelingV1beta1InstructionSchema.infer

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = type({
  'instruction?': GoogleCloudDatalabelingV1beta1InstructionSchema.describe(
    'Required. Instruction of how to perform the labeling task.',
  ),
}).describe('Request message for CreateInstruction.')

export type GoogleCloudDatalabelingV1beta1CreateInstructionRequest =
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = type({
  'imageThumbnail?': type('string').describe('A byte string of a thumbnail image.'),
  'imageUri?': type('string').describe('Image uri from the user bucket.'),
  'mimeType?': type('string').describe('Image format.'),
  'signedUri?': type('string').describe('Signed uri of the image file in the service bucket.'),
}).describe('Container of information about an image.')

export type GoogleCloudDatalabelingV1beta1ImagePayload =
  typeof GoogleCloudDatalabelingV1beta1ImagePayloadSchema.infer

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = type({
  'textContent?': type('string').describe('Text content.'),
}).describe('Container of information about a piece of text.')

export type GoogleCloudDatalabelingV1beta1TextPayload =
  typeof GoogleCloudDatalabelingV1beta1TextPayloadSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = type({
  'thumbnail?': type('string').describe('A byte string of the video frame.'),
  'timeOffset?': type('string').describe(
    'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
  ),
}).describe('Container of information of a video thumbnail.')

export type GoogleCloudDatalabelingV1beta1VideoThumbnail =
  typeof GoogleCloudDatalabelingV1beta1VideoThumbnailSchema.infer

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = type({
  'frameRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('FPS of the video.'),
  'mimeType?': type('string').describe('Video format.'),
  'signedUri?': type('string').describe('Signed uri of the video file in the service bucket.'),
  'videoThumbnails?': type(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema)
    .array()
    .describe('The list of video thumbnails.'),
  'videoUri?': type('string').describe('Video uri from the user bucket.'),
}).describe('Container of information of a video.')

export type GoogleCloudDatalabelingV1beta1VideoPayload =
  typeof GoogleCloudDatalabelingV1beta1VideoPayloadSchema.infer

export const GoogleCloudDatalabelingV1beta1DataItemSchema = type({
  'imagePayload?': GoogleCloudDatalabelingV1beta1ImagePayloadSchema.describe(
    'The image payload, a container of the image bytes/uri.',
  ),
  'name?': type('string').describe(
    'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
  ),
  'textPayload?': GoogleCloudDatalabelingV1beta1TextPayloadSchema.describe(
    'The text payload, a container of text content.',
  ),
  'videoPayload?': GoogleCloudDatalabelingV1beta1VideoPayloadSchema.describe(
    'The video payload, a container of the video uri.',
  ),
}).describe('DataItem is a piece of data, without annotation. For example, an image.')

export type GoogleCloudDatalabelingV1beta1DataItem =
  typeof GoogleCloudDatalabelingV1beta1DataItemSchema.infer

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = type({
  'prCurve?': GoogleCloudDatalabelingV1beta1PrCurveSchema.describe('Precision-recall curve.'),
}).describe('Metrics calculated for an image object detection (bounding box) model.')

export type GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics =
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = type({
  'classificationMetrics?': GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema,
  'objectDetectionMetrics?': GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
})

export type GoogleCloudDatalabelingV1beta1EvaluationMetrics =
  typeof GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema.infer

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = type({
  'annotationType?': type(
    "'ANNOTATION_TYPE_UNSPECIFIED' | 'IMAGE_CLASSIFICATION_ANNOTATION' | 'IMAGE_BOUNDING_BOX_ANNOTATION' | 'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION' | 'IMAGE_BOUNDING_POLY_ANNOTATION' | 'IMAGE_POLYLINE_ANNOTATION' | 'IMAGE_SEGMENTATION_ANNOTATION' | 'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION' | 'VIDEO_OBJECT_TRACKING_ANNOTATION' | 'VIDEO_OBJECT_DETECTION_ANNOTATION' | 'VIDEO_EVENT_ANNOTATION' | 'TEXT_CLASSIFICATION_ANNOTATION' | 'TEXT_ENTITY_EXTRACTION_ANNOTATION' | 'GENERAL_CLASSIFICATION_ANNOTATION'",
  ).describe(
    'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
  ),
  'config?': GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.describe(
    'Output only. Options used in the evaluation job that created this evaluation.',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp for when this evaluation was created.',
  ),
  'evaluatedItemCount?': type('string').describe(
    'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
  ),
  'evaluationJobRunTime?': type('string').describe(
    'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
  ),
  'evaluationMetrics?': GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema.describe(
    'Output only. Metrics comparing predictions to ground truth labels.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
  ),
}).describe(
  "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
)

export type GoogleCloudDatalabelingV1beta1Evaluation =
  typeof GoogleCloudDatalabelingV1beta1EvaluationSchema.infer

export const GoogleCloudDatalabelingV1beta1ExampleSchema = type({
  'annotations?': type(GoogleCloudDatalabelingV1beta1AnnotationSchema)
    .array()
    .describe(
      'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
    ),
  'imagePayload?': GoogleCloudDatalabelingV1beta1ImagePayloadSchema.describe(
    'The image payload, a container of the image bytes/uri.',
  ),
  'name?': type('string').describe(
    'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
  ),
  'textPayload?': GoogleCloudDatalabelingV1beta1TextPayloadSchema.describe(
    'The text payload, a container of the text content.',
  ),
  'videoPayload?': GoogleCloudDatalabelingV1beta1VideoPayloadSchema.describe(
    'The video payload, a container of the video uri.',
  ),
}).describe(
  'An Example is a piece of data and its annotation. For example, an image with label "house".',
)

export type GoogleCloudDatalabelingV1beta1Example =
  typeof GoogleCloudDatalabelingV1beta1ExampleSchema.infer

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = type({
  'groundTruthExample?': GoogleCloudDatalabelingV1beta1ExampleSchema.describe(
    'The ground truth output for the input.',
  ),
  'modelCreatedExamples?': type(GoogleCloudDatalabelingV1beta1ExampleSchema)
    .array()
    .describe('Predictions by the model for the input.'),
}).describe(
  'Example comparisons comparing ground truth output and predictions for a specific input.',
)

export type GoogleCloudDatalabelingV1beta1ExampleComparison =
  typeof GoogleCloudDatalabelingV1beta1ExampleComparisonSchema.infer

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when export dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ExportData operation.')

export type GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = type({
  'mimeType?': type('string').describe(
    'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
  ),
  'outputUri?': type('string').describe('Required. The output uri of destination file.'),
}).describe('Export destination of the data.Only gcs path is allowed in output_uri.')

export type GoogleCloudDatalabelingV1beta1GcsDestination =
  typeof GoogleCloudDatalabelingV1beta1GcsDestinationSchema.infer

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = type({
  'outputFolderUri?': type('string').describe(
    'Required. Cloud Storage directory to export data to.',
  ),
}).describe('Export folder destination of the data.')

export type GoogleCloudDatalabelingV1beta1GcsFolderDestination =
  typeof GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema.infer

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDatalabelingV1beta1GcsDestinationSchema.describe(
    'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
  ),
  'gcsFolderDestination?': GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema.describe(
    'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
  ),
}).describe('The configuration of output data.')

export type GoogleCloudDatalabelingV1beta1OutputConfig =
  typeof GoogleCloudDatalabelingV1beta1OutputConfigSchema.infer

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'dataset?': type('string').describe('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
  'exportCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples exported successfully.',
  ),
  'labelStats?': GoogleCloudDatalabelingV1beta1LabelStatsSchema.describe(
    'Output only. Statistic infos of labels in the exported dataset.',
  ),
  'outputConfig?': GoogleCloudDatalabelingV1beta1OutputConfigSchema.describe(
    'Output only. output_config in the ExportData request.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to export',
  ),
}).describe('Response used for ExportDataset longrunning operation.')

export type GoogleCloudDatalabelingV1beta1ExportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = type({
  'annotatedDataset?': type('string').describe(
    "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
  ),
  'filter?': type('string').describe('Optional. Filter is not supported at this moment.'),
  'outputConfig?': GoogleCloudDatalabelingV1beta1OutputConfigSchema.describe(
    'Required. Specify the output destination.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Request message for ExportData API.')

export type GoogleCloudDatalabelingV1beta1ExportDataRequest =
  typeof GoogleCloudDatalabelingV1beta1ExportDataRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = type({}).describe(
  'Metadata describing the feedback from the operator.',
)

export type GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata =
  typeof GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = type({}).describe(
  'Metadata describing the feedback from the labeling task requester.',
)

export type GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata =
  typeof GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = type({
  'body?': type('string').describe('String content of the feedback. Maximum of 10000 characters.'),
  'createTime?': type('string').describe('Create time.'),
  'image?': type('string').describe(
    "The image storing this feedback if the feedback is an image representing operator's comments.",
  ),
  'name?': type('string').describe(
    "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
  ),
  'operatorFeedbackMetadata?': GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
  'requesterFeedbackMetadata?': GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
}).describe('A feedback message inside a feedback thread.')

export type GoogleCloudDatalabelingV1beta1FeedbackMessage =
  typeof GoogleCloudDatalabelingV1beta1FeedbackMessageSchema.infer

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = type({
  'createTime?': type('string').describe('When the thread is created'),
  'lastUpdateTime?': type('string').describe('When the thread is last updated.'),
  'status?': "'FEEDBACK_THREAD_STATUS_UNSPECIFIED' | 'NEW' | 'REPLIED'",
  'thumbnail?': type('string').describe('An image thumbnail of this thread.'),
})

export type GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata =
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = type({
  'feedbackThreadMetadata?': GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema.describe(
    'Metadata regarding the feedback thread.',
  ),
  'name?': type('string').describe(
    "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
  ),
}).describe('A feedback thread of a certain labeling task on a certain annotated dataset.')

export type GoogleCloudDatalabelingV1beta1FeedbackThread =
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadSchema.infer

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = type({
  'createTime?': type('string').describe(
    'Output only. Timestamp when import dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of imported dataset. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ImportData operation.')

export type GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = type({
  'dataset?': type('string').describe('Ouptut only. The name of imported dataset.'),
  'importCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples imported successfully.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to import',
  ),
}).describe('Response used for ImportData longrunning operation.')

export type GoogleCloudDatalabelingV1beta1ImportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = type({
  'inputConfig?': GoogleCloudDatalabelingV1beta1InputConfigSchema.describe(
    'Required. Specify the input source of the data.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Request message for ImportData API.')

export type GoogleCloudDatalabelingV1beta1ImportDataRequest =
  typeof GoogleCloudDatalabelingV1beta1ImportDataRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelImageBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImageBoundingPoly operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Metadata of a LabelImageClassification operation.')

export type GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config.',
    ),
  }).describe('Details of a LabelImageOrientedBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImagePolyline operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Required. Basic human annotation config.',
  ),
  'boundingPolyConfig?': GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.describe(
    'Configuration for bounding box and bounding poly task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
  ),
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'CLASSIFICATION' | 'BOUNDING_BOX' | 'ORIENTED_BOUNDING_BOX' | 'BOUNDING_POLY' | 'POLYLINE' | 'SEGMENTATION'",
  ).describe('Required. The type of image labeling task.'),
  'imageClassificationConfig?':
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.describe(
      'Configuration for image classification task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    ),
  'polylineConfig?': GoogleCloudDatalabelingV1beta1PolylineConfigSchema.describe(
    'Configuration for polyline task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
  ),
  'segmentationConfig?': GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.describe(
    'Configuration for segmentation task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
  ),
}).describe('Request message for starting an image labeling task.')

export type GoogleCloudDatalabelingV1beta1LabelImageRequest =
  typeof GoogleCloudDatalabelingV1beta1LabelImageRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config.',
  ),
}).describe('Details of a LabelImageSegmentation operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelTextClassification operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelTextEntityExtraction operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoClassification operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoEvent operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoObjectDetection operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoObjectTracking operation metadata.')

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when labeling request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
  ),
  'imageBoundingBoxDetails?':
    GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema.describe(
      'Details of label image bounding box operation.',
    ),
  'imageBoundingPolyDetails?':
    GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema.describe(
      'Details of label image bounding poly operation.',
    ),
  'imageClassificationDetails?':
    GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema.describe(
      'Details of label image classification operation.',
    ),
  'imageOrientedBoundingBoxDetails?':
    GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema.describe(
      'Details of label image oriented bounding box operation.',
    ),
  'imagePolylineDetails?':
    GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema.describe(
      'Details of label image polyline operation.',
    ),
  'imageSegmentationDetails?':
    GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema.describe(
      'Details of label image segmentation operation.',
    ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Progress of label operation. Range: [0, 100].',
  ),
  'textClassificationDetails?':
    GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema.describe(
      'Details of label text classification operation.',
    ),
  'textEntityExtractionDetails?':
    GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema.describe(
      'Details of label text entity extraction operation.',
    ),
  'videoClassificationDetails?':
    GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema.describe(
      'Details of label video classification operation.',
    ),
  'videoEventDetails?':
    GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema.describe(
      'Details of label video event operation.',
    ),
  'videoObjectDetectionDetails?':
    GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema.describe(
      'Details of label video object detection operation.',
    ),
  'videoObjectTrackingDetails?':
    GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema.describe(
      'Details of label video object tracking operation.',
    ),
}).describe('Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23')

export type GoogleCloudDatalabelingV1beta1LabelOperationMetadata =
  typeof GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Required. Basic human annotation config.',
  ),
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'TEXT_CLASSIFICATION' | 'TEXT_ENTITY_EXTRACTION'",
  ).describe('Required. The type of text labeling task.'),
  'textClassificationConfig?':
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.describe(
      'Configuration for text classification task. One of text_classification_config and text_entity_extraction_config is required.',
    ),
  'textEntityExtractionConfig?':
    GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.describe(
      'Configuration for entity extraction task. One of text_classification_config and text_entity_extraction_config is required.',
    ),
}).describe('Request message for LabelText.')

export type GoogleCloudDatalabelingV1beta1LabelTextRequest =
  typeof GoogleCloudDatalabelingV1beta1LabelTextRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
    'Required. Basic human annotation config.',
  ),
  'eventConfig?': GoogleCloudDatalabelingV1beta1EventConfigSchema.describe(
    'Configuration for video event task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
  ),
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'CLASSIFICATION' | 'OBJECT_DETECTION' | 'OBJECT_TRACKING' | 'EVENT'",
  ).describe('Required. The type of video labeling task.'),
  'objectDetectionConfig?': GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.describe(
    'Configuration for video object detection task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
  ),
  'objectTrackingConfig?': GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.describe(
    'Configuration for video object tracking task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
  ),
  'videoClassificationConfig?':
    GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.describe(
      'Configuration for video classification task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    ),
}).describe('Request message for LabelVideo.')

export type GoogleCloudDatalabelingV1beta1LabelVideoRequest =
  typeof GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = type({
  'annotatedDatasets?': type(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema)
    .array()
    .describe('The list of annotated datasets to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing annotated datasets for a dataset.')

export type GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = type({
  'annotationSpecSets?': type(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema)
    .array()
    .describe('The list of annotation spec sets.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing annotation spec set under a project.')

export type GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = type({
  'dataItems?': type(GoogleCloudDatalabelingV1beta1DataItemSchema)
    .array()
    .describe('The list of data items to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing data items in a dataset.')

export type GoogleCloudDatalabelingV1beta1ListDataItemsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = type({
  'datasets?': type(GoogleCloudDatalabelingV1beta1DatasetSchema)
    .array()
    .describe('The list of datasets to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing datasets within a project.')

export type GoogleCloudDatalabelingV1beta1ListDatasetsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = type({
  'evaluationJobs?': type(GoogleCloudDatalabelingV1beta1EvaluationJobSchema)
    .array()
    .describe('The list of evaluation jobs to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results for listing evaluation jobs.')

export type GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = type({
  'examples?': type(GoogleCloudDatalabelingV1beta1ExampleSchema)
    .array()
    .describe('The list of examples to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing Examples in and annotated dataset.')

export type GoogleCloudDatalabelingV1beta1ListExamplesResponse =
  typeof GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = type({
  'feedbackMessages?': type(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema)
    .array()
    .describe('The list of feedback messages to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results for listing FeedbackMessages.')

export type GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse =
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = type({
  'feedbackThreads?': type(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema)
    .array()
    .describe('The list of feedback threads to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results for listing FeedbackThreads.')

export type GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = type({
  'instructions?': type(GoogleCloudDatalabelingV1beta1InstructionSchema)
    .array()
    .describe('The list of Instructions to return.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of listing instructions under a project.')

export type GoogleCloudDatalabelingV1beta1ListInstructionsResponse =
  typeof GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = type({}).describe(
  'Request message for PauseEvaluationJob.',
)

export type GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest =
  typeof GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = type({}).describe(
  'Request message ResumeEvaluationJob.',
)

export type GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest =
  typeof GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = type({
  'evaluations?': type(GoogleCloudDatalabelingV1beta1EvaluationSchema)
    .array()
    .describe('The list of evaluations matching the search.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of searching evaluations.')

export type GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse =
  typeof GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema.infer

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
  ),
  'pageToken?': type('string').describe(
    "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
  ),
}).describe('Request message of SearchExampleComparisons.')

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest =
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema.infer

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = type({
  'exampleComparisons?': type(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema)
    .array()
    .describe('A list of example comparisons matching the search criteria.'),
  'nextPageToken?': type('string').describe('A token to retrieve next page of results.'),
}).describe('Results of searching example comparisons.')

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse =
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = type({
  'createTime?': type('string').describe('Timestamp when create instruction request was created.'),
  'instruction?': type('string').describe(
    'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of a CreateInstruction operation.')

export type GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when export dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ExportData operation.')

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = type({
  'exampleCount?': type({ '[string]': 'string' }).describe(
    "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
  ),
}).describe('Statistics about annotation specs.')

export type GoogleCloudDatalabelingV1p1alpha1LabelStats =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = type({
  'mimeType?': type('string').describe(
    'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
  ),
  'outputUri?': type('string').describe('Required. The output uri of destination file.'),
}).describe('Export destination of the data.Only gcs path is allowed in output_uri.')

export type GoogleCloudDatalabelingV1p1alpha1GcsDestination =
  typeof GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = type({
  'outputFolderUri?': type('string').describe(
    'Required. Cloud Storage directory to export data to.',
  ),
}).describe('Export folder destination of the data.')

export type GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination =
  typeof GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema.describe(
    'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
  ),
  'gcsFolderDestination?': GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema.describe(
    'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
  ),
}).describe('The configuration of output data.')

export type GoogleCloudDatalabelingV1p1alpha1OutputConfig =
  typeof GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'dataset?': type('string').describe('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
  'exportCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples exported successfully.',
  ),
  'labelStats?': GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema.describe(
    'Output only. Statistic infos of labels in the exported dataset.',
  ),
  'outputConfig?': GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema.describe(
    'Output only. output_config in the ExportData request.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to export',
  ),
}).describe('Response used for ExportDataset longrunning operation.')

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema = type({
  'createTime?': type('string').describe('Timestamp when generate report request was created.'),
  'dataset?': type('string').describe(
    'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
  ),
}).describe('Metadata of an GenerateAnalysisReport operation.')

export type GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = type({
  'annotatedDatasetDescription?': type('string').describe(
    'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
  ),
  'annotatedDatasetDisplayName?': type('string').describe(
    'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
  ),
  'contributorEmails?': type('string[]').describe(
    'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
  ),
  'instruction?': type('string').describe('Required. Instruction resource name.'),
  'labelGroup?': type('string').describe(
    'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
  ),
  'questionDuration?': type('string').describe(
    'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
  ),
  'replicaCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Configuration for how human labeling task should be done.')

export type GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig =
  typeof GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = type({
  'createTime?': type('string').describe(
    'Output only. Timestamp when import dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of imported dataset. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ImportData operation.')

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = type({
  'dataset?': type('string').describe('Ouptut only. The name of imported dataset.'),
  'importCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples imported successfully.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to import',
  ),
}).describe('Response used for ImportData longrunning operation.')

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelImageBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImageBoundingPoly operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Metadata of a LabelImageClassification operation.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config.',
    ),
  }).describe('Details of a LabelImageOrientedBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImagePolyline operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config.',
  ),
}).describe('Details of a LabelImageSegmentation operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema = type(
  {
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  },
).describe('Details of a LabelTextClassification operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelTextEntityExtraction operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoClassification operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoEvent operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoObjectDetection operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoObjectTracking operation metadata.')

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when labeling request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
  ),
  'imageBoundingBoxDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema.describe(
      'Details of label image bounding box operation.',
    ),
  'imageBoundingPolyDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema.describe(
      'Details of label image bounding poly operation.',
    ),
  'imageClassificationDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema.describe(
      'Details of label image classification operation.',
    ),
  'imageOrientedBoundingBoxDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.describe(
      'Details of label image oriented bounding box operation.',
    ),
  'imagePolylineDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema.describe(
      'Details of label image polyline operation.',
    ),
  'imageSegmentationDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema.describe(
      'Details of label image segmentation operation.',
    ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Progress of label operation. Range: [0, 100].',
  ),
  'textClassificationDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema.describe(
      'Details of label text classification operation.',
    ),
  'textEntityExtractionDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema.describe(
      'Details of label text entity extraction operation.',
    ),
  'videoClassificationDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema.describe(
      'Details of label video classification operation.',
    ),
  'videoEventDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema.describe(
      'Details of label video event operation.',
    ),
  'videoObjectDetectionDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema.describe(
      'Details of label video object detection operation.',
    ),
  'videoObjectTrackingDetails?':
    GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema.describe(
      'Details of label video object tracking operation.',
    ),
}).describe('Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23')

export type GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata =
  typeof GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = type({
  'createTime?': type('string').describe('Timestamp when create instruction request was created.'),
  'instruction?': type('string').describe(
    'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of a CreateInstruction operation.')

export type GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when export dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ExportData operation.')

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = type({
  'exampleCount?': type({ '[string]': 'string' }).describe(
    "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
  ),
}).describe('Statistics about annotation specs.')

export type GoogleCloudDatalabelingV1p2alpha1LabelStats =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = type({
  'mimeType?': type('string').describe(
    'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
  ),
  'outputUri?': type('string').describe('Required. The output uri of destination file.'),
}).describe('Export destination of the data.Only gcs path is allowed in output_uri.')

export type GoogleCloudDatalabelingV1p2alpha1GcsDestination =
  typeof GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = type({
  'outputFolderUri?': type('string').describe(
    'Required. Cloud Storage directory to export data to.',
  ),
}).describe('Export folder destination of the data.')

export type GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination =
  typeof GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = type({
  'gcsDestination?': GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema.describe(
    'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
  ),
  'gcsFolderDestination?': GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema.describe(
    'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
  ),
}).describe('The configuration of output data.')

export type GoogleCloudDatalabelingV1p2alpha1OutputConfig =
  typeof GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'dataset?': type('string').describe('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
  'exportCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples exported successfully.',
  ),
  'labelStats?': GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema.describe(
    'Output only. Statistic infos of labels in the exported dataset.',
  ),
  'outputConfig?': GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema.describe(
    'Output only. output_config in the ExportData request.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to export',
  ),
}).describe('Response used for ExportDataset longrunning operation.')

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = type({
  'annotatedDatasetDescription?': type('string').describe(
    'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
  ),
  'annotatedDatasetDisplayName?': type('string').describe(
    'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
  ),
  'contributorEmails?': type('string[]').describe(
    'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
  ),
  'instruction?': type('string').describe('Required. Instruction resource name.'),
  'labelGroup?': type('string').describe(
    'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
  ),
  'questionDuration?': type('string').describe(
    'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
  ),
  'replicaCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
  ),
  'userEmailAddress?': type('string').describe(
    'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
  ),
}).describe('Configuration for how human labeling task should be done.')

export type GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig =
  typeof GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = type({
  'createTime?': type('string').describe(
    'Output only. Timestamp when import dataset request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of imported dataset. "projects/*/datasets/*"',
  ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
}).describe('Metadata of an ImportData operation.')

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = type({
  'dataset?': type('string').describe('Ouptut only. The name of imported dataset.'),
  'importCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of examples imported successfully.',
  ),
  'totalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of examples requested to import',
  ),
}).describe('Response used for ImportData longrunning operation.')

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse =
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelImageBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImageBoundingPoly operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Metadata of a LabelImageClassification operation.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config.',
    ),
  }).describe('Details of a LabelImageOrientedBoundingBox operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of LabelImagePolyline operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config.',
  ),
}).describe('Details of a LabelImageSegmentation operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema = type(
  {
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  },
).describe('Details of a LabelTextClassification operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelTextEntityExtraction operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoClassification operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema = type({
  'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
    'Basic human annotation config used in labeling request.',
  ),
}).describe('Details of a LabelVideoEvent operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoObjectDetection operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  type({
    'basicConfig?': GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.describe(
      'Basic human annotation config used in labeling request.',
    ),
  }).describe('Details of a LabelVideoObjectTracking operation metadata.')

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema.infer

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = type({
  'annotatedDataset?': type('string').describe(
    'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp when labeling request was created.',
  ),
  'dataset?': type('string').describe(
    'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
  ),
  'imageBoundingBoxDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema.describe(
      'Details of label image bounding box operation.',
    ),
  'imageBoundingPolyDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema.describe(
      'Details of label image bounding poly operation.',
    ),
  'imageClassificationDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema.describe(
      'Details of label image classification operation.',
    ),
  'imageOrientedBoundingBoxDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.describe(
      'Details of label image oriented bounding box operation.',
    ),
  'imagePolylineDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema.describe(
      'Details of label image polyline operation.',
    ),
  'imageSegmentationDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema.describe(
      'Details of label image segmentation operation.',
    ),
  'partialFailures?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Progress of label operation. Range: [0, 100].',
  ),
  'textClassificationDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema.describe(
      'Details of label text classification operation.',
    ),
  'textEntityExtractionDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema.describe(
      'Details of label text entity extraction operation.',
    ),
  'videoClassificationDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema.describe(
      'Details of label video classification operation.',
    ),
  'videoEventDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema.describe(
      'Details of label video event operation.',
    ),
  'videoObjectDetectionDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema.describe(
      'Details of label video object detection operation.',
    ),
  'videoObjectTrackingDetails?':
    GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema.describe(
      'Details of label video object tracking operation.',
    ),
}).describe('Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23')

export type GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata =
  typeof GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema.infer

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
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1EvaluationJobSchema['~standard'] },
  response: { '~standard': GoogleCloudDatalabelingV1beta1EvaluationJobSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const getV1beta1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1beta1NameExportDataHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1ExportDataRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1NameImportDataHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1ImportDataRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1NamePauseHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1beta1NameResumeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1beta1ParentAnnotatedDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema['~standard'],
  },
})

export const getV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema['~standard'] },
})

export const getV1beta1ParentDataItemsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema['~standard'] },
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema['~standard'] },
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDatalabelingV1beta1DatasetSchema['~standard'] },
})

export const getV1beta1ParentEvaluationJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentEvaluationJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudDatalabelingV1beta1EvaluationJobSchema['~standard'] },
})

export const getV1beta1ParentEvaluationsSearchHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentExampleComparisonsSearchHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema['~standard'],
  },
})

export const getV1beta1ParentExamplesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema['~standard'] },
})

export const getV1beta1ParentFeedbackMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema['~standard'],
  },
})

export const postV1beta1ParentFeedbackMessagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1FeedbackMessageSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1beta1ParentFeedbackThreadsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentImageLabelHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1LabelImageRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1beta1ParentInstructionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentInstructionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1ParentTextLabelHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1LabelTextRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1beta1ParentVideoLabelHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})
