import { Elysia, t } from 'elysia'
import {
  AccessTokenWriteRequestSchema,
  AggregationEnumSchema,
  AnnotationFileRequestSchema,
  AnnotationGuideWriteRequestSchema,
  AnnotationTypeEnumSchema,
  AttributeComparisonDefaultRuleRequestSchema,
  AttributeComparisonRequestSchema,
  AttributeComparisonRuleRequestSchema,
  AttributeRequestSchema,
  AttributeValRequestSchema,
  BasicUserRequestSchema,
  BlankEnumSchema,
  ClientEventsRequestSchema,
  CloudStorageWriteRequestSchema,
  CommentWriteRequestSchema,
  ComparatorEnumSchema,
  ConsensusMergeCreateRequestSchema,
  CredentialsTypeEnumSchema,
  CvatUsageReasonEnumSchema,
  DataRequestSchema,
  DatasetFileRequestSchema,
  EventRequestSchema,
  EventsEnumSchema,
  ExtrapolationEnumSchema,
  FrameSelectionMethodSchema,
  FunctionCallRequestSchema,
  GroundTruthJobCreateRequestSchema,
  GroundTruthJobCreateTypeEnumSchema,
  InputEnumSchema,
  InputTypeEnumSchema,
  InvitationWriteRequestSchema,
  IssueWriteRequestSchema,
  JobStageSchema,
  JobWriteRequestSchema,
  LabelMappingEntryRequestSchema,
  LabelTypeSchema,
  LabeledDataRequestSchema,
  LabeledImageRequestSchema,
  LabeledIntervalRequestSchema,
  LabeledShapeRequestSchema,
  LabeledTrackRequestSchema,
  LocationEnumSchema,
  LoginSerializerExRequestSchema,
  NullEnumSchema,
  OnlineFunctionCallRequestSchema,
  OperationStatusSchema,
  OrganizationWriteRequestSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedAccessTokenWriteRequestSchema,
  PatchedAnnotationGuideWriteRequestSchema,
  PatchedCloudStorageWriteRequestSchema,
  PatchedCommentWriteRequestSchema,
  PatchedConsensusSettingsRequestSchema,
  PatchedDataMetaWriteRequestSchema,
  PatchedIssueWriteRequestSchema,
  PatchedJobDataMetaWriteRequestSchema,
  PatchedJobValidationLayoutWriteRequestSchema,
  PatchedJobWriteRequestSchema,
  PatchedLabelRequestSchema,
  PatchedLabeledDataRequestSchema,
  PatchedMembershipWriteRequestSchema,
  PatchedOrganizationWriteRequestSchema,
  PatchedProjectWriteRequestSchema,
  PatchedQualityRequirementRequestSchema,
  PatchedQualitySettingsRequestSchema,
  PatchedTaskValidationLayoutWriteRequestSchema,
  PatchedTaskWriteRequestSchema,
  PatchedUserGrowthDataRequestSchema,
  PatchedUserRequestSchema,
  PatchedWebhookWriteRequestSchema,
  PlannedActivitiesEnumSchema,
  ProjectFileRequestSchema,
  ProjectWriteRequestSchema,
  ProviderTypeEnumSchema,
  QualityPointSizeBaseSchema,
  QualityReportConfusionMatrixSchema,
  QualityReportConfusionMatrixAxesSchema,
  QualityReportCreateRequestSchema,
  QualityReportTargetMetricSummarySchema,
  QualityReportTargetMetricSummaryMetricEnumSchema,
  QualityReportTargetMetricValuesSchema,
  QualityRequirementBulkCreateNodeRequestSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementListItemRequestSchema,
  QualityRequirementRequestSchema,
  QualitySettingsRequestSchema,
  QualityTargetMetricSchema,
  RegisterSerializerExRequestSchema,
  ReplicaJobCreateRequestSchema,
  ReplicaJobCreateTypeEnumSchema,
  RoleEnumSchema,
  ShapeTypeSchema,
  SimilarityMetricEnumSchema,
  SimilarityThresholdPolicyModeEnumSchema,
  SimilarityThresholdPolicyRequestSchema,
  SimilarityThresholdPolicyTypeEnumSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  StorageRequestSchema,
  SubLabeledShapeRequestSchema,
  SubLabeledTrackRequestSchema,
  SublabelMappingEntryRequestSchema,
  SublabelRequestSchema,
  TaskFileRequestSchema,
  TaskWriteRequestSchema,
  ThresholdPolicyPointRequestSchema,
  TrackedShapeRequestSchema,
  ValidationModeSchema,
  ValidationParamsRequestSchema,
  WebhookContentTypeSchema,
  WebhookTypeSchema,
  WebhookWriteRequestSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccessTokenWriteRequest: AccessTokenWriteRequestSchema,
    AggregationEnum: AggregationEnumSchema,
    AnnotationFileRequest: AnnotationFileRequestSchema,
    AnnotationGuideWriteRequest: AnnotationGuideWriteRequestSchema,
    AnnotationTypeEnum: AnnotationTypeEnumSchema,
    AttributeComparisonDefaultRuleRequest: AttributeComparisonDefaultRuleRequestSchema,
    AttributeComparisonRequest: AttributeComparisonRequestSchema,
    AttributeComparisonRuleRequest: AttributeComparisonRuleRequestSchema,
    AttributeRequest: AttributeRequestSchema,
    AttributeValRequest: AttributeValRequestSchema,
    BasicUserRequest: BasicUserRequestSchema,
    BlankEnum: BlankEnumSchema,
    ClientEventsRequest: ClientEventsRequestSchema,
    CloudStorageWriteRequest: CloudStorageWriteRequestSchema,
    CommentWriteRequest: CommentWriteRequestSchema,
    ComparatorEnum: ComparatorEnumSchema,
    ConsensusMergeCreateRequest: ConsensusMergeCreateRequestSchema,
    CredentialsTypeEnum: CredentialsTypeEnumSchema,
    CvatUsageReasonEnum: CvatUsageReasonEnumSchema,
    DataRequest: DataRequestSchema,
    DatasetFileRequest: DatasetFileRequestSchema,
    EventRequest: EventRequestSchema,
    EventsEnum: EventsEnumSchema,
    ExtrapolationEnum: ExtrapolationEnumSchema,
    FrameSelectionMethod: FrameSelectionMethodSchema,
    FunctionCallRequest: FunctionCallRequestSchema,
    GroundTruthJobCreateRequest: GroundTruthJobCreateRequestSchema,
    GroundTruthJobCreateTypeEnum: GroundTruthJobCreateTypeEnumSchema,
    InputEnum: InputEnumSchema,
    InputTypeEnum: InputTypeEnumSchema,
    InvitationWriteRequest: InvitationWriteRequestSchema,
    IssueWriteRequest: IssueWriteRequestSchema,
    JobStage: JobStageSchema,
    JobWriteRequest: JobWriteRequestSchema,
    LabelMappingEntryRequest: LabelMappingEntryRequestSchema,
    LabelType: LabelTypeSchema,
    LabeledDataRequest: LabeledDataRequestSchema,
    LabeledImageRequest: LabeledImageRequestSchema,
    LabeledIntervalRequest: LabeledIntervalRequestSchema,
    LabeledShapeRequest: LabeledShapeRequestSchema,
    LabeledTrackRequest: LabeledTrackRequestSchema,
    LocationEnum: LocationEnumSchema,
    LoginSerializerExRequest: LoginSerializerExRequestSchema,
    NullEnum: NullEnumSchema,
    OnlineFunctionCallRequest: OnlineFunctionCallRequestSchema,
    OperationStatus: OperationStatusSchema,
    OrganizationWriteRequest: OrganizationWriteRequestSchema,
    PasswordChangeRequest: PasswordChangeRequestSchema,
    PasswordResetConfirmRequest: PasswordResetConfirmRequestSchema,
    PasswordResetSerializerExRequest: PasswordResetSerializerExRequestSchema,
    PatchedAccessTokenWriteRequest: PatchedAccessTokenWriteRequestSchema,
    PatchedAnnotationGuideWriteRequest: PatchedAnnotationGuideWriteRequestSchema,
    PatchedCloudStorageWriteRequest: PatchedCloudStorageWriteRequestSchema,
    PatchedCommentWriteRequest: PatchedCommentWriteRequestSchema,
    PatchedConsensusSettingsRequest: PatchedConsensusSettingsRequestSchema,
    PatchedDataMetaWriteRequest: PatchedDataMetaWriteRequestSchema,
    PatchedIssueWriteRequest: PatchedIssueWriteRequestSchema,
    PatchedJobDataMetaWriteRequest: PatchedJobDataMetaWriteRequestSchema,
    PatchedJobValidationLayoutWriteRequest: PatchedJobValidationLayoutWriteRequestSchema,
    PatchedJobWriteRequest: PatchedJobWriteRequestSchema,
    PatchedLabelRequest: PatchedLabelRequestSchema,
    PatchedLabeledDataRequest: PatchedLabeledDataRequestSchema,
    PatchedMembershipWriteRequest: PatchedMembershipWriteRequestSchema,
    PatchedOrganizationWriteRequest: PatchedOrganizationWriteRequestSchema,
    PatchedProjectWriteRequest: PatchedProjectWriteRequestSchema,
    PatchedQualityRequirementRequest: PatchedQualityRequirementRequestSchema,
    PatchedQualitySettingsRequest: PatchedQualitySettingsRequestSchema,
    PatchedTaskValidationLayoutWriteRequest: PatchedTaskValidationLayoutWriteRequestSchema,
    PatchedTaskWriteRequest: PatchedTaskWriteRequestSchema,
    PatchedUserGrowthDataRequest: PatchedUserGrowthDataRequestSchema,
    PatchedUserRequest: PatchedUserRequestSchema,
    PatchedWebhookWriteRequest: PatchedWebhookWriteRequestSchema,
    PlannedActivitiesEnum: PlannedActivitiesEnumSchema,
    ProjectFileRequest: ProjectFileRequestSchema,
    ProjectWriteRequest: ProjectWriteRequestSchema,
    ProviderTypeEnum: ProviderTypeEnumSchema,
    QualityPointSizeBase: QualityPointSizeBaseSchema,
    QualityReportConfusionMatrix: QualityReportConfusionMatrixSchema,
    QualityReportConfusionMatrixAxes: QualityReportConfusionMatrixAxesSchema,
    QualityReportCreateRequest: QualityReportCreateRequestSchema,
    QualityReportTargetMetricSummary: QualityReportTargetMetricSummarySchema,
    QualityReportTargetMetricSummaryMetricEnum: QualityReportTargetMetricSummaryMetricEnumSchema,
    QualityReportTargetMetricValues: QualityReportTargetMetricValuesSchema,
    QualityRequirementBulkCreateNodeRequest: QualityRequirementBulkCreateNodeRequestSchema,
    QualityRequirementBulkCreateRequest: QualityRequirementBulkCreateRequestSchema,
    QualityRequirementListItemRequest: QualityRequirementListItemRequestSchema,
    QualityRequirementRequest: QualityRequirementRequestSchema,
    QualitySettingsRequest: QualitySettingsRequestSchema,
    QualityTargetMetric: QualityTargetMetricSchema,
    RegisterSerializerExRequest: RegisterSerializerExRequestSchema,
    ReplicaJobCreateRequest: ReplicaJobCreateRequestSchema,
    ReplicaJobCreateTypeEnum: ReplicaJobCreateTypeEnumSchema,
    RoleEnum: RoleEnumSchema,
    ShapeType: ShapeTypeSchema,
    SimilarityMetricEnum: SimilarityMetricEnumSchema,
    SimilarityThresholdPolicyModeEnum: SimilarityThresholdPolicyModeEnumSchema,
    SimilarityThresholdPolicyRequest: SimilarityThresholdPolicyRequestSchema,
    SimilarityThresholdPolicyTypeEnum: SimilarityThresholdPolicyTypeEnumSchema,
    SortingMethod: SortingMethodSchema,
    StorageMethod: StorageMethodSchema,
    StorageRequest: StorageRequestSchema,
    SubLabeledShapeRequest: SubLabeledShapeRequestSchema,
    SubLabeledTrackRequest: SubLabeledTrackRequestSchema,
    SublabelMappingEntryRequest: SublabelMappingEntryRequestSchema,
    SublabelRequest: SublabelRequestSchema,
    TaskFileRequest: TaskFileRequestSchema,
    TaskWriteRequest: TaskWriteRequestSchema,
    ThresholdPolicyPointRequest: ThresholdPolicyPointRequestSchema,
    TrackedShapeRequest: TrackedShapeRequestSchema,
    ValidationMode: ValidationModeSchema,
    ValidationParamsRequest: ValidationParamsRequestSchema,
    WebhookContentType: WebhookContentTypeSchema,
    WebhookType: WebhookTypeSchema,
    WebhookWriteRequest: WebhookWriteRequestSchema,
  })
  .post('/api/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.assets_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['assets'],
      summary: 'Create an asset',
      operationId: 'assets_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/assets/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.assets_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['assets'],
      summary: 'Get an asset',
      operationId: 'assets_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/assets/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.assets_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['assets'],
      summary: 'Delete an asset',
      operationId: 'assets_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/auth/access_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.auth_list_access_tokensQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'List tokens',
      operationId: 'auth_list_access_tokens',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/auth/access_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a token',
      operationId: 'auth_create_access_tokens',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/auth/access_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.auth_retrieve_access_tokensParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Get token details',
      operationId: 'auth_retrieve_access_tokens',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/auth/access_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.auth_destroy_access_tokensParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Revoke token',
      operationId: 'auth_destroy_access_tokens',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/auth/access_tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.auth_partial_update_access_tokensParams,
    body: 'PatchedAccessTokenWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Update a token',
      operationId: 'auth_partial_update_access_tokens',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/auth/access_tokens/self', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Get current token details',
      description:
        'Get details of the token used for the current request.\nThis endpoint is only allowed if the request is performed using an access token.\n',
      operationId: 'auth_retrieve_access_tokens_self',
      security: [{ accessTokenAuth: [] }],
    },
  })
  .post('/api/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginSerializerExRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        "Check the credentials and return the REST Token\nif the credentials are valid and authenticated.\nIf email verification is enabled and the user has the unverified email,\nan email with a confirmation link will be sent.\nCalls Django Auth login method to register User ID\nin Django session framework.\n\nAccept the following POST parameters: username, email, password\nReturn the REST Framework Token Object's key.",
      operationId: 'auth_create_login',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
    },
  })
  .post('/api/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        'Calls Django logout method and delete the Token object\nassigned to the current User object.\n\nAccepts/Returns nothing.',
      operationId: 'auth_create_logout',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
    },
  })
  .post('/api/auth/password/change', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordChangeRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        'Calls Django Auth SetPasswordForm save method.\n\nAccepts the following POST parameters: new_password1, new_password2\nReturns the success/fail message.',
      operationId: 'auth_create_password_change',
      security: [
        { tokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/auth/password/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordResetSerializerExRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        'Calls Django Auth PasswordResetForm save method.\n\nAccepts the following POST parameters: email\nReturns the success/fail message.',
      operationId: 'auth_create_password_reset',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
    },
  })
  .post('/api/auth/password/reset/confirm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordResetConfirmRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        "Password reset e-mail link is confirmed, therefore\nthis resets the user's password.\n\nAccepts the following POST parameters: token, uid,\n    new_password1, new_password2\nReturns the success/fail message.",
      operationId: 'auth_create_password_reset_confirm',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
    },
  })
  .post('/api/auth/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterSerializerExRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['auth'],
      description:
        'Registers a new user.\n\nAccepts the following POST parameters: username, email, password1, password2.',
      operationId: 'auth_create_register',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
    },
  })
  .get('/api/auth/rules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['auth'], operationId: 'auth_retrieve_rules', security: [{}] },
  })
  .get('/api/cloudstorages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.cloudstorages_listQuery,
    headers: ApiModel.cloudstorages_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'List cloud storages',
      operationId: 'cloudstorages_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/cloudstorages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.cloudstorages_createQuery,
    headers: ApiModel.cloudstorages_createHeaders,
    body: 'CloudStorageWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Create a cloud storage',
      operationId: 'cloudstorages_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/cloudstorages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Get cloud storage details',
      operationId: 'cloudstorages_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/cloudstorages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Delete a cloud storage',
      operationId: 'cloudstorages_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/cloudstorages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_partial_updateParams,
    body: 'PatchedCloudStorageWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Update a cloud storage',
      operationId: 'cloudstorages_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/cloudstorages/:id/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_retrieve_actionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Get allowed actions for a cloud storage',
      description:
        "Method return allowed actions for cloud storage. It's required for reading/writing",
      operationId: 'cloudstorages_retrieve_actions',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/cloudstorages/:id/content-v2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_retrieve_content_v2Params,
    query: ApiModel.cloudstorages_retrieve_content_v2Query,
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Get cloud storage content',
      operationId: 'cloudstorages_retrieve_content_v2',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/cloudstorages/:id/preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_retrieve_previewParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Get a preview image for a cloud storage',
      operationId: 'cloudstorages_retrieve_preview',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/cloudstorages/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloudstorages_retrieve_statusParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['cloudstorages'],
      summary: 'Get the status of a cloud storage',
      operationId: 'cloudstorages_retrieve_status',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/comments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.comments_listQuery,
    headers: ApiModel.comments_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'List comments',
      operationId: 'comments_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/comments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.comments_createQuery,
    headers: ApiModel.comments_createHeaders,
    body: 'CommentWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Create a comment',
      operationId: 'comments_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comments_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Get comment details',
      operationId: 'comments_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comments_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Delete a comment',
      operationId: 'comments_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/comments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.comments_partial_updateParams,
    body: 'PatchedCommentWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Update a comment',
      operationId: 'comments_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/consensus/merges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsensusMergeCreateRequest',
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['consensus'],
      summary: 'Create a consensus merge',
      operationId: 'consensus_create_merge',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/consensus/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.consensus_list_settingsQuery,
    headers: ApiModel.consensus_list_settingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['consensus'],
      summary: 'List consensus settings instances',
      operationId: 'consensus_list_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/consensus/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consensus_retrieve_settingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['consensus'],
      summary: 'Get consensus settings instance details',
      operationId: 'consensus_retrieve_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/consensus/settings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.consensus_partial_update_settingsParams,
    body: 'PatchedConsensusSettingsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['consensus'],
      summary: 'Update a consensus settings instance',
      operationId: 'consensus_partial_update_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.events_listQuery,
    response: { 200: t.Void(), 201: t.Void(), 202: t.Void() },
    detail: {
      tags: ['events'],
      summary: 'Get an event log',
      description: 'The log is returned in the CSV format.',
      operationId: 'events_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/events', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.events_createQuery,
    headers: ApiModel.events_createHeaders,
    body: 'ClientEventsRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['events'],
      summary: 'Log client events',
      description: 'Sends logs to the Clickhouse if it is connected',
      operationId: 'events_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/events/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.events_create_exportQuery,
    response: { 202: t.Void() },
    detail: {
      tags: ['events'],
      summary: 'Initiate a process to export events',
      operationId: 'events_create_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/growth', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.growth_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['growth'],
      summary: 'List growth data',
      operationId: 'growth_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/growth/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.growth_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['growth'],
      summary: 'Get growth data',
      operationId: 'growth_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/growth/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.growth_partial_updateParams,
    body: 'PatchedUserGrowthDataRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['growth'],
      summary: 'Update growth data',
      operationId: 'growth_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/guides', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationGuideWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['guides'],
      summary: 'Create an annotation guide',
      description:
        'The new guide will be bound either to a project or a task, depending on parameters.',
      operationId: 'guides_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/guides/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.guides_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['guides'],
      summary: 'Get annotation guide details',
      operationId: 'guides_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/guides/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.guides_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['guides'],
      summary: 'Delete an annotation guide',
      description: 'This also deletes all assets attached to the guide.',
      operationId: 'guides_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/guides/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.guides_partial_updateParams,
    body: 'PatchedAnnotationGuideWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['guides'],
      summary: 'Update an annotation guide',
      operationId: 'guides_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/invitations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.invitations_listQuery,
    headers: ApiModel.invitations_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'List invitations',
      operationId: 'invitations_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/invitations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.invitations_createQuery,
    headers: ApiModel.invitations_createHeaders,
    body: 'InvitationWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Create an invitation',
      operationId: 'invitations_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/invitations/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.invitations_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Get invitation details',
      operationId: 'invitations_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/invitations/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.invitations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Delete an invitation',
      operationId: 'invitations_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/invitations/:key/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.invitations_acceptParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Accept an invitation',
      operationId: 'invitations_accept',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/invitations/:key/decline', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.invitations_declineParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Decline an invitation',
      operationId: 'invitations_decline',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/invitations/:key/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.invitations_resendParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['invitations'],
      summary: 'Resend an invitation',
      operationId: 'invitations_resend',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/issues', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.issues_listQuery,
    headers: ApiModel.issues_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['issues'],
      summary: 'List issues',
      operationId: 'issues_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/issues', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.issues_createQuery,
    headers: ApiModel.issues_createHeaders,
    body: 'IssueWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['issues'],
      summary: 'Create an issue',
      operationId: 'issues_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/issues/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.issues_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['issues'],
      summary: 'Get issue details',
      operationId: 'issues_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/issues/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.issues_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['issues'],
      summary: 'Delete an issue',
      operationId: 'issues_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/issues/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.issues_partial_updateParams,
    body: 'PatchedIssueWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['issues'],
      summary: 'Update an issue',
      operationId: 'issues_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.jobs_listQuery,
    headers: ApiModel.jobs_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'List jobs',
      operationId: 'jobs_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Create a job',
      operationId: 'jobs_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Get job details',
      operationId: 'jobs_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Delete a job',
      description:
        'Related annotations will be deleted as well.\n\nPlease note, that not every job can be removed. Currently,\nit is only available for Ground Truth and replica jobs.\n',
      operationId: 'jobs_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/jobs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_partial_updateParams,
    body: 'PatchedJobWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Update a job',
      operationId: 'jobs_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id/annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieve_annotationsParams,
    query: ApiModel.jobs_retrieve_annotationsQuery,
    response: { 200: t.Void(), 410: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Get job annotations',
      description:
        'Deprecation warning:\n\nUtilizing this endpoint to export job dataset in a specific format\nis no longer possible.\n\nConsider using new API:\n- `POST /api/jobs/<job_id>/dataset/export?save_images=True` to initiate export process\n- `GET /api/requests/<rq_id>` to check process status,\n    where `rq_id` is request id returned on initializing request\n- `GET result_url` to download a prepared file,\n    where `result_url` can be found in the response on checking status request\n',
      operationId: 'jobs_retrieve_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .put('/api/jobs/:id/annotations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_update_annotationsParams,
    body: 'LabeledDataRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Replace job annotations',
      operationId: 'jobs_update_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/jobs/:id/annotations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_create_annotationsParams,
    query: ApiModel.jobs_create_annotationsQuery,
    body: 'AnnotationFileRequest',
    response: { 201: t.Void(), 202: t.Void(), 405: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Import annotations into a job',
      description:
        '\nThe request POST /api/jobs/id/annotations initiates a background process to import annotations into a job.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      operationId: 'jobs_create_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/jobs/:id/annotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_destroy_annotationsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Delete job annotations',
      operationId: 'jobs_destroy_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/jobs/:id/annotations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_partial_update_annotationsParams,
    query: ApiModel.jobs_partial_update_annotationsQuery,
    body: 'PatchedLabeledDataRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Update job annotations',
      operationId: 'jobs_partial_update_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieve_dataParams,
    query: ApiModel.jobs_retrieve_dataQuery,
    response: { 200: t.Void(), 206: t.Void(), 416: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Get data of a job',
      operationId: 'jobs_retrieve_data',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id/data/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieve_data_metaParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Get metainformation for media files in a job',
      operationId: 'jobs_retrieve_data_meta',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/jobs/:id/data/meta', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_partial_update_data_metaParams,
    body: 'PatchedJobDataMetaWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Update metainformation for media files in a job',
      operationId: 'jobs_partial_update_data_meta',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/jobs/:id/dataset/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_create_dataset_exportParams,
    query: ApiModel.jobs_create_dataset_exportQuery,
    response: { 202: t.Void(), 405: t.Void(), 409: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Initialize process to export resource as a dataset in a specific format',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      operationId: 'jobs_create_dataset_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id/preview', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieve_previewParams,
    headers: ApiModel.jobs_retrieve_previewHeaders,
    response: { 200: t.Void(), 204: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Get a preview image for a job',
      operationId: 'jobs_retrieve_preview',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/jobs/:id/validation_layout', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_retrieve_validation_layoutParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Allows getting current validation configuration',
      operationId: 'jobs_retrieve_validation_layout',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/jobs/:id/validation_layout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.jobs_partial_update_validation_layoutParams,
    body: 'PatchedJobValidationLayoutWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['jobs'],
      summary: 'Allows updating current validation configuration',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      operationId: 'jobs_partial_update_validation_layout',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/labels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.labels_listQuery,
    headers: ApiModel.labels_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['labels'],
      summary: 'List labels',
      operationId: 'labels_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.labels_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['labels'],
      summary: 'Get label details',
      operationId: 'labels_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.labels_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['labels'],
      summary: 'Delete a label',
      description: 'To delete a sublabel, please use the PATCH method of the parent label.',
      operationId: 'labels_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.labels_partial_updateParams,
    body: 'PatchedLabelRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['labels'],
      summary: 'Update a label',
      description: 'To modify a sublabel, please use the PATCH method of the parent label.',
      operationId: 'labels_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/lambda/functions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method returns a list of functions',
      operationId: 'lambda_list_functions',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/lambda/functions/:func_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lambda_retrieve_functionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method returns the information about the function',
      operationId: 'lambda_retrieve_functions',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/lambda/functions/:func_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lambda_create_functionsParams,
    body: 'OnlineFunctionCallRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      description:
        "Allows to execute a function for immediate computation.\n\nIntended for short-lived executions, useful for interactive calls.\n\nWhen executed for interactive annotation, the job id must be specified\nin the 'job' input field. The task id is not required in this case,\nbut if it is specified, it must match the job task id.\n",
      operationId: 'lambda_create_functions',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/lambda/requests', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method returns a list of requests',
      operationId: 'lambda_list_requests',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/lambda/requests', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.lambda_create_requestsQuery,
    headers: ApiModel.lambda_create_requestsHeaders,
    body: 'FunctionCallRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method calls the function',
      operationId: 'lambda_create_requests',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/lambda/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lambda_retrieve_requestsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method returns the status of the request',
      operationId: 'lambda_retrieve_requests',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/lambda/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.lambda_delete_requestsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['lambda'],
      summary: 'Method cancels the request',
      operationId: 'lambda_delete_requests',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/memberships', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.memberships_listQuery,
    headers: ApiModel.memberships_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['memberships'],
      summary: 'List memberships',
      operationId: 'memberships_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/memberships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.memberships_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['memberships'],
      summary: 'Get membership details',
      operationId: 'memberships_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/memberships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.memberships_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['memberships'],
      summary: 'Delete a membership',
      operationId: 'memberships_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/memberships/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.memberships_partial_updateParams,
    body: 'PatchedMembershipWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['memberships'],
      summary: 'Update a membership',
      operationId: 'memberships_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.organizations_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'List organizations',
      operationId: 'organizations_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Create an organization',
      operationId: 'organizations_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.organizations_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Get organization details',
      operationId: 'organizations_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/organizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.organizations_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete an organization',
      operationId: 'organizations_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/organizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.organizations_partial_updateParams,
    body: 'PatchedOrganizationWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update an organization',
      operationId: 'organizations_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/projects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.projects_listQuery,
    headers: ApiModel.projects_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'List projects',
      operationId: 'projects_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/projects', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.projects_createQuery,
    headers: ApiModel.projects_createHeaders,
    body: 'ProjectWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create a project',
      operationId: 'projects_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get project details',
      operationId: 'projects_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete a project',
      operationId: 'projects_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_partial_updateParams,
    body: 'PatchedProjectWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Update a project',
      operationId: 'projects_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/projects/:id/backup/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_create_backup_exportParams,
    query: ApiModel.projects_create_backup_exportQuery,
    response: { 202: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Initiate process to backup resource',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      operationId: 'projects_create_backup_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/projects/:id/dataset', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_create_datasetParams,
    query: ApiModel.projects_create_datasetQuery,
    body: 'DatasetFileRequest',
    response: { 202: t.Void(), 400: t.Void(), 405: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Import a dataset into a project',
      description:
        '\nThe request POST /api/projects/id/dataset initiates a background process to import dataset into a project.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      operationId: 'projects_create_dataset',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/projects/:id/dataset/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_create_dataset_exportParams,
    query: ApiModel.projects_create_dataset_exportQuery,
    response: { 202: t.Void(), 405: t.Void(), 409: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Initialize process to export resource as a dataset in a specific format',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      operationId: 'projects_create_dataset_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/projects/:id/preview', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.projects_retrieve_previewParams,
    headers: ApiModel.projects_retrieve_previewHeaders,
    response: { 200: t.Void(), 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get a preview image for a project',
      operationId: 'projects_retrieve_preview',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/projects/backup', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.projects_create_backupQuery,
    headers: ApiModel.projects_create_backupHeaders,
    body: 'ProjectFileRequest',
    response: { 202: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Recreate a project from a backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/projects/backup schedules a background job on the server\nin which the process of creating a project from the uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created project in the result_id field.\n',
      operationId: 'projects_create_backup',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/conflicts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.quality_list_conflictsQuery,
    headers: ApiModel.quality_list_conflictsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'List annotation conflicts in a quality report',
      operationId: 'quality_list_conflicts',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.quality_list_reportsQuery,
    headers: ApiModel.quality_list_reportsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Method returns a paginated list of quality reports.',
      description:
        'The "target" parameter is required when the "task_id" or "project_id"\nfilter is used.\n\nThe "parent_id" filter requires the "target" parameter. Valid parent\nreport target to requested target combinations are: task to job,\nproject to task, and project to job.\n\nPlease note that a report can be reused in several parent reports,\nbut the "parent_id" field in responses will include only the first parent report id.\nFiltering project report children with target "job" still returns all the relevant\nnested job reports, even though their response "parent_id" values refer to task reports.\n',
      operationId: 'quality_list_reports',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/quality/reports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.quality_create_reportQuery,
    body: 'QualityReportCreateRequest',
    response: { 201: t.Void(), 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Create a quality report',
      description:
        'Deprecation warning: Utilizing this endpoint to check the computation status is no longer possible.\nConsider using common requests API: GET /api/requests/<rq_id>\n',
      operationId: 'quality_create_report',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_reportParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Get quality report details',
      operationId: 'quality_retrieve_report',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/reports/:id/confusion', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_report_confusionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Download quality report confusion matrices',
      operationId: 'quality_retrieve_report_confusion',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/reports/:id/confusion/matrix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_report_requirement_confusionParams,
    query: ApiModel.quality_retrieve_report_requirement_confusionQuery,
    response: { 200: 'QualityReportConfusionMatrix', 404: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Get a quality report requirement confusion matrix',
      operationId: 'quality_retrieve_report_requirement_confusion',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/reports/:id/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_report_dataParams,
    query: ApiModel.quality_retrieve_report_dataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Get quality report contents',
      operationId: 'quality_retrieve_report_data',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.quality_list_settingsQuery,
    headers: ApiModel.quality_list_settingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'List quality settings instances',
      description:
        'Please note that child task settings are included by default\nif the "project_id" filter is used.\nIf you want to restrict results only to a specific parent type, use the "parent_type" parameter.\n',
      operationId: 'quality_list_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_settingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Get quality settings instance details',
      operationId: 'quality_retrieve_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .put('/api/quality/settings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_update_settingsParams,
    body: 'QualitySettingsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Replace a quality settings instance',
      operationId: 'quality_update_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/quality/settings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_partial_update_settingsParams,
    body: 'PatchedQualitySettingsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Update a quality settings instance',
      operationId: 'quality_partial_update_settings',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/settings/requirements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.quality_list_settings_requirementsQuery,
    headers: ApiModel.quality_list_settings_requirementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'List quality requirements',
      operationId: 'quality_list_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/quality/settings/requirements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QualityRequirementRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Create a quality requirement',
      operationId: 'quality_create_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/quality/settings/requirements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_retrieve_settings_requirementsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Get quality requirement details',
      operationId: 'quality_retrieve_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .put('/api/quality/settings/requirements/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_update_settings_requirementsParams,
    body: 'QualityRequirementRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Replace a quality requirement',
      operationId: 'quality_update_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/quality/settings/requirements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_destroy_settings_requirementsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Delete a quality requirement',
      operationId: 'quality_destroy_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/quality/settings/requirements/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.quality_partial_update_settings_requirementsParams,
    body: 'PatchedQualityRequirementRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Update a quality requirement',
      operationId: 'quality_partial_update_settings_requirements',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/quality/settings/requirements/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QualityRequirementBulkCreateRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['quality'],
      summary: 'Create a hierarchy of quality requirements',
      operationId: 'quality_create_settings_requirements_bulk',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.requests_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['requests'],
      summary: 'List requests',
      operationId: 'requests_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requests_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['requests'],
      summary: 'Get request details',
      operationId: 'requests_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/requests/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requests_create_cancelParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['requests'],
      summary: 'Cancel request',
      operationId: 'requests_create_cancel',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/schema', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.schema_retrieveQuery,
    response: { 200: ApiModel.schema_retrieveResponse200 },
    detail: {
      tags: ['schema'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
      operationId: 'schema_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/server/about', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'Get basic CVAT information',
      operationId: 'server_retrieve_about',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/server/annotation/formats', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'Get supported annotation formats',
      operationId: 'server_retrieve_annotation_formats',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/server/plugins', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'Get enabled plugins',
      operationId: 'server_retrieve_plugins',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/server/share', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.server_list_shareQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'List files/directories in the mounted share',
      operationId: 'server_list_share',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tasks_listQuery,
    headers: ApiModel.tasks_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'List tasks',
      operationId: 'tasks_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tasks_createQuery,
    headers: ApiModel.tasks_createHeaders,
    body: 'TaskWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Create a task',
      description:
        'The new task will not have any attached images or videos.\nTo attach them, use the /api/tasks/<id>/data endpoint.\n',
      operationId: 'tasks_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get task details',
      operationId: 'tasks_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Delete a task',
      description: 'All attached jobs, annotations and data will be deleted as well.',
      operationId: 'tasks_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/tasks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_partial_updateParams,
    body: 'PatchedTaskWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Update a task',
      operationId: 'tasks_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/annotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_annotationsParams,
    response: { 200: t.Void(), 400: t.Void(), 410: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get task annotations',
      operationId: 'tasks_retrieve_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .put('/api/tasks/:id/annotations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_update_annotationsParams,
    body: 'LabeledDataRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Replace task annotations',
      operationId: 'tasks_update_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks/:id/annotations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_create_annotationsParams,
    query: ApiModel.tasks_create_annotationsQuery,
    body: 'AnnotationFileRequest',
    response: { 201: t.Void(), 202: t.Void(), 405: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Import annotations into a task',
      description:
        '\nThe request POST /api/tasks/id/annotations initiates a background process to import annotations into a task.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      operationId: 'tasks_create_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/tasks/:id/annotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_destroy_annotationsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Delete task annotations',
      operationId: 'tasks_destroy_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/tasks/:id/annotations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_partial_update_annotationsParams,
    query: ApiModel.tasks_partial_update_annotationsQuery,
    body: 'PatchedLabeledDataRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Update task annotations',
      operationId: 'tasks_partial_update_annotations',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks/:id/backup/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_create_backup_exportParams,
    query: ApiModel.tasks_create_backup_exportQuery,
    response: { 202: t.Void(), 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Initiate process to backup resource',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      operationId: 'tasks_create_backup_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_dataParams,
    query: ApiModel.tasks_retrieve_dataQuery,
    response: { 200: t.Void(), 206: t.Void(), 416: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get data of a task',
      operationId: 'tasks_retrieve_data',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks/:id/data', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_create_dataParams,
    headers: ApiModel.tasks_create_dataHeaders,
    body: 'DataRequest',
    response: { 202: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Attach data to a task',
      description:
        "Allows to upload data (images, video, etc.) to a task.\nSupports the TUS open file uploading protocol (https://tus.io/).\n\nSupports the following protocols:\n\n1. A single Data request\n\nand\n\n2.1. An Upload-Start request\n2.2.a. Regular TUS protocol requests (Upload-Length + Chunks)\n2.2.b. Upload-Multiple requests\n2.3. An Upload-Finish request\n\nRequests:\n- Data - POST, no extra headers or 'Upload-Start' + 'Upload-Finish' headers.\n  Contains data in the body.\n- Upload-Start - POST, has an 'Upload-Start' header. No body is expected.\n- Upload-Length - POST, has an 'Upload-Length' header (see the TUS specification)\n- Chunk - HEAD/PATCH (see the TUS specification). Sent to /data/<file id> endpoints.\n- Upload-Finish - POST, has an 'Upload-Finish' header. Can contain data in the body.\n- Upload-Multiple - POST, has an 'Upload-Multiple' header. Contains data in the body.\n\nThe 'Upload-Finish' request allows to specify the uploaded files should be ordered.\nThis may be needed if the files can be sent unordered. To state that the input files\nare sent ordered, pass an empty list of files in the 'upload_file_order' field.\nIf the files are sent unordered, the ordered file list is expected\nin the 'upload_file_order' field. It must be a list of string file paths,\nrelative to the dataset root.\n\nExample:\nfiles = [\n    \"cats/cat_1.jpg\",\n    \"dogs/dog2.jpg\",\n    \"image_3.png\",\n    ...\n]\n\nIndependently of the file declaration field used\n('client_files', 'server_files', etc.), when the 'predefined'\nsorting method is selected, the uploaded files will be ordered according\nto the '.jsonl' manifest file, if it is found in the list of files.\nFor archives (e.g. '.zip'), a manifest file ('*.jsonl') is required when using\nthe 'predefined' file ordering. Such file must be provided next to the archive\nin the list of files. Read more about manifest files here:\nhttps://docs.cvat.ai/docs/manual/advanced/dataset_manifest/\n\nAfter all data is sent, the operation status can be retrieved via\nthe `GET /api/requests/<rq_id>`, where **rq_id** is request ID returned for this request.\n\nOnce data is attached to a task, it cannot be detached or replaced.\n",
      operationId: 'tasks_create_data',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/data/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_data_metaParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get metainformation for media files in a task',
      operationId: 'tasks_retrieve_data_meta',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/tasks/:id/data/meta', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_partial_update_data_metaParams,
    body: 'PatchedDataMetaWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Update metainformation for media files in a task',
      operationId: 'tasks_partial_update_data_meta',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks/:id/dataset/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_create_dataset_exportParams,
    query: ApiModel.tasks_create_dataset_exportQuery,
    response: { 202: t.Void(), 405: t.Void(), 409: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Initialize process to export resource as a dataset in a specific format',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      operationId: 'tasks_create_dataset_export',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/preview', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_previewParams,
    headers: ApiModel.tasks_retrieve_previewHeaders,
    response: { 200: t.Void(), 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get a preview image for a task',
      operationId: 'tasks_retrieve_preview',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_statusParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Get the creation status of a task',
      description:
        'This method is deprecated and will be removed in one of the next releases. To check status of task creation, use new common API for managing background operations: GET /api/requests/?action=create&task_id=<task_id>',
      operationId: 'tasks_retrieve_status',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/tasks/:id/validation_layout', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_retrieve_validation_layoutParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Allows getting current validation configuration',
      operationId: 'tasks_retrieve_validation_layout',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/tasks/:id/validation_layout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tasks_partial_update_validation_layoutParams,
    body: 'PatchedTaskValidationLayoutWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Allows updating current validation configuration',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      operationId: 'tasks_partial_update_validation_layout',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/tasks/backup', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.tasks_create_backupQuery,
    headers: ApiModel.tasks_create_backupHeaders,
    body: 'TaskFileRequest',
    response: { 202: t.Void() },
    detail: {
      tags: ['tasks'],
      summary: 'Recreate a task from a backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/tasks/backup creates a background job on the server\nin which the process of a task creating from an uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created task in the result_id field.\n',
      operationId: 'tasks_create_backup',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.users_listQuery,
    headers: ApiModel.users_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'List users',
      operationId: 'users_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/users/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_retrieveParams,
    query: ApiModel.users_retrieveQuery,
    headers: ApiModel.users_retrieveHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get user details',
      operationId: 'users_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Delete a user',
      operationId: 'users_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.users_partial_updateParams,
    body: 'PatchedUserRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update a user',
      operationId: 'users_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/users/self', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get details of the current user',
      description: 'Method returns an instance of a user who is currently authenticated',
      operationId: 'users_retrieve_self',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.webhooks_listQuery,
    headers: ApiModel.webhooks_listHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'List webhooks',
      operationId: 'webhooks_list',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/webhooks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.webhooks_createQuery,
    headers: ApiModel.webhooks_createHeaders,
    body: 'WebhookWriteRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Create a webhook',
      operationId: 'webhooks_create',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get webhook details',
      operationId: 'webhooks_retrieve',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .put('/api/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_updateParams,
    body: 'WebhookWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Replace a webhook',
      operationId: 'webhooks_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .delete('/api/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Delete a webhook',
      operationId: 'webhooks_destroy',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .patch('/api/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_partial_updateParams,
    body: 'PatchedWebhookWriteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Update a webhook',
      operationId: 'webhooks_partial_update',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/webhooks/:id/deliveries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_list_deliveriesParams,
    query: ApiModel.webhooks_list_deliveriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'List deliveries for a webhook',
      operationId: 'webhooks_list_deliveries',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/webhooks/:id/deliveries/:delivery_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_retrieve_deliveriesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get details of a webhook delivery',
      operationId: 'webhooks_retrieve_deliveries',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/webhooks/:id/deliveries/:delivery_id/redelivery', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_create_deliveries_redeliveryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Redeliver a webhook delivery',
      operationId: 'webhooks_create_deliveries_redelivery',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .post('/api/webhooks/:id/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.webhooks_create_pingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Send a ping webhook',
      operationId: 'webhooks_create_ping',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
  .get('/api/webhooks/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.webhooks_retrieve_eventsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'List available webhook events',
      operationId: 'webhooks_retrieve_events',
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
    },
  })
