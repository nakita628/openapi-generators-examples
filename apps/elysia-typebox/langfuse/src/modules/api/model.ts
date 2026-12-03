import { t, type UnwrapSchema } from 'elysia'
import { OtelResourceSpanSchema, ScimEmailSchema, ScimNameSchema } from '../../components/schemas'

export const ApiModel = {
  annotationQueues_listQueuesQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  annotationQueues_listQueuesResponse400: t.Unknown(),
  annotationQueues_listQueuesResponse401: t.Unknown(),
  annotationQueues_listQueuesResponse403: t.Unknown(),
  annotationQueues_listQueuesResponse404: t.Unknown(),
  annotationQueues_listQueuesResponse405: t.Unknown(),
  annotationQueues_createQueueResponse400: t.Unknown(),
  annotationQueues_createQueueResponse401: t.Unknown(),
  annotationQueues_createQueueResponse403: t.Unknown(),
  annotationQueues_createQueueResponse404: t.Unknown(),
  annotationQueues_createQueueResponse405: t.Unknown(),
  annotationQueues_getQueueParams: t.Object({ queueId: t.String() }),
  annotationQueues_getQueueResponse400: t.Unknown(),
  annotationQueues_getQueueResponse401: t.Unknown(),
  annotationQueues_getQueueResponse403: t.Unknown(),
  annotationQueues_getQueueResponse404: t.Unknown(),
  annotationQueues_getQueueResponse405: t.Unknown(),
  annotationQueues_listQueueItemsParams: t.Object({ queueId: t.String() }),
  annotationQueues_listQueueItemsQuery: t.Object({
    status: t.Optional(
      t.Union([
        t.UnionEnum(['PENDING', 'COMPLETED'], {
          title: 'AnnotationQueueStatus',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  annotationQueues_listQueueItemsResponse400: t.Unknown(),
  annotationQueues_listQueueItemsResponse401: t.Unknown(),
  annotationQueues_listQueueItemsResponse403: t.Unknown(),
  annotationQueues_listQueueItemsResponse404: t.Unknown(),
  annotationQueues_listQueueItemsResponse405: t.Unknown(),
  annotationQueues_createQueueItemParams: t.Object({ queueId: t.String() }),
  annotationQueues_createQueueItemResponse400: t.Unknown(),
  annotationQueues_createQueueItemResponse401: t.Unknown(),
  annotationQueues_createQueueItemResponse403: t.Unknown(),
  annotationQueues_createQueueItemResponse404: t.Unknown(),
  annotationQueues_createQueueItemResponse405: t.Unknown(),
  annotationQueues_getQueueItemParams: t.Object({ queueId: t.String(), itemId: t.String() }),
  annotationQueues_getQueueItemResponse400: t.Unknown(),
  annotationQueues_getQueueItemResponse401: t.Unknown(),
  annotationQueues_getQueueItemResponse403: t.Unknown(),
  annotationQueues_getQueueItemResponse404: t.Unknown(),
  annotationQueues_getQueueItemResponse405: t.Unknown(),
  annotationQueues_deleteQueueItemParams: t.Object({ queueId: t.String(), itemId: t.String() }),
  annotationQueues_deleteQueueItemResponse400: t.Unknown(),
  annotationQueues_deleteQueueItemResponse401: t.Unknown(),
  annotationQueues_deleteQueueItemResponse403: t.Unknown(),
  annotationQueues_deleteQueueItemResponse404: t.Unknown(),
  annotationQueues_deleteQueueItemResponse405: t.Unknown(),
  annotationQueues_updateQueueItemParams: t.Object({ queueId: t.String(), itemId: t.String() }),
  annotationQueues_updateQueueItemResponse400: t.Unknown(),
  annotationQueues_updateQueueItemResponse401: t.Unknown(),
  annotationQueues_updateQueueItemResponse403: t.Unknown(),
  annotationQueues_updateQueueItemResponse404: t.Unknown(),
  annotationQueues_updateQueueItemResponse405: t.Unknown(),
  annotationQueues_createQueueAssignmentParams: t.Object({ queueId: t.String() }),
  annotationQueues_createQueueAssignmentResponse400: t.Unknown(),
  annotationQueues_createQueueAssignmentResponse401: t.Unknown(),
  annotationQueues_createQueueAssignmentResponse403: t.Unknown(),
  annotationQueues_createQueueAssignmentResponse404: t.Unknown(),
  annotationQueues_createQueueAssignmentResponse405: t.Unknown(),
  annotationQueues_deleteQueueAssignmentParams: t.Object({ queueId: t.String() }),
  annotationQueues_deleteQueueAssignmentResponse400: t.Unknown(),
  annotationQueues_deleteQueueAssignmentResponse401: t.Unknown(),
  annotationQueues_deleteQueueAssignmentResponse403: t.Unknown(),
  annotationQueues_deleteQueueAssignmentResponse404: t.Unknown(),
  annotationQueues_deleteQueueAssignmentResponse405: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationsResponse400: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationsResponse401: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationsResponse403: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationsResponse404: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationsResponse405: t.Unknown(),
  blobStorageIntegrations_upsertBlobStorageIntegrationResponse400: t.Unknown(),
  blobStorageIntegrations_upsertBlobStorageIntegrationResponse401: t.Unknown(),
  blobStorageIntegrations_upsertBlobStorageIntegrationResponse403: t.Unknown(),
  blobStorageIntegrations_upsertBlobStorageIntegrationResponse404: t.Unknown(),
  blobStorageIntegrations_upsertBlobStorageIntegrationResponse405: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationStatusParams: t.Object({ id: t.String() }),
  blobStorageIntegrations_getBlobStorageIntegrationStatusResponse400: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationStatusResponse401: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationStatusResponse403: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationStatusResponse404: t.Unknown(),
  blobStorageIntegrations_getBlobStorageIntegrationStatusResponse405: t.Unknown(),
  blobStorageIntegrations_deleteBlobStorageIntegrationParams: t.Object({ id: t.String() }),
  blobStorageIntegrations_deleteBlobStorageIntegrationResponse400: t.Unknown(),
  blobStorageIntegrations_deleteBlobStorageIntegrationResponse401: t.Unknown(),
  blobStorageIntegrations_deleteBlobStorageIntegrationResponse403: t.Unknown(),
  blobStorageIntegrations_deleteBlobStorageIntegrationResponse404: t.Unknown(),
  blobStorageIntegrations_deleteBlobStorageIntegrationResponse405: t.Unknown(),
  comments_getQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    objectType: t.Optional(t.Union([t.String(), t.Null()])),
    objectId: t.Optional(t.Union([t.String(), t.Null()])),
    authorUserId: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  comments_getResponse400: t.Unknown(),
  comments_getResponse401: t.Unknown(),
  comments_getResponse403: t.Unknown(),
  comments_getResponse404: t.Unknown(),
  comments_getResponse405: t.Unknown(),
  comments_createResponse400: t.Unknown(),
  comments_createResponse401: t.Unknown(),
  comments_createResponse403: t.Unknown(),
  comments_createResponse404: t.Unknown(),
  comments_createResponse405: t.Unknown(),
  commentsGetByIdParams: t.Object({ commentId: t.String() }),
  commentsGetByIdResponse400: t.Unknown(),
  commentsGetByIdResponse401: t.Unknown(),
  commentsGetByIdResponse403: t.Unknown(),
  commentsGetByIdResponse404: t.Unknown(),
  commentsGetByIdResponse405: t.Unknown(),
  datasetItems_listQuery: t.Object({
    datasetName: t.Optional(t.Union([t.String(), t.Null()])),
    sourceTraceId: t.Optional(t.Union([t.String(), t.Null()])),
    sourceObservationId: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Union([t.Date(), t.Null()])),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  datasetItems_listResponse400: t.Unknown(),
  datasetItems_listResponse401: t.Unknown(),
  datasetItems_listResponse403: t.Unknown(),
  datasetItems_listResponse404: t.Unknown(),
  datasetItems_listResponse405: t.Unknown(),
  datasetItems_createResponse400: t.Unknown(),
  datasetItems_createResponse401: t.Unknown(),
  datasetItems_createResponse403: t.Unknown(),
  datasetItems_createResponse404: t.Unknown(),
  datasetItems_createResponse405: t.Unknown(),
  datasetItems_getParams: t.Object({ id: t.String() }),
  datasetItems_getResponse400: t.Unknown(),
  datasetItems_getResponse401: t.Unknown(),
  datasetItems_getResponse403: t.Unknown(),
  datasetItems_getResponse404: t.Unknown(),
  datasetItems_getResponse405: t.Unknown(),
  datasetItems_deleteParams: t.Object({ id: t.String() }),
  datasetItems_deleteResponse400: t.Unknown(),
  datasetItems_deleteResponse401: t.Unknown(),
  datasetItems_deleteResponse403: t.Unknown(),
  datasetItems_deleteResponse404: t.Unknown(),
  datasetItems_deleteResponse405: t.Unknown(),
  datasets_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  datasets_listResponse400: t.Unknown(),
  datasets_listResponse401: t.Unknown(),
  datasets_listResponse403: t.Unknown(),
  datasets_listResponse404: t.Unknown(),
  datasets_listResponse405: t.Unknown(),
  datasets_createResponse400: t.Unknown(),
  datasets_createResponse401: t.Unknown(),
  datasets_createResponse403: t.Unknown(),
  datasets_createResponse404: t.Unknown(),
  datasets_createResponse405: t.Unknown(),
  datasets_getParams: t.Object({ datasetName: t.String() }),
  datasets_getResponse400: t.Unknown(),
  datasets_getResponse401: t.Unknown(),
  datasets_getResponse403: t.Unknown(),
  datasets_getResponse404: t.Unknown(),
  datasets_getResponse405: t.Unknown(),
  evaluationRules_listQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  evaluationRules_listResponse400: t.Unknown(),
  evaluationRules_listResponse401: t.Unknown(),
  evaluationRules_listResponse403: t.Unknown(),
  evaluationRules_listResponse404: t.Unknown(),
  evaluationRules_listResponse405: t.Unknown(),
  evaluationRules_createResponse400: t.Unknown(),
  evaluationRules_createResponse401: t.Unknown(),
  evaluationRules_createResponse403: t.Unknown(),
  evaluationRules_createResponse404: t.Unknown(),
  evaluationRules_createResponse405: t.Unknown(),
  evaluationRules_getParams: t.Object({ evaluationRuleId: t.String() }),
  evaluationRules_getResponse400: t.Unknown(),
  evaluationRules_getResponse401: t.Unknown(),
  evaluationRules_getResponse403: t.Unknown(),
  evaluationRules_getResponse404: t.Unknown(),
  evaluationRules_getResponse405: t.Unknown(),
  evaluationRules_deleteParams: t.Object({ evaluationRuleId: t.String() }),
  evaluationRules_deleteResponse400: t.Unknown(),
  evaluationRules_deleteResponse401: t.Unknown(),
  evaluationRules_deleteResponse403: t.Unknown(),
  evaluationRules_deleteResponse404: t.Unknown(),
  evaluationRules_deleteResponse405: t.Unknown(),
  evaluationRules_updateParams: t.Object({ evaluationRuleId: t.String() }),
  evaluationRules_updateResponse400: t.Unknown(),
  evaluationRules_updateResponse401: t.Unknown(),
  evaluationRules_updateResponse403: t.Unknown(),
  evaluationRules_updateResponse404: t.Unknown(),
  evaluationRules_updateResponse405: t.Unknown(),
  evaluators_listQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  evaluators_listResponse400: t.Unknown(),
  evaluators_listResponse401: t.Unknown(),
  evaluators_listResponse403: t.Unknown(),
  evaluators_listResponse404: t.Unknown(),
  evaluators_listResponse405: t.Unknown(),
  evaluators_createResponse400: t.Unknown(),
  evaluators_createResponse401: t.Unknown(),
  evaluators_createResponse403: t.Unknown(),
  evaluators_createResponse404: t.Unknown(),
  evaluators_createResponse405: t.Unknown(),
  evaluators_getParams: t.Object({ evaluatorId: t.String() }),
  evaluators_getResponse400: t.Unknown(),
  evaluators_getResponse401: t.Unknown(),
  evaluators_getResponse403: t.Unknown(),
  evaluators_getResponse404: t.Unknown(),
  evaluators_getResponse405: t.Unknown(),
  evaluators_deleteParams: t.Object({ evaluatorId: t.String() }),
  evaluators_deleteResponse400: t.Unknown(),
  evaluators_deleteResponse401: t.Unknown(),
  evaluators_deleteResponse403: t.Unknown(),
  evaluators_deleteResponse404: t.Unknown(),
  evaluators_deleteResponse405: t.Unknown(),
  evaluators_updateParams: t.Object({ evaluatorId: t.String() }),
  evaluators_updateResponse400: t.Unknown(),
  evaluators_updateResponse401: t.Unknown(),
  evaluators_updateResponse403: t.Unknown(),
  evaluators_updateResponse404: t.Unknown(),
  evaluators_updateResponse405: t.Unknown(),
  evaluators_listVersionsParams: t.Object({ evaluatorId: t.String() }),
  evaluators_listVersionsQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  evaluators_listVersionsResponse400: t.Unknown(),
  evaluators_listVersionsResponse401: t.Unknown(),
  evaluators_listVersionsResponse403: t.Unknown(),
  evaluators_listVersionsResponse404: t.Unknown(),
  evaluators_listVersionsResponse405: t.Unknown(),
  experiments_listQuery: t.Object({
    fields: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    scoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    fromStartTime: t.Date(),
    toStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    datasetId: t.Optional(t.Union([t.String(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  experiments_listResponse400: t.Unknown(),
  experiments_listResponse401: t.Unknown(),
  experiments_listResponse403: t.Unknown(),
  experiments_listResponse404: t.Unknown(),
  experiments_listResponse405: t.Unknown(),
  experiments_listItemsQuery: t.Object({
    fields: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    scoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    fromStartTime: t.Date(),
    toStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    experimentId: t.Optional(t.Union([t.String(), t.Null()])),
    experimentName: t.Optional(t.Union([t.String(), t.Null()])),
    experimentItemId: t.Optional(t.Union([t.String(), t.Null()])),
    datasetId: t.Optional(t.Union([t.String(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  experiments_listItemsResponse400: t.Unknown(),
  experiments_listItemsResponse401: t.Unknown(),
  experiments_listItemsResponse403: t.Unknown(),
  experiments_listItemsResponse404: t.Unknown(),
  experiments_listItemsResponse405: t.Unknown(),
  feedback_submitResponse400: t.Unknown(),
  feedback_submitResponse401: t.Unknown(),
  feedback_submitResponse403: t.Unknown(),
  feedback_submitResponse404: t.Unknown(),
  feedback_submitResponse405: t.Unknown(),
  health_healthResponse400: t.Unknown(),
  health_healthResponse401: t.Unknown(),
  health_healthResponse403: t.Unknown(),
  health_healthResponse404: t.Unknown(),
  health_healthResponse405: t.Unknown(),
  llmConnections_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  llmConnections_listResponse400: t.Unknown(),
  llmConnections_listResponse401: t.Unknown(),
  llmConnections_listResponse403: t.Unknown(),
  llmConnections_listResponse404: t.Unknown(),
  llmConnections_listResponse405: t.Unknown(),
  llmConnections_upsertResponse400: t.Unknown(),
  llmConnections_upsertResponse401: t.Unknown(),
  llmConnections_upsertResponse403: t.Unknown(),
  llmConnections_upsertResponse404: t.Unknown(),
  llmConnections_upsertResponse405: t.Unknown(),
  llmConnections_deleteParams: t.Object({ id: t.String() }),
  llmConnections_deleteResponse400: t.Unknown(),
  llmConnections_deleteResponse401: t.Unknown(),
  llmConnections_deleteResponse403: t.Unknown(),
  llmConnections_deleteResponse404: t.Unknown(),
  llmConnections_deleteResponse405: t.Unknown(),
  llmConnections_listOrganizationQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  llmConnections_listOrganizationResponse400: t.Unknown(),
  llmConnections_listOrganizationResponse401: t.Unknown(),
  llmConnections_listOrganizationResponse403: t.Unknown(),
  llmConnections_listOrganizationResponse404: t.Unknown(),
  llmConnections_listOrganizationResponse405: t.Unknown(),
  llmConnections_upsertOrganizationResponse400: t.Unknown(),
  llmConnections_upsertOrganizationResponse401: t.Unknown(),
  llmConnections_upsertOrganizationResponse403: t.Unknown(),
  llmConnections_upsertOrganizationResponse404: t.Unknown(),
  llmConnections_upsertOrganizationResponse405: t.Unknown(),
  llmConnections_deleteOrganizationParams: t.Object({ id: t.String() }),
  llmConnections_deleteOrganizationResponse400: t.Unknown(),
  llmConnections_deleteOrganizationResponse401: t.Unknown(),
  llmConnections_deleteOrganizationResponse403: t.Unknown(),
  llmConnections_deleteOrganizationResponse404: t.Unknown(),
  llmConnections_deleteOrganizationResponse405: t.Unknown(),
  media_getParams: t.Object({ mediaId: t.String() }),
  media_getResponse400: t.Unknown(),
  media_getResponse401: t.Unknown(),
  media_getResponse403: t.Unknown(),
  media_getResponse404: t.Unknown(),
  media_getResponse405: t.Unknown(),
  media_patchParams: t.Object({ mediaId: t.String() }),
  media_patchResponse400: t.Unknown(),
  media_patchResponse401: t.Unknown(),
  media_patchResponse403: t.Unknown(),
  media_patchResponse404: t.Unknown(),
  media_patchResponse405: t.Unknown(),
  media_getUploadUrlResponse400: t.Unknown(),
  media_getUploadUrlResponse401: t.Unknown(),
  media_getUploadUrlResponse403: t.Unknown(),
  media_getUploadUrlResponse404: t.Unknown(),
  media_getUploadUrlResponse405: t.Unknown(),
  metrics_metricsQuery: t.Object({ query: t.String() }),
  metrics_metricsResponse400: t.Unknown(),
  metrics_metricsResponse401: t.Unknown(),
  metrics_metricsResponse403: t.Unknown(),
  metrics_metricsResponse404: t.Unknown(),
  metrics_metricsResponse405: t.Unknown(),
  models_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  models_listResponse400: t.Unknown(),
  models_listResponse401: t.Unknown(),
  models_listResponse403: t.Unknown(),
  models_listResponse404: t.Unknown(),
  models_listResponse405: t.Unknown(),
  models_createResponse400: t.Unknown(),
  models_createResponse401: t.Unknown(),
  models_createResponse403: t.Unknown(),
  models_createResponse404: t.Unknown(),
  models_createResponse405: t.Unknown(),
  models_getParams: t.Object({ id: t.String() }),
  models_getResponse400: t.Unknown(),
  models_getResponse401: t.Unknown(),
  models_getResponse403: t.Unknown(),
  models_getResponse404: t.Unknown(),
  models_getResponse405: t.Unknown(),
  models_upsertParams: t.Object({ id: t.String() }),
  models_upsertResponse400: t.Unknown(),
  models_upsertResponse401: t.Unknown(),
  models_upsertResponse403: t.Unknown(),
  models_upsertResponse404: t.Unknown(),
  models_upsertResponse405: t.Unknown(),
  models_deleteParams: t.Object({ id: t.String() }),
  models_deleteResponse400: t.Unknown(),
  models_deleteResponse401: t.Unknown(),
  models_deleteResponse403: t.Unknown(),
  models_deleteResponse404: t.Unknown(),
  models_deleteResponse405: t.Unknown(),
  observations_getManyQuery: t.Object({
    fields: t.Optional(t.Union([t.String(), t.Null()])),
    expandMetadata: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    parseIoAsJson: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    traceId: t.Optional(t.Union([t.String(), t.Null()])),
    level: t.Optional(
      t.Union([
        t.UnionEnum(['DEBUG', 'DEFAULT', 'WARNING', 'ERROR'], {
          title: 'ObservationLevel',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    parentObservationId: t.Optional(t.Union([t.String(), t.Null()])),
    isRootObservation: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    environment: t.Optional(t.Array(t.Union([t.String(), t.Null()]))),
    fromStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    toStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  observations_getManyResponse400: t.Unknown(),
  observations_getManyResponse401: t.Unknown(),
  observations_getManyResponse403: t.Unknown(),
  observations_getManyResponse404: t.Unknown(),
  observations_getManyResponse405: t.Unknown(),
  opentelemetry_exportTracesBody: t.Object({
    resourceSpans: t.Array(OtelResourceSpanSchema, {
      description:
        'Array of resource spans containing trace data as defined in the OTLP specification',
    }),
  }),
  opentelemetry_exportTracesResponse400: t.Unknown(),
  opentelemetry_exportTracesResponse401: t.Unknown(),
  opentelemetry_exportTracesResponse403: t.Unknown(),
  opentelemetry_exportTracesResponse404: t.Unknown(),
  opentelemetry_exportTracesResponse405: t.Unknown(),
  organizationModels_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    scope: t.Optional(
      t.Union([
        t.UnionEnum(['ORGANIZATION', 'LANGFUSE', 'ALL'], {
          title: 'OrganizationModelScopeFilter',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    search: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  organizationModels_listResponse400: t.Unknown(),
  organizationModels_listResponse401: t.Unknown(),
  organizationModels_listResponse403: t.Unknown(),
  organizationModels_listResponse404: t.Unknown(),
  organizationModels_listResponse405: t.Unknown(),
  organizationModels_upsertResponse400: t.Unknown(),
  organizationModels_upsertResponse401: t.Unknown(),
  organizationModels_upsertResponse403: t.Unknown(),
  organizationModels_upsertResponse404: t.Unknown(),
  organizationModels_upsertResponse405: t.Unknown(),
  organizationModels_getParams: t.Object({ id: t.String() }),
  organizationModels_getResponse400: t.Unknown(),
  organizationModels_getResponse401: t.Unknown(),
  organizationModels_getResponse403: t.Unknown(),
  organizationModels_getResponse404: t.Unknown(),
  organizationModels_getResponse405: t.Unknown(),
  organizationModels_deleteParams: t.Object({ id: t.String() }),
  organizationModels_deleteResponse400: t.Unknown(),
  organizationModels_deleteResponse401: t.Unknown(),
  organizationModels_deleteResponse403: t.Unknown(),
  organizationModels_deleteResponse404: t.Unknown(),
  organizationModels_deleteResponse405: t.Unknown(),
  organizations_getOrganizationMembershipsResponse400: t.Unknown(),
  organizations_getOrganizationMembershipsResponse401: t.Unknown(),
  organizations_getOrganizationMembershipsResponse403: t.Unknown(),
  organizations_getOrganizationMembershipsResponse404: t.Unknown(),
  organizations_getOrganizationMembershipsResponse405: t.Unknown(),
  organizations_updateOrganizationMembershipResponse400: t.Unknown(),
  organizations_updateOrganizationMembershipResponse401: t.Unknown(),
  organizations_updateOrganizationMembershipResponse403: t.Unknown(),
  organizations_updateOrganizationMembershipResponse404: t.Unknown(),
  organizations_updateOrganizationMembershipResponse405: t.Unknown(),
  organizations_deleteOrganizationMembershipResponse400: t.Unknown(),
  organizations_deleteOrganizationMembershipResponse401: t.Unknown(),
  organizations_deleteOrganizationMembershipResponse403: t.Unknown(),
  organizations_deleteOrganizationMembershipResponse404: t.Unknown(),
  organizations_deleteOrganizationMembershipResponse405: t.Unknown(),
  organizations_getProjectMembershipsParams: t.Object({ projectId: t.String() }),
  organizations_getProjectMembershipsResponse400: t.Unknown(),
  organizations_getProjectMembershipsResponse401: t.Unknown(),
  organizations_getProjectMembershipsResponse403: t.Unknown(),
  organizations_getProjectMembershipsResponse404: t.Unknown(),
  organizations_getProjectMembershipsResponse405: t.Unknown(),
  organizations_updateProjectMembershipParams: t.Object({ projectId: t.String() }),
  organizations_updateProjectMembershipResponse400: t.Unknown(),
  organizations_updateProjectMembershipResponse401: t.Unknown(),
  organizations_updateProjectMembershipResponse403: t.Unknown(),
  organizations_updateProjectMembershipResponse404: t.Unknown(),
  organizations_updateProjectMembershipResponse405: t.Unknown(),
  organizations_deleteProjectMembershipParams: t.Object({ projectId: t.String() }),
  organizations_deleteProjectMembershipResponse400: t.Unknown(),
  organizations_deleteProjectMembershipResponse401: t.Unknown(),
  organizations_deleteProjectMembershipResponse403: t.Unknown(),
  organizations_deleteProjectMembershipResponse404: t.Unknown(),
  organizations_deleteProjectMembershipResponse405: t.Unknown(),
  organizations_getOrganizationProjectsResponse400: t.Unknown(),
  organizations_getOrganizationProjectsResponse401: t.Unknown(),
  organizations_getOrganizationProjectsResponse403: t.Unknown(),
  organizations_getOrganizationProjectsResponse404: t.Unknown(),
  organizations_getOrganizationProjectsResponse405: t.Unknown(),
  organizations_getOrganizationApiKeysResponse400: t.Unknown(),
  organizations_getOrganizationApiKeysResponse401: t.Unknown(),
  organizations_getOrganizationApiKeysResponse403: t.Unknown(),
  organizations_getOrganizationApiKeysResponse404: t.Unknown(),
  organizations_getOrganizationApiKeysResponse405: t.Unknown(),
  projects_getResponse400: t.Unknown(),
  projects_getResponse401: t.Unknown(),
  projects_getResponse403: t.Unknown(),
  projects_getResponse404: t.Unknown(),
  projects_getResponse405: t.Unknown(),
  projects_createBody: t.Object({
    name: t.String(),
    metadata: t.Optional(
      t.Union([t.Object({}, { description: 'Optional metadata for the project' }), t.Null()]),
    ),
    retention: t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
    }),
  }),
  projects_createResponse400: t.Unknown(),
  projects_createResponse401: t.Unknown(),
  projects_createResponse403: t.Unknown(),
  projects_createResponse404: t.Unknown(),
  projects_createResponse405: t.Unknown(),
  projects_updateParams: t.Object({ projectId: t.String() }),
  projects_updateBody: t.Object({
    name: t.String(),
    metadata: t.Optional(
      t.Union([t.Object({}, { description: 'Optional metadata for the project' }), t.Null()]),
    ),
    retention: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
        }),
        t.Null(),
      ]),
    ),
  }),
  projects_updateResponse400: t.Unknown(),
  projects_updateResponse401: t.Unknown(),
  projects_updateResponse403: t.Unknown(),
  projects_updateResponse404: t.Unknown(),
  projects_updateResponse405: t.Unknown(),
  projects_deleteParams: t.Object({ projectId: t.String() }),
  projects_deleteResponse400: t.Unknown(),
  projects_deleteResponse401: t.Unknown(),
  projects_deleteResponse403: t.Unknown(),
  projects_deleteResponse404: t.Unknown(),
  projects_deleteResponse405: t.Unknown(),
  projects_getApiKeysParams: t.Object({ projectId: t.String() }),
  projects_getApiKeysResponse400: t.Unknown(),
  projects_getApiKeysResponse401: t.Unknown(),
  projects_getApiKeysResponse403: t.Unknown(),
  projects_getApiKeysResponse404: t.Unknown(),
  projects_getApiKeysResponse405: t.Unknown(),
  projects_createApiKeyParams: t.Object({ projectId: t.String() }),
  projects_createApiKeyBody: t.Object({
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          description:
            'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    expiresAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
        }),
        t.Null(),
      ]),
    ),
    publicKey: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
        }),
        t.Null(),
      ]),
    ),
    secretKey: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
        }),
        t.Null(),
      ]),
    ),
  }),
  projects_createApiKeyResponse400: t.Unknown(),
  projects_createApiKeyResponse401: t.Unknown(),
  projects_createApiKeyResponse403: t.Unknown(),
  projects_createApiKeyResponse404: t.Unknown(),
  projects_createApiKeyResponse405: t.Unknown(),
  projects_deleteApiKeyParams: t.Object({ projectId: t.String(), apiKeyId: t.String() }),
  projects_deleteApiKeyResponse400: t.Unknown(),
  projects_deleteApiKeyResponse401: t.Unknown(),
  projects_deleteApiKeyResponse403: t.Unknown(),
  projects_deleteApiKeyResponse404: t.Unknown(),
  projects_deleteApiKeyResponse405: t.Unknown(),
  promptVersion_updateParams: t.Object({
    promptName: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  promptVersion_updateBody: t.Object({
    newLabels: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
        }),
        t.Null(),
      ]),
    ),
    removeLabels: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
        }),
        t.Null(),
      ]),
    ),
  }),
  promptVersion_updateResponse400: t.Unknown(),
  promptVersion_updateResponse401: t.Unknown(),
  promptVersion_updateResponse403: t.Unknown(),
  promptVersion_updateResponse404: t.Unknown(),
  promptVersion_updateResponse405: t.Unknown(),
  prompts_getParams: t.Object({ promptName: t.String() }),
  prompts_getQuery: t.Object({
    version: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    resolve: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  prompts_getResponse400: t.Unknown(),
  prompts_getResponse401: t.Unknown(),
  prompts_getResponse403: t.Unknown(),
  prompts_getResponse404: t.Unknown(),
  prompts_getResponse405: t.Unknown(),
  prompts_deleteParams: t.Object({ promptName: t.String() }),
  prompts_deleteQuery: t.Object({
    label: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  prompts_deleteResponse400: t.Unknown(),
  prompts_deleteResponse401: t.Unknown(),
  prompts_deleteResponse403: t.Unknown(),
  prompts_deleteResponse404: t.Unknown(),
  prompts_deleteResponse405: t.Unknown(),
  prompts_listV3Query: t.Object({
    name: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    tag: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    fromUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    toUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  prompts_listV3Response400: t.Unknown(),
  prompts_listV3Response401: t.Unknown(),
  prompts_listV3Response403: t.Unknown(),
  prompts_listV3Response404: t.Unknown(),
  prompts_listV3Response405: t.Unknown(),
  prompts_listQuery: t.Object({
    name: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    tag: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    fromUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    toUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  prompts_listResponse400: t.Unknown(),
  prompts_listResponse401: t.Unknown(),
  prompts_listResponse403: t.Unknown(),
  prompts_listResponse404: t.Unknown(),
  prompts_listResponse405: t.Unknown(),
  prompts_createResponse400: t.Unknown(),
  prompts_createResponse401: t.Unknown(),
  prompts_createResponse403: t.Unknown(),
  prompts_createResponse404: t.Unknown(),
  prompts_createResponse405: t.Unknown(),
  scim_getServiceProviderConfigResponse400: t.Unknown(),
  scim_getServiceProviderConfigResponse401: t.Unknown(),
  scim_getServiceProviderConfigResponse403: t.Unknown(),
  scim_getServiceProviderConfigResponse404: t.Unknown(),
  scim_getServiceProviderConfigResponse405: t.Unknown(),
  scim_getResourceTypesResponse400: t.Unknown(),
  scim_getResourceTypesResponse401: t.Unknown(),
  scim_getResourceTypesResponse403: t.Unknown(),
  scim_getResourceTypesResponse404: t.Unknown(),
  scim_getResourceTypesResponse405: t.Unknown(),
  scim_getSchemasResponse400: t.Unknown(),
  scim_getSchemasResponse401: t.Unknown(),
  scim_getSchemasResponse403: t.Unknown(),
  scim_getSchemasResponse404: t.Unknown(),
  scim_getSchemasResponse405: t.Unknown(),
  scim_listUsersQuery: t.Object({
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    startIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    count: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  scim_listUsersResponse400: t.Unknown(),
  scim_listUsersResponse401: t.Unknown(),
  scim_listUsersResponse403: t.Unknown(),
  scim_listUsersResponse404: t.Unknown(),
  scim_listUsersResponse405: t.Unknown(),
  scim_createUserBody: t.Object({
    userName: t.String({ description: "User's email address (required)" }),
    name: ScimNameSchema,
    emails: t.Optional(
      t.Union([t.Array(ScimEmailSchema, { description: "User's email addresses" }), t.Null()]),
    ),
    active: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the user is active' }), t.Null()]),
    ),
    password: t.Optional(
      t.Union([
        t.String({
          description:
            'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  }),
  scim_createUserResponse400: t.Unknown(),
  scim_createUserResponse401: t.Unknown(),
  scim_createUserResponse403: t.Unknown(),
  scim_createUserResponse404: t.Unknown(),
  scim_createUserResponse405: t.Unknown(),
  scim_getUserParams: t.Object({ userId: t.String() }),
  scim_getUserResponse400: t.Unknown(),
  scim_getUserResponse401: t.Unknown(),
  scim_getUserResponse403: t.Unknown(),
  scim_getUserResponse404: t.Unknown(),
  scim_getUserResponse405: t.Unknown(),
  scim_deleteUserParams: t.Object({ userId: t.String() }),
  scim_deleteUserResponse400: t.Unknown(),
  scim_deleteUserResponse401: t.Unknown(),
  scim_deleteUserResponse403: t.Unknown(),
  scim_deleteUserResponse404: t.Unknown(),
  scim_deleteUserResponse405: t.Unknown(),
  scoreConfigs_getQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  scoreConfigs_getResponse400: t.Unknown(),
  scoreConfigs_getResponse401: t.Unknown(),
  scoreConfigs_getResponse403: t.Unknown(),
  scoreConfigs_getResponse404: t.Unknown(),
  scoreConfigs_getResponse405: t.Unknown(),
  scoreConfigs_createResponse400: t.Unknown(),
  scoreConfigs_createResponse401: t.Unknown(),
  scoreConfigs_createResponse403: t.Unknown(),
  scoreConfigs_createResponse404: t.Unknown(),
  scoreConfigs_createResponse405: t.Unknown(),
  scoreConfigsGetByIdParams: t.Object({ configId: t.String() }),
  scoreConfigsGetByIdResponse400: t.Unknown(),
  scoreConfigsGetByIdResponse401: t.Unknown(),
  scoreConfigsGetByIdResponse403: t.Unknown(),
  scoreConfigsGetByIdResponse404: t.Unknown(),
  scoreConfigsGetByIdResponse405: t.Unknown(),
  scoreConfigs_updateParams: t.Object({ configId: t.String() }),
  scoreConfigs_updateResponse400: t.Unknown(),
  scoreConfigs_updateResponse401: t.Unknown(),
  scoreConfigs_updateResponse403: t.Unknown(),
  scoreConfigs_updateResponse404: t.Unknown(),
  scoreConfigs_updateResponse405: t.Unknown(),
  scores_createResponse400: t.Unknown(),
  scores_createResponse401: t.Unknown(),
  scores_createResponse403: t.Unknown(),
  scores_createResponse404: t.Unknown(),
  scores_createResponse405: t.Unknown(),
  scores_deleteParams: t.Object({ scoreId: t.String() }),
  scores_deleteResponse400: t.Unknown(),
  scores_deleteResponse401: t.Unknown(),
  scores_deleteResponse403: t.Unknown(),
  scores_deleteResponse404: t.Unknown(),
  scores_deleteResponse405: t.Unknown(),
  scores_getManyQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    dataType: t.Optional(t.Union([t.String(), t.Null()])),
    environment: t.Optional(t.Union([t.String(), t.Null()])),
    configId: t.Optional(t.Union([t.String(), t.Null()])),
    queueId: t.Optional(t.Union([t.String(), t.Null()])),
    authorUserId: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
    valueMin: t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ format: 'double' }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    valueMax: t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ format: 'double' }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    traceId: t.Optional(t.Union([t.String(), t.Null()])),
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    observationId: t.Optional(t.Union([t.String(), t.Null()])),
    experimentId: t.Optional(t.Union([t.String(), t.Null()])),
    fromTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    toTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  scores_getManyResponse400: t.Unknown(),
  scores_getManyResponse401: t.Unknown(),
  scores_getManyResponse403: t.Unknown(),
  scores_getManyResponse404: t.Unknown(),
  scores_getManyResponse405: t.Unknown(),
  skills_listQuery: t.Object({
    name: t.Optional(t.Union([t.String(), t.Null()])),
    search: t.Optional(t.Union([t.String(), t.Null()])),
    tag: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    fromUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    toUpdatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  skills_listResponse400: t.Unknown(),
  skills_listResponse401: t.Unknown(),
  skills_listResponse403: t.Unknown(),
  skills_listResponse404: t.Unknown(),
  skills_listResponse405: t.Unknown(),
  skills_createVersionResponse400: t.Unknown(),
  skills_createVersionResponse401: t.Unknown(),
  skills_createVersionResponse403: t.Unknown(),
  skills_createVersionResponse404: t.Unknown(),
  skills_createVersionResponse405: t.Unknown(),
  skills_getParams: t.Object({ skillName: t.String() }),
  skills_getQuery: t.Object({
    version: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    includeContent: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  skills_getResponse400: t.Unknown(),
  skills_getResponse401: t.Unknown(),
  skills_getResponse403: t.Unknown(),
  skills_getResponse404: t.Unknown(),
  skills_getResponse405: t.Unknown(),
  skills_updateParams: t.Object({ skillName: t.String() }),
  skills_updateResponse400: t.Unknown(),
  skills_updateResponse401: t.Unknown(),
  skills_updateResponse403: t.Unknown(),
  skills_updateResponse404: t.Unknown(),
  skills_updateResponse405: t.Unknown(),
  skills_getFileContentsQuery: t.Object({ sha256Hashes: t.String() }),
  skills_getFileContentsResponse400: t.Unknown(),
  skills_getFileContentsResponse401: t.Unknown(),
  skills_getFileContentsResponse403: t.Unknown(),
  skills_getFileContentsResponse404: t.Unknown(),
  skills_getFileContentsResponse405: t.Unknown(),
  skills_deleteVersionParams: t.Object({
    skillName: t.String(),
    skillVersion: t.Integer({ maximum: 9007199254740991 }),
  }),
  skills_deleteVersionResponse400: t.Unknown(),
  skills_deleteVersionResponse401: t.Unknown(),
  skills_deleteVersionResponse403: t.Unknown(),
  skills_deleteVersionResponse404: t.Unknown(),
  skills_deleteVersionResponse405: t.Unknown(),
  skills_setLabelsParams: t.Object({
    skillName: t.String(),
    skillVersion: t.Integer({ maximum: 9007199254740991 }),
  }),
  skills_setLabelsResponse400: t.Unknown(),
  skills_setLabelsResponse401: t.Unknown(),
  skills_setLabelsResponse403: t.Unknown(),
  skills_setLabelsResponse404: t.Unknown(),
  skills_setLabelsResponse405: t.Unknown(),
  trace_deleteParams: t.Object({ traceId: t.String() }),
  trace_deleteResponse400: t.Unknown(),
  trace_deleteResponse401: t.Unknown(),
  trace_deleteResponse403: t.Unknown(),
  trace_deleteResponse404: t.Unknown(),
  trace_deleteResponse405: t.Unknown(),
  trace_deleteMultipleBody: t.Object({
    traceIds: t.Array(t.String(), { description: 'List of trace IDs to delete' }),
  }),
  trace_deleteMultipleResponse400: t.Unknown(),
  trace_deleteMultipleResponse401: t.Unknown(),
  trace_deleteMultipleResponse403: t.Unknown(),
  trace_deleteMultipleResponse404: t.Unknown(),
  trace_deleteMultipleResponse405: t.Unknown(),
  unstable_billableUnits_getQuery: t.Object({
    fromTimestamp: t.Date(),
    toTimestamp: t.Date(),
    granularity: t.Optional(
      t.Union([
        t.UnionEnum(['hour', 'day', 'week', 'month'], {
          title: 'unstableBillableUnitsGranularity',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
  unstable_billableUnits_getResponse400: t.Unknown(),
  unstable_billableUnits_getResponse401: t.Unknown(),
  unstable_billableUnits_getResponse403: t.Unknown(),
  unstable_billableUnits_getResponse404: t.Unknown(),
  unstable_billableUnits_getResponse405: t.Unknown(),
  unstable_dashboardWidgets_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  unstable_dashboardWidgets_listResponse400: t.Unknown(),
  unstable_dashboardWidgets_listResponse401: t.Unknown(),
  unstable_dashboardWidgets_listResponse403: t.Unknown(),
  unstable_dashboardWidgets_listResponse404: t.Unknown(),
  unstable_dashboardWidgets_listResponse405: t.Unknown(),
  unstable_dashboardWidgets_createResponse400: t.Unknown(),
  unstable_dashboardWidgets_createResponse401: t.Unknown(),
  unstable_dashboardWidgets_createResponse403: t.Unknown(),
  unstable_dashboardWidgets_createResponse404: t.Unknown(),
  unstable_dashboardWidgets_createResponse405: t.Unknown(),
  unstable_dashboardWidgets_getParams: t.Object({ widgetId: t.String() }),
  unstable_dashboardWidgets_getResponse400: t.Unknown(),
  unstable_dashboardWidgets_getResponse401: t.Unknown(),
  unstable_dashboardWidgets_getResponse403: t.Unknown(),
  unstable_dashboardWidgets_getResponse404: t.Unknown(),
  unstable_dashboardWidgets_getResponse405: t.Unknown(),
  unstable_dashboardWidgets_deleteParams: t.Object({ widgetId: t.String() }),
  unstable_dashboardWidgets_deleteResponse400: t.Unknown(),
  unstable_dashboardWidgets_deleteResponse401: t.Unknown(),
  unstable_dashboardWidgets_deleteResponse403: t.Unknown(),
  unstable_dashboardWidgets_deleteResponse404: t.Unknown(),
  unstable_dashboardWidgets_deleteResponse405: t.Unknown(),
  unstable_dashboardWidgets_updateParams: t.Object({ widgetId: t.String() }),
  unstable_dashboardWidgets_updateResponse400: t.Unknown(),
  unstable_dashboardWidgets_updateResponse401: t.Unknown(),
  unstable_dashboardWidgets_updateResponse403: t.Unknown(),
  unstable_dashboardWidgets_updateResponse404: t.Unknown(),
  unstable_dashboardWidgets_updateResponse405: t.Unknown(),
  unstable_dashboards_listQuery: t.Object({
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  unstable_dashboards_listResponse400: t.Unknown(),
  unstable_dashboards_listResponse401: t.Unknown(),
  unstable_dashboards_listResponse403: t.Unknown(),
  unstable_dashboards_listResponse404: t.Unknown(),
  unstable_dashboards_listResponse405: t.Unknown(),
  unstable_dashboards_createResponse400: t.Unknown(),
  unstable_dashboards_createResponse401: t.Unknown(),
  unstable_dashboards_createResponse403: t.Unknown(),
  unstable_dashboards_createResponse404: t.Unknown(),
  unstable_dashboards_createResponse405: t.Unknown(),
  unstable_dashboards_getParams: t.Object({ dashboardId: t.String() }),
  unstable_dashboards_getResponse400: t.Unknown(),
  unstable_dashboards_getResponse401: t.Unknown(),
  unstable_dashboards_getResponse403: t.Unknown(),
  unstable_dashboards_getResponse404: t.Unknown(),
  unstable_dashboards_getResponse405: t.Unknown(),
  unstable_dashboards_deleteParams: t.Object({ dashboardId: t.String() }),
  unstable_dashboards_deleteResponse400: t.Unknown(),
  unstable_dashboards_deleteResponse401: t.Unknown(),
  unstable_dashboards_deleteResponse403: t.Unknown(),
  unstable_dashboards_deleteResponse404: t.Unknown(),
  unstable_dashboards_deleteResponse405: t.Unknown(),
  unstable_dashboards_updateParams: t.Object({ dashboardId: t.String() }),
  unstable_dashboards_updateResponse400: t.Unknown(),
  unstable_dashboards_updateResponse401: t.Unknown(),
  unstable_dashboards_updateResponse403: t.Unknown(),
  unstable_dashboards_updateResponse404: t.Unknown(),
  unstable_dashboards_updateResponse405: t.Unknown(),
  unstable_dashboards_addPlacementParams: t.Object({ dashboardId: t.String() }),
  unstable_dashboards_addPlacementResponse400: t.Unknown(),
  unstable_dashboards_addPlacementResponse401: t.Unknown(),
  unstable_dashboards_addPlacementResponse403: t.Unknown(),
  unstable_dashboards_addPlacementResponse404: t.Unknown(),
  unstable_dashboards_addPlacementResponse405: t.Unknown(),
  unstable_dashboards_deletePlacementParams: t.Object({
    dashboardId: t.String(),
    placementId: t.String(),
  }),
  unstable_dashboards_deletePlacementResponse400: t.Unknown(),
  unstable_dashboards_deletePlacementResponse401: t.Unknown(),
  unstable_dashboards_deletePlacementResponse403: t.Unknown(),
  unstable_dashboards_deletePlacementResponse404: t.Unknown(),
  unstable_dashboards_deletePlacementResponse405: t.Unknown(),
  unstable_dashboards_updatePlacementParams: t.Object({
    dashboardId: t.String(),
    placementId: t.String(),
  }),
  unstable_dashboards_updatePlacementResponse400: t.Unknown(),
  unstable_dashboards_updatePlacementResponse401: t.Unknown(),
  unstable_dashboards_updatePlacementResponse403: t.Unknown(),
  unstable_dashboards_updatePlacementResponse404: t.Unknown(),
  unstable_dashboards_updatePlacementResponse405: t.Unknown(),
  unstable_topics_listFacetsQuery: t.Object({
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  unstable_topics_listFacetsResponse400: t.Unknown(),
  unstable_topics_listFacetsResponse401: t.Unknown(),
  unstable_topics_listFacetsResponse403: t.Unknown(),
  unstable_topics_listFacetsResponse404: t.Unknown(),
  unstable_topics_listFacetsResponse405: t.Unknown(),
  unstable_topics_getFacetParams: t.Object({ facetId: t.String() }),
  unstable_topics_getFacetResponse400: t.Unknown(),
  unstable_topics_getFacetResponse401: t.Unknown(),
  unstable_topics_getFacetResponse403: t.Unknown(),
  unstable_topics_getFacetResponse404: t.Unknown(),
  unstable_topics_getFacetResponse405: t.Unknown(),
  unstable_topics_listQuery: t.Object({
    fromTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    toTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    orderBy: t.Optional(
      t.Union([
        t.UnionEnum(['traceCount.desc', 'traceCount.asc', 'name.asc', 'name.desc'], {
          title: 'unstableTopicsOrderBy',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  unstable_topics_listResponse400: t.Unknown(),
  unstable_topics_listResponse401: t.Unknown(),
  unstable_topics_listResponse403: t.Unknown(),
  unstable_topics_listResponse404: t.Unknown(),
  unstable_topics_listResponse405: t.Unknown(),
  unstable_topics_getParams: t.Object({ topicStableId: t.String() }),
  unstable_topics_getQuery: t.Object({
    fromTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    toTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  unstable_topics_getResponse400: t.Unknown(),
  unstable_topics_getResponse401: t.Unknown(),
  unstable_topics_getResponse403: t.Unknown(),
  unstable_topics_getResponse404: t.Unknown(),
  unstable_topics_getResponse405: t.Unknown(),
  unstable_topics_listRulesQuery: t.Object({
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    page: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  unstable_topics_listRulesResponse400: t.Unknown(),
  unstable_topics_listRulesResponse401: t.Unknown(),
  unstable_topics_listRulesResponse403: t.Unknown(),
  unstable_topics_listRulesResponse404: t.Unknown(),
  unstable_topics_listRulesResponse405: t.Unknown(),
  unstable_topics_getRuleParams: t.Object({ ruleId: t.String() }),
  unstable_topics_getRuleResponse400: t.Unknown(),
  unstable_topics_getRuleResponse401: t.Unknown(),
  unstable_topics_getRuleResponse403: t.Unknown(),
  unstable_topics_getRuleResponse404: t.Unknown(),
  unstable_topics_getRuleResponse405: t.Unknown(),
  unstable_topics_listSummariesQuery: t.Object({
    fromTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    toTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    truncateSummaries: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    orderBy: t.Optional(
      t.Union([
        t.UnionEnum(['timestamp.desc', 'timestamp.asc'], {
          title: 'unstableTopicResultsOrderBy',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  unstable_topics_listSummariesResponse400: t.Unknown(),
  unstable_topics_listSummariesResponse401: t.Unknown(),
  unstable_topics_listSummariesResponse403: t.Unknown(),
  unstable_topics_listSummariesResponse404: t.Unknown(),
  unstable_topics_listSummariesResponse405: t.Unknown(),
  unstable_topics_listAssignmentsQuery: t.Object({
    fromTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    toTimestamp: t.Optional(t.Union([t.Date(), t.Null()])),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    orderBy: t.Optional(
      t.Union([
        t.UnionEnum(['timestamp.desc', 'timestamp.asc'], {
          title: 'unstableTopicResultsOrderBy',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  unstable_topics_listAssignmentsResponse400: t.Unknown(),
  unstable_topics_listAssignmentsResponse401: t.Unknown(),
  unstable_topics_listAssignmentsResponse403: t.Unknown(),
  unstable_topics_listAssignmentsResponse404: t.Unknown(),
  unstable_topics_listAssignmentsResponse405: t.Unknown(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
