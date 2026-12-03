import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema,
  GoogleCloudDatalabelingV1beta1AttemptSchema,
  GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
  GoogleCloudDatalabelingV1beta1DatasetSchema,
  GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema,
  GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
  GoogleCloudDatalabelingV1beta1EventConfigSchema,
  GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
  GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
  GoogleCloudDatalabelingV1beta1InputConfigSchema,
  GoogleCloudDatalabelingV1beta1InstructionSchema,
  GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema,
  GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema,
  GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema,
  GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema,
  GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema,
  GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
  GoogleCloudDatalabelingV1beta1OutputConfigSchema,
  GoogleCloudDatalabelingV1beta1PolylineConfigSchema,
  GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
  GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema,
  GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema,
  GoogleCloudDatalabelingV1beta1SegmentationConfigSchema,
  GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
  GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
  GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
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
        'schedule?': type('string').describe(
          'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'SCHEDULED' | 'RUNNING' | 'PAUSED' | 'STOPPED'",
        ).describe('Output only. Describes the current state of the job.'),
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1EvaluationJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameExportData: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameImportData: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'inputConfig?': GoogleCloudDatalabelingV1beta1InputConfigSchema.describe(
          'Required. Specify the input source of the data.',
        ),
        'userEmailAddress?': type('string').describe(
          'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NamePause: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameResume: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAnnotatedDatasets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAnnotationSpecSets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentAnnotationSpecSets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'annotationSpecSet?': GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema.describe(
          'Required. Annotation spec set to create. Annotation specs must be included. Only one annotation spec will be accepted for annotation specs with same display_name.',
        ),
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDataItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDatasets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDatasets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataset?': GoogleCloudDatalabelingV1beta1DatasetSchema.describe(
          'Required. The dataset to be created.',
        ),
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentEvaluationJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentEvaluationJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'job?': GoogleCloudDatalabelingV1beta1EvaluationJobSchema.describe(
          'Required. The evaluation job to create.',
        ),
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1EvaluationJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentEvaluationsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentExampleComparisonsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
        ),
        'pageToken?': type('string').describe(
          "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
        ),
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentExamples: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentFeedbackMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentFeedbackMessages: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'body?': type('string').describe(
          'String content of the feedback. Maximum of 10000 characters.',
        ),
        'createTime?': type('string').describe('Create time.'),
        'image?': type('string').describe(
          "The image storing this feedback if the feedback is an image representing operator's comments.",
        ),
        'name?': type('string').describe(
          "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
        ),
        'operatorFeedbackMetadata?': GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
        'requesterFeedbackMetadata?': GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentFeedbackThreads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentImageLabel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstructions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentInstructions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'instruction?': GoogleCloudDatalabelingV1beta1InstructionSchema.describe(
          'Required. Instruction of how to perform the labeling task.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentTextLabel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVideoLabel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'basicConfig?': GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.describe(
          'Required. Basic human annotation config.',
        ),
        'eventConfig?': GoogleCloudDatalabelingV1beta1EventConfigSchema.describe(
          'Configuration for video event task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
        ),
        'feature?': type(
          "'FEATURE_UNSPECIFIED' | 'CLASSIFICATION' | 'OBJECT_DETECTION' | 'OBJECT_TRACKING' | 'EVENT'",
        ).describe('Required. The type of video labeling task.'),
        'objectDetectionConfig?':
          GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.describe(
            'Configuration for video object detection task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
        'objectTrackingConfig?': GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.describe(
          'Configuration for video object tracking task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
        ),
        'videoClassificationConfig?':
          GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.describe(
            'Configuration for video classification task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
          ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
