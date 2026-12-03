import { t, type UnwrapSchema } from 'elysia'
import { MultipartFileSchema } from '../../components/schemas'

export const RestModel = {
  getAssetsWorkspacesQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  createCustomerQuery: t.Object({ strictConflictStatusCode: t.Optional(t.Boolean()) }),
  revokePortalOnlyAccessForUserParams: t.Object({ accountId: t.String() }),
  revokePortalOnlyAccessForUserResponse204: t.Unknown(),
  getInsightWorkspacesQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getArticlesQuery: t.Object({
    query: t.String(),
    highlight: t.Optional(t.Boolean({ default: false })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    prev: t.Optional(t.Boolean({ default: false })),
  }),
  viewArticleParams: t.Object({
    pageId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  viewArticleResponse200: t.String(),
  getOrganizationsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    accountId: t.Optional(t.String()),
  }),
  getOrganizationParams: t.Object({
    organizationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteOrganizationParams: t.Object({
    organizationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getPropertiesKeysParams: t.Object({
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    serviceDeskId: t.String(),
  }),
  getPropertyParams: t.Object({
    serviceDeskId: t.String(),
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    propertyKey: t.String(),
  }),
  setPropertyParams: t.Object({
    serviceDeskId: t.String(),
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    propertyKey: t.String(),
  }),
  setPropertyBody: t.Unknown(),
  setPropertyResponse200: t.Unknown(),
  setPropertyResponse201: t.Unknown(),
  deletePropertyParams: t.Object({
    serviceDeskId: t.String(),
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    propertyKey: t.String(),
  }),
  getUsersInOrganizationParams: t.Object({
    organizationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getUsersInOrganizationQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  addUsersToOrganizationParams: t.Object({
    organizationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  removeUsersFromOrganizationParams: t.Object({
    organizationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCustomerRequestsQuery: t.Object({
    searchTerm: t.Optional(t.String()),
    requestOwnership: t.Optional(t.Array(t.String({ default: '' }))),
    requestStatus: t.Optional(t.String()),
    approvalStatus: t.Optional(t.String()),
    organizationId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    serviceDeskId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requestTypeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expand: t.Optional(t.Array(t.String({ default: '' }))),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCustomerRequestByIdOrKeyParams: t.Object({ requestIdOrKey: t.String() }),
  getCustomerRequestByIdOrKeyQuery: t.Object({
    expand: t.Optional(t.Array(t.String({ default: '' }))),
  }),
  getApprovalsParams: t.Object({ requestIdOrKey: t.String() }),
  getApprovalsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApprovalByIdParams: t.Object({
    requestIdOrKey: t.String(),
    approvalId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  answerApprovalParams: t.Object({
    requestIdOrKey: t.String(),
    approvalId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAttachmentsForRequestParams: t.Object({ requestIdOrKey: t.String() }),
  getAttachmentsForRequestQuery: t.Object({
    start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
  }),
  createCommentWithAttachmentParams: t.Object({ requestIdOrKey: t.String() }),
  getAttachmentContentParams: t.Object({
    requestIdOrKey: t.String(),
    attachmentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAttachmentContentResponse200: t.Unknown(),
  getAttachmentThumbnailParams: t.Object({
    requestIdOrKey: t.String(),
    attachmentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAttachmentThumbnailResponse200: t.Unknown(),
  getRequestCommentsParams: t.Object({ requestIdOrKey: t.String() }),
  getRequestCommentsQuery: t.Object({
    public: t.Optional(t.Boolean()),
    internal: t.Optional(t.Boolean()),
    expand: t.Optional(t.Array(t.String({ default: '' }))),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  createRequestCommentParams: t.Object({ requestIdOrKey: t.String() }),
  getRequestCommentByIdParams: t.Object({
    requestIdOrKey: t.String(),
    commentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRequestCommentByIdQuery: t.Object({ expand: t.Optional(t.Array(t.String({ default: '' }))) }),
  getCommentAttachmentsParams: t.Object({
    requestIdOrKey: t.String(),
    commentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCommentAttachmentsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getSubscriptionStatusParams: t.Object({ requestIdOrKey: t.String() }),
  subscribeParams: t.Object({ requestIdOrKey: t.String() }),
  unsubscribeParams: t.Object({ requestIdOrKey: t.String() }),
  getRequestParticipantsParams: t.Object({ requestIdOrKey: t.String() }),
  getRequestParticipantsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  addRequestParticipantsParams: t.Object({ requestIdOrKey: t.String() }),
  removeRequestParticipantsParams: t.Object({ requestIdOrKey: t.String() }),
  getSlaInformationParams: t.Object({ requestIdOrKey: t.String() }),
  getSlaInformationQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getSlaInformationByIdParams: t.Object({
    requestIdOrKey: t.String(),
    slaMetricId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomerRequestStatusParams: t.Object({ requestIdOrKey: t.String() }),
  getCustomerRequestStatusQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCustomerTransitionsParams: t.Object({ requestIdOrKey: t.String() }),
  getCustomerTransitionsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  performCustomerTransitionParams: t.Object({ requestIdOrKey: t.String() }),
  getFeedbackParams: t.Object({ requestIdOrKey: t.String() }),
  postFeedbackParams: t.Object({ requestIdOrKey: t.String() }),
  deleteFeedbackParams: t.Object({ requestIdOrKey: t.String() }),
  deleteFeedbackResponse204: t.Unknown(),
  getAllRequestTypesQuery: t.Object({
    searchQuery: t.Optional(t.String()),
    serviceDeskId: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    expand: t.Optional(t.Array(t.String({ default: '' }))),
    includeHiddenRequestTypesInSearch: t.Optional(t.Boolean({ default: false })),
    restrictionStatus: t.Optional(t.String()),
  }),
  getServiceDesksQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getServiceDeskByIdParams: t.Object({ serviceDeskId: t.String() }),
  attachTemporaryFileParams: t.Object({ serviceDeskId: t.String() }),
  attachTemporaryFileBody: t.ArrayQuery(MultipartFileSchema),
  getCustomersParams: t.Object({ serviceDeskId: t.String() }),
  getCustomersQuery: t.Object({
    query: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  addCustomersParams: t.Object({ serviceDeskId: t.String() }),
  removeCustomersParams: t.Object({ serviceDeskId: t.String() }),
  inviteCustomerParams: t.Object({ serviceDeskId: t.String() }),
  inviteCustomerQuery: t.Object({ strictConflictStatusCode: t.Optional(t.Boolean()) }),
  addCustomersResponse204: t.Unknown(),
  getArticlesParams: t.Object({ serviceDeskId: t.String() }),
  getOrganizationsParams: t.Object({ serviceDeskId: t.String() }),
  addOrganizationParams: t.Object({ serviceDeskId: t.String() }),
  removeOrganizationParams: t.Object({ serviceDeskId: t.String() }),
  getQueuesParams: t.Object({ serviceDeskId: t.String() }),
  getQueuesQuery: t.Object({
    includeCount: t.Optional(t.Boolean({ default: false })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getQueueParams: t.Object({
    serviceDeskId: t.String(),
    queueId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getQueueQuery: t.Object({ includeCount: t.Optional(t.Boolean({ default: false })) }),
  getIssuesInQueueParams: t.Object({
    serviceDeskId: t.String(),
    queueId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getIssuesInQueueQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getRequestTypesParams: t.Object({ serviceDeskId: t.String() }),
  getRequestTypesQuery: t.Object({
    groupId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    expand: t.Optional(t.Array(t.String({ default: '' }))),
    searchQuery: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeHiddenRequestTypesInSearch: t.Optional(t.Boolean({ default: false })),
    restrictionStatus: t.Optional(t.String()),
  }),
  createRequestTypeParams: t.Object({ serviceDeskId: t.String() }),
  checkRequestTypePermissionsParams: t.Object({ serviceDeskId: t.String() }),
  getRequestTypeByIdParams: t.Object({ serviceDeskId: t.String(), requestTypeId: t.String() }),
  getRequestTypeByIdQuery: t.Object({ expand: t.Optional(t.Array(t.String({ default: '' }))) }),
  deleteRequestTypeParams: t.Object({
    serviceDeskId: t.String(),
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getRequestTypeFieldsParams: t.Object({
    serviceDeskId: t.String(),
    requestTypeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getRequestTypeFieldsQuery: t.Object({ expand: t.Optional(t.Array(t.String({ default: '' }))) }),
  getRequestTypeGroupsParams: t.Object({ serviceDeskId: t.String() }),
  getRequestTypeGroupsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type RestModel = { [k in keyof typeof RestModel]: UnwrapSchema<(typeof RestModel)[k]> }
