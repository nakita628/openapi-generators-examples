import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Timestamp when create instruction request was created.'),
        ),
        instruction: v.pipe(
          v.string(),
          v.description(
            'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
          ),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of a CreateInstruction operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when export dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be exported. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ExportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exampleCount: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
          ),
        ),
      }),
    ),
    v.description('Statistics about annotation specs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelStats' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelStats = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
          ),
        ),
        outputUri: v.pipe(
          v.string(),
          v.description('Required. The output uri of destination file.'),
        ),
      }),
    ),
    v.description('Export destination of the data.Only gcs path is allowed in output_uri.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1GcsDestination' }),
)

export type GoogleCloudDatalabelingV1alpha1GcsDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputFolderUri: v.pipe(
          v.string(),
          v.description('Required. Cloud Storage directory to export data to.'),
        ),
      }),
    ),
    v.description('Export folder destination of the data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1GcsFolderDestination' }),
)

export type GoogleCloudDatalabelingV1alpha1GcsFolderDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDatalabelingV1alpha1GcsDestinationSchema,
          v.description(
            'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
          ),
        ),
        gcsFolderDestination: v.pipe(
          GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema,
          v.description(
            'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
          ),
        ),
      }),
    ),
    v.description('The configuration of output data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1OutputConfig' }),
)

export type GoogleCloudDatalabelingV1alpha1OutputConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
        ),
        exportCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples exported successfully.'),
        ),
        labelStats: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelStatsSchema,
          v.description('Output only. Statistic infos of labels in the exported dataset.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1OutputConfigSchema,
          v.description('Output only. output_config in the ExportData request.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to export'),
        ),
      }),
    ),
    v.description('Response used for ExportDataset longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDatasetDescription: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
          ),
        ),
        annotatedDatasetDisplayName: v.pipe(
          v.string(),
          v.description(
            'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
          ),
        ),
        contributorEmails: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
          ),
        ),
        instruction: v.pipe(v.string(), v.description('Required. Instruction resource name.')),
        labelGroup: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
          ),
        ),
        questionDuration: v.pipe(
          v.string(),
          v.description(
            'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
          ),
        ),
        replicaCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
          ),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Configuration for how human labeling task should be done.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig' }),
)

export type GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when import dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of imported dataset. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ImportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(v.string(), v.description('Ouptut only. The name of imported dataset.')),
        importCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples imported successfully.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to import'),
        ),
      }),
    ),
    v.description('Response used for ImportData longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageBoundingBox operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImageBoundingPoly operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Metadata of a LabelImageClassification operation.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageOrientedBoundingBox operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImagePolyline operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageSegmentation operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelTextClassification operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextEntityExtraction operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoClassification operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoEvent operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectDetection operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectTracking operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when labeling request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be labeled. "projects/*/datasets/*"'),
        ),
        imageBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema,
          v.description('Details of label image bounding box operation.'),
        ),
        imageBoundingPolyDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema,
          v.description('Details of label image bounding poly operation.'),
        ),
        imageClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema,
          v.description('Details of label image classification operation.'),
        ),
        imageOrientedBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
          v.description('Details of label image oriented bounding box operation.'),
        ),
        imagePolylineDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema,
          v.description('Details of label image polyline operation.'),
        ),
        imageSegmentationDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema,
          v.description('Details of label image segmentation operation.'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Progress of label operation. Range: [0, 100].'),
        ),
        textClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema,
          v.description('Details of label text classification operation.'),
        ),
        textEntityExtractionDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema,
          v.description('Details of label text entity extraction operation.'),
        ),
        videoClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema,
          v.description('Details of label video classification operation.'),
        ),
        videoEventDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema,
          v.description('Details of label video event operation.'),
        ),
        videoObjectDetectionDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
          v.description('Details of label video object detection operation.'),
        ),
        videoObjectTrackingDetails: v.pipe(
          GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
          v.description('Details of label video object tracking operation.'),
        ),
      }),
    ),
    v.description(
      'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1alpha1LabelOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1alpha1LabelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exampleCount: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
          ),
        ),
      }),
    ),
    v.description('Statistics about annotation specs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelStats' }),
)

export type GoogleCloudDatalabelingV1beta1LabelStats = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        instructionMessage: v.pipe(
          v.string(),
          v.description('Optional. Instruction message showed on contributors UI.'),
        ),
      }),
    ),
    v.description('Config for image bounding poly (and bounding box) human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1BoundingPolyConfig' }),
)

export type GoogleCloudDatalabelingV1beta1BoundingPolyConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSets: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
          ),
        ),
        clipLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
          ),
        ),
        overlapLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
          ),
        ),
      }),
    ),
    v.description('Config for video event human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EventConfig' }),
)

export type GoogleCloudDatalabelingV1beta1EventConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EventConfigSchema
>

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDatasetDescription: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
          ),
        ),
        annotatedDatasetDisplayName: v.pipe(
          v.string(),
          v.description(
            'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
          ),
        ),
        contributorEmails: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
          ),
        ),
        instruction: v.pipe(v.string(), v.description('Required. Instruction resource name.')),
        labelGroup: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
          ),
        ),
        questionDuration: v.pipe(
          v.string(),
          v.description(
            'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
          ),
        ),
        replicaCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
          ),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Configuration for how human labeling task should be done.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1HumanAnnotationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1HumanAnnotationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowMultiLabel: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
          ),
        ),
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        answerAggregationType: v.pipe(
          v.picklist([
            'STRING_AGGREGATION_TYPE_UNSPECIFIED',
            'MAJORITY_VOTE',
            'UNANIMOUS_VOTE',
            'NO_AGGREGATION',
          ]),
          v.description('Optional. The type of how to aggregate answers.'),
        ),
      }),
    ),
    v.description('Config for image classification human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImageClassificationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1ImageClassificationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        extractionFrameRate: v.pipe(
          v.number(),
          v.description('Required. Number of frames per second to be extracted from the video.'),
        ),
      }),
    ),
    v.description(
      'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ObjectDetectionConfig' }),
)

export type GoogleCloudDatalabelingV1beta1ObjectDetectionConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        clipLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
          ),
        ),
        overlapLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
          ),
        ),
      }),
    ),
    v.description('Config for video object tracking human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ObjectTrackingConfig' }),
)

export type GoogleCloudDatalabelingV1beta1ObjectTrackingConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        instructionMessage: v.pipe(
          v.string(),
          v.description('Optional. Instruction message showed on contributors UI.'),
        ),
      }),
    ),
    v.description('Config for image polyline human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1PolylineConfig' }),
)

export type GoogleCloudDatalabelingV1beta1PolylineConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1PolylineConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description(
            'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
          ),
        ),
        instructionMessage: v.pipe(
          v.string(),
          v.description('Instruction message showed on labelers UI.'),
        ),
      }),
    ),
    v.description('Config for image segmentation'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SegmentationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1SegmentationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SegmentationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableLabelSentimentSelection: v.pipe(
          v.boolean(),
          v.description(
            'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
          ),
        ),
      }),
    ),
    v.description('Config for setting up sentiments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SentimentConfig' }),
)

export type GoogleCloudDatalabelingV1beta1SentimentConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SentimentConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowMultiLabel: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
          ),
        ),
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
        sentimentConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1SentimentConfigSchema,
          v.description(
            'Optional. Configs for sentiment selection. We deprecate sentiment analysis in data labeling side as it is incompatible with uCAIP.',
          ),
        ),
      }),
    ),
    v.description('Config for text classification human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextClassificationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1TextClassificationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
      }),
    ),
    v.description('Config for text entity extraction human labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig' }),
)

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowMultiLabel: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
          ),
        ),
        annotationSpecSet: v.pipe(
          v.string(),
          v.description('Required. Annotation spec set resource name.'),
        ),
      }),
    ),
    v.description('Annotation spec set with the setting of allowing multi labels or not.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSetConfigs: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema),
          v.description(
            'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
          ),
        ),
        applyShotDetection: v.pipe(
          v.boolean(),
          v.description('Optional. Option to apply shot detection on the video.'),
        ),
      }),
    ),
    v.description(
      'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoClassificationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1VideoClassificationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPolyConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
          v.description('Configuration for image bounding box and bounding poly task.'),
        ),
        eventConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1EventConfigSchema,
          v.description('Configuration for video event labeling task.'),
        ),
        humanAnnotationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description(
            'HumanAnnotationConfig used when requesting the human labeling task for this AnnotatedDataset.',
          ),
        ),
        imageClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
          v.description('Configuration for image classification task.'),
        ),
        objectDetectionConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema,
          v.description('Configuration for video object detection task.'),
        ),
        objectTrackingConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema,
          v.description('Configuration for video object tracking task.'),
        ),
        polylineConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1PolylineConfigSchema,
          v.description('Configuration for image polyline task.'),
        ),
        segmentationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1SegmentationConfigSchema,
          v.description('Configuration for image segmentation task.'),
        ),
        textClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
          v.description('Configuration for text classification task.'),
        ),
        textEntityExtractionConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
          v.description('Configuration for text entity extraction task.'),
        ),
        videoClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
          v.description('Configuration for video classification task.'),
        ),
      }),
    ),
    v.description('Metadata on AnnotatedDataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSource: v.pipe(
          v.picklist(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR']),
          v.description('Output only. Source of the annotation.'),
        ),
        annotationType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Type of the annotation. It is specified when starting labeling task.',
          ),
        ),
        blockingResources: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
          ),
        ),
        completedExampleCount: v.pipe(
          v.string(),
          v.description(
            'Output only. Number of examples that have annotation in the annotated dataset.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Time the AnnotatedDataset was created.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
          ),
        ),
        exampleCount: v.pipe(
          v.string(),
          v.description('Output only. Number of examples in the annotated dataset.'),
        ),
        labelStats: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelStatsSchema,
          v.description('Output only. Per label statistics.'),
        ),
        metadata: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema,
          v.description('Output only. Additional information about AnnotatedDataset.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
          ),
        ),
      }),
    ),
    v.description(
      'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotatedDataset' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotatedDataset = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(v.array(v.string()), v.description('Comments from contributors.')),
        labelVotes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of contributors that choose this label.'),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
          ),
        ),
        totalVotes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of contributors that answer this question.'),
        ),
      }),
    ),
    v.description('General information useful for labels coming from contributors.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1OperatorMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1OperatorMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1OperatorMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorMetadata: v.pipe(
          GoogleCloudDatalabelingV1beta1OperatorMetadataSchema,
          v.description('Metadata related to human labeling.'),
        ),
      }),
    ),
    v.description('Additional information associated with the annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
          ),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
          ),
        ),
      }),
    ),
    v.description(
      'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpec' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpec = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSchema
>

export const GoogleCloudDatalabelingV1beta1VertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Vertex' }),
)

export type GoogleCloudDatalabelingV1beta1Vertex = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VertexSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1VertexSchema),
          v.description('The bounding polygon vertices.'),
        ),
      }),
    ),
    v.description('A bounding polygon in the image.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1BoundingPoly' }),
)

export type GoogleCloudDatalabelingV1beta1BoundingPoly = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1NormalizedVertex' }),
)

export type GoogleCloudDatalabelingV1beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1NormalizedVertexSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema),
          v.description('The bounding polygon normalized vertices.'),
        ),
      }),
    ),
    v.description('Normalized bounding polygon.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly' }),
)

export type GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of object in this bounding polygon.'),
        ),
        boundingPoly: GoogleCloudDatalabelingV1beta1BoundingPolySchema,
        normalizedBoundingPoly: GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
      }),
    ),
    v.description(
      'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of image.'),
        ),
      }),
    ),
    v.description('Image classification annotation definition.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedVertices: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema),
          v.description('The normalized polyline vertices.'),
        ),
      }),
    ),
    v.description('Normalized polyline.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1NormalizedPolyline' }),
)

export type GoogleCloudDatalabelingV1beta1NormalizedPolyline = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1VertexSchema),
          v.description('The polyline vertices.'),
        ),
      }),
    ),
    v.description('A line with multiple line segments.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Polyline' }),
)

export type GoogleCloudDatalabelingV1beta1Polyline = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1PolylineSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of this polyline.'),
        ),
        normalizedPolyline: GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema,
        polyline: GoogleCloudDatalabelingV1beta1PolylineSchema,
      }),
    ),
    v.description('A polyline for the image annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationColors: v.pipe(
          v.record(v.string(), GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
          v.description(
            'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
          ),
        ),
        imageBytes: v.pipe(v.string(), v.description("A byte string of a full image's color map.")),
        mimeType: v.pipe(v.string(), v.description('Image format.')),
      }),
    ),
    v.description('Image segmentation annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of the text.'),
        ),
      }),
    ),
    v.description('Text classification annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextClassificationAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1TextClassificationAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('End position (exclusive).'),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Start position (inclusive).'),
        ),
      }),
    ),
    v.description('Start and end position in a sequence (e.g. text segment).'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SequentialSegment' }),
)

export type GoogleCloudDatalabelingV1beta1SequentialSegment = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SequentialSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of the text entities.'),
        ),
        sequentialSegment: v.pipe(
          GoogleCloudDatalabelingV1beta1SequentialSegmentSchema,
          v.description('Position of the entity.'),
        ),
      }),
    ),
    v.description('Text entity extraction annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'End of the time segment (exclusive), represented as the duration since the example start.',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Start of the time segment (inclusive), represented as the duration since the example start.',
          ),
        ),
      }),
    ),
    v.description('A time period inside of an example that has a time dimension (e.g. video).'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TimeSegment' }),
)

export type GoogleCloudDatalabelingV1beta1TimeSegment = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TimeSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of the segment specified by time_segment.'),
        ),
        timeSegment: v.pipe(
          GoogleCloudDatalabelingV1beta1TimeSegmentSchema,
          v.description('The time segment of the video to which the annotation applies.'),
        ),
      }),
    ),
    v.description('Video classification annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of the event in this annotation.'),
        ),
        timeSegment: v.pipe(
          GoogleCloudDatalabelingV1beta1TimeSegmentSchema,
          v.description('The time segment of the video to which the annotation applies.'),
        ),
      }),
    ),
    v.description('Video event annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoEventAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1VideoEventAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingPoly: GoogleCloudDatalabelingV1beta1BoundingPolySchema,
        normalizedBoundingPoly: GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
        timeOffset: v.pipe(
          v.string(),
          v.description('The time offset of this frame relative to the beginning of the video.'),
        ),
      }),
    ),
    v.description('Video frame level annotation for object detection and tracking.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ObjectTrackingFrame' }),
)

export type GoogleCloudDatalabelingV1beta1ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('Label of the object tracked in this annotation.'),
        ),
        objectTrackingFrames: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema),
          v.description('The list of frames where this object track appears.'),
        ),
        timeSegment: v.pipe(
          GoogleCloudDatalabelingV1beta1TimeSegmentSchema,
          v.description('The time segment of the video to which object tracking applies.'),
        ),
      }),
    ),
    v.description('Video object tracking annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation' }),
)

export type GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageBoundingPolyAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema,
          v.description(
            'Annotation value for image bounding box, oriented bounding box and polygon cases.',
          ),
        ),
        imageClassificationAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema,
          v.description('Annotation value for image classification case.'),
        ),
        imagePolylineAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema,
          v.description(
            'Annotation value for image polyline cases. Polyline here is different from BoundingPoly. It is formed by line segments connected to each other but not closed form(Bounding Poly). The line segments can cross each other.',
          ),
        ),
        imageSegmentationAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema,
          v.description('Annotation value for image segmentation.'),
        ),
        textClassificationAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema,
          v.description('Annotation value for text classification case.'),
        ),
        textEntityExtractionAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema,
          v.description('Annotation value for text entity extraction case.'),
        ),
        videoClassificationAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema,
          v.description('Annotation value for video classification case.'),
        ),
        videoEventAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema,
          v.description('Annotation value for video event case.'),
        ),
        videoObjectTrackingAnnotation: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema,
          v.description('Annotation value for video object detection and tracking case.'),
        ),
      }),
    ),
    v.description('Annotation value for an example.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotationValue' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotationValue = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationValueSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationMetadata: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema,
          v.description(
            'Output only. Annotation metadata, including information like votes for labels.',
          ),
        ),
        annotationSentiment: v.pipe(
          v.picklist(['ANNOTATION_SENTIMENT_UNSPECIFIED', 'NEGATIVE', 'POSITIVE']),
          v.description('Output only. Sentiment for this annotation.'),
        ),
        annotationSource: v.pipe(
          v.picklist(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR']),
          v.description('Output only. The source of the annotation.'),
        ),
        annotationValue: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationValueSchema,
          v.description(
            'Output only. This is the actual annotation value, e.g classification, bounding box values are stored here.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
          ),
        ),
      }),
    ),
    v.description(
      'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Annotation' }),
)

export type GoogleCloudDatalabelingV1beta1Annotation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecs: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema),
          v.description(
            'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
          ),
        ),
        blockingResources: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
          ),
        ),
      }),
    ),
    v.description(
      'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1AnnotationSpecSet' }),
)

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSet = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema
>

export const GoogleCloudDatalabelingV1beta1AttemptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attemptTime: v.string(),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description('Details of errors that occurred.'),
        ),
      }),
    ),
    v.description('Records a failed evaluation job run.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Attempt' }),
)

export type GoogleCloudDatalabelingV1beta1Attempt = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1AttemptSchema
>

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
          ),
        ),
      }),
    ),
    v.description(
      'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1BigQuerySource' }),
)

export type GoogleCloudDatalabelingV1beta1BigQuerySource = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1BigQuerySourceSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iouThreshold: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
          ),
        ),
      }),
    ),
    v.description('Options regarding evaluation between bounding boxes.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions' }),
)

export type GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isMultiLabel: v.pipe(
          v.boolean(),
          v.description('Whether the classification task is multi-label or not.'),
        ),
      }),
    ),
    v.description('Metadata for classification annotations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ClassificationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1ClassificationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = v.pipe(
  v.partial(
    v.object({
      annotationSpec: v.pipe(
        GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
        v.description('The annotation spec of a predicted label.'),
      ),
      itemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry' }),
)

export type GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema
>

export const GoogleCloudDatalabelingV1beta1RowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpec: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
          v.description('The annotation spec of the ground truth label for this row.'),
        ),
        entries: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema),
          v.description(
            'A list of the confusion matrix entries. One entry for each possible predicted label.',
          ),
        ),
      }),
    ),
    v.description(
      'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Row' }),
)

export type GoogleCloudDatalabelingV1beta1Row = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1RowSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ row: v.array(GoogleCloudDatalabelingV1beta1RowSchema) })),
    v.description(
      'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ConfusionMatrix' }),
)

export type GoogleCloudDatalabelingV1beta1ConfusionMatrix = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema
>

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = v.pipe(
  v.partial(
    v.object({
      confidenceThreshold: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
        ),
      ),
      f1Score: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Harmonic mean of recall and precision.'),
      ),
      f1ScoreAt1: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The harmonic mean of recall_at1 and precision_at1.'),
      ),
      f1ScoreAt5: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The harmonic mean of recall_at5 and precision_at5.'),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Precision value.'),
      ),
      precisionAt1: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Precision value for entries with label that has highest score.'),
      ),
      precisionAt5: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Precision value for entries with label that has highest 5 scores.'),
      ),
      recall: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Recall value.'),
      ),
      recallAt1: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Recall value for entries with label that has highest score.'),
      ),
      recallAt5: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Recall value for entries with label that has highest 5 scores.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry' }),
)

export type GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema
>

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = v.pipe(
  v.partial(
    v.object({
      annotationSpec: v.pipe(
        GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
        v.description(
          'The annotation spec of the label for which the precision-recall curve calculated. If this field is empty, that means the precision-recall curve is an aggregate curve for all labels.',
        ),
      ),
      areaUnderCurve: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
        ),
      ),
      confidenceMetricsEntries: v.pipe(
        v.array(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema),
        v.description(
          'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
        ),
      ),
      meanAveragePrecision: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Mean average prcision of this curve.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1PrCurve' }),
)

export type GoogleCloudDatalabelingV1beta1PrCurve = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1PrCurveSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confusionMatrix: v.pipe(
          GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema,
          v.description('Confusion matrix of predicted labels vs. ground truth labels.'),
        ),
        prCurve: v.pipe(
          GoogleCloudDatalabelingV1beta1PrCurveSchema,
          v.description(
            'Precision-recall curve based on ground truth labels, predicted labels, and scores for the predicted labels.',
          ),
        ),
      }),
    ),
    v.description('Metrics calculated for a classification model.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ClassificationMetrics' }),
)

export type GoogleCloudDatalabelingV1beta1ClassificationMetrics = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema,
          v.description(
            'Required. Annotation spec set to create. Annotation specs must be included. Only one annotation spec will be accepted for annotation specs with same display_name.',
          ),
        ),
      }),
    ),
    v.description('Request message for CreateAnnotationSpecSet.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest' }),
)

export type GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description('Required. The format of the source file. Only "text/csv" is supported.'),
        ),
      }),
    ),
    v.description('Source of the Cloud Storage file to be imported.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1GcsSource' }),
)

export type GoogleCloudDatalabelingV1beta1GcsSource = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1GcsSourceSchema
>

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
          ),
        ),
      }),
    ),
    v.description('Metadata for the text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1TextMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
          ),
        ),
        bigquerySource: v.pipe(
          GoogleCloudDatalabelingV1beta1BigQuerySourceSchema,
          v.description(
            'Source located in BigQuery. You must specify this field if you are using this InputConfig in an EvaluationJob.',
          ),
        ),
        classificationMetadata: v.pipe(
          GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema,
          v.description(
            'Optional. Metadata about annotations for the input. You must specify this field if you are using this InputConfig in an EvaluationJob for a model version that performs classification.',
          ),
        ),
        dataType: v.pipe(
          v.picklist(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA']),
          v.description('Required. Data type must be specifed when user tries to import data.'),
        ),
        gcsSource: v.pipe(
          GoogleCloudDatalabelingV1beta1GcsSourceSchema,
          v.description('Source located in Cloud Storage.'),
        ),
        textMetadata: v.pipe(
          GoogleCloudDatalabelingV1beta1TextMetadataSchema,
          v.description('Required for text import, as language code must be specified.'),
        ),
      }),
    ),
    v.description('The configuration of input data, including data type, location, etc.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1InputConfig' }),
)

export type GoogleCloudDatalabelingV1beta1InputConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1InputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1DatasetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockingResources: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of any related resources that are blocking changes to the dataset.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('Output only. Time the dataset is created.')),
        dataItemCount: v.pipe(
          v.string(),
          v.description('Output only. The number of data items in the dataset.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Required. The display name of the dataset. Maximum of 64 characters.'),
        ),
        inputConfigs: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1InputConfigSchema),
          v.description(
            'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
          ),
        ),
        lastMigrateTime: v.pipe(
          v.string(),
          v.description(
            'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
          ),
        ),
      }),
    ),
    v.description(
      'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Dataset' }),
)

export type GoogleCloudDatalabelingV1beta1Dataset = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1DatasetSchema
>

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(
          GoogleCloudDatalabelingV1beta1DatasetSchema,
          v.description('Required. The dataset to be created.'),
        ),
      }),
    ),
    v.description('Request message for CreateDataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CreateDatasetRequest' }),
)

export type GoogleCloudDatalabelingV1beta1CreateDatasetRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBoxEvaluationOptions: v.pipe(
          GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema,
          v.description(
            'Only specify this field if the related model performs image object detection (`IMAGE_BOUNDING_BOX_ANNOTATION`). Describes how to evaluate bounding boxes.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EvaluationConfig' }),
)

export type GoogleCloudDatalabelingV1beta1EvaluationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('Required. An email address to send alerts to.')),
        minAcceptableMeanAveragePrecision: v.pipe(
          v.number(),
          v.description(
            "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
          ),
        ),
      }),
    ),
    v.description(
      'Provides details for how an evaluation job sends email alerts based on the results of a run.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig' }),
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigqueryImportKeys: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
          ),
        ),
        boundingPolyConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
          v.description(
            'Specify this field if your model version performs image object detection (bounding box detection). `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet.',
          ),
        ),
        evaluationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationConfigSchema,
          v.description(
            'Required. Details for calculating evaluation metrics and creating Evaulations. If your model version performs image object detection, you must specify the `boundingBoxEvaluationOptions` field within this configuration. Otherwise, provide an empty object for this configuration.',
          ),
        ),
        evaluationJobAlertConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema,
          v.description(
            'Optional. Configuration details for evaluation job alerts. Specify this field if you want to receive email alerts if the evaluation job finds that your predictions have low mean average precision during a run.',
          ),
        ),
        exampleCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
          ),
        ),
        exampleSamplePercentage: v.pipe(
          v.number(),
          v.description(
            'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
          ),
        ),
        humanAnnotationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description(
            'Optional. Details for human annotation of your data. If you set labelMissingGroundTruth to `true` for this evaluation job, then you must specify this field. If you plan to provide your own ground truth labels, then omit this field. Note that you must create an Instruction resource before you can specify this field. Provide the name of the instruction resource in the `instruction` field within this configuration.',
          ),
        ),
        imageClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
          v.description(
            'Specify this field if your model version performs image classification or general classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
          ),
        ),
        inputConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1InputConfigSchema,
          v.description(
            'Rquired. Details for the sampled prediction input. Within this configuration, there are requirements for several fields: * `dataType` must be one of `IMAGE`, `TEXT`, or `GENERAL_DATA`. * `annotationType` must be one of `IMAGE_CLASSIFICATION_ANNOTATION`, `TEXT_CLASSIFICATION_ANNOTATION`, `GENERAL_CLASSIFICATION_ANNOTATION`, or `IMAGE_BOUNDING_BOX_ANNOTATION` (image object detection). * If your machine learning model performs classification, you must specify `classificationMetadata.isMultiLabel`. * You must specify `bigquerySource` (not `gcsSource`).',
          ),
        ),
        textClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
          v.description(
            'Specify this field if your model version performs text classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
          ),
        ),
      }),
    ),
    v.description(
      'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EvaluationJobConfig' }),
)

export type GoogleCloudDatalabelingV1beta1EvaluationJobConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSet: v.pipe(
          v.string(),
          v.description(
            'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
          ),
        ),
        attempts: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AttemptSchema),
          v.description(
            'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp of when this evaluation job was created.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Required. Description of the job. The description can be up to 25,000 characters long.',
          ),
        ),
        evaluationJobConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema,
          v.description('Required. Configuration details for the evaluation job.'),
        ),
        labelMissingGroundTruth: v.pipe(
          v.boolean(),
          v.description(
            "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
          ),
        ),
        modelVersion: v.pipe(
          v.string(),
          v.description(
            'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
          ),
        ),
        schedule: v.pipe(
          v.string(),
          v.description(
            'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'SCHEDULED', 'RUNNING', 'PAUSED', 'STOPPED']),
          v.description('Output only. Describes the current state of the job.'),
        ),
      }),
    ),
    v.description(
      'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EvaluationJob' }),
)

export type GoogleCloudDatalabelingV1beta1EvaluationJob = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobSchema
>

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        job: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
          v.description('Required. The evaluation job to create.'),
        ),
      }),
    ),
    v.description('Request message for CreateEvaluationJob.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest' }),
)

export type GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Timestamp when create instruction request was created.'),
        ),
        instruction: v.pipe(
          v.string(),
          v.description(
            'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
          ),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of a CreateInstruction operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CreateInstructionMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1CreateInstructionMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsFileUri: v.pipe(
          v.string(),
          v.description('CSV file for the instruction. Only gcs path is allowed.'),
        ),
      }),
    ),
    v.description(
      'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CsvInstruction' }),
)

export type GoogleCloudDatalabelingV1beta1CsvInstruction = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CsvInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsFileUri: v.pipe(
          v.string(),
          v.description('PDF file for the instruction. Only gcs path is allowed.'),
        ),
      }),
    ),
    v.description('Instruction from a PDF file.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1PdfInstruction' }),
)

export type GoogleCloudDatalabelingV1beta1PdfInstruction = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1PdfInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1InstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockingResources: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of any related resources that are blocking changes to the instruction.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('Output only. Creation time of instruction.')),
        csvInstruction: v.pipe(
          GoogleCloudDatalabelingV1beta1CsvInstructionSchema,
          v.description(
            'Deprecated: this instruction format is not supported any more. Instruction from a CSV file, such as for classification task. The CSV file should have exact two columns, in the following format: * The first column is labeled data, such as an image reference, text. * The second column is comma separated labels associated with data.',
          ),
        ),
        dataType: v.pipe(
          v.picklist(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA']),
          v.description('Required. The data type of this instruction.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Required. The display name of the instruction. Maximum of 64 characters.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
          ),
        ),
        pdfInstruction: v.pipe(
          GoogleCloudDatalabelingV1beta1PdfInstructionSchema,
          v.description(
            'Instruction from a PDF document. The PDF should be in a Cloud Storage bucket.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. Last update time of instruction.'),
        ),
      }),
    ),
    v.description(
      'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Instruction' }),
)

export type GoogleCloudDatalabelingV1beta1Instruction = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1InstructionSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instruction: v.pipe(
          GoogleCloudDatalabelingV1beta1InstructionSchema,
          v.description('Required. Instruction of how to perform the labeling task.'),
        ),
      }),
    ),
    v.description('Request message for CreateInstruction.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1CreateInstructionRequest' }),
)

export type GoogleCloudDatalabelingV1beta1CreateInstructionRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageThumbnail: v.pipe(v.string(), v.description('A byte string of a thumbnail image.')),
        imageUri: v.pipe(v.string(), v.description('Image uri from the user bucket.')),
        mimeType: v.pipe(v.string(), v.description('Image format.')),
        signedUri: v.pipe(
          v.string(),
          v.description('Signed uri of the image file in the service bucket.'),
        ),
      }),
    ),
    v.description('Container of information about an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImagePayload' }),
)

export type GoogleCloudDatalabelingV1beta1ImagePayload = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImagePayloadSchema
>

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ textContent: v.pipe(v.string(), v.description('Text content.')) })),
    v.description('Container of information about a piece of text.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1TextPayload' }),
)

export type GoogleCloudDatalabelingV1beta1TextPayload = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1TextPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description('A byte string of the video frame.')),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
          ),
        ),
      }),
    ),
    v.description('Container of information of a video thumbnail.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoThumbnail' }),
)

export type GoogleCloudDatalabelingV1beta1VideoThumbnail = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoThumbnailSchema
>

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frameRate: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('FPS of the video.'),
        ),
        mimeType: v.pipe(v.string(), v.description('Video format.')),
        signedUri: v.pipe(
          v.string(),
          v.description('Signed uri of the video file in the service bucket.'),
        ),
        videoThumbnails: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema),
          v.description('The list of video thumbnails.'),
        ),
        videoUri: v.pipe(v.string(), v.description('Video uri from the user bucket.')),
      }),
    ),
    v.description('Container of information of a video.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1VideoPayload' }),
)

export type GoogleCloudDatalabelingV1beta1VideoPayload = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1VideoPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1DataItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imagePayload: v.pipe(
          GoogleCloudDatalabelingV1beta1ImagePayloadSchema,
          v.description('The image payload, a container of the image bytes/uri.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
          ),
        ),
        textPayload: v.pipe(
          GoogleCloudDatalabelingV1beta1TextPayloadSchema,
          v.description('The text payload, a container of text content.'),
        ),
        videoPayload: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoPayloadSchema,
          v.description('The video payload, a container of the video uri.'),
        ),
      }),
    ),
    v.description('DataItem is a piece of data, without annotation. For example, an image.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1DataItem' }),
)

export type GoogleCloudDatalabelingV1beta1DataItem = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1DataItemSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prCurve: v.pipe(
          GoogleCloudDatalabelingV1beta1PrCurveSchema,
          v.description('Precision-recall curve.'),
        ),
      }),
    ),
    v.description('Metrics calculated for an image object detection (bounding box) model.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics' }),
)

export type GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      classificationMetrics: GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema,
      objectDetectionMetrics: GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1EvaluationMetrics' }),
)

export type GoogleCloudDatalabelingV1beta1EvaluationMetrics = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
          ),
        ),
        config: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationConfigSchema,
          v.description(
            'Output only. Options used in the evaluation job that created this evaluation.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp for when this evaluation was created.'),
        ),
        evaluatedItemCount: v.pipe(
          v.string(),
          v.description(
            'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
          ),
        ),
        evaluationJobRunTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
          ),
        ),
        evaluationMetrics: v.pipe(
          GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema,
          v.description('Output only. Metrics comparing predictions to ground truth labels.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
          ),
        ),
      }),
    ),
    v.description(
      "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Evaluation' }),
)

export type GoogleCloudDatalabelingV1beta1Evaluation = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1EvaluationSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AnnotationSchema),
          v.description(
            'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
          ),
        ),
        imagePayload: v.pipe(
          GoogleCloudDatalabelingV1beta1ImagePayloadSchema,
          v.description('The image payload, a container of the image bytes/uri.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
          ),
        ),
        textPayload: v.pipe(
          GoogleCloudDatalabelingV1beta1TextPayloadSchema,
          v.description('The text payload, a container of the text content.'),
        ),
        videoPayload: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoPayloadSchema,
          v.description('The video payload, a container of the video uri.'),
        ),
      }),
    ),
    v.description(
      'An Example is a piece of data and its annotation. For example, an image with label "house".',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1Example' }),
)

export type GoogleCloudDatalabelingV1beta1Example = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ExampleSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groundTruthExample: v.pipe(
          GoogleCloudDatalabelingV1beta1ExampleSchema,
          v.description('The ground truth output for the input.'),
        ),
        modelCreatedExamples: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1ExampleSchema),
          v.description('Predictions by the model for the input.'),
        ),
      }),
    ),
    v.description(
      'Example comparisons comparing ground truth output and predictions for a specific input.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ExampleComparison' }),
)

export type GoogleCloudDatalabelingV1beta1ExampleComparison = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ExampleComparisonSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when export dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be exported. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ExportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
          ),
        ),
        outputUri: v.pipe(
          v.string(),
          v.description('Required. The output uri of destination file.'),
        ),
      }),
    ),
    v.description('Export destination of the data.Only gcs path is allowed in output_uri.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1GcsDestination' }),
)

export type GoogleCloudDatalabelingV1beta1GcsDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputFolderUri: v.pipe(
          v.string(),
          v.description('Required. Cloud Storage directory to export data to.'),
        ),
      }),
    ),
    v.description('Export folder destination of the data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1GcsFolderDestination' }),
)

export type GoogleCloudDatalabelingV1beta1GcsFolderDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDatalabelingV1beta1GcsDestinationSchema,
          v.description(
            'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
          ),
        ),
        gcsFolderDestination: v.pipe(
          GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema,
          v.description(
            'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
          ),
        ),
      }),
    ),
    v.description('The configuration of output data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1OutputConfig' }),
)

export type GoogleCloudDatalabelingV1beta1OutputConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
        ),
        exportCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples exported successfully.'),
        ),
        labelStats: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelStatsSchema,
          v.description('Output only. Statistic infos of labels in the exported dataset.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1OutputConfigSchema,
          v.description('Output only. output_config in the ExportData request.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to export'),
        ),
      }),
    ),
    v.description('Response used for ExportDataset longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ExportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ExportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
          ),
        ),
        filter: v.pipe(
          v.string(),
          v.description('Optional. Filter is not supported at this moment.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1OutputConfigSchema,
          v.description('Required. Specify the output destination.'),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Request message for ExportData API.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ExportDataRequest' }),
)

export type GoogleCloudDatalabelingV1beta1ExportDataRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ExportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Metadata describing the feedback from the operator.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Metadata describing the feedback from the labeling task requester.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        body: v.pipe(
          v.string(),
          v.description('String content of the feedback. Maximum of 10000 characters.'),
        ),
        createTime: v.pipe(v.string(), v.description('Create time.')),
        image: v.pipe(
          v.string(),
          v.description(
            "The image storing this feedback if the feedback is an image representing operator's comments.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
          ),
        ),
        operatorFeedbackMetadata: GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
        requesterFeedbackMetadata: GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
      }),
    ),
    v.description('A feedback message inside a feedback thread.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1FeedbackMessage' }),
)

export type GoogleCloudDatalabelingV1beta1FeedbackMessage = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1FeedbackMessageSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('When the thread is created')),
      lastUpdateTime: v.pipe(v.string(), v.description('When the thread is last updated.')),
      status: v.picklist(['FEEDBACK_THREAD_STATUS_UNSPECIFIED', 'NEW', 'REPLIED']),
      thumbnail: v.pipe(v.string(), v.description('An image thumbnail of this thread.')),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedbackThreadMetadata: v.pipe(
          GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema,
          v.description('Metadata regarding the feedback thread.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
          ),
        ),
      }),
    ),
    v.description('A feedback thread of a certain labeling task on a certain annotated dataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1FeedbackThread' }),
)

export type GoogleCloudDatalabelingV1beta1FeedbackThread = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when import dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of imported dataset. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ImportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(v.string(), v.description('Ouptut only. The name of imported dataset.')),
        importCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples imported successfully.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to import'),
        ),
      }),
    ),
    v.description('Response used for ImportData longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ImportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inputConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1InputConfigSchema,
          v.description('Required. Specify the input source of the data.'),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Request message for ImportData API.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ImportDataRequest' }),
)

export type GoogleCloudDatalabelingV1beta1ImportDataRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ImportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageBoundingBox operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImageBoundingPoly operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Metadata of a LabelImageClassification operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageOrientedBoundingBox operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImagePolyline operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Required. Basic human annotation config.'),
        ),
        boundingPolyConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
          v.description(
            'Configuration for bounding box and bounding poly task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
          ),
        ),
        feature: v.pipe(
          v.picklist([
            'FEATURE_UNSPECIFIED',
            'CLASSIFICATION',
            'BOUNDING_BOX',
            'ORIENTED_BOUNDING_BOX',
            'BOUNDING_POLY',
            'POLYLINE',
            'SEGMENTATION',
          ]),
          v.description('Required. The type of image labeling task.'),
        ),
        imageClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
          v.description(
            'Configuration for image classification task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
          ),
        ),
        polylineConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1PolylineConfigSchema,
          v.description(
            'Configuration for polyline task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
          ),
        ),
        segmentationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1SegmentationConfigSchema,
          v.description(
            'Configuration for segmentation task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
          ),
        ),
      }),
    ),
    v.description('Request message for starting an image labeling task.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImageRequest' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImageRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImageRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageSegmentation operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelTextClassification operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextEntityExtraction operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoClassification operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoEvent operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectDetection operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoObjectTracking operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when labeling request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be labeled. "projects/*/datasets/*"'),
        ),
        imageBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema,
          v.description('Details of label image bounding box operation.'),
        ),
        imageBoundingPolyDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema,
          v.description('Details of label image bounding poly operation.'),
        ),
        imageClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema,
          v.description('Details of label image classification operation.'),
        ),
        imageOrientedBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema,
          v.description('Details of label image oriented bounding box operation.'),
        ),
        imagePolylineDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema,
          v.description('Details of label image polyline operation.'),
        ),
        imageSegmentationDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema,
          v.description('Details of label image segmentation operation.'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Progress of label operation. Range: [0, 100].'),
        ),
        textClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema,
          v.description('Details of label text classification operation.'),
        ),
        textEntityExtractionDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema,
          v.description('Details of label text entity extraction operation.'),
        ),
        videoClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema,
          v.description('Details of label video classification operation.'),
        ),
        videoEventDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema,
          v.description('Details of label video event operation.'),
        ),
        videoObjectDetectionDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema,
          v.description('Details of label video object detection operation.'),
        ),
        videoObjectTrackingDetails: v.pipe(
          GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema,
          v.description('Details of label video object tracking operation.'),
        ),
      }),
    ),
    v.description(
      'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1beta1LabelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Required. Basic human annotation config.'),
        ),
        feature: v.pipe(
          v.picklist(['FEATURE_UNSPECIFIED', 'TEXT_CLASSIFICATION', 'TEXT_ENTITY_EXTRACTION']),
          v.description('Required. The type of text labeling task.'),
        ),
        textClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
          v.description(
            'Configuration for text classification task. One of text_classification_config and text_entity_extraction_config is required.',
          ),
        ),
        textEntityExtractionConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
          v.description(
            'Configuration for entity extraction task. One of text_classification_config and text_entity_extraction_config is required.',
          ),
        ),
      }),
    ),
    v.description('Request message for LabelText.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelTextRequest' }),
)

export type GoogleCloudDatalabelingV1beta1LabelTextRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelTextRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
          v.description('Required. Basic human annotation config.'),
        ),
        eventConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1EventConfigSchema,
          v.description(
            'Configuration for video event task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
        ),
        feature: v.pipe(
          v.picklist([
            'FEATURE_UNSPECIFIED',
            'CLASSIFICATION',
            'OBJECT_DETECTION',
            'OBJECT_TRACKING',
            'EVENT',
          ]),
          v.description('Required. The type of video labeling task.'),
        ),
        objectDetectionConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema,
          v.description(
            'Configuration for video object detection task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
        ),
        objectTrackingConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema,
          v.description(
            'Configuration for video object tracking task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
        ),
        videoClassificationConfig: v.pipe(
          GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
          v.description(
            'Configuration for video classification task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
        ),
      }),
    ),
    v.description('Request message for LabelVideo.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1LabelVideoRequest' }),
)

export type GoogleCloudDatalabelingV1beta1LabelVideoRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDatasets: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema),
          v.description('The list of annotated datasets to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing annotated datasets for a dataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationSpecSets: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema),
          v.description('The list of annotation spec sets.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing annotation spec set under a project.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataItems: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1DataItemSchema),
          v.description('The list of data items to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing data items in a dataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListDataItemsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListDataItemsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasets: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1DatasetSchema),
          v.description('The list of datasets to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing datasets within a project.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListDatasetsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListDatasetsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluationJobs: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1EvaluationJobSchema),
          v.description('The list of evaluation jobs to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results for listing evaluation jobs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        examples: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1ExampleSchema),
          v.description('The list of examples to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing Examples in and annotated dataset.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListExamplesResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListExamplesResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedbackMessages: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema),
          v.description('The list of feedback messages to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results for listing FeedbackMessages.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedbackThreads: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema),
          v.description('The list of feedback threads to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results for listing FeedbackThreads.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instructions: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1InstructionSchema),
          v.description('The list of Instructions to return.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of listing instructions under a project.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ListInstructionsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1ListInstructionsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Request message for PauseEvaluationJob.')),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest' }),
)

export type GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Request message ResumeEvaluationJob.')),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest' }),
)

export type GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluations: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1EvaluationSchema),
          v.description('The list of evaluations matching the search.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of searching evaluations.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
          ),
        ),
      }),
    ),
    v.description('Request message of SearchExampleComparisons.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest' }),
)

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exampleComparisons: v.pipe(
          v.array(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema),
          v.description('A list of example comparisons matching the search criteria.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('A token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Results of searching example comparisons.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse' }),
)

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Timestamp when create instruction request was created.'),
        ),
        instruction: v.pipe(
          v.string(),
          v.description(
            'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
          ),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of a CreateInstruction operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when export dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be exported. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ExportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exampleCount: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
          ),
        ),
      }),
    ),
    v.description('Statistics about annotation specs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelStats' }),
)

export type GoogleCloudDatalabelingV1p1alpha1LabelStats = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
          ),
        ),
        outputUri: v.pipe(
          v.string(),
          v.description('Required. The output uri of destination file.'),
        ),
      }),
    ),
    v.description('Export destination of the data.Only gcs path is allowed in output_uri.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1GcsDestination' }),
)

export type GoogleCloudDatalabelingV1p1alpha1GcsDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputFolderUri: v.pipe(
          v.string(),
          v.description('Required. Cloud Storage directory to export data to.'),
        ),
      }),
    ),
    v.description('Export folder destination of the data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination' }),
)

export type GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema,
          v.description(
            'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
          ),
        ),
        gcsFolderDestination: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema,
          v.description(
            'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
          ),
        ),
      }),
    ),
    v.description('The configuration of output data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1OutputConfig' }),
)

export type GoogleCloudDatalabelingV1p1alpha1OutputConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
        ),
        exportCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples exported successfully.'),
        ),
        labelStats: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema,
          v.description('Output only. Statistic infos of labels in the exported dataset.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema,
          v.description('Output only. output_config in the ExportData request.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to export'),
        ),
      }),
    ),
    v.description('Response used for ExportDataset longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          createTime: v.pipe(
            v.string(),
            v.description('Timestamp when generate report request was created.'),
          ),
          dataset: v.pipe(
            v.string(),
            v.description(
              'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
            ),
          ),
        }),
      ),
      v.description('Metadata of an GenerateAnalysisReport operation.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDatasetDescription: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
          ),
        ),
        annotatedDatasetDisplayName: v.pipe(
          v.string(),
          v.description(
            'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
          ),
        ),
        contributorEmails: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
          ),
        ),
        instruction: v.pipe(v.string(), v.description('Required. Instruction resource name.')),
        labelGroup: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
          ),
        ),
        questionDuration: v.pipe(
          v.string(),
          v.description(
            'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
          ),
        ),
        replicaCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
          ),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Configuration for how human labeling task should be done.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig' }),
)

export type GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when import dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of imported dataset. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ImportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(v.string(), v.description('Ouptut only. The name of imported dataset.')),
        importCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples imported successfully.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to import'),
        ),
      }),
    ),
    v.description('Response used for ImportData longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageBoundingBox operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of LabelImageBoundingPoly operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Metadata of a LabelImageClassification operation.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageOrientedBoundingBox operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImagePolyline operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageSegmentation operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextClassification operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextEntityExtraction operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoClassification operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoEvent operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectDetection operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectTracking operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when labeling request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be labeled. "projects/*/datasets/*"'),
        ),
        imageBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema,
          v.description('Details of label image bounding box operation.'),
        ),
        imageBoundingPolyDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema,
          v.description('Details of label image bounding poly operation.'),
        ),
        imageClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema,
          v.description('Details of label image classification operation.'),
        ),
        imageOrientedBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
          v.description('Details of label image oriented bounding box operation.'),
        ),
        imagePolylineDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema,
          v.description('Details of label image polyline operation.'),
        ),
        imageSegmentationDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema,
          v.description('Details of label image segmentation operation.'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Progress of label operation. Range: [0, 100].'),
        ),
        textClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema,
          v.description('Details of label text classification operation.'),
        ),
        textEntityExtractionDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema,
          v.description('Details of label text entity extraction operation.'),
        ),
        videoClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema,
          v.description('Details of label video classification operation.'),
        ),
        videoEventDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema,
          v.description('Details of label video event operation.'),
        ),
        videoObjectDetectionDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema,
          v.description('Details of label video object detection operation.'),
        ),
        videoObjectTrackingDetails: v.pipe(
          GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema,
          v.description('Details of label video object tracking operation.'),
        ),
      }),
    ),
    v.description(
      'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Timestamp when create instruction request was created.'),
        ),
        instruction: v.pipe(
          v.string(),
          v.description(
            'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
          ),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of a CreateInstruction operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when export dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be exported. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ExportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exampleCount: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
          ),
        ),
      }),
    ),
    v.description('Statistics about annotation specs.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelStats' }),
)

export type GoogleCloudDatalabelingV1p2alpha1LabelStats = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mimeType: v.pipe(
          v.string(),
          v.description(
            'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
          ),
        ),
        outputUri: v.pipe(
          v.string(),
          v.description('Required. The output uri of destination file.'),
        ),
      }),
    ),
    v.description('Export destination of the data.Only gcs path is allowed in output_uri.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1GcsDestination' }),
)

export type GoogleCloudDatalabelingV1p2alpha1GcsDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputFolderUri: v.pipe(
          v.string(),
          v.description('Required. Cloud Storage directory to export data to.'),
        ),
      }),
    ),
    v.description('Export folder destination of the data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination' }),
)

export type GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gcsDestination: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema,
          v.description(
            'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
          ),
        ),
        gcsFolderDestination: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema,
          v.description(
            'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
          ),
        ),
      }),
    ),
    v.description('The configuration of output data.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1OutputConfig' }),
)

export type GoogleCloudDatalabelingV1p2alpha1OutputConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Ouptut only. The name of dataset. "projects/*/datasets/*"'),
        ),
        exportCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples exported successfully.'),
        ),
        labelStats: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema,
          v.description('Output only. Statistic infos of labels in the exported dataset.'),
        ),
        outputConfig: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema,
          v.description('Output only. output_config in the ExportData request.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to export'),
        ),
      }),
    ),
    v.description('Response used for ExportDataset longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDatasetDescription: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
          ),
        ),
        annotatedDatasetDisplayName: v.pipe(
          v.string(),
          v.description(
            'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
          ),
        ),
        contributorEmails: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
          ),
        ),
        instruction: v.pipe(v.string(), v.description('Required. Instruction resource name.')),
        labelGroup: v.pipe(
          v.string(),
          v.description(
            'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
          ),
        ),
        questionDuration: v.pipe(
          v.string(),
          v.description(
            'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
          ),
        ),
        replicaCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
          ),
        ),
        userEmailAddress: v.pipe(
          v.string(),
          v.description(
            'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
          ),
        ),
      }),
    ),
    v.description('Configuration for how human labeling task should be done.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig' }),
)

export type GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when import dataset request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of imported dataset. "projects/*/datasets/*"'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
      }),
    ),
    v.description('Metadata of an ImportData operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataset: v.pipe(v.string(), v.description('Ouptut only. The name of imported dataset.')),
        importCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of examples imported successfully.'),
        ),
        totalCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Total number of examples requested to import'),
        ),
      }),
    ),
    v.description('Response used for ImportData longrunning operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse' }),
)

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelImageBoundingBox operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of LabelImageBoundingPoly operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Metadata of a LabelImageClassification operation.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageOrientedBoundingBox operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of LabelImagePolyline operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config.'),
          ),
        }),
      ),
      v.description('Details of a LabelImageSegmentation operation metadata.'),
    ),
    v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata' }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextClassification operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelTextEntityExtraction operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoClassification operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basicConfig: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
          v.description('Basic human annotation config used in labeling request.'),
        ),
      }),
    ),
    v.description('Details of a LabelVideoEvent operation metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectDetection operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          basicConfig: v.pipe(
            GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema,
            v.description('Basic human annotation config used in labeling request.'),
          ),
        }),
      ),
      v.description('Details of a LabelVideoObjectTracking operation metadata.'),
    ),
    v.metadata({
      ref: 'GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata',
    }),
  )

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata =
  v.InferOutput<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatedDataset: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Timestamp when labeling request was created.'),
        ),
        dataset: v.pipe(
          v.string(),
          v.description('Output only. The name of dataset to be labeled. "projects/*/datasets/*"'),
        ),
        imageBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema,
          v.description('Details of label image bounding box operation.'),
        ),
        imageBoundingPolyDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema,
          v.description('Details of label image bounding poly operation.'),
        ),
        imageClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema,
          v.description('Details of label image classification operation.'),
        ),
        imageOrientedBoundingBoxDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema,
          v.description('Details of label image oriented bounding box operation.'),
        ),
        imagePolylineDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema,
          v.description('Details of label image polyline operation.'),
        ),
        imageSegmentationDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema,
          v.description('Details of label image segmentation operation.'),
        ),
        partialFailures: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Progress of label operation. Range: [0, 100].'),
        ),
        textClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema,
          v.description('Details of label text classification operation.'),
        ),
        textEntityExtractionDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema,
          v.description('Details of label text entity extraction operation.'),
        ),
        videoClassificationDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema,
          v.description('Details of label video classification operation.'),
        ),
        videoEventDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema,
          v.description('Details of label video event operation.'),
        ),
        videoObjectDetectionDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema,
          v.description('Details of label video object detection operation.'),
        ),
        videoObjectTrackingDetails: v.pipe(
          GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema,
          v.description('Details of label video object tracking operation.'),
        ),
      }),
    ),
    v.description(
      'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata' }),
)

export type GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata = v.InferOutput<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema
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
