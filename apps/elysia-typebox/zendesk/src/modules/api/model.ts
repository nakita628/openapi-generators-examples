import { t, type UnwrapSchema } from 'elysia'
import {
  BrandUserMigrationErrorResponseSchema,
  BrandUserMigrationPreviewResponseSchema,
  CountryObjectSchema,
  CustomObjectRecordsFilteredSearchRequestBasicSchema,
  CustomObjectRecordsFilteredSearchRequestComplexSchema,
  DeletionScheduleSchema,
  ItamAssetFilteredSearchRequestBasicSchema,
  ItamAssetFilteredSearchRequestComplexSchema,
  ItamRecordInvalidErrorSchema,
  JobStatusResponseSchema,
  MacroInputSchema,
  MacroObjectSchema,
  OrganizationBatchUpdateRequestSchema,
  OrganizationBulkUpdateRequestSchema,
  PaginationSchema,
  TicketContentPinSchema,
  TriggerCategoriesResponseSchema,
  TriggerCategoryRequestSchema,
  TriggerObjectSchema,
  UserMigrationJobStatusResponseSchema,
  UserUpdateRequestSchema,
  UsersRequestSchema,
  WhatsappTemplateObjectSchema,
  WorkspaceInputSchema,
  WorkspaceObjectSchema,
} from '../../components/schemas'

export const ApiModel = {
  GetSourcesByTargetParams: t.Object({
    target_type: t.String(),
    target_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    source_type: t.String(),
  }),
  UpdateAccountEmailSettingsResponse400: t.Object({ error: t.Optional(t.String()) }),
  ShowAccountSettingsQuery: t.Object({ authenticity_token: t.Optional(t.String()) }),
  VerifySubdomainAvailabilityQuery: t.Object({ subdomain: t.String() }),
  VerifySubdomainAvailabilityResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  ListActivitiesQuery: t.Object({
    since: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    sort: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    include: t.Optional(t.String()),
  }),
  ShowActivityParams: t.Object({
    activity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ReportChannelbackErrorResponse200: t.String({ example: '', description: 'Empty response' }),
  ValidateTokenResponse200: t.String({ example: '', description: 'Empty response' }),
  ListApiTokensQuery: t.Object({ include_users: t.Optional(t.Boolean()) }),
  UpdateApiTokenParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  DeleteApiTokenParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  CreateApprovalClarificationFlowMessageBody: t.Object({
    approval_request_id: t.String({
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description: 'The id of the approval request to add the message to',
    }),
    message: t.String({
      example: 'Can you clarify the budget line?',
      description: 'The content of the message',
    }),
    raw: t.Optional(t.Unknown()),
    via: t.Optional(
      t.Union([
        t.UnionEnum(['SUPPORT', 'SLACK', ''], {
          description:
            'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
  CreateApprovalClarificationFlowMessageResponse400: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  CreateApprovalClarificationFlowMessageResponse403: t.Object({ errors: t.Optional(t.String()) }),
  CreateApprovalClarificationFlowMessageResponse404: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  CreateApprovalClarificationFlowMessageResponse422: t.Object({
    error: t.Optional(
      t.String({
        description:
          'Present only when the comment limit has been reached. Value is always `CommentLimitExceeded`',
      }),
    ),
    errors: t.Optional(t.Unknown()),
  }),
  ShowApprovalClarificationFlowMessagesParams: t.Object({ approval_request_id: t.String() }),
  ShowApprovalClarificationFlowMessagesResponse403: t.Object({ errors: t.Optional(t.String()) }),
  ShowApprovalClarificationFlowMessagesResponse404: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ListApprovalRequestsQuery: t.Object({
    'filter[status]': t.Optional(t.String()),
    'filter[assignee_user_id]': t.Optional(t.String()),
    'filter[assignee_group_id]': t.Optional(t.String()),
    before_cursor: t.Optional(t.String()),
    after_cursor: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ShowApprovalWorkflowInstanceApprovalRequestParams: t.Object({
    workflow_instance_id: t.String(),
    id: t.String(),
  }),
  ShowApprovalWorkflowInstanceApprovalRequestResponse403: t.Object({
    errors: t.Optional(t.String()),
  }),
  ShowApprovalWorkflowInstanceApprovalRequestResponse404: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  DecideApprovalRequestParams: t.Object({ workflow_instance_id: t.String(), id: t.String() }),
  DecideApprovalRequestBody: t.Object({
    notes: t.Optional(t.String({ description: 'Optional notes to record with the decision' })),
    status: t.String({
      description:
        'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
    }),
  }),
  DecideApprovalRequestResponse400: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  DecideApprovalRequestResponse403: t.Object({ errors: t.Optional(t.String()) }),
  DecideApprovalRequestResponse404: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  DecideApprovalRequestResponse422: t.Object({ errors: t.Optional(t.Array(t.String())) }),
  WithdrawApprovalWorkflowInstanceParams: t.Object({ workflow_instance_id: t.String() }),
  WithdrawApprovalWorkflowInstanceBody: t.Object({
    withdrawn_reason: t.String({
      description: 'Reason provided for withdrawing the approval request(s)',
    }),
  }),
  WithdrawApprovalWorkflowInstanceResponse400: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  WithdrawApprovalWorkflowInstanceResponse403: t.Object({
    errors: t.Optional(t.Array(t.String())),
  }),
  WithdrawApprovalWorkflowInstanceResponse404: t.Object({
    errors: t.Optional(t.Array(t.String())),
  }),
  WithdrawApprovalWorkflowInstanceResponse422: t.Object({
    errors: t.Optional(t.Array(t.String())),
  }),
  ShowAttachmentParams: t.Object({
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateAttachmentParams: t.Object({
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteAttachmentParams: t.Object({
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAuditLogsQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    'filter[source_type]': t.Optional(t.String()),
    'filter[source_id]': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'filter[actor_id]': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'filter[ip_address]': t.Optional(t.String()),
    'filter[created_at]': t.Optional(t.String()),
    'filter[action]': t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  ShowAuditLogParams: t.Object({
    audit_log_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ExportAuditLogsQuery: t.Object({
    'filter[source_type]': t.Optional(t.String()),
    'filter[source_id]': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'filter[actor_id]': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'filter[ip_address]': t.Optional(t.String()),
    'filter[created_at]': t.Optional(t.String()),
    'filter[action]': t.Optional(t.String()),
  }),
  ExportAuditLogsResponse202: t.String({ example: '', description: 'Empty response' }),
  AutocompleteTagsQuery: t.Object({ name: t.Optional(t.String()) }),
  AutocompleteTagsPostQuery: t.Object({
    name: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  AutocompleteTagsPostBody: t.Object({
    name: t.Optional(t.String({ description: 'A substring of a tag to search for' })),
  }),
  ListAutomationsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    include: t.Optional(t.String()),
  }),
  ShowAutomationParams: t.Object({
    automation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateAutomationParams: t.Object({
    automation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteAutomationParams: t.Object({
    automation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  BulkDeleteAutomationsQuery: t.Object({
    ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  }),
  SearchAutomationsQuery: t.Object({
    query: t.String(),
    active: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  DeleteBookmarkParams: t.Object({
    bookmark_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListBrandAgentsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowBrandAgentByIdParams: t.Object({ brand_agent_id: t.String() }),
  DeleteBrandAgentByIdParams: t.Object({ brand_agent_id: t.String() }),
  ListBrandsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    assignable_from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_deleted: t.Optional(t.Boolean()),
    include: t.Optional(t.Literal('permissions')),
  }),
  ShowBrandParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowBrandQuery: t.Object({ include: t.Optional(t.String()) }),
  UpdateBrandParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteBrandParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListBrandAgentsByBrandParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CheckHostMappingValidityForExistingBrandParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateBrandLogoParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateBrandLogoBody: t.Form({
    'brand[logo][uploaded_data]': t.File({ description: 'Brand logo image file' }),
  }),
  DeleteBrandLogoParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListBrandUserMigrationsParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateBrandUserMigrationParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateBrandUserMigrationResponse409: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CreateBrandUserMigrationResponse422: t.Object({
    description: t.Optional(t.String()),
    details: t.Optional(
      t.Record(t.String(), t.Array(t.Object({ description: t.Optional(t.String()) }))),
    ),
    error: t.Optional(t.String()),
  }),
  ShowBrandUserMigrationParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  ListBrandUserMigrationUsersParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  ListBrandUserMigrationUsersQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all'], {
        default: 'not_started',
      }),
    ),
  }),
  PreviewBrandUserMigrationParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  PreviewBrandUserMigrationResponse503: t.Object({
    error: t.Object({ message: t.String(), title: t.String() }),
  }),
  MigrateBrandUserParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MigrateBrandUserResponse422: t.Union([
    BrandUserMigrationPreviewResponseSchema,
    BrandUserMigrationErrorResponseSchema,
  ]),
  MigrateBrandUserResponse503: t.Object({
    error: t.Object({ message: t.String(), title: t.String() }),
  }),
  ListBrandUserMigrationInconsistenciesParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  ListBrandUserMigrationInconsistenciesQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
  }),
  MigrateManyBrandUsersParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  PreviewManyBrandUserMigrationsParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  ValidateBrandUserMigrationParams: t.Object({
    brand_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    migration_id: t.String(),
  }),
  ValidateBrandUserMigrationResponse400: t.Object({
    description: t.String(),
    error: t.Literal('Invalid migration status'),
  }),
  CheckHostMappingValidityQuery: t.Object({ host_mapping: t.String(), subdomain: t.String() }),
  ShowMonitoredTwitterHandleParams: t.Object({
    monitored_twitter_handle_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTicketFromTweetResponse201: t.String({ example: '', description: 'Empty response' }),
  GettingTwicketStatusParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GettingTwicketStatusQuery: t.Object({ ids: t.Optional(t.String()) }),
  OpenTicketInAgentBrowserParams: t.Object({
    agent_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  OpenTicketInAgentBrowserResponse200: t.String({ example: '', description: 'empty' }),
  OpenTicketInAgentBrowserResponse404: t.String({ example: '', description: 'Invalid attribute' }),
  OpenUsersProfileInAgentBrowserParams: t.Object({
    agent_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  OpenUsersProfileInAgentBrowserResponse200: t.String({ example: '', description: 'empty' }),
  OpenUsersProfileInAgentBrowserResponse404: t.String({
    example: '',
    description: 'Invalid attribute',
  }),
  CreateTicketOrVoicemailTicketResponse404: t.String({
    example: '',
    description: 'Invalid attribute',
  }),
  CreateTicketOrVoicemailTicketResponse422: t.String({
    example: '',
    description: 'Invalid attribute',
  }),
  ListWhatsappTemplatesQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    integration_id: t.Optional(t.String()),
    is_active: t.Optional(t.Boolean()),
    category: t.Optional(t.String()),
    language: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  ListWhatsappTemplatesResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleWhatsappTemplateParams: t.Object({ template_id: t.String() }),
  ToggleWhatsappTemplateBody: t.Object({
    is_active: t.Boolean({ description: 'Whether the template should be enabled for the account' }),
  }),
  ToggleWhatsappTemplateResponse200: t.Object({
    whatsapp_template: t.Optional(WhatsappTemplateObjectSchema),
  }),
  ToggleWhatsappTemplateResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleWhatsappTemplateResponse403: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleWhatsappTemplateResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ListWhatsappTemplateLanguagesQuery: t.Object({ integration_id: t.Optional(t.String()) }),
  ListWhatsappTemplateLanguagesResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleManyWhatsappTemplatesBody: t.Object({
    is_active: t.Boolean({
      description: 'Whether the templates should be enabled for the account',
    }),
    template_ids: t.Array(t.String(), {
      description: 'The WABA (WhatsApp) identifiers of the templates to update',
    }),
  }),
  ToggleManyWhatsappTemplatesResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleManyWhatsappTemplatesResponse403: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ToggleManyWhatsappTemplatesResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  RedactChatCommentAttachmentParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RedactChatCommentAttachmentBody: t.Union([t.Object({}), t.Object({})]),
  RedactChatCommentParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RedactChatCommentBody: t.Union([t.Object({}), t.Object({})]),
  RedactTicketCommentInAgentWorkspaceParams: t.Object({
    ticket_comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RedactTicketCommentInAgentWorkspaceBody: t.Object({
    external_attachment_urls: t.Optional(
      t.Array(t.String(), {
        description: 'Array of attachment URLs belonging to the comment to be redacted.',
      }),
    ),
    html_body: t.Optional(
      t.String({
        description:
          'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
      }),
    ),
    ticket_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the ticket.',
    }),
  }),
  RedactTicketCommentInAgentWorkspaceResponse429: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ListCountriesResponse200: t.Object({ countries: t.Optional(t.Array(CountryObjectSchema)) }),
  ListCustomObjectsQuery: t.Object({ include_ui_path: t.Optional(t.Boolean()) }),
  ShowCustomObjectParams: t.Object({ custom_object_key: t.String() }),
  ShowCustomObjectQuery: t.Object({
    include_permissions_metadata: t.Optional(t.Boolean()),
    include_ui_path: t.Optional(t.Boolean()),
  }),
  DeleteCustomObjectParams: t.Object({ custom_object_key: t.String() }),
  UpdateCustomObjectParams: t.Object({ custom_object_key: t.String() }),
  ListAccessRulesParams: t.Object({ custom_object_key: t.String() }),
  CreateAccessRuleParams: t.Object({ custom_object_key: t.String() }),
  ShowAccessRuleParams: t.Object({ custom_object_key: t.String(), id: t.String() }),
  DeleteAccessRuleParams: t.Object({ custom_object_key: t.String(), id: t.String() }),
  UpdateAccessRuleParams: t.Object({ custom_object_key: t.String(), id: t.String() }),
  ListAccessRuleDefinitionsParams: t.Object({ custom_object_key: t.String() }),
  ListCustomObjectFieldsParams: t.Object({ custom_object_key: t.String() }),
  ListCustomObjectFieldsQuery: t.Object({ include_standard_fields: t.Optional(t.Boolean()) }),
  CreateCustomObjectFieldParams: t.Object({ custom_object_key: t.String() }),
  ShowCustomObjectFieldParams: t.Object({
    custom_object_key: t.String(),
    custom_object_field_key_or_id: t.String(),
  }),
  ShowCustomObjectFieldQuery: t.Object({ include_standard_fields: t.Optional(t.Boolean()) }),
  DeleteCustomObjectFieldParams: t.Object({
    custom_object_key: t.String(),
    custom_object_field_key_or_id: t.String(),
  }),
  UpdateCustomObjectFieldParams: t.Object({
    custom_object_key: t.String(),
    custom_object_field_key_or_id: t.String(),
  }),
  ReorderCustomObjectFieldsParams: t.Object({ custom_object_key: t.String() }),
  ReorderCustomObjectFieldsResponse200: t.String({ example: '', description: 'Empty response' }),
  CustomObjectRecordBulkJobsParams: t.Object({ custom_object_key: t.String() }),
  CustomObjectRecordBulkJobsResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CustomObjectFieldsLimitParams: t.Object({ custom_object_key: t.String() }),
  ListPermissionPoliciesParams: t.Object({ custom_object_key: t.String() }),
  ShowPermissionPolicyParams: t.Object({ custom_object_key: t.String(), id: t.String() }),
  UpdatePermissionPolicyParams: t.Object({ custom_object_key: t.String(), id: t.String() }),
  ListCustomObjectRecordsParams: t.Object({ custom_object_key: t.String() }),
  ListCustomObjectRecordsQuery: t.Object({
    'filter[ids]': t.Optional(t.String()),
    'filter[external_ids]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  CreateCustomObjectRecordParams: t.Object({ custom_object_key: t.String() }),
  DeleteCustomObjectRecordByExternalIdOrNameParams: t.Object({ custom_object_key: t.String() }),
  DeleteCustomObjectRecordByExternalIdOrNameQuery: t.Object({
    external_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    unique_field_value: t.Optional(
      t.Record(t.String(), t.String(), { example: { vin: '1HGCM82633A004352' } }),
    ),
  }),
  UpsertCustomObjectRecordByExternalIdOrNameParams: t.Object({ custom_object_key: t.String() }),
  UpsertCustomObjectRecordByExternalIdOrNameQuery: t.Object({
    external_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    unique_field_value: t.Optional(
      t.Record(t.String(), t.String(), { example: { vin: '1HGCM82633A004352' } }),
    ),
  }),
  ShowCustomObjectRecordParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
  }),
  DeleteCustomObjectRecordParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
  }),
  UpdateCustomObjectRecordParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
  }),
  ListCustomObjectRecordAttachmentsParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
  }),
  ListCustomObjectRecordAttachmentsResponse400: t.Object({ error: t.Optional(t.String()) }),
  CreateCustomObjectRecordAttachmentParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
  }),
  CreateCustomObjectRecordAttachmentBody: t.Form({
    uploaded_data: t.File({ description: 'The file to upload as an attachment' }),
  }),
  CreateCustomObjectRecordAttachmentResponse400: t.Object({ error: t.Optional(t.String()) }),
  UpdateCustomObjectRecordAttachmentParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
    id: t.String(),
  }),
  UpdateCustomObjectRecordAttachmentResponse400: t.Object({ error: t.Optional(t.String()) }),
  DeleteCustomObjectRecordAttachmentParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
    id: t.String(),
  }),
  DeleteCustomObjectRecordAttachmentResponse400: t.Object({ error: t.Optional(t.String()) }),
  DownloadCustomObjectRecordAttachmentParams: t.Object({
    custom_object_key: t.String(),
    custom_object_record_id: t.String(),
    id: t.String(),
  }),
  DownloadCustomObjectRecordAttachmentQuery: t.Object({
    inline: t.Optional(t.Boolean({ default: false })),
  }),
  DownloadCustomObjectRecordAttachmentResponse400: t.Object({ error: t.Optional(t.String()) }),
  AutocompleteCustomObjectRecordSearchParams: t.Object({ custom_object_key: t.String() }),
  AutocompleteCustomObjectRecordSearchQuery: t.Object({
    name: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    field_id: t.Optional(t.String()),
    source: t.Optional(t.String()),
    'filter[dynamic_values]': t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
        example: { ticket_brand_id: 456, ticket_fields_123: 123 },
      }),
    ),
    requester_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    assignee_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  CountCustomObjectRecordsParams: t.Object({ custom_object_key: t.String() }),
  CountCustomObjectRecordsResponse200: t.Object({
    count: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          refreshed_at: t.ReadonlyOptional(
            t.Date({ description: 'The time the last count was performed', readOnly: true }),
          ),
          value: t.ReadonlyOptional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of records at the time of the latest count operation',
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
  }),
  SearchCustomObjectRecordsParams: t.Object({ custom_object_key: t.String() }),
  SearchCustomObjectRecordsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  FilteredSearchCustomObjectRecordsParams: t.Object({ custom_object_key: t.String() }),
  FilteredSearchCustomObjectRecordsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  FilteredSearchCustomObjectRecordsBody: t.Union([
    CustomObjectRecordsFilteredSearchRequestBasicSchema,
    CustomObjectRecordsFilteredSearchRequestComplexSchema,
  ]),
  ShowCustomObjectRecordByUniqueIdentifierParams: t.Object({ custom_object_key: t.String() }),
  ShowCustomObjectRecordByUniqueIdentifierQuery: t.Object({
    external_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    unique_field_value: t.Optional(
      t.Record(t.String(), t.String(), { example: { vin: '1HGCM82633A004352' } }),
    ),
  }),
  UpdateCustomObjectRecordByUniqueIdentifierViaPutParams: t.Object({
    custom_object_key: t.String(),
  }),
  UpdateCustomObjectRecordByUniqueIdentifierViaPutQuery: t.Object({
    external_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    unique_field_value: t.Optional(
      t.Record(t.String(), t.String(), { example: { vin: '1HGCM82633A004352' } }),
    ),
  }),
  UpdateCustomObjectRecordByUniqueIdentifierParams: t.Object({ custom_object_key: t.String() }),
  UpdateCustomObjectRecordByUniqueIdentifierQuery: t.Object({
    external_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    unique_field_value: t.Optional(
      t.Record(t.String(), t.String(), { example: { vin: '1HGCM82633A004352' } }),
    ),
  }),
  ListObjectTriggersParams: t.Object({ custom_object_key: t.String() }),
  ListObjectTriggersQuery: t.Object({
    active: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  CreateObjectTriggerParams: t.Object({ custom_object_key: t.String() }),
  GetObjectTriggerParams: t.Object({
    custom_object_key: t.String(),
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateObjectTriggerParams: t.Object({
    custom_object_key: t.String(),
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteObjectTriggerParams: t.Object({
    custom_object_key: t.String(),
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListActiveObjectTriggersParams: t.Object({ custom_object_key: t.String() }),
  ListActiveObjectTriggersQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  ListObjectTriggersDefinitionsParams: t.Object({ custom_object_key: t.String() }),
  DeleteManyObjectTriggersParams: t.Object({ custom_object_key: t.String() }),
  DeleteManyObjectTriggersQuery: t.Object({ ids: t.String() }),
  SearchObjectTriggersParams: t.Object({ custom_object_key: t.String() }),
  SearchObjectTriggersQuery: t.Object({
    query: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    sort: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  UpdateManyObjectTriggersParams: t.Object({ custom_object_key: t.String() }),
  ShowCustomRoleByIdParams: t.Object({
    custom_role_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateCustomRoleByIdParams: t.Object({
    custom_role_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteCustomRoleByIdParams: t.Object({
    custom_role_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCustomStatusesQuery: t.Object({
    status_categories: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    default: t.Optional(t.Boolean()),
  }),
  ShowCustomStatusParams: t.Object({
    custom_status_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateCustomStatusParams: t.Object({
    custom_status_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteCustomStatusParams: t.Object({
    custom_status_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTicketFormStatusesForCustomStatusParams: t.Object({
    custom_status_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTicketFormStatusesForCustomStatusBody: t.Object({
    ticket_form_status: t.Optional(
      t.Array(
        t.Object({
          ticket_form_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'The id of the ticket form',
            }),
          ),
        }),
      ),
    ),
  }),
  ShowManyCustomStatusesQuery: t.Object({ ids: t.Optional(t.String()) }),
  ListDeletedTicketsQuery: t.Object({
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'id',
          'subject',
          'deleted_at',
          'created_at',
          'updated_at',
          'status',
          'requester',
          'requester.name',
          'group',
          'assignee',
          'assignee.name',
        ],
        { default: undefined },
      ),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    support_type_scope: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  DeleteTicketPermanentlyParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RestoreDeletedTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RestoreDeletedTicketResponse200: t.String({ example: '', description: 'Empty response' }),
  BulkPermanentlyDeleteTicketsQuery: t.Object({ ids: t.String() }),
  BulkRestoreDeletedTicketsQuery: t.Object({ ids: t.String() }),
  BulkRestoreDeletedTicketsResponse200: t.String({ example: '', description: 'Empty response' }),
  ListDeletedUsersQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], { default: undefined })),
  }),
  ShowDeletedUserParams: t.Object({
    deleted_user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  PermanentlyDeleteUserParams: t.Object({
    deleted_user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListDeletionSchedulesResponse200: t.Object({
    deletion_schedules: t.Optional(t.Array(DeletionScheduleSchema)),
  }),
  CreateDeletionScheduleBody: t.Object({ deletion_schedule: t.Optional(DeletionScheduleSchema) }),
  CreateDeletionScheduleResponse201: t.Object({
    deletion_schedule: t.Optional(DeletionScheduleSchema),
  }),
  GetDeletionScheduleParams: t.Object({
    deletion_schedule_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetDeletionScheduleResponse200: t.Object({
    deletion_schedule: t.Optional(DeletionScheduleSchema),
  }),
  UpdateDeletionScheduleParams: t.Object({
    deletion_schedule_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateDeletionScheduleBody: t.Object({ deletion_schedule: t.Optional(DeletionScheduleSchema) }),
  UpdateDeletionScheduleResponse200: t.Object({
    deletion_schedule: t.Optional(DeletionScheduleSchema),
  }),
  DeleteDeletionScheduleParams: t.Object({
    deletion_schedule_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListDynamicContentsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowDynamicContentItemParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateDynamicContentItemParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteDynamicContentItemParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DynamicContentListVariantsParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DynamicContentListVariantsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  CreateDynamicContentVariantParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowDynamicContentVariantParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    dynamic_content_variant_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateDynamicContentVariantParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    dynamic_content_variant_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteDynamicContentVariantParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    dynamic_content_variant_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateManyDynamicContentVariantsParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateManyDynamicContentVariantsParams: t.Object({
    dynamic_content_item_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowManyDynamicContentsQuery: t.Object({ identifiers: t.Optional(t.String()) }),
  ListEmailNotificationsQuery: t.Object({
    filter: t.ObjectString({
      comment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      notification_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      ticket_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowEmailNotificationParams: t.Object({
    notification_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowManyEmailNotificationsQuery: t.Object({
    ids: t.Optional(t.String()),
    comment_ids: t.Optional(t.String()),
    ticket_ids: t.Optional(t.String()),
  }),
  ListEndUserIdentitiesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListEndUserIdentitiesQuery: t.Object({
    'type[]': t.Optional(t.Array(t.UnionEnum(['email', 'phone_number'], { default: undefined }))),
  }),
  CreateEndUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateEndUserIdentityQuery: t.Object({
    'type[]': t.Optional(t.Array(t.UnionEnum(['email', 'phone_number'], { default: undefined }))),
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ShowEndUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteEndUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeEndUserIdentityPrimaryParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RequestEndUserVerificationParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RequestEndUserVerificationResponse200: t.String({ example: '', description: 'Empty response' }),
  ListGroupMembershipsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ShowGroupMembershipByIdParams: t.Object({
    group_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteGroupMembershipParams: t.Object({
    group_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupMembershipBulkDeleteQuery: t.Object({ ids: t.Optional(t.String()) }),
  ListGroupSLAPoliciesResponse401: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ListGroupSLAPoliciesResponse403: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ShowGroupSLAPolicyParams: t.Object({ group_sla_policy_id: t.String() }),
  ShowGroupSLAPolicyResponse401: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ShowGroupSLAPolicyResponse403: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ShowGroupSLAPolicyResponse404: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  UpdateGroupSLAPolicyParams: t.Object({ group_sla_policy_id: t.String() }),
  DeleteGroupSLAPolicyParams: t.Object({ group_sla_policy_id: t.String() }),
  ReorderGroupSLAPoliciesResponse401: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ReorderGroupSLAPoliciesResponse403: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  ReorderGroupSLAPoliciesResponse422: t.Object({ error: t.Optional(t.String()) }),
  ListGroupsQuery: t.Object({
    exclude_deleted: t.Optional(t.Boolean()),
    include: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  ShowGroupByIdParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowGroupByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  UpdateGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGroupMembershipsByGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAssignableGroupMembershipsByGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGroupUsersParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGroupUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    external_id: t.Optional(t.String()),
  }),
  CountGroupUsersParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountGroupUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  AutocompleteGroupsQuery: t.Object({ name: t.String() }),
  ListAvailableAgentsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  ListAvailableAgentsResponse403: t.Object({
    description: t.Optional(t.String({ example: 'Not authorized!' })),
    error: t.Optional(t.String({ example: 'Forbidden' })),
  }),
  TicketImportQuery: t.Object({ archive_immediately: t.Optional(t.Boolean()) }),
  TicketBulkImportQuery: t.Object({ archive_immediately: t.Optional(t.Boolean()) }),
  IncrementalSampleExportParams: t.Object({ incremental_resource: t.String() }),
  IncrementalSampleExportQuery: t.Object({ start_time: t.Integer({ maximum: 9007199254740991 }) }),
  IncrementalCustomObjectRecordExportCursorParams: t.Object({ custom_object_key: t.String() }),
  IncrementalCustomObjectRecordExportCursorQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    'filter[exclude_deleted]': t.Optional(t.Boolean({ default: false })),
  }),
  IncrementalCustomObjectRecordExportCursorResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String()),
          status: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  IncrementalCustomObjectRecordExportCursorResponse401: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String()),
          status: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  IncrementalCustomObjectRecordExportCursorResponse403: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String()),
          status: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  IncrementalCustomObjectRecordExportCursorResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String()),
          status: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  IncrementalCustomObjectRecordExportCursorResponse429: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String()),
          status: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  IncrementalOrganizationExportQuery: t.Object({
    start_time: t.Integer({ maximum: 9007199254740991 }),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  IncrementalTicketEventsQuery: t.Object({
    start_time: t.Integer({ maximum: 9007199254740991 }),
    support_type_scope: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ListTicketMetricEventsQuery: t.Object({
    start_time: t.Integer({ maximum: 9007199254740991 }),
    include_changes: t.Optional(t.Boolean()),
    exclude_deleted: t.Optional(t.Boolean()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
  }),
  ListTicketMetricEventsResponse403: t.Object({
    error: t.Optional(
      t.Object({ code: t.Optional(t.String()), message: t.String(), title: t.String() }),
    ),
  }),
  IncrementalTicketExportTimeQuery: t.Object({
    start_time: t.Integer({ maximum: 9007199254740991 }),
    support_type_scope: t.Optional(t.String()),
  }),
  IncrementalTicketExportCursorQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    support_type_scope: t.Optional(t.String()),
  }),
  IncrementalUserExportTimeQuery: t.Object({
    start_time: t.Integer({ maximum: 9007199254740991 }),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  IncrementalUserExportCursorQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ShowItamAssetTypeParams: t.Object({ asset_type_id: t.String() }),
  DeleteItamAssetTypeParams: t.Object({ asset_type_id: t.String() }),
  UpdateItamAssetTypeParams: t.Object({ asset_type_id: t.String() }),
  ListItamAssetTypeFieldsParams: t.Object({ asset_type_id: t.String() }),
  ShowItamAssetTypeFieldParams: t.Object({
    asset_type_id: t.String(),
    asset_type_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListItamAssetsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    'filter[ids]': t.Optional(t.String()),
    'filter[external_ids]': t.Optional(t.String()),
  }),
  ListItamAssetsResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ShowItamAssetParams: t.Object({ asset_id: t.String() }),
  DeleteItamAssetParams: t.Object({ asset_id: t.String() }),
  UpdateItamAssetParams: t.Object({ asset_id: t.String() }),
  SearchItamAssetsQuery: t.Object({
    query: t.String(),
    sort: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  FilteredSearchItamAssetsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  FilteredSearchItamAssetsBody: t.Union([
    ItamAssetFilteredSearchRequestBasicSchema,
    ItamAssetFilteredSearchRequestComplexSchema,
  ]),
  ListItamFieldsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
  }),
  ShowItamFieldParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  DeleteItamFieldParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteItamFieldResponse422: t.Object({ error: t.Optional(t.String()) }),
  UpdateItamFieldParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateItamFieldResponse422: t.Object({ error: t.Optional(t.String()) }),
  ListItamLocationsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
  }),
  ListItamLocationsResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ShowItamLocationParams: t.Object({ location_id: t.String() }),
  DeleteItamLocationParams: t.Object({ location_id: t.String() }),
  UpdateItamLocationParams: t.Object({ location_id: t.String() }),
  CreateItamStatusResponse422: t.Union([
    ItamRecordInvalidErrorSchema,
    t.Object({
      error: t.Object({
        message: t.String({ description: 'The human-readable error message.' }),
        title: t.String({ description: 'The error title.' }),
      }),
    }),
  ]),
  ShowItamStatusParams: t.Object({ status_id: t.String() }),
  DeleteItamStatusParams: t.Object({ status_id: t.String() }),
  UpdateItamStatusParams: t.Object({ status_id: t.String() }),
  ListJobStatusesQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
  }),
  ShowJobStatusParams: t.Object({ job_status_id: t.String() }),
  ShowJobStatusResponse200: t.Union([
    JobStatusResponseSchema,
    UserMigrationJobStatusResponseSchema,
  ]),
  ShowManyJobStatusesQuery: t.Object({ ids: t.String() }),
  ShowLocaleByIdParams: t.Object({ locale_id: t.String() }),
  ListMacrosQuery: t.Object({
    include: t.Optional(t.String()),
    access: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    only_viewable: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  CreateMacroBody: t.Object({ macro: t.Optional(MacroInputSchema) }),
  CreateMacroResponse200: t.Object({ macro: t.Optional(MacroObjectSchema) }),
  CreateMacroResponse201: t.Object({ macro: t.Optional(MacroObjectSchema) }),
  ShowMacroParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateMacroParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateMacroBody: t.Object({ macro: t.Optional(MacroInputSchema) }),
  UpdateMacroResponse200: t.Object({ macro: t.Optional(MacroObjectSchema) }),
  DeleteMacroParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowChangesToTicketParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowChangesToTicketQuery: t.Object({ normalize_comment: t.Optional(t.Boolean()) }),
  ListMacroAttachmentsParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateAssociatedMacroAttachmentParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListMacrosActionsResponse200: t.Object({ actions: t.Optional(t.Array(t.Object({}))) }),
  ListActiveMacrosQuery: t.Object({
    include: t.Optional(t.String()),
    access: t.Optional(t.String()),
    category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowMacroAttachmentParams: t.Object({
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DownloadMacroAttachmentParams: t.Object({
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListMacroActionDefinitionsResponse200: t.Object({
    definitions: t.Optional(t.Object({ actions: t.Optional(t.Array(t.Object({}))) })),
  }),
  DeleteManyMacrosQuery: t.Object({
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ListMacroGroupsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  ShowDerivedMacroQuery: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SearchMacroQuery: t.Object({
    include: t.Optional(t.String()),
    access: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    only_viewable: t.Optional(t.Boolean()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    query: t.String(),
  }),
  ListOAuthClientsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ShowClientParams: t.Object({
    oauth_client_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateClientParams: t.Object({
    oauth_client_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteClientParams: t.Object({
    oauth_client_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ClientGenerateSecretParams: t.Object({
    oauth_client_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGlobalOAuthClientsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ShowGlobalClientParams: t.Object({
    global_client_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GlobalOAuthClientsTokenSummaryQuery: t.Object({
    global_client_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_expired: t.Optional(t.Boolean()),
  }),
  ListOAuthTokensQuery: t.Object({
    client_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    global_client_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    all: t.Optional(t.Boolean()),
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ShowTokenParams: t.Object({
    oauth_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RevokeOAuthTokenParams: t.Object({
    oauth_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationFieldsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    resolve_dc: t.Optional(t.Boolean()),
  }),
  ShowOrganizationFieldParams: t.Object({
    organization_field_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.String(),
    ]),
  }),
  UpdateOrganizationFieldParams: t.Object({
    organization_field_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.String(),
    ]),
  }),
  DeleteOrganizationFieldParams: t.Object({
    organization_field_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.String(),
    ]),
  }),
  ReorderOrganizationFieldResponse200: t.String({ example: '', description: 'Empty response' }),
  ListOrganizationMembershipsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ShowOrganizationMembershipByIdParams: t.Object({
    organization_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteOrganizationMembershipParams: t.Object({
    organization_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteManyOrganizationMembershipsQuery: t.Object({
    ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  }),
  ShowOrganizationMergeParams: t.Object({ organization_merge_id: t.String() }),
  ShowOrganizationSubscriptionParams: t.Object({
    organization_subscription_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteOrganizationSubscriptionParams: t.Object({
    organization_subscription_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  ShowOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowOrganizationQuery: t.Object({
    include: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  UpdateOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateOrganizationMergeParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationMergesParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationMembershipsByOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  OrganizationRelatedParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationRequestsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  ListOrganizationSubscriptionsByOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationTagsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  AddOrganizationTagsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetOrganizationTagsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RemoveOrganizationTagsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationTicketsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountOrganizationTicketsParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountOrganizationTicketsResponse200: t.Object({
    count: t.Optional(
      t.Object({
        refreshed_at: t.Optional(t.Date()),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  ListOrganizationUsersParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOrganizationUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    external_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['id', 'name', 'created_at', 'updated_at'], { default: undefined }),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  CountOrganizationUsersParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountOrganizationUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  AutocompleteOrganizationsQuery: t.Object({
    name: t.String(),
    field_id: t.Optional(t.String()),
    source: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  CountOrganizationsQuery: t.Object({
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  DeleteManyOrganizationsQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
  }),
  SearchOrganizationsQuery: t.Object({
    external_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
  }),
  ShowManyOrganizationsQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
  }),
  UpdateManyOrganizationsQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
  }),
  UpdateManyOrganizationsBody: t.Union([
    OrganizationBulkUpdateRequestSchema,
    OrganizationBatchUpdateRequestSchema,
  ]),
  ListTicketProblemsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  AutocompleteProblemsQuery: t.Object({ text: t.Optional(t.String()) }),
  AutocompleteProblemsBody: t.Object({
    text: t.Optional(t.String({ description: 'The text to search for' })),
  }),
  PushNotificationDevicesResponse200: t.String({ example: '', description: 'empty' }),
  ShowQueueByIdParams: t.Object({ queue_id: t.String() }),
  UpdateQueueParams: t.Object({ queue_id: t.String() }),
  DeleteQueueParams: t.Object({ queue_id: t.String() }),
  ListSupportAddressesQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ShowSupportAddressParams: t.Object({
    support_address_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateSupportAddressParams: t.Object({
    support_address_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteRecipientAddressParams: t.Object({
    support_address_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  VerifySupportAddressForwardingParams: t.Object({
    support_address_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  VerifySupportAddressForwardingResponse200: t.String({
    example: '',
    description: 'Empty response',
  }),
  GetRelationshipFilterDefinitionsParams: t.Object({ target_type: t.String() }),
  GetRelationshipFilterDefinitionsQuery: t.Object({ source_type: t.Optional(t.String()) }),
  ListRemoteAuthenticationsQuery: t.Object({
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ListRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    status: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  ShowRequestParams: t.Object({
    request_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateRequestParams: t.Object({
    request_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCommentsParams: t.Object({
    request_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCommentsQuery: t.Object({ since: t.Optional(t.String()), role: t.Optional(t.String()) }),
  ShowCommentParams: t.Object({
    request_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCCDRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  ListOpenRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  SearchRequestsQuery: t.Object({ query: t.Optional(t.String()) }),
  ListSolvedRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  ListResourceCollectionsQuery: t.Object({
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  RetrieveResourceCollectionParams: t.Object({
    resource_collection_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateResourceCollectionParams: t.Object({
    resource_collection_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteResourceCollectionParams: t.Object({
    resource_collection_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAgentAttributeValuesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetAgentAttributeValuesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetAgentAttributeValuesBody: t.Object({
    attribute_value_ids: t.Array(t.String(), {
      description: 'The IDs of the attribute values to set for the agent',
    }),
  }),
  ListManyAgentsAttributeValuesQuery: t.Object({
    'filter[agent_ids]': t.String(),
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  ListAccountAttributesQuery: t.Object({ include: t.Optional(t.String()) }),
  ShowAttributeParams: t.Object({ attribute_id: t.String() }),
  UpdateAttributeParams: t.Object({ attribute_id: t.String() }),
  DeleteAttributeParams: t.Object({ attribute_id: t.String() }),
  ListAttributeValuesParams: t.Object({ attribute_id: t.String() }),
  CreateAttributeValueParams: t.Object({ attribute_id: t.String() }),
  ShowAttributeValueParams: t.Object({ attribute_id: t.String(), attribute_value_id: t.String() }),
  UpdateAttributeValuePutParams: t.Object({
    attribute_id: t.String(),
    attribute_value_id: t.String(),
  }),
  DeleteAttributeValueParams: t.Object({
    attribute_id: t.String(),
    attribute_value_id: t.String(),
  }),
  UpdateAttributeValueParams: t.Object({
    attribute_id: t.String(),
    attribute_value_id: t.String(),
  }),
  ListTicketsFullfilledByUserQuery: t.Object({
    ticket_ids: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketAttributeValuesParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetTicketAttributeValuesParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetTicketAttributeValuesResponse400: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  SetTicketAttributeValuesResponse403: t.Object({
    error: t.Optional(t.Object({ message: t.Optional(t.String()), title: t.Optional(t.String()) })),
  }),
  SetTicketAttributeValuesResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  SetTicketAttributeValuesResponse422: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ListSatisfactionRatingsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowSatisfactionRatingParams: t.Object({
    satisfaction_rating_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowSatisfactionRatingsParams: t.Object({
    satisfaction_reason_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateSavedSearchParams: t.Object({ id: t.String() }),
  DeleteSavedSearchParams: t.Object({ id: t.String() }),
  ListSearchResultsQuery: t.Object({
    query: t.String(),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
    include: t.Optional(t.String()),
  }),
  CountSearchResultsQuery: t.Object({
    query: t.String(),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
  }),
  ExportSearchResultsQuery: t.Object({
    query: t.String(),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'page[after]': t.Optional(t.String()),
    'filter[type]': t.String(),
    include: t.Optional(t.String()),
  }),
  ShowSecuritySettingsQuery: t.Object({
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ListSessionsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ShowSharingAgreementParams: t.Object({
    sharing_agreement_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateSharingAgreementParams: t.Object({
    sharing_agreement_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteSharingAgreementParams: t.Object({
    sharing_agreement_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListSkipsQuery: t.Object({
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  RecordNewSkipQuery: t.Object({
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  ShowSLAPolicyParams: t.Object({
    sla_policy_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateSLAPolicyParams: t.Object({
    sla_policy_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteSLAPolicyParams: t.Object({
    sla_policy_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ReorderSLAPoliciesResponse200: t.String({ example: '', description: 'Empty response' }),
  ListSuspendedTicketsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  ShowSuspendedTicketsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteSuspendedTicketParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RecoverSuspendedTicketParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  BulkRecoverSuspendedTicketsQuery: t.Object({ ids: t.String({ example: '1,2,3' }) }),
  BulkRecoverSuspendedTicketsBody: t.Object({
    author: t.Optional(
      t.Object({
        email: t.Optional(
          t.String({ format: 'email', description: 'Email address to identify the author' }),
        ),
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'User ID to set as the author of recovered tickets',
          }),
        ),
      }),
    ),
  }),
  BulkRecoverSuspendedTicketsResponse422: t.Object({ error: t.Optional(t.String()) }),
  DeleteSuspendedTicketsQuery: t.Object({ ids: t.String() }),
  RecoverSuspendedTicketsQuery: t.Object({ ids: t.String() }),
  ListTagsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  ShowTargetFailureParams: t.Object({
    target_failure_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTargetParams: t.Object({
    target_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateTargetParams: t.Object({
    target_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTargetParams: t.Object({
    target_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTaskListTemplateParams: t.Object({ task_list_template_id: t.String() }),
  UpdateTaskListTemplateParams: t.Object({ task_list_template_id: t.String() }),
  DeleteTaskListTemplateParams: t.Object({ task_list_template_id: t.String() }),
  GetTasksByTaskListTemplateIdParams: t.Object({ task_list_template_id: t.String() }),
  ShowTaskListInstanceParams: t.Object({ task_list_id: t.String() }),
  UpdateCustomTaskListParams: t.Object({ task_list_id: t.String() }),
  DeleteTaskListParams: t.Object({ task_list_id: t.String() }),
  ListTaskItemsParams: t.Object({ task_list_id: t.String() }),
  CreateCustomTaskItemParams: t.Object({ task_list_id: t.String() }),
  ShowTaskItemParams: t.Object({ task_list_id: t.String(), task_item_id: t.String() }),
  UpdateTaskItemParams: t.Object({ task_list_id: t.String(), task_item_id: t.String() }),
  DeleteCustomTaskItemParams: t.Object({ task_list_id: t.String(), task_item_id: t.String() }),
  ListTicketAuditsQuery: t.Object({
    'page[before]': t.Optional(t.String()),
    'page[after]': t.Optional(t.String()),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListTicketContentPinsQuery: t.Object({ ticket_id: t.Optional(t.String()) }),
  ListTicketContentPinsResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of content pins for the ticket.',
      }),
    ),
    ticket_content_pins: t.Optional(t.Array(TicketContentPinSchema)),
  }),
  CreateTicketContentPinBody: t.Object({
    ticket_content_pin: t.Optional(
      t.Object({
        content_id: t.String({ description: 'The id of the content to pin' }),
        content_type: t.String({ description: 'The type of content being pinned.' }),
        locale: t.Optional(
          t.String({
            description: 'The locale for the content pin. This is required only for articles.',
          }),
        ),
        ticket_id: t.String({
          description: 'The id of the ticket to which the content pin will be added',
        }),
      }),
    ),
  }),
  CreateTicketContentPinResponse201: t.Object({
    ticket_content_pin: t.Optional(TicketContentPinSchema),
  }),
  CreateTicketContentPinResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ description: 'Detailed message explaining the error.' })),
        title: t.Optional(
          t.String({ description: 'Error title indicating the nature of the bad request.' }),
        ),
      }),
    ),
  }),
  CreateTicketContentPinResponse409: t.Object({
    description: t.Optional(t.String({ description: 'Detailed description of the conflict.' })),
    error: t.Optional(t.String({ description: 'Error message indicating a conflict.' })),
  }),
  CreateTicketContentPinResponse422: t.Object({
    description: t.Optional(t.String({ description: 'Detailed description of the error.' })),
    error: t.Optional(
      t.String({ description: 'Error message indicating why the request failed.' }),
    ),
  }),
  DeleteTicketContentPinParams: t.Object({ content_pin_id: t.String() }),
  DeleteTicketContentPinResponse200: t.Object({
    ticket_content_pin: t.Optional(TicketContentPinSchema),
  }),
  DeleteTicketContentPinResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ListTicketFieldsQuery: t.Object({
    locale: t.Optional(t.String()),
    creator: t.Optional(t.Boolean()),
    active_forms_count: t.Optional(t.Boolean()),
    only_system_fields: t.Optional(t.Boolean()),
    include_anonymous_availability: t.Optional(t.Boolean()),
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  ShowTicketfieldParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTicketfieldQuery: t.Object({ creator: t.Optional(t.Boolean()) }),
  UpdateTicketFieldParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateTicketFieldQuery: t.Object({ creator: t.Optional(t.Boolean()) }),
  DeleteTicketFieldParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketFieldQuery: t.Object({ creator: t.Optional(t.Boolean()) }),
  ListTicketFieldOptionsParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateOrUpdateTicketFieldOptionParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateOrUpdateTicketFieldOptionBody: t.Object({
    custom_field_option: t.Object({
      id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
          }),
          t.Null(),
        ]),
      ),
      name: t.String({ description: 'The display name of the option' }),
      position: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The position of the option in the list. Defaults to the last position when omitted on create',
        }),
      ),
      value: t.Optional(
        t.String({
          description:
            'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
        }),
      ),
    }),
  }),
  ShowTicketFieldOptionParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_field_option_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketFieldOptionParams: t.Object({
    ticket_field_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_field_option_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ReorderTicketFieldsBody: t.Object({
    ticket_field_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
    }),
  }),
  ReorderTicketFieldsResponse200: t.String({ example: '', description: 'Empty response' }),
  ShowManyTicketFieldsQuery: t.Object({
    ids: t.Optional(t.String()),
    keys: t.Optional(t.String()),
    creator: t.Optional(t.Boolean()),
    exclude_sub_selection_options: t.Optional(t.Boolean()),
  }),
  ListTicketFormStatusesQuery: t.Object({
    ticket_form_id: t.Optional(t.String()),
    filter: t.Optional(
      t.ObjectString({
        custom_status_id: t.Optional(
          t.String({ description: 'Filter by custom status ID (comma-separated)' }),
        ),
        id: t.Optional(t.String({ description: 'Filter by status ID (comma-separated)' })),
      }),
    ),
  }),
  ShowManyTicketFormStatusesQuery: t.Object({ ids: t.String() }),
  ListTicketFormsQuery: t.Object({
    active: t.Optional(t.Boolean()),
    end_user_visible: t.Optional(t.Boolean()),
    fallback_to_default: t.Optional(t.Boolean()),
    form_type: t.Optional(
      t.UnionEnum(['standard', 'service_catalog', 'all'], { default: undefined }),
    ),
    associated_to_brand: t.Optional(t.Boolean()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
    locale: t.Optional(t.String()),
  }),
  ShowTicketFormParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateTicketFormParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketFormParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CloneTicketFormParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TicketFormTicketFormStatusesParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateTicketFormStatusesParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTicketFormStatusesParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketFormStatusesParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketFormStatusesBody: t.Object({
    id: t.Optional(t.Array(t.String(), { description: 'List of ids to delete' })),
  }),
  UpdateTicketFormStatusByIdParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_form_status_id: t.String(),
  }),
  UpdateTicketFormStatusByIdBody: t.Object({
    ticket_form_status: t.Object({
      _destroy: t.Optional(t.String({ description: 'Set to `"1"` to delete the association.' })),
      custom_status_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  }),
  DeleteTicketFormStatusByIdParams: t.Object({
    ticket_form_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_form_status_id: t.String(),
  }),
  ShowManyTicketFormsQuery: t.Object({
    ids: t.String(),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
    active: t.Optional(t.Boolean()),
    end_user_visible: t.Optional(t.Boolean()),
    fallback_to_default: t.Optional(t.Boolean()),
    associated_to_brand: t.Optional(t.Boolean()),
  }),
  ListTicketMetricsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ShowTicketMetricsParams: t.Object({ ticket_metric_id: t.String() }),
  ListTicketsQuery: t.Object({
    external_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'id',
          'subject',
          'deleted_at',
          'created_at',
          'updated_at',
          'status',
          'requester',
          'requester.name',
          'group',
          'assignee',
          'assignee.name',
        ],
        { default: undefined },
      ),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    support_type_scope: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  CreateTicketQuery: t.Object({ include: t.Optional(t.String()) }),
  ShowTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTicketQuery: t.Object({
    include: t.Optional(t.String()),
    reduced_payload_size: t.Optional(t.Boolean()),
    remove_duplicate_fields: t.Optional(t.Boolean()),
  }),
  UpdateTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAuditsForTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAuditsForTicketQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    sort: t.Optional(t.String()),
    include: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
    filter_events: t.Optional(t.Array(t.String())),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  ShowTicketAuditParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_audit_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeTicketCommentPrivateFromAuditsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_audit_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeTicketCommentPrivateFromAuditsResponse200: t.String({
    example: '',
    description: 'Empty response',
  }),
  CountAuditsForTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketCollaboratorsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketCommentsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketCommentsQuery: t.Object({
    include_inline_images: t.Optional(t.Boolean()),
    include: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['created_at', '-created_at'], { default: undefined })),
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
  }),
  RedactCommentAttachmentParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    attachment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeTicketCommentPrivateParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeTicketCommentPrivateResponse200: t.String({ example: '', description: 'Empty response' }),
  RedactStringInCommentParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RedactStringInCommentBody: t.Object({
    text: t.String({ description: 'The word or string to permanently redact from the comment' }),
  }),
  CountTicketCommentsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListConversationLogForTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListConversationLogForTicketQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
  }),
  ListTicketEmailCCsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketFollowersParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketGroupSlaPolicyMetricsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketGroupSlaPolicyMetricsResponse200: t.Object({
    policy_metrics: t.Optional(
      t.Array(
        t.Object({
          breach_at: t.Optional(t.Union([t.Date(), t.Null()])),
          days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          hours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          metric: t.Optional(t.String()),
          minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          stage: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  ListTicketIncidentsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTicketAfterChangesParams: t.Object({
    macro_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowTicketAfterChangesQuery: t.Object({ normalize_comment: t.Optional(t.Boolean()) }),
  MarkTicketAsSpamAndSuspendRequesterParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MarkTicketAsSpamAndSuspendRequesterResponse200: t.String({ example: '' }),
  MergeTicketsIntoTargetTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketMetricEventsByTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketMetricEventsByTicketResponse200: t.Record(
    t.String(),
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        instance_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        metric: t.Optional(t.String()),
        ticket_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        time: t.Optional(t.Date()),
        type: t.Optional(t.String()),
      }),
    ),
  ),
  ShowTicketMetricsByTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListParentTicketReferencesParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TicketRelatedInformationParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTicketSatisfactionRatingParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketSkipsByTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketSkipsByTicketQuery: t.Object({
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  ListTicketSlaPolicyMetricsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketSlaPolicyMetricsResponse200: t.Object({
    policy_metrics: t.Optional(
      t.Array(
        t.Object({
          breach_at: t.Optional(t.Union([t.Date(), t.Null()])),
          days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          hours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          metric: t.Optional(t.String()),
          minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          stage: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  ListResourceTagsParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  PutTagsTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetTagsTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTagsTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTagsTicketQuery: t.Object({ tags: t.Optional(t.String()) }),
  CreateSubticketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    task_item_id: t.String(),
  }),
  ListLinkedTicketsForTaskItemParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    task_item_id: t.String(),
  }),
  LinkExistingTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    task_item_id: t.String(),
  }),
  UnlinkTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    task_item_id: t.String(),
    task_object_link_id: t.String(),
  }),
  ShowTaskListsForTicketParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateTaskListParams: t.Object({
    ticket_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  AutocompleteTicketsQuery: t.Object({
    name: t.Optional(t.String()),
    support_type_scope: t.Optional(t.String()),
    field_id: t.Optional(t.String()),
    source: t.Optional(t.String()),
  }),
  CountTicketsResponse200: t.Object({
    count: t.Optional(
      t.Object({
        refreshed_at: t.Optional(t.Date()),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  BulkDeleteTicketsQuery: t.Object({ ids: t.String() }),
  MarkManyTicketsAsSpamQuery: t.Object({ ids: t.String() }),
  ShowTicketByMessagingConversationIdParams: t.Object({
    conversation_id: t.String({ example: 'f82db38d3dbf67fe2d1e1233' }),
  }),
  TicketsShowManyQuery: t.Object({ ids: t.String(), include: t.Optional(t.String()) }),
  TicketsUpdateManyQuery: t.Object({ ids: t.Optional(t.String()) }),
  ListTriggerCategoriesQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(t.String()),
        before: t.Optional(t.String()),
        size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(
        [
          'position',
          '-position',
          'name',
          '-name',
          'created_at',
          '-created_at',
          'updated_at',
          '-updated_at',
        ],
        { default: undefined },
      ),
    ),
    include: t.Optional(t.Literal('rule_counts')),
  }),
  ListTriggerCategoriesResponse200: t.Intersect([
    TriggerCategoriesResponseSchema,
    PaginationSchema,
  ]),
  CreateTriggerCategoryBody: t.Object({
    trigger_category: t.Optional(
      t.Object({
        name: t.String(),
        position: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
  }),
  ShowTriggerCategoryByIdParams: t.Object({ trigger_category_id: t.String() }),
  DeleteTriggerCategoryParams: t.Object({ trigger_category_id: t.String() }),
  UpdateTriggerCategoryParams: t.Object({ trigger_category_id: t.String() }),
  UpdateTriggerCategoryBody: t.Object({
    trigger_category: t.Optional(TriggerCategoryRequestSchema),
  }),
  ListTriggersQuery: t.Object({
    active: t.Optional(t.Boolean()),
    sort: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    category_id: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    include: t.Optional(t.String()),
  }),
  GetTriggerParams: t.Object({
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateTriggerParams: t.Object({
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteTriggerParams: t.Object({
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTriggerRevisionsParams: t.Object({
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTriggerRevisionsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    cursor: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    include: t.Optional(t.String()),
  }),
  TriggerRevisionParams: t.Object({
    trigger_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    trigger_revision_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TriggerRevisionQuery: t.Object({ include: t.Optional(t.String()) }),
  ListActiveTriggersQuery: t.Object({
    sort: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    category_id: t.Optional(t.String()),
  }),
  DeleteManyTriggersQuery: t.Object({ ids: t.String() }),
  SearchTriggersQuery: t.Object({
    query: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    sort: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ValidateTriggerBody: t.Object({
    fail_on_validate: t.Optional(
      t.Boolean({
        description:
          'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
      }),
    ),
    trigger: t.Optional(TriggerObjectSchema),
  }),
  UploadFilesQuery: t.Object({ filename: t.String() }),
  DeleteUploadParams: t.Object({ token: t.String() }),
  ListUserFieldsQuery: t.Object({
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    resolve_dc: t.Optional(t.Boolean()),
  }),
  ShowUserFieldParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  UpdateUserFieldParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  DeleteUserFieldParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  ListUserFieldOptionsParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  CreateOrUpdateUserFieldOptionParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
  }),
  ShowUserFieldOptionParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
    user_field_option_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserFieldOptionParams: t.Object({
    user_field_id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]),
    user_field_option_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ReorderUserFieldResponse200: t.String({ example: '', description: 'Empty response' }),
  ShowManyUserFieldsQuery: t.Object({ keys: t.Optional(t.String()) }),
  ListUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    external_id: t.Optional(t.String()),
    include: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
  }),
  ShowUserParams: t.Object({ user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  ShowUserQuery: t.Object({ include: t.Optional(t.String()) }),
  UpdateUserParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserBrandAgentsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowUserBrandAgentByIdParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    brand_agent_id: t.String(),
  }),
  CloneUserParams: t.Object({ user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  ShowUserComplianceDeletionStatusesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowUserComplianceDeletionStatusesQuery: t.Object({ application: t.Optional(t.String()) }),
  GetUserEntitlementsFullParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetUserEntitlementsFullResponse404: t.Object({ error: t.Optional(t.String()) }),
  GetUserEntitlementsFullResponse503: t.Object({ error: t.Optional(t.String()) }),
  ListUserGroupMembershipsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserGroupMembershipsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    include: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  CreateUserGroupMembershipParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowUserGroupMembershipByIdParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserGroupMembershipParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupMembershipSetDefaultParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserGroupsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserGroupsQuery: t.Object({
    exclude_deleted: t.Optional(t.Boolean()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  CountUserGroupsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserIdentitiesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserIdentitiesQuery: t.Object({
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'agent_forwarding',
            'any_channel',
            'email',
            'facebook',
            'foreign',
            'messaging',
            'microsoft',
            'phone_number',
            'sdk',
            'twitter',
          ],
          { default: undefined },
        ),
      ),
    ),
    page: t.Optional(
      t.ObjectString({
        after: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching next page',
          }),
        ),
        before: t.Optional(
          t.String({
            example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
            description: 'Cursor token for fetching previous page',
          }),
        ),
        size: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 100,
            description: 'Number of records per page',
          }),
        ),
      }),
    ),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  CreateUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateUserIdentityQuery: t.Object({
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ShowUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MakeUserIdentityPrimaryParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RequestUserVerificationParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RequestUserVerificationQuery: t.Object({
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  RequestUserVerificationResponse200: t.String({ example: '', description: 'Empty response' }),
  VerifyUserIdentityParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_identity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MergeEndUsersParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  MergeEndUsersBody: t.Object({
    user: t.Object({
      id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID of the selected destination user',
      }),
    }),
  }),
  MergeEndUsersResponse422: t.Object({ error: t.String() }),
  MoveUserReferencesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserOrganizationMembershipsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserOrganizationMembershipsQuery: t.Object({ include: t.Optional(t.String()) }),
  CreateUserOrganizationMembershipParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowOrganizationMembershipByUserIdParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    organization_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserOrganizationMembershipParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    organization_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetOrganizationMembershipAsDefaultParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    organization_membership_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserOrganizationSubscriptionsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserOrganizationsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserOrganizationsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    include_boundary_indicators: t.Optional(t.Boolean()),
    include_item_cursors: t.Optional(t.Boolean()),
  }),
  ListUserOrganizationsResponse403: t.Object({ error: t.Optional(t.String()) }),
  ListUserOrganizationsResponse404: t.Object({ error: t.Optional(t.String()) }),
  UnassignOrganizationParams: t.Object({
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetOrganizationAsDefaultParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    organization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountUserOrganizationsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ChangeOwnPasswordParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ChangeOwnPasswordQuery: t.Object({
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ChangeOwnPasswordResponse200: t.String({ example: '', description: 'Empty response' }),
  SetUserPasswordParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetUserPasswordResponse200: t.String({ example: '', description: 'Empty response' }),
  GetUserPasswordRequirementsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowUserRelatedParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserRequestsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserRequestsQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  ListUserSessionsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  BulkDeleteSessionsByUserIdParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowSessionParams: t.Object({
    session_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteSessionParams: t.Object({
    session_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketSkipsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketSkipsQuery: t.Object({
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  ShowUserSuspensionParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowUserSuspensionResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  UpdateUserSuspensionParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateUserSuspensionResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  UpdateUserSuspensionResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  UpdateUserSuspensionResponse422: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CreateUserSuspensionParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateUserSuspensionResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CreateUserSuspensionResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CreateUserSuspensionResponse422: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  DeleteUserSuspensionParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserSuspensionResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  DeleteUserSuspensionResponse404: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  ListUserTagsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  PutUserTagsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SetUserTagsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserTagsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserAssignedTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountUserAssignedTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountUserAssignedTicketsResponse200: t.Object({
    count: t.Optional(
      t.Object({
        refreshed_at: t.Optional(t.Date()),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  ListUserCCDTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountUserCCDTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CountUserCCDTicketsResponse200: t.Object({
    count: t.Optional(
      t.Object({
        refreshed_at: t.Optional(t.Date()),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  ListUserFollowedTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserFollowedTicketsQuery: t.Object({
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'id',
          'subject',
          'deleted_at',
          'created_at',
          'updated_at',
          'status',
          'requester',
          'requester.name',
          'group',
          'assignee',
          'assignee.name',
        ],
        { default: undefined },
      ),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    exclude_archived: t.Optional(t.Boolean()),
  }),
  ListUserRequestedTicketsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserRequestedTicketsQuery: t.Object({
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'id',
          'subject',
          'deleted_at',
          'created_at',
          'updated_at',
          'status',
          'requester',
          'requester.name',
          'group',
          'assignee',
          'assignee.name',
        ],
        { default: undefined },
      ),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    include: t.Optional(t.String()),
    exclude_archived: t.Optional(t.Boolean()),
    exclude_count: t.Optional(t.Boolean()),
  }),
  AutocompleteUsersQuery: t.Object({
    name: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    filter: t.Optional(t.UnionEnum(['assignable', 'requester'], { default: undefined })),
    field_id: t.Optional(t.String()),
    source: t.Optional(t.String()),
    include: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
  }),
  AutocompleteUsersResponse400: t.Object({ error: t.Optional(t.String()) }),
  AutocompleteUsersPostQuery: t.Object({
    include: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  AutocompleteUsersPostBody: t.Object({
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })], {
        description:
          'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
      }),
    ),
    field_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Field ID for lookup relationship autocomplete',
      }),
    ),
    filter: t.Optional(
      t.Union(
        [
          t.UnionEnum(['assignable', 'requester'], { default: undefined }),
          t.Object({ dynamic_values: t.Optional(t.Object({})) }),
        ],
        { description: 'Filter to apply (assignable, requester, or dynamic_values)' },
      ),
    ),
    name: t.Optional(t.String({ example: 'gil', description: 'The name to search for the user' })),
    phone: t.Optional(t.String({ description: 'The phone number to search for the user' })),
    source: t.Optional(t.String({ description: 'Source for lookup relationship autocomplete' })),
  }),
  AutocompleteUsersPostResponse400: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  AutocompleteUsersPostResponse500: t.Object({
    description: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  CountUsersQuery: t.Object({
    role: t.Optional(t.String()),
    'role[]': t.Optional(t.Array(t.String())),
    permission_set: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
  }),
  DestroyManyUsersQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
    brand_id: t.Optional(
      t.Union([t.Literal('0'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
  }),
  LogoutManyUsersQuery: t.Object({ ids: t.Optional(t.String()) }),
  LogoutManyUsersResponse202: t.String({ example: '', description: 'Empty response' }),
  ShowCurrentUserQuery: t.Object({ include: t.Optional(t.String()) }),
  UpdateCurrentUserSettingsResponse400: t.Object({ error: t.Optional(t.String()) }),
  UpdateCurrentUserSettingsResponse401: t.Object({ error: t.Optional(t.String()) }),
  RequestUserCreateResponse200: t.String({ example: '', description: 'Empty response' }),
  SearchUsersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
    external_id: t.Optional(t.String()),
    brand_id: t.Optional(
      t.Union([t.Literal('all'), t.Integer({ format: 'int64', maximum: 9007199254740991 })]),
    ),
    include: t.Optional(t.String()),
  }),
  ShowManyUsersQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
    include_deleted: t.Optional(t.Boolean()),
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include: t.Optional(t.String()),
  }),
  ShowManyUsersResponse400: t.Object({ error: t.Optional(t.String()) }),
  UpdateManyUsersQuery: t.Object({
    ids: t.Optional(t.String()),
    external_ids: t.Optional(t.String()),
    brand_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  UpdateManyUsersBody: t.Union([UserUpdateRequestSchema, UsersRequestSchema]),
  ListViewsQuery: t.Object({
    access: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  ShowViewParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  ShowViewQuery: t.Object({ include: t.Optional(t.String()) }),
  UpdateViewParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  DeleteViewParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  GetViewCountParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  ExecuteViewParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  ExecuteViewQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    include: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    group_by: t.Optional(t.String()),
  }),
  ExportViewParams: t.Object({
    view_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListTicketsFromViewParams: t.Object({
    view_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.UnionEnum(['incoming', 'my', 'my_groups'], { default: undefined }),
    ]),
  }),
  ListTicketsFromViewQuery: t.Object({
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  ListActiveViewsQuery: t.Object({
    access: t.Optional(t.String()),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  }),
  GetViewCountsQuery: t.Object({ ids: t.String() }),
  ListViewDefinitionsResponse200: t.Object({
    definitions: t.Optional(
      t.Object({
        conditions_all: t.Optional(t.Array(t.Object({}))),
        conditions_any: t.Optional(t.Array(t.Object({}))),
        groupables: t.Optional(t.Array(t.Object({}))),
        output: t.Optional(t.Array(t.Object({}))),
        sortables: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  BulkDeleteViewsQuery: t.Object({ ids: t.String() }),
  PreviewViewsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Traditional offset pagination page number (non-negative integer)',
        }),
        t.Object(
          {
            after: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for next page',
              }),
            ),
            before: t.Optional(
              t.String({
                example: 'eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9',
                description: 'Cursor token for previous page',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 50,
                description: 'Number of records per page',
              }),
            ),
          },
          { description: 'Cursor pagination parameters (JSON:API style)' },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    include: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
  SearchViewsQuery: t.Object({
    query: t.String(),
    access: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  ListViewsByIdQuery: t.Object({ ids: t.String(), active: t.Optional(t.Boolean()) }),
  CreateWorkspaceBody: t.Object({ workspace: t.Optional(WorkspaceInputSchema) }),
  CreateWorkspaceResponse201: t.Object({ workspace: t.Optional(WorkspaceObjectSchema) }),
  ShowWorkspaceParams: t.Object({
    workspace_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ShowWorkspaceResponse200: t.Object({ workspace: t.Optional(WorkspaceObjectSchema) }),
  UpdateWorkspaceParams: t.Object({
    workspace_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateWorkspaceBody: t.Object({ workspace: t.Optional(WorkspaceInputSchema) }),
  UpdateWorkspaceResponse200: t.Object({ workspace: t.Optional(WorkspaceObjectSchema) }),
  DeleteWorkspaceParams: t.Object({
    workspace_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyManyWorkspacesQuery: t.Object({
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  DestroyManyWorkspacesResponse200: t.String({ example: '', description: 'Empty response' }),
  ReorderWorkspacesBody: t.Object({ ids: t.Optional(t.Array(t.Number())) }),
  ReorderWorkspacesResponse200: t.String({ example: '', description: 'Empty response' }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
