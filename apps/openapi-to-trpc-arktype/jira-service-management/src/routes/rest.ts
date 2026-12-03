import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdditionalCommentDTOSchema,
  ApprovalDTOSchema,
  AttachmentCreateResultDTOSchema,
  CSATFeedbackFullDTOSchema,
  CommentDTOSchema,
  CustomerRequestCreateMetaDTOSchema,
  CustomerRequestDTOSchema,
  EntityPropertySchema,
  OrganizationCreateDTOSchema,
  OrganizationDTOSchema,
  PagedDTOApprovalDTOSchema,
  PagedDTOArticleDTOSchema,
  PagedDTOAssetsWorkspaceDTOSchema,
  PagedDTOAttachmentDTOSchema,
  PagedDTOCommentDTOSchema,
  PagedDTOCustomerRequestDTOSchema,
  PagedDTOCustomerRequestStatusDTOSchema,
  PagedDTOCustomerTransitionDTOSchema,
  PagedDTOInsightWorkspaceDTOSchema,
  PagedDTOIssueBeanSchema,
  PagedDTOOrganizationDTOSchema,
  PagedDTOQueueDTOSchema,
  PagedDTORequestTypeDTOSchema,
  PagedDTORequestTypeGroupDTOSchema,
  PagedDTOServiceDeskDTOSchema,
  PagedDTOSlaInformationDTOSchema,
  PagedDTOUserDTOSchema,
  PropertyKeysSchema,
  QueueDTOSchema,
  RequestCreateDTOSchema,
  RequestNotificationSubscriptionDTOSchema,
  RequestTypeDTOSchema,
  RequestTypePermissionCheckResponseSchema,
  RequestValidationResultDTOSchema,
  ServiceDeskDTOSchema,
  SlaInformationDTOSchema,
  SoftwareInfoDTOSchema,
  UserDTOSchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  getRestServicedeskapiAssetsWorkspace: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOAssetsWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomer: t.procedure
    .input(
      type({
        'strictConflictStatusCode?': 'boolean',
        'displayName?': type('string').describe("Customer's name for display in the UI."),
        'email?': type('string').describe("Customer's email address."),
        'fullName?': type('string').describe("Deprecated, please use 'displayName'."),
      }),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiCustomerSkipPermissionCheck: t.procedure
    .input(
      type({
        'strictConflictStatusCode?': 'boolean',
        'displayName?': type('string').describe("Customer's name for display in the UI."),
        'email?': type('string').describe("Customer's email address."),
        'fullName?': type('string').describe("Deprecated, please use 'displayName'."),
      }),
    )
    .output(UserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess: t.procedure
    .input(type({ accountId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiInfo: t.procedure.output(SoftwareInfoDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestServicedeskapiInsightWorkspace: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOInsightWorkspaceDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticle: t.procedure
    .input(
      type({
        query: 'string',
        highlight: 'boolean',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'prev?': 'boolean',
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiKnowledgebaseArticleViewPageId: t.procedure
    .input(
      type({
        pageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganization: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accountId?': 'string',
      }),
    )
    .output(PagedDTOOrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganization: t.procedure
    .input(OrganizationCreateDTOSchema)
    .output(OrganizationDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(type({ organizationId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(OrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationId: t.procedure
    .input(type({ organizationId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdProperty: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(type({ organizationId: 'string', propertyKey: 'string' }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(type({ organizationId: 'string', propertyKey: 'string', body: 'unknown' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey: t.procedure
    .input(type({ organizationId: 'string', propertyKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      type({
        organizationId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      type({
        organizationId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accountIds?': type('string[]').describe(
          'List of customers, specific by account IDs, to add to or remove from the organization.',
        ),
        'usernames?': type('string[]').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiOrganizationOrganizationIdUser: t.procedure
    .input(
      type({
        organizationId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accountIds?': type('string[]').describe(
          'List of customers, specific by account IDs, to add to or remove from the organization.',
        ),
        'usernames?': type('string[]').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequest: t.procedure
    .input(
      type({
        'searchTerm?': 'string',
        'requestOwnership?': 'string[]',
        'requestStatus?': 'string',
        'approvalStatus?': 'string',
        'organizationId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'serviceDeskId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'requestTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string[]',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOCustomerRequestDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequest: t.procedure
    .input(RequestCreateDTOSchema)
    .output(CustomerRequestDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestValidate: t.procedure
    .input(RequestCreateDTOSchema)
    .output(RequestValidationResultDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKey: t.procedure
    .input(type({ issueIdOrKey: 'string', 'expand?': 'string[]' }))
    .output(CustomerRequestDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApproval: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        issueIdOrKey: 'string',
      }),
    )
    .output(PagedDTOApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        approvalId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ApprovalDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        approvalId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'decision?': type("'approve' | 'decline'").describe('Response to the approval request.'),
      }),
    )
    .output(ApprovalDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyAttachment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'additionalComment?': AdditionalCommentDTOSchema.describe(
          'Additional content of the comment',
        ),
        'public?': type('boolean').describe(
          'Controls whether the comment and its attachments are visible to customers',
        ),
        'temporaryAttachmentIds?': type('string[]').describe(
          'List of IDs for the temporary attachments to be added to the customer request.',
        ),
      }),
    )
    .output(AttachmentCreateResultDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        attachmentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        attachmentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'public?': 'boolean',
        'internal?': 'boolean',
        'expand?': 'string[]',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOCommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyComment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'body?': type('string').describe('Content of the comment.'),
        'public?': type('boolean').describe(
          'Indicates whether the comment is public (true) or private/internal (false).',
        ),
      }),
    )
    .output(CommentDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        commentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string[]',
      }),
    )
    .output(CommentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        commentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOAttachmentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .output(RequestNotificationSubscriptionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyNotification: t.procedure
    .input(type({ issueIdOrKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'accountIds?': type('string[]').describe(
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
        ),
        'usernames?': type('string[]').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestIssueIdOrKeyParticipant: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'accountIds?': type('string[]').describe(
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
        ),
        'usernames?': type('string[]').describe(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySla: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOSlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        slaMetricId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SlaInformationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyStatus: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOCustomerRequestStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOCustomerTransitionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestIssueIdOrKeyTransition: t.procedure
    .input(
      type({
        issueIdOrKey: 'string',
        'additionalComment?': AdditionalCommentDTOSchema.describe(
          'Comment explaining the reason for the transition.',
        ),
        'id?': type('string').describe('ID of the transition to be performed.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(type({ requestIdOrKey: 'string' }))
    .output(CSATFeedbackFullDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(
      type({
        requestIdOrKey: 'string',
        'comment?': AdditionalCommentDTOSchema.describe(
          '(Optional) The comment provided with this feedback.',
        ),
        'rating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'A numeric representation of the rating, this must be an integer value between 1 and 5.',
        ),
        'type?': type('string').describe(
          'Indicates the type of feedback, supported values: `csat`.',
        ),
      }),
    )
    .output(CSATFeedbackFullDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiRequestRequestIdOrKeyFeedback: t.procedure
    .input(type({ requestIdOrKey: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiRequesttype: t.procedure
    .input(
      type({
        'searchQuery?': 'string',
        'serviceDeskId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string[]',
        'includeHiddenRequestTypesInSearch?': 'boolean',
        'restrictionStatus?': 'string',
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedesk: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskId: t.procedure
    .input(type({ serviceDeskId: 'string' }))
    .output(ServiceDeskDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile: t.procedure
    .input(type({ serviceDeskId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'query?': 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOUserDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'accountIds?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        'usernames?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdCustomer: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'accountIds?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        'usernames?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerInvite: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'strictConflictStatusCode?': 'boolean',
        'displayName?': type('string').describe("Customer's name for display in the UI."),
        'email?': type('string').describe("Customer's email address."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'accountIds?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'List of users, specified by account IDs, to add to or remove from a service desk.',
          ),
        'usernames?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
          ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        query: 'string',
        'highlight?': 'boolean',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'prev?': 'boolean',
      }),
    )
    .output(PagedDTOArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'accountId?': 'string',
      }),
    )
    .output(PagedDTOOrganizationDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        organizationId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdOrganization: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        organizationId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueue: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'includeCount?': 'boolean',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOQueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueId: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        queueId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'includeCount?': 'boolean',
      }),
    )
    .output(QueueDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        queueId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTOIssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'groupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string[]',
        'searchQuery?': 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeHiddenRequestTypesInSearch?': 'boolean',
        'restrictionStatus?': 'string',
      }),
    )
    .output(PagedDTORequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttype: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'description?': type('string').describe(
          'Description of the request type on the service desk.',
        ),
        'helpText?': type('string').describe('Help text for the request type on the service desk.'),
        'issueTypeId?': type('string').describe(
          'ID of the request type to add to the service desk.',
        ),
        'name?': type('string').describe('Name of the request type on the service desk.'),
      }),
    )
    .output(RequestTypeDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'accountId?': type('string').describe('The account ID of a user.'),
        'permissions?': type("'canCreateRequest' | 'canAdminister'")
          .array()
          .describe('List of requested permissions.'),
        'requestTypeIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe('List of request type IDs.'),
      }),
    )
    .output(RequestTypePermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(type({ serviceDeskId: 'string', requestTypeId: 'string', 'expand?': 'string[]' }))
    .output(RequestTypeDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string[]',
      }),
    )
    .output(CustomerRequestCreateMetaDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty: t.procedure
    .input(
      type({
        requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        serviceDeskId: 'string',
      }),
    )
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        type({
          serviceDeskId: 'string',
          requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          propertyKey: 'string',
        }),
      )
      .output(EntityPropertySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        type({
          serviceDeskId: 'string',
          requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          propertyKey: 'string',
        }),
      )
      .output(type('unknown'))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey:
    t.procedure
      .input(
        type({
          serviceDeskId: 'string',
          requestTypeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          propertyKey: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup: t.procedure
    .input(
      type({
        serviceDeskId: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedDTORequestTypeGroupDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
