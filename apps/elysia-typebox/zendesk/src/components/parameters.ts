import { t } from 'elysia'

export const ActivityIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ActivitySinceParamsSchema = t.String()

export const AgentIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ApiTokenIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ApiTokenIncludeUsersParamsSchema = t.Boolean()

export const ArchiveImmediatelyParamsSchema = t.Boolean()

export const AssigneeFieldSearchValueParamsSchema = t.String()

export const AttachmentIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const AuditLogIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const AutomationActiveParamsSchema = t.Boolean()

export const AutomationIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const AutomationIncludeParamsSchema = t.String()

export const AutomationSearchQueryParamsSchema = t.String()

export const AutomationSortByParamsSchema = t.String()

export const AutomationSortOrderParamsSchema = t.String()

export const BookmarkIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const BrandAgentIdParamsSchema = t.String()

export const BrandIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const BrandUserMigrationIdParamsSchema = t.String()

export const CommentIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const CommentIdsParamsSchema = t.String()

export const CreatorParamsSchema = t.Boolean()

export const CursorPaginationPageParamsSchema = t.Object({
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
})

export const CursorPaginationSortParamsSchema = t.String()

export const CustomObjectFieldKeyOrIdParamsSchema = t.String()

export const CustomObjectKeyParamsSchema = t.String()

export const CustomObjectRecordAttachmentIdParamsSchema = t.String()

export const CustomObjectRecordExternalIdParamsSchema = t.String()

export const CustomObjectRecordIdParamsSchema = t.String()

export const CustomObjectRecordIdParamParamsSchema = t.String()

export const CustomObjectRecordNameParamsSchema = t.String()

export const CustomObjectRecordUniqueFieldValueParamsSchema = t.Record(t.String(), t.String(), {
  example: { vin: '1HGCM82633A004352' },
})

export const CustomRoleIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const CustomStatusIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const DeletedUserIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const DeletionScheduleIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const DualPaginationPageParamsSchema = t.Union([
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
])

export const DynamicContentItemIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const DynamicContentVariantIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const EmailNotificationsByTicketIdsParamsSchema = t.String()

export const EmailNotificationsFilterParamsSchema = t.Object({
  comment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  notification_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ticket_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const EndUserPermissionPolicySubjectIdParamsSchema = t.Literal('end-user')

export const EssentialsCardKeyParamsSchema = t.String()

export const EssentialsCardPanelTypeParamsSchema = t.UnionEnum(
  ['customer_context', 'related_record', 'quality_score'],
  { default: undefined },
)

export const EssentialsCardResourceTypeParamsSchema = t.String()

export const ExcludeDeletedParamsSchema = t.Boolean()

export const ExcludeSideloadsParamsSchema = t.String()

export const ExcludeSubSelectionOptionsParamsSchema = t.Boolean()

export const FacebookUserPictureIdParamsSchema = t.String()

export const FeatureIdsParamsSchema = t.String()

export const FeatureNameParamsSchema = t.String()

export const FeatureSubscriptionParamsSchema = t.Boolean()

export const GlobalClientIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const GlobalClientTokenSummaryIncludeExpiredTokensQueryParamsSchema = t.Boolean()

export const GroupIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const GroupMembershipIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const GroupMembershipsIncludeParamsSchema = t.String()

export const GroupSLAPolicyIdParamsSchema = t.String()

export const GroupsIncludeParamsSchema = t.String()

export const HostMappingParamsSchema = t.String()

export const IncludeBoundaryIndicatorsParamsSchema = t.Boolean()

export const IncludeItemCursorsParamsSchema = t.Boolean()

export const IncludeSideloadsParamsSchema = t.String()

export const IncludeStandardFieldsParamsSchema = t.Boolean()

export const IncrementalCursorParamsSchema = t.String()

export const IncrementalPageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IncrementalResourceParamsSchema = t.String()

export const IncrementalTicketEventsIncludeParamsSchema = t.String()

export const IncrementalTimeQueryParameterParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IncrementalUnixTimeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ItamAssetIdParamsSchema = t.String()

export const ItamAssetLocationIdParamsSchema = t.String()

export const ItamAssetStatusIdParamsSchema = t.String()

export const ItamAssetTypeFieldIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const ItamAssetTypeIdParamsSchema = t.String()

export const JobStatusIdParamsSchema = t.String()

export const LocaleIdParamsSchema = t.String()

export const LookupRelationshipAutocompleteFieldIdFragmentParamsSchema = t.String()

export const LookupRelationshipAutocompleteSourceFragmentParamsSchema = t.String()

export const MacroAccessParamsSchema = t.String()

export const MacroActiveParamsSchema = t.Boolean()

export const MacroCategoryParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MacroGroupIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const MacroIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const MacroIdQueryParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const MacroIncludeParamsSchema = t.String()

export const MacroOnlyViewableParamsSchema = t.Boolean()

export const MacroQueryParamsSchema = t.String()

export const MacroSearchSortByParamsSchema = t.String()

export const MacroSortByParamsSchema = t.String()

export const MacroSortOrderParamsSchema = t.String()

export const MonitoredTwitterHandleIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const NotificationIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const NotificationIdsParamsSchema = t.String()

export const OAuthAllTokensQueryParamsSchema = t.Boolean()

export const OAuthClientIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OAuthClientIdQueryParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const OAuthGlobalClientIdQueryParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const OAuthIncludeExpiredTokensQueryParamsSchema = t.Boolean()

export const OAuthTokenIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ObjectKeyParamsSchema = t.String()

export const OcrQueueIdParamsSchema = t.String()

export const OptionalIncrementalUnixTimeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OrganizationExternalIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OrganizationExternalIdsParamsSchema = t.String()

export const OrganizationFieldIdParamsSchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.String(),
])

export const OrganizationIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OrganizationIdsParamsSchema = t.String()

export const OrganizationMembershipIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const OrganizationMembershipsIncludeParamsSchema = t.String()

export const OrganizationMergeIdParamsSchema = t.String()

export const OrganizationNameParamsSchema = t.String()

export const OrganizationQueryFragmentParamsSchema = t.String()

export const OrganizationSubscriptionIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const OrganizationUserSortByParamsSchema = t.UnionEnum(
  ['id', 'name', 'created_at', 'updated_at'],
  { default: undefined },
)

export const OrganizationUserSortOrderParamsSchema = t.UnionEnum(['asc', 'desc'], {
  default: 'asc',
})

export const OtpSettingParamsSchema = t.Object({
  code: t.Optional(t.String()),
  force: t.Optional(t.Boolean()),
  phone: t.Optional(t.String()),
  time_based: t.Optional(t.Boolean()),
})

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PerPageParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RequestIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ResourceCollectionIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const RoutingAttributesIncludeParamsSchema = t.String()

export const SLAPolicyIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const SandboxSubdomainParamsSchema = t.String()

export const SavedSearchIdParamsSchema = t.String()

export const SearchIncludeParamsSchema = t.String()

export const SessionIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const SharingAgreementIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SkillBasedRoutingAttributeIdParamsSchema = t.String()

export const SkillBasedRoutingAttributeValueIdParamsSchema = t.String()

export const SkipTicketUserIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SortParamsSchema = t.String()

export const SubdomainParamsSchema = t.String()

export const SupportAddressIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SuspendedTicketIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const SuspendedTicketIdsParamsSchema = t.String()

export const SuspendedTicketsDeleteIdsParamsSchema = t.String()

export const SuspendedTicketsRecoverIdsParamsSchema = t.String()

export const SuspendedTicketsSortByParamsSchema = t.String()

export const SuspendedTicketsSortOrderParamsSchema = t.String()

export const TagNameFragmentParamsSchema = t.String()

export const TargetFailureIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TargetIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TaskItemIdParamsSchema = t.String()

export const TaskListIdParamsSchema = t.String()

export const TaskListTemplateIdParamsSchema = t.String()

export const TicketAttachmentIdParamsSchema = t.String()

export const TicketAuditIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TicketCommentIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TicketFieldIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TicketFieldIdsParamsSchema = t.String()

export const TicketFieldKeysParamsSchema = t.String()

export const TicketFieldOptionIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const TicketFormIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TicketFormStatusIdParamsSchema = t.String()

export const TicketIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TicketIdsParamsSchema = t.String()

export const TicketSortByParamsSchema = t.UnionEnum(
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
)

export const TicketSortOrderParamsSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const TicketSupportTypeScopeParamsSchema = t.String()

export const TicketsIncludeParamsSchema = t.String()

export const TriggerActiveParamsSchema = t.Boolean()

export const TriggerCategoryIdParamsSchema = t.String()

export const TriggerIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TriggerIdsParamsSchema = t.String()

export const TriggerIncludeParamsSchema = t.String()

export const TriggerRevisionIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const TriggerSearchFilterParamsSchema = t.String()

export const TriggerSearchQueryParamsSchema = t.String()

export const TriggerSortParamsSchema = t.String()

export const TriggerSortByParamsSchema = t.String()

export const TriggerSortOrderParamsSchema = t.String()

export const UserExternalIdFilterParamsSchema = t.String()

export const UserFieldIdParamsSchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.String(),
])

export const UserFieldOptionIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const UserIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const UserIdentityIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const UserLoginParamsSchema = t.Object({
  email: t.Optional(t.String()),
  password: t.Optional(t.String()),
})

export const UserPermissionSetFilterParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const UserRoleFilterParamsSchema = t.String()

export const UserRolesFilterParamsSchema = t.Array(t.String())

export const UsersIncludeParamsSchema = t.String()

export const ViewIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const WorkspaceIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })
