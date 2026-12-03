import { Type, type Static } from 'typebox'

export const ActorInputBeanSchema = Type.Object(
  {
    group: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
      }),
    ),
    groupId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
      }),
    ),
    user: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
      }),
    ),
  },
  { ref: 'ActorInputBean', additionalProperties: false },
)

export type ActorInputBean = Static<typeof ActorInputBeanSchema>

export const ActorsMapSchema = Type.Object(
  {
    group: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
      }),
    ),
    groupId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
      }),
    ),
    user: Type.Optional(
      Type.Array(Type.String(), { description: 'The user account ID of the user to add.' }),
    ),
  },
  { ref: 'ActorsMap', additionalProperties: false },
)

export type ActorsMap = Static<typeof ActorsMapSchema>

export const AddAtlassianTeamRequestSchema = Type.Object(
  {
    capacity: Type.Optional(Type.Number({ description: 'The capacity for the Atlassian team.' })),
    id: Type.String({ description: 'The Atlassian team ID.' }),
    issueSourceId: Type.Optional(
      Type.Integer({ description: 'The ID of the issue source for the Atlassian team.' }),
    ),
    planningStyle: Type.Union([Type.Literal('Scrum'), Type.Literal('Kanban')], {
      description: 'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
    }),
    sprintLength: Type.Optional(
      Type.Integer({ description: 'The sprint length for the Atlassian team.' }),
    ),
  },
  { ref: 'AddAtlassianTeamRequest', additionalProperties: false },
)

export type AddAtlassianTeamRequest = Static<typeof AddAtlassianTeamRequestSchema>

export const AddFieldBeanSchema = Type.Object(
  { fieldId: Type.String({ description: 'The ID of the field to add.' }) },
  { ref: 'AddFieldBean', additionalProperties: false },
)

export type AddFieldBean = Static<typeof AddFieldBeanSchema>

export const AddGroupBeanSchema = Type.Object(
  { name: Type.String({ description: 'The name of the group.' }) },
  { ref: 'AddGroupBean' },
)

export type AddGroupBean = Static<typeof AddGroupBeanSchema>

export const AddIssueTypesToContextSchema = Type.Object(
  {
    isAnyIssueType: Type.Optional(
      Type.Boolean({
        description:
          'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
      }),
    ),
    issueTypeIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.String({
              description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
            }),
            Type.Null(),
          ]),
          { description: 'The issue type IDs to add. Optional when isAnyIssueType is true.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AddIssueTypesToContext', additionalProperties: false },
)

export type AddIssueTypesToContext = Static<typeof AddIssueTypesToContextSchema>

export const NotificationSchemeEventTypeIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the notification scheme event.', writeOnly: true }) },
  {
    ref: 'NotificationSchemeEventTypeId',
    description: 'The ID of an event that is being mapped to notifications.',
    writeOnly: true,
  },
)

export type NotificationSchemeEventTypeId = Static<typeof NotificationSchemeEventTypeIdSchema>

export const NotificationSchemeNotificationDetailsSchema = Type.Object(
  {
    notificationType: Type.String({
      description: 'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
      writeOnly: true,
    }),
    parameter: Type.Optional(
      Type.String({
        description: 'The value corresponding to the specified notification type.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'NotificationSchemeNotificationDetails',
    description: 'Details of a notification within a notification scheme.',
    writeOnly: true,
  },
)

export type NotificationSchemeNotificationDetails = Static<
  typeof NotificationSchemeNotificationDetailsSchema
>

export const NotificationSchemeEventDetailsSchema = Type.Object(
  {
    event: NotificationSchemeEventTypeIdSchema,
    notifications: Type.Array(NotificationSchemeNotificationDetailsSchema, {
      description: 'The list of notifications mapped to a specified event.',
      writeOnly: true,
    }),
  },
  {
    ref: 'NotificationSchemeEventDetails',
    description: 'Details of a notification scheme event.',
    writeOnly: true,
  },
)

export type NotificationSchemeEventDetails = Static<typeof NotificationSchemeEventDetailsSchema>

export const AddNotificationsDetailsSchema = Type.Object(
  {
    notificationSchemeEvents: Type.Array(NotificationSchemeEventDetailsSchema, {
      description: 'The list of notifications which should be added to the notification scheme.',
      writeOnly: true,
    }),
  },
  {
    ref: 'AddNotificationsDetails',
    description: 'Details of notifications which should be added to the notification scheme.',
  },
)

export type AddNotificationsDetails = Static<typeof AddNotificationsDetailsSchema>

export const SecuritySchemeLevelMemberBeanSchema = Type.Object(
  {
    parameter: Type.Optional(
      Type.String({
        description: 'The value corresponding to the specified member type.',
        writeOnly: true,
      }),
    ),
    type: Type.String({
      description:
        'The issue security level member type, e.g `reporter`, `group`, `user`, `projectrole`, `applicationRole`.',
      writeOnly: true,
    }),
  },
  { ref: 'SecuritySchemeLevelMemberBean', additionalProperties: false, writeOnly: true },
)

export type SecuritySchemeLevelMemberBean = Static<typeof SecuritySchemeLevelMemberBeanSchema>

export const SecuritySchemeLevelBeanSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The description of the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether the level is the default level. False by default.',
        writeOnly: true,
      }),
    ),
    members: Type.Optional(
      Type.Array(SecuritySchemeLevelMemberBeanSchema, {
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 255,
      description: 'The name of the issue security scheme level. Must be unique.',
      writeOnly: true,
    }),
  },
  { ref: 'SecuritySchemeLevelBean', additionalProperties: false, writeOnly: true },
)

export type SecuritySchemeLevelBean = Static<typeof SecuritySchemeLevelBeanSchema>

export const AddSecuritySchemeLevelsRequestBeanSchema = Type.Object(
  {
    levels: Type.Optional(
      Type.Array(SecuritySchemeLevelBeanSchema, {
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'AddSecuritySchemeLevelsRequestBean', additionalProperties: false },
)

export type AddSecuritySchemeLevelsRequestBean = Static<
  typeof AddSecuritySchemeLevelsRequestBeanSchema
>

export const AnnouncementBannerConfigurationSchema = Type.Object(
  {
    hashId: Type.Optional(
      Type.String({
        description: 'Hash of the banner data. The client detects updates by comparing hash IDs.',
        readOnly: true,
      }),
    ),
    isDismissible: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
        readOnly: true,
      }),
    ),
    isEnabled: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if the announcement banner is enabled or not.',
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The text on the announcement banner.', readOnly: true }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], {
        description: 'Visibility of the announcement banner.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AnnouncementBannerConfiguration',
    additionalProperties: false,
    description: 'Announcement banner configuration.',
  },
)

export type AnnouncementBannerConfiguration = Static<typeof AnnouncementBannerConfigurationSchema>

export const AnnouncementBannerConfigurationUpdateSchema = Type.Object(
  {
    isDismissible: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
      }),
    ),
    isEnabled: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if the announcement banner is enabled or not.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'The text on the announcement banner.' })),
    visibility: Type.Optional(
      Type.String({
        description: 'Visibility of the announcement banner. Can be public or private.',
      }),
    ),
  },
  {
    ref: 'AnnouncementBannerConfigurationUpdate',
    additionalProperties: false,
    description: 'Configuration of the announcement banner.',
    writeOnly: true,
  },
)

export type AnnouncementBannerConfigurationUpdate = Static<
  typeof AnnouncementBannerConfigurationUpdateSchema
>

export const RuleConfigurationSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether the rule is disabled.', default: false }),
    ),
    tag: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      }),
    ),
    value: Type.String({
      description:
        'Configuration of the rule, as it is stored by the Connect or the Forge app on the rule configuration page.',
    }),
  },
  { ref: 'RuleConfiguration', additionalProperties: false, description: 'A rule configuration.' },
)

export type RuleConfiguration = Static<typeof RuleConfigurationSchema>

export const WorkflowTransitionSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The transition ID.' }),
    name: Type.String({ description: 'The transition name.' }),
  },
  { ref: 'WorkflowTransition', additionalProperties: false, description: 'A workflow transition.' },
)

export type WorkflowTransition = Static<typeof WorkflowTransitionSchema>

export const AppWorkflowTransitionRuleSchema = Type.Object(
  {
    configuration: RuleConfigurationSchema,
    id: Type.String({ description: 'The ID of the transition rule.' }),
    key: Type.String({
      description: 'The key of the rule, as defined in the Connect or the Forge app descriptor.',
      readOnly: true,
    }),
    transition: Type.Optional(WorkflowTransitionSchema),
  },
  {
    ref: 'AppWorkflowTransitionRule',
    additionalProperties: false,
    description: 'A workflow transition rule.',
  },
)

export type AppWorkflowTransitionRule = Static<typeof AppWorkflowTransitionRuleSchema>

export const ApplicationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The name-spaced type of the application, used by registered rendering apps.',
      }),
    ),
  },
  { ref: 'Application', description: 'The application the linked item is in.' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationPropertySchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.String(), { description: 'The allowed values, if applicable.' }),
    ),
    defaultValue: Type.Optional(
      Type.String({ description: 'The default value of the application property.' }),
    ),
    desc: Type.Optional(
      Type.String({ description: 'The description of the application property.' }),
    ),
    example: Type.Optional(Type.String()),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the application property. The ID and key are the same.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'The key of the application property. The ID and key are the same.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the application property.' })),
    type: Type.Optional(Type.String({ description: 'The data type of the application property.' })),
    value: Type.Optional(Type.String({ description: 'The new value.' })),
  },
  {
    ref: 'ApplicationProperty',
    additionalProperties: false,
    description: 'Details of an application property.',
  },
)

export type ApplicationProperty = Static<typeof ApplicationPropertySchema>

export const GroupNameSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of group.' })),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL for these group details.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GroupName', additionalProperties: false, description: 'Details about a group.' },
)

export type GroupName = Static<typeof GroupNameSchema>

export const ApplicationRoleSchema = Type.Object(
  {
    defaultGroups: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
      }),
    ),
    defaultGroupsDetails: Type.Optional(
      Type.Array(GroupNameSchema, {
        description: 'The groups that are granted default access for this application role.',
      }),
    ),
    defined: Type.Optional(Type.Boolean({ description: 'Deprecated.' })),
    groupDetails: Type.Optional(
      Type.Array(GroupNameSchema, {
        description: 'The groups associated with the application role.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
      }),
    ),
    hasUnlimitedSeats: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.String({ description: 'The key of the application role.' })),
    name: Type.Optional(Type.String({ description: 'The display name of the application role.' })),
    numberOfSeats: Type.Optional(
      Type.Integer({ description: 'The maximum count of users on your license.' }),
    ),
    platform: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the application role belongs to Jira platform (`jira-core`).',
      }),
    ),
    remainingSeats: Type.Optional(
      Type.Integer({ description: 'The count of users remaining on your license.' }),
    ),
    selectedByDefault: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether this application role should be selected by default on user creation.',
      }),
    ),
    userCount: Type.Optional(
      Type.Integer({ description: 'The number of users counting against your license.' }),
    ),
    userCountDescription: Type.Optional(
      Type.String({
        description:
          'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
      }),
    ),
  },
  {
    ref: 'ApplicationRole',
    additionalProperties: false,
    description: 'Details of an application role.',
  },
)

export type ApplicationRole = Static<typeof ApplicationRoleSchema>

export const ApprovalConfigurationSchema = Type.Union([
  Type.Object(
    {
      active: Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether the approval configuration is active.',
      }),
      conditionType: Type.Union(
        [Type.Literal('number'), Type.Literal('percent'), Type.Literal('numberPerPrincipal')],
        {
          description:
            'How the required approval count is calculated. It may be configured to require a specific number of approvals, or approval by a percentage of approvers. If the approvers source field is Approver groups, you can configure how many approvals per group are required for the request to be approved. The number will be the same across all groups.',
        },
      ),
      conditionValue: Type.String({
        description:
          'The number or percentage of approvals required for a request to be approved. If `conditionType` is `number`, the value must be 20 or less. If `conditionType` is `percent`, the value must be 100 or less.',
      }),
      exclude: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Union([
              Type.Union([Type.Literal('assignee'), Type.Literal('reporter')], {
                description: 'A list of roles that should be excluded as possible approvers.',
              }),
              Type.Null(),
            ]),
            { description: 'A list of roles that should be excluded as possible approvers.' },
          ),
          Type.Null(),
        ]),
      ),
      fieldId: Type.String({
        description: 'The custom field ID of the "Approvers" or "Approver Groups" field.',
      }),
      prePopulatedFieldId: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The custom field ID of the field used to pre-populate the Approver field. Only supports the "Affected Services" field.',
          }),
          Type.Null(),
        ]),
      ),
      transitionApproved: Type.String({
        description: 'The numeric ID of the transition to be executed if the request is approved.',
      }),
      transitionRejected: Type.String({
        description: 'The numeric ID of the transition to be executed if the request is declined.',
      }),
    },
    {
      ref: 'ApprovalConfiguration',
      additionalProperties: false,
      description:
        'The approval configuration of a status within a workflow. Applies only to Jira Service Management approvals.',
    },
  ),
  Type.Null(),
])

export type ApprovalConfiguration = Static<typeof ApprovalConfigurationSchema>

export const ApprovalConfigurationPreviewSchema = Type.Object(
  {
    active: Type.Optional(Type.String({ description: 'The active approval configuration.' })),
    transitionApproved: Type.Optional(
      Type.String({ description: 'The transition ID for approved state.' }),
    ),
    transitionRejected: Type.Optional(
      Type.String({ description: 'The transition ID for rejected state.' }),
    ),
  },
  {
    ref: 'ApprovalConfigurationPreview',
    additionalProperties: false,
    description: 'Approval configuration.',
  },
)

export type ApprovalConfigurationPreview = Static<typeof ApprovalConfigurationPreviewSchema>

export const ArchiveIssueAsyncRequestSchema = Type.Object(
  { jql: Type.Optional(Type.String()) },
  { ref: 'ArchiveIssueAsyncRequest', additionalProperties: false },
)

export type ArchiveIssueAsyncRequest = Static<typeof ArchiveIssueAsyncRequestSchema>

export const DateRangeFilterRequestSchema = Type.Object(
  {
    dateAfter: Type.String({
      description: 'List issues archived after a specified date, passed in the YYYY-MM-DD format.',
    }),
    dateBefore: Type.String({
      description:
        'List issues archived before a specified date provided in the YYYY-MM-DD format.',
    }),
  },
  {
    ref: 'DateRangeFilterRequest',
    additionalProperties: false,
    description: 'List issues archived within a specified date range.',
  },
)

export type DateRangeFilterRequest = Static<typeof DateRangeFilterRequestSchema>

export const ArchivedIssuesFilterRequestSchema = Type.Object(
  {
    archivedBy: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List archived issues archived by a specified account ID.',
      }),
    ),
    archivedDateRange: Type.Optional(DateRangeFilterRequestSchema),
    issueTypes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List archived issues with a specified issue type ID.',
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List archived issues with a specified project key.',
      }),
    ),
    reporters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List archived issues where the reporter is a specified account ID.',
      }),
    ),
  },
  {
    ref: 'ArchivedIssuesFilterRequest',
    description: 'Details of a filter for exporting archived issues.',
  },
)

export type ArchivedIssuesFilterRequest = Static<typeof ArchivedIssuesFilterRequestSchema>

export const FieldConfigurationToIssueTypeMappingSchema = Type.Object(
  {
    fieldConfigurationId: Type.String({
      description: 'The ID of the field configuration.',
      writeOnly: true,
    }),
    issueTypeId: Type.String({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
      writeOnly: true,
    }),
  },
  {
    ref: 'FieldConfigurationToIssueTypeMapping',
    additionalProperties: false,
    description: 'The field configuration to issue type mapping.',
    writeOnly: true,
  },
)

export type FieldConfigurationToIssueTypeMapping = Static<
  typeof FieldConfigurationToIssueTypeMappingSchema
>

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = Type.Object(
  {
    mappings: Type.Array(FieldConfigurationToIssueTypeMappingSchema, {
      uniqueItems: true,
      description: 'Field configuration to issue type mappings.',
      writeOnly: true,
    }),
  },
  {
    ref: 'AssociateFieldConfigurationsWithIssueTypesRequest',
    additionalProperties: false,
    description: 'Details of a field configuration to issue type mappings.',
  },
)

export type AssociateFieldConfigurationsWithIssueTypesRequest = Static<
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema
>

export const OldToNewSecurityLevelMappingsBeanSchema = Type.Object(
  {
    newLevelId: Type.String({
      description:
        'The new issue security level ID. Providing null will clear the assigned old level from issues.',
      writeOnly: true,
    }),
    oldLevelId: Type.String({
      description:
        'The old issue security level ID. Providing null will remap all issues without any assigned levels.',
      writeOnly: true,
    }),
  },
  { ref: 'OldToNewSecurityLevelMappingsBean', additionalProperties: false, writeOnly: true },
)

export type OldToNewSecurityLevelMappingsBean = Static<
  typeof OldToNewSecurityLevelMappingsBeanSchema
>

export const AssociateSecuritySchemeWithProjectDetailsSchema = Type.Object(
  {
    oldToNewSecurityLevelMappings: Type.Optional(
      Type.Array(OldToNewSecurityLevelMappingsBeanSchema, {
        description:
          'The list of scheme levels which should be remapped to new levels of the issue security scheme.',
        writeOnly: true,
      }),
    ),
    projectId: Type.String({ description: 'The ID of the project.', writeOnly: true }),
    schemeId: Type.String({
      description:
        'The ID of the issue security scheme. Providing null will clear the association with the issue security scheme.',
      writeOnly: true,
    }),
  },
  {
    ref: 'AssociateSecuritySchemeWithProjectDetails',
    additionalProperties: false,
    description: 'Issue security scheme, project, and remapping details.',
  },
)

export type AssociateSecuritySchemeWithProjectDetails = Static<
  typeof AssociateSecuritySchemeWithProjectDetailsSchema
>

export const AssociatedItemBeanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the associated record.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the associated record.', readOnly: true }),
    ),
    parentId: Type.Optional(
      Type.String({ description: 'The ID of the associated parent record.', readOnly: true }),
    ),
    parentName: Type.Optional(
      Type.String({ description: 'The name of the associated parent record.', readOnly: true }),
    ),
    typeName: Type.Optional(
      Type.String({ description: 'The type of the associated record.', readOnly: true }),
    ),
  },
  {
    ref: 'AssociatedItemBean',
    additionalProperties: false,
    description: 'Details of an item associated with the changed record.',
  },
)

export type AssociatedItemBean = Static<typeof AssociatedItemBeanSchema>

export const AssociationContextObjectSchema = Type.Object(
  { identifier: Type.Optional(Type.Object({})), type: Type.String() },
  {
    ref: 'AssociationContextObject',
    additionalProperties: false,
    description: 'Field association for example PROJECT\\_ID.',
    writeOnly: true,
  },
)

export type AssociationContextObject = Static<typeof AssociationContextObjectSchema>

export const AvatarUrlsBeanSchema = Type.Object(
  {
    '16x16': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 16x16 pixel avatar." }),
    ),
    '24x24': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 24x24 pixel avatar." }),
    ),
    '32x32': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 32x32 pixel avatar." }),
    ),
    '48x48': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 48x48 pixel avatar." }),
    ),
  },
  { ref: 'AvatarUrlsBean', additionalProperties: false },
)

export type AvatarUrlsBean = Static<typeof AvatarUrlsBeanSchema>

export const UserDetailsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(Type.String({ description: 'The URL of the user.', readOnly: true })),
    timeZone: Type.Optional(
      Type.String({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserDetails',
    additionalProperties: false,
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const AttachmentSchema = Type.Object(
  {
    author: Type.Optional(UserDetailsSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the attachment.', readOnly: true }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The datetime the attachment was created.',
        readOnly: true,
      }),
    ),
    filename: Type.Optional(
      Type.String({ description: 'The file name of the attachment.', readOnly: true }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the attachment.', readOnly: true })),
    mimeType: Type.Optional(
      Type.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the attachment details response.', readOnly: true }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the attachment.', readOnly: true }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        description: 'The URL of a thumbnail representing the attachment.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Attachment', description: 'Details about an attachment.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentArchiveEntrySchema = Type.Object(
  {
    abbreviatedName: Type.Optional(Type.String()),
    entryIndex: Type.Optional(Type.Integer()),
    mediaType: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'AttachmentArchiveEntry', additionalProperties: false },
)

export type AttachmentArchiveEntry = Static<typeof AttachmentArchiveEntrySchema>

export const AttachmentArchiveSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(AttachmentArchiveEntrySchema)),
    moreAvailable: Type.Optional(Type.Boolean()),
    totalEntryCount: Type.Optional(Type.Integer()),
    totalNumberOfEntriesAvailable: Type.Optional(Type.Integer()),
  },
  { ref: 'AttachmentArchive', additionalProperties: false },
)

export type AttachmentArchive = Static<typeof AttachmentArchiveSchema>

export const AttachmentArchiveImplSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AttachmentArchiveEntrySchema, {
        description: 'The list of the items included in the archive.',
      }),
    ),
    totalEntryCount: Type.Optional(
      Type.Integer({ description: 'The number of items in the archive.' }),
    ),
  },
  { ref: 'AttachmentArchiveImpl', additionalProperties: false },
)

export type AttachmentArchiveImpl = Static<typeof AttachmentArchiveImplSchema>

export const AttachmentArchiveItemReadableSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({ description: 'The position of the item within the archive.', readOnly: true }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The label for the archive item.', readOnly: true }),
    ),
    mediaType: Type.Optional(
      Type.String({ description: 'The MIME type of the archive item.', readOnly: true }),
    ),
    path: Type.Optional(
      Type.String({ description: 'The path of the archive item.', readOnly: true }),
    ),
    size: Type.Optional(
      Type.String({ description: 'The size of the archive item.', readOnly: true }),
    ),
  },
  {
    ref: 'AttachmentArchiveItemReadable',
    additionalProperties: false,
    description: 'Metadata for an item in an attachment archive.',
  },
)

export type AttachmentArchiveItemReadable = Static<typeof AttachmentArchiveItemReadableSchema>

export const AttachmentArchiveMetadataReadableSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AttachmentArchiveItemReadableSchema, {
        description: 'The list of the items included in the archive.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the attachment.', readOnly: true })),
    mediaType: Type.Optional(
      Type.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the archive file.', readOnly: true }),
    ),
    totalEntryCount: Type.Optional(
      Type.Integer({ description: 'The number of items included in the archive.', readOnly: true }),
    ),
  },
  {
    ref: 'AttachmentArchiveMetadataReadable',
    additionalProperties: false,
    description: 'Metadata for an archive (for example a zip) and its contents.',
  },
)

export type AttachmentArchiveMetadataReadable = Static<
  typeof AttachmentArchiveMetadataReadableSchema
>

export const ListWrapperCallbackApplicationRoleSchema = Type.Object(
  {},
  { ref: 'ListWrapperCallbackApplicationRole', additionalProperties: false },
)

export type ListWrapperCallbackApplicationRole = Static<
  typeof ListWrapperCallbackApplicationRoleSchema
>

export const SimpleListWrapperApplicationRoleSchema = Type.Object(
  {
    callback: Type.Optional(ListWrapperCallbackApplicationRoleSchema),
    items: Type.Optional(Type.Array(ApplicationRoleSchema)),
    'max-results': Type.Optional(Type.Integer()),
    pagingCallback: Type.Optional(ListWrapperCallbackApplicationRoleSchema),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'SimpleListWrapperApplicationRole', additionalProperties: false },
)

export type SimpleListWrapperApplicationRole = Static<typeof SimpleListWrapperApplicationRoleSchema>

export const ListWrapperCallbackGroupNameSchema = Type.Object(
  {},
  { ref: 'ListWrapperCallbackGroupName', additionalProperties: false },
)

export type ListWrapperCallbackGroupName = Static<typeof ListWrapperCallbackGroupNameSchema>

export const SimpleListWrapperGroupNameSchema = Type.Object(
  {
    callback: Type.Optional(ListWrapperCallbackGroupNameSchema),
    items: Type.Optional(Type.Array(GroupNameSchema)),
    'max-results': Type.Optional(Type.Integer()),
    pagingCallback: Type.Optional(ListWrapperCallbackGroupNameSchema),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'SimpleListWrapperGroupName', additionalProperties: false },
)

export type SimpleListWrapperGroupName = Static<typeof SimpleListWrapperGroupNameSchema>

export const UserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
      }),
    ),
    accountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('atlassian'),
          Type.Literal('app'),
          Type.Literal('customer'),
          Type.Literal('unknown'),
        ],
        {
          description:
            'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
          readOnly: true,
        },
      ),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    appType: Type.Optional(
      Type.String({
        description:
          "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
        readOnly: true,
      }),
    ),
    applicationRoles: Type.Optional(SimpleListWrapperApplicationRoleSchema),
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional user details in the response.',
        readOnly: true,
      }),
    ),
    groups: Type.Optional(SimpleListWrapperGroupNameSchema),
    guest: Type.Optional(
      Type.Boolean({ description: 'Whether the user is a guest.', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the user.', readOnly: true }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'User',
    additionalProperties: false,
    description:
      "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export type User = Static<typeof UserSchema>

export const AttachmentMetadataSchema = Type.Object(
  {
    author: Type.Optional(UserSchema),
    content: Type.Optional(
      Type.String({ description: 'The URL of the attachment.', readOnly: true }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The datetime the attachment was created.',
        readOnly: true,
      }),
    ),
    filename: Type.Optional(
      Type.String({ description: 'The name of the attachment file.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the attachment.', readOnly: true })),
    mimeType: Type.Optional(
      Type.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'Additional properties of the attachment.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the attachment metadata details.',
        readOnly: true,
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the attachment.', readOnly: true }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        description: 'The URL of a thumbnail representing the attachment.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AttachmentMetadata',
    additionalProperties: false,
    description: 'Metadata for an issue attachment.',
  },
)

export type AttachmentMetadata = Static<typeof AttachmentMetadataSchema>

export const AttachmentSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the ability to add attachments is enabled.',
        readOnly: true,
      }),
    ),
    uploadLimit: Type.Optional(
      Type.Integer({
        description: 'The maximum size of attachments permitted, in bytes.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AttachmentSettings',
    additionalProperties: false,
    description: "Details of the instance's attachment settings.",
  },
)

export type AttachmentSettings = Static<typeof AttachmentSettingsSchema>

export const AuditUserAvatarUrlsSchema = Type.Object(
  {
    '16x16': Type.Optional(Type.String({ format: 'uri' })),
    '24x24': Type.Optional(Type.String({ format: 'uri' })),
    '32x32': Type.Optional(Type.String({ format: 'uri' })),
    '48x48': Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'AuditUserAvatarUrls', additionalProperties: false },
)

export type AuditUserAvatarUrls = Static<typeof AuditUserAvatarUrlsSchema>

export const AuditUserSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    active: Type.Optional(Type.Boolean()),
    avatarUrls: Type.Optional(AuditUserAvatarUrlsSchema),
    displayName: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    self: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'AuditUser', additionalProperties: false },
)

export type AuditUser = Static<typeof AuditUserSchema>

export const AuditEntrySchema = Type.Object(
  {
    caller: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String()),
    filterId: Type.Optional(Type.String()),
    jql: Type.Optional(Type.String()),
    requestUrl: Type.Optional(Type.String()),
    user: Type.Optional(AuditUserSchema),
    userAgent: Type.Optional(Type.String()),
    validationMessage: Type.Optional(Type.String()),
  },
  { ref: 'AuditEntry', additionalProperties: false },
)

export type AuditEntry = Static<typeof AuditEntrySchema>

export const AuditPageSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(AuditEntrySchema)),
    isLast: Type.Optional(Type.Boolean()),
    nextPageToken: Type.Optional(Type.String()),
    nextPageURL: Type.Optional(Type.String()),
  },
  { ref: 'AuditPage', additionalProperties: false },
)

export type AuditPage = Static<typeof AuditPageSchema>

export const ChangedValueBeanSchema = Type.Object(
  {
    changedFrom: Type.Optional(
      Type.String({ description: 'The value of the field before the change.', readOnly: true }),
    ),
    changedTo: Type.Optional(
      Type.String({ description: 'The value of the field after the change.', readOnly: true }),
    ),
    fieldName: Type.Optional(
      Type.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
  },
  {
    ref: 'ChangedValueBean',
    additionalProperties: false,
    description: 'Details of names changed in the record event.',
  },
)

export type ChangedValueBean = Static<typeof ChangedValueBeanSchema>

export const AuditRecordBeanSchema = Type.Object(
  {
    associatedItems: Type.Optional(
      Type.Array(AssociatedItemBeanSchema, {
        description: 'The list of items associated with the changed record.',
        readOnly: true,
      }),
    ),
    authorKey: Type.Optional(
      Type.String({
        description:
          'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
        readOnly: true,
      }),
    ),
    changedValues: Type.Optional(
      Type.Array(ChangedValueBeanSchema, {
        description: 'The list of values changed in the record event.',
        readOnly: true,
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time on which the audit record was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the audit record.', readOnly: true }),
    ),
    eventSource: Type.Optional(
      Type.String({ description: 'The event the audit record originated from.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the audit record.', readOnly: true })),
    objectItem: Type.Optional(AssociatedItemBeanSchema),
    remoteAddress: Type.Optional(
      Type.String({
        description:
          'The URL of the computer where the creation of the audit record was initiated.',
        readOnly: true,
      }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'The summary of the audit record.', readOnly: true }),
    ),
  },
  { ref: 'AuditRecordBean', additionalProperties: false, description: 'An audit record.' },
)

export type AuditRecordBean = Static<typeof AuditRecordBeanSchema>

export const AuditRecordsSchema = Type.Object(
  {
    limit: Type.Optional(
      Type.Integer({
        description: 'The requested or default limit on the number of audit items to be returned.',
        readOnly: true,
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description: 'The number of audit items skipped before the first item in this list.',
        readOnly: true,
      }),
    ),
    records: Type.Optional(
      Type.Array(AuditRecordBeanSchema, {
        description: 'The list of audit items.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of audit items returned.', readOnly: true }),
    ),
  },
  {
    ref: 'AuditRecords',
    additionalProperties: false,
    description: 'Container for a list of audit records.',
  },
)

export type AuditRecords = Static<typeof AuditRecordsSchema>

export const AutoCompleteSuggestionSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of a suggested item.' })),
  },
  {
    ref: 'AutoCompleteSuggestion',
    additionalProperties: false,
    description: 'A field auto-complete suggestion.',
  },
)

export type AutoCompleteSuggestion = Static<typeof AutoCompleteSuggestionSchema>

export const AutoCompleteSuggestionsSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(AutoCompleteSuggestionSchema, { description: 'The list of suggested item.' }),
    ),
  },
  {
    ref: 'AutoCompleteSuggestions',
    additionalProperties: false,
    description: 'The results from a JQL query.',
  },
)

export type AutoCompleteSuggestions = Static<typeof AutoCompleteSuggestionsSchema>

export const AvailableDashboardGadgetSchema = Type.Object(
  {
    moduleKey: Type.Optional(
      Type.String({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    title: Type.String({ description: 'The title of the gadget.', readOnly: true }),
    uri: Type.Optional(Type.String({ description: 'The URI of the gadget type.', readOnly: true })),
  },
  {
    ref: 'AvailableDashboardGadget',
    additionalProperties: false,
    description: 'The details of the available dashboard gadget.',
  },
)

export type AvailableDashboardGadget = Static<typeof AvailableDashboardGadgetSchema>

export const AvailableDashboardGadgetsResponseSchema = Type.Object(
  {
    gadgets: Type.Array(AvailableDashboardGadgetSchema, {
      description: 'The list of available gadgets.',
      readOnly: true,
    }),
  },
  {
    ref: 'AvailableDashboardGadgetsResponse',
    additionalProperties: false,
    description: 'The list of available gadgets.',
  },
)

export type AvailableDashboardGadgetsResponse = Static<
  typeof AvailableDashboardGadgetsResponseSchema
>

export const AvailableWorkflowConnectRuleSchema = Type.Object(
  {
    addonKey: Type.Optional(Type.String({ description: 'The add-on providing the rule.' })),
    createUrl: Type.Optional(
      Type.String({ description: 'The URL creation path segment defined in the Connect module.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The rule description.' })),
    editUrl: Type.Optional(
      Type.String({ description: 'The URL edit path segment defined in the Connect module.' }),
    ),
    moduleKey: Type.Optional(Type.String({ description: 'The module providing the rule.' })),
    name: Type.Optional(Type.String({ description: 'The rule name.' })),
    ruleKey: Type.Optional(Type.String({ description: 'The rule key.' })),
    ruleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Condition'),
          Type.Literal('Validator'),
          Type.Literal('Function'),
          Type.Literal('Screen'),
        ],
        { description: 'The rule type.' },
      ),
    ),
    viewUrl: Type.Optional(
      Type.String({ description: 'The URL view path segment defined in the Connect module.' }),
    ),
  },
  {
    ref: 'AvailableWorkflowConnectRule',
    additionalProperties: false,
    description: 'The Connect provided ecosystem rules available.',
  },
)

export type AvailableWorkflowConnectRule = Static<typeof AvailableWorkflowConnectRuleSchema>

export const AvailableWorkflowForgeRuleSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The rule description.' })),
    id: Type.Optional(Type.String({ description: 'The unique ARI of the forge rule type.' })),
    name: Type.Optional(Type.String({ description: 'The rule name.' })),
    ruleKey: Type.Optional(Type.String({ description: 'The rule key.' })),
    ruleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Condition'),
          Type.Literal('Validator'),
          Type.Literal('Function'),
          Type.Literal('Screen'),
        ],
        { description: 'The rule type.' },
      ),
    ),
  },
  {
    ref: 'AvailableWorkflowForgeRule',
    additionalProperties: false,
    description: 'The Forge provided ecosystem rules available.',
  },
)

export type AvailableWorkflowForgeRule = Static<typeof AvailableWorkflowForgeRuleSchema>

export const AvailableWorkflowSystemRuleSchema = Type.Object(
  {
    description: Type.String({ description: 'The rule description.' }),
    incompatibleRuleKeys: Type.Array(
      Type.String({ description: 'List of rules that conflict with this one.' }),
      { description: 'List of rules that conflict with this one.' },
    ),
    isAvailableForInitialTransition: Type.Boolean({
      description: 'Whether the rule can be added added to an initial transition.',
    }),
    isVisible: Type.Boolean({ description: 'Whether the rule is visible.' }),
    name: Type.String({ description: 'The rule name.' }),
    ruleKey: Type.String({ description: 'The rule key.' }),
    ruleType: Type.Union(
      [
        Type.Literal('Condition'),
        Type.Literal('Validator'),
        Type.Literal('Function'),
        Type.Literal('Screen'),
      ],
      { description: 'The rule type.' },
    ),
  },
  {
    ref: 'AvailableWorkflowSystemRule',
    additionalProperties: false,
    description: 'The Atlassian provided system rules available.',
  },
)

export type AvailableWorkflowSystemRule = Static<typeof AvailableWorkflowSystemRuleSchema>

export const AvailableWorkflowTriggerTypesSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the trigger rule.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the trigger rule.' })),
    type: Type.Optional(Type.String({ description: 'The type identifier of trigger rule.' })),
  },
  {
    ref: 'AvailableWorkflowTriggerTypes',
    additionalProperties: false,
    description: 'The list of available trigger types.',
  },
)

export type AvailableWorkflowTriggerTypes = Static<typeof AvailableWorkflowTriggerTypesSchema>

export const AvailableWorkflowTriggersSchema = Type.Object(
  {
    availableTypes: Type.Array(AvailableWorkflowTriggerTypesSchema, {
      description: 'The list of available trigger types.',
    }),
    ruleKey: Type.String({ description: 'The rule key of the rule.' }),
  },
  {
    ref: 'AvailableWorkflowTriggers',
    additionalProperties: false,
    description: 'The trigger rules available.',
  },
)

export type AvailableWorkflowTriggers = Static<typeof AvailableWorkflowTriggersSchema>

export const AvatarSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.String({
        description: 'The file name of the avatar icon. Returned for system avatars.',
        readOnly: true,
      }),
    ),
    id: Type.String({ description: 'The ID of the avatar.' }),
    isDeletable: Type.Optional(
      Type.Boolean({ description: 'Whether the avatar can be deleted.', readOnly: true }),
    ),
    isSelected: Type.Optional(
      Type.Boolean({
        description:
          "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
        readOnly: true,
      }),
    ),
    isSystemAvatar: Type.Optional(
      Type.Boolean({ description: 'Whether the avatar is a system avatar.', readOnly: true }),
    ),
    owner: Type.Optional(
      Type.String({
        description:
          'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
        readOnly: true,
      }),
    ),
    urls: Type.Optional(
      Type.Record(Type.String(), Type.String({ format: 'uri', readOnly: true }), {
        description: 'The list of avatar icon URLs.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Avatar', description: 'Details of an avatar.' },
)

export type Avatar = Static<typeof AvatarSchema>

export const AvatarsSchema = Type.Object(
  {
    custom: Type.Optional(
      Type.Array(AvatarSchema, { description: 'Custom avatars list.', readOnly: true }),
    ),
    system: Type.Optional(
      Type.Array(AvatarSchema, { description: 'System avatars list.', readOnly: true }),
    ),
  },
  {
    ref: 'Avatars',
    additionalProperties: false,
    description: 'Details about system and custom avatars.',
  },
)

export type Avatars = Static<typeof AvatarsSchema>

export const ProjectCreateResourceIdentifierSchema = Type.Object(
  {
    anID: Type.Optional(Type.Boolean()),
    areference: Type.Optional(Type.Boolean()),
    entityId: Type.Optional(Type.String()),
    entityType: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('id'), Type.Literal('ref')])),
  },
  {
    ref: 'ProjectCreateResourceIdentifier',
    additionalProperties: false,
    description:
      'Every project-created entity has an ID that must be unique within the scope of the project creation. PCRI (Project Create Resource Identifier) is a standard format for creating IDs and references to other project entities. PCRI format is defined as follows: pcri:\\[entityType\\]:\\[type\\]:\\[entityId\\] entityType - the type of an entity, e.g. status, role, workflow type - PCRI type, either `id` - The ID of an entity that already exists in the target site, or `ref` - A unique reference to an entity that is being created entityId - entity identifier, if type is `id` - must be an existing entity ID that exists in the Jira site, if `ref` - must be unique across all entities in the scope of this project template creation',
    examples: ['pcri:permissionScheme:id:10001'],
  },
)

export type ProjectCreateResourceIdentifier = Static<typeof ProjectCreateResourceIdentifierSchema>

export const BoardColumnPayloadSchema = Type.Object(
  {
    maximumIssueConstraint: Type.Optional(
      Type.Integer({ description: 'The maximum issue constraint for the column' }),
    ),
    minimumIssueConstraint: Type.Optional(
      Type.Integer({ description: 'The minimum issue constraint for the column' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the column', examples: ['TODO'] })),
    statusIds: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, {
        description: 'The status IDs for the column',
        examples: ['pcri:status:ref:done'],
      }),
    ),
  },
  {
    ref: 'BoardColumnPayload',
    additionalProperties: false,
    description: 'The payload for creating a board column',
  },
)

export type BoardColumnPayload = Static<typeof BoardColumnPayloadSchema>

export const BoardFeaturePayloadSchema = Type.Object(
  {
    featureKey: Type.Optional(
      Type.Union([Type.Literal('ESTIMATION'), Type.Literal('SPRINTS')], {
        description: 'The key of the feature',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether the feature should be turned on or off',
      }),
    ),
  },
  {
    ref: 'BoardFeaturePayload',
    additionalProperties: false,
    description: 'The payload for setting a board feature',
  },
)

export type BoardFeaturePayload = Static<typeof BoardFeaturePayloadSchema>

export const BoardFeaturesPayloadSchema = Type.Union([
  Type.Object(
    {
      boardFeatures: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Array(BoardFeaturePayloadSchema, {
            description: 'A map of board PCRIs to the list of features to enable on each board.',
          }),
          { description: 'A map of board PCRIs to the list of features to enable on each board.' },
        ),
      ),
    },
    {
      ref: 'BoardFeaturesPayload',
      additionalProperties: false,
      description:
        'Configuration of features for one or more boards. Replaces the deprecated features field on BoardPayload',
    },
  ),
  Type.Null(),
])

export type BoardFeaturesPayload = Static<typeof BoardFeaturesPayloadSchema>

export const CardLayoutSchema = Type.Object(
  {
    showDaysInColumn: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether to show days in column',
        default: false,
      }),
    ),
  },
  { ref: 'CardLayout', additionalProperties: false, description: 'Card layout configuration.' },
)

export type CardLayout = Static<typeof CardLayoutSchema>

export const CardLayoutFieldSchema = Type.Object(
  {
    fieldId: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    mode: Type.Optional(Type.Union([Type.Literal('PLAN'), Type.Literal('WORK')])),
    position: Type.Optional(Type.Integer()),
  },
  {
    ref: 'CardLayoutField',
    additionalProperties: false,
    description: 'Card layout settings of the board',
  },
)

export type CardLayoutField = Static<typeof CardLayoutFieldSchema>

export const QuickFilterPayloadSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the quick filter' })),
    jqlQuery: Type.Optional(Type.String({ description: 'The jql query for the quick filter' })),
    name: Type.Optional(Type.String({ description: 'The name of the quick filter' })),
  },
  {
    ref: 'QuickFilterPayload',
    additionalProperties: false,
    description: 'The payload for defining quick filters',
  },
)

export type QuickFilterPayload = Static<typeof QuickFilterPayloadSchema>

export const SwimlanePayloadSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the quick filter' })),
    jqlQuery: Type.Optional(Type.String({ description: 'The jql query for the quick filter' })),
    name: Type.Optional(Type.String({ description: 'The name of the quick filter' })),
  },
  {
    ref: 'SwimlanePayload',
    additionalProperties: false,
    description: 'The payload for custom swimlanes',
  },
)

export type SwimlanePayload = Static<typeof SwimlanePayloadSchema>

export const SwimlanesPayloadSchema = Type.Object(
  {
    customSwimlanes: Type.Optional(
      Type.Array(SwimlanePayloadSchema, { description: 'The custom swimlane definitions.' }),
    ),
    defaultCustomSwimlaneName: Type.Optional(
      Type.String({
        description:
          "The name of the custom swimlane to use for work items that don't match any other swimlanes.",
      }),
    ),
    swimlaneStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('custom'),
          Type.Literal('parentChild'),
          Type.Literal('assignee'),
          Type.Literal('assigneeUnassignedFirst'),
          Type.Literal('epic'),
          Type.Literal('project'),
          Type.Literal('issueparent'),
          Type.Literal('issuechildren'),
          Type.Literal('request_type'),
        ],
        { description: 'The swimlane strategy for the board.' },
      ),
    ),
  },
  {
    ref: 'SwimlanesPayload',
    additionalProperties: false,
    description: 'The payload for customising a swimlanes on a board',
  },
)

export type SwimlanesPayload = Static<typeof SwimlanesPayloadSchema>

export const NonWorkingDaySchema = Type.Object(
  { id: Type.Optional(Type.Integer()), iso8601Date: Type.Optional(Type.String()) },
  { ref: 'NonWorkingDay', additionalProperties: false },
)

export type NonWorkingDay = Static<typeof NonWorkingDaySchema>

export const WorkingDaysConfigSchema = Type.Object(
  {
    friday: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    monday: Type.Optional(Type.Boolean()),
    nonWorkingDays: Type.Optional(Type.Array(NonWorkingDaySchema, { uniqueItems: true })),
    saturday: Type.Optional(Type.Boolean()),
    sunday: Type.Optional(Type.Boolean()),
    thursday: Type.Optional(Type.Boolean()),
    timezoneId: Type.Optional(Type.String()),
    tuesday: Type.Optional(Type.Boolean()),
    wednesday: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'WorkingDaysConfig',
    additionalProperties: false,
    description: 'Working days configuration',
  },
)

export type WorkingDaysConfig = Static<typeof WorkingDaysConfigSchema>

export const BoardPayloadSchema = Type.Object(
  {
    boardFilterJQL: Type.Optional(
      Type.String({
        description:
          "Takes in a JQL string to create a new filter. If no value is provided, it'll default to a JQL filter for the project creating",
        examples: ["project = 'My Project'"],
      }),
    ),
    cardColorStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('ISSUE_TYPE'),
          Type.Literal('REQUEST_TYPE'),
          Type.Literal('ASSIGNEE'),
          Type.Literal('PRIORITY'),
          Type.Literal('NONE'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'Card color settings of the board' },
      ),
    ),
    cardLayout: Type.Optional(CardLayoutSchema),
    cardLayouts: Type.Optional(
      Type.Array(CardLayoutFieldSchema, { description: 'Card layout settings of the board' }),
    ),
    columns: Type.Optional(
      Type.Array(BoardColumnPayloadSchema, { description: 'The columns of the board' }),
    ),
    enableCardCover: Type.Optional(
      Type.Boolean({ description: 'Whether to enable the card cover option on this board' }),
    ),
    features: Type.Optional(
      Type.Array(BoardFeaturePayloadSchema, {
        description:
          'Feature settings for the board. Deprecated: use boardFeatures capability instead.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the board' })),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    quickFilters: Type.Optional(
      Type.Array(QuickFilterPayloadSchema, { description: 'The quick filters for the board.' }),
    ),
    supportsSprint: Type.Optional(
      Type.Boolean({ description: 'Whether sprints are supported on the board', default: true }),
    ),
    swimlanes: Type.Optional(SwimlanesPayloadSchema),
    workingDaysConfig: Type.Optional(WorkingDaysConfigSchema),
  },
  {
    ref: 'BoardPayload',
    additionalProperties: false,
    description: 'The payload for creating a board',
  },
)

export type BoardPayload = Static<typeof BoardPayloadSchema>

export const BoardsPayloadSchema = Type.Union([
  Type.Object(
    {
      boards: Type.Optional(
        Type.Array(BoardPayloadSchema, {
          description: 'The boards to be associated with the project.',
        }),
      ),
    },
    { ref: 'BoardsPayload', additionalProperties: false },
  ),
  Type.Null(),
])

export type BoardsPayload = Static<typeof BoardsPayloadSchema>

export const BulkAgentSessionInvocationSchema = Type.Object(
  {
    agentId: Type.String({
      description: 'Rovo agent ID.',
      examples: ['0010fa86-cd74-46eb-a2ee-229a98250b9c'],
    }),
    issueId: Type.String({ description: 'Numeric issue ID as a string.', examples: ['10001'] }),
    requestId: Type.String({ format: 'uuid', description: 'Unique per-item UUID.' }),
    userPrompt: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional prompt for this invocation.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BulkAgentSessionInvocation',
    additionalProperties: false,
    description: 'One agent-session invocation for an issue.',
  },
)

export type BulkAgentSessionInvocation = Static<typeof BulkAgentSessionInvocationSchema>

export const BulkAgentSessionItemErrorSchema = Type.Union([
  Type.Object(
    {
      message: Type.Optional(Type.String({ description: 'Error message.' })),
      statusCode: Type.Optional(Type.Integer({ description: 'HTTP status code.' })),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('AGENT_NOT_ASSIGNABLE'),
            Type.Literal('AGENT_NOT_FOUND'),
            Type.Literal('INVALID_REQUEST_ID'),
            Type.Literal('ISSUE_NOT_FOUND'),
            Type.Literal('IDEMPOTENCY_CONFLICT'),
            Type.Literal('ISSUE_VERSION_MISSING'),
            Type.Literal('ISSUE_ACCESS_DENIED'),
            Type.Literal('RATE_LIMITED'),
            Type.Literal('CONCURRENCY_SATURATED'),
            Type.Literal('AGENT_TRIGGER_FAILED'),
            Type.Literal('IDEMPOTENCY_ERROR'),
            Type.Literal('PRIOR_ATTEMPT_FAILED'),
            Type.Literal('SESSION_NOT_STARTED'),
            Type.Literal('IN_DOUBT'),
            Type.Literal('UNEXPECTED_ERROR'),
          ],
          { description: 'Error type.' },
        ),
      ),
    },
    {
      ref: 'BulkAgentSessionItemError',
      additionalProperties: false,
      description: 'An item-level error inside an HTTP 200 response.',
    },
  ),
  Type.Null(),
])

export type BulkAgentSessionItemError = Static<typeof BulkAgentSessionItemErrorSchema>

export const BulkAgentSessionOutcomeSchema = Type.Object(
  {
    agentId: Type.Optional(Type.String({ description: "The caller's Rovo agent ID." })),
    conversationId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Conversation ID for STARTED or ALREADY\\_STARTED only.' }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(BulkAgentSessionItemErrorSchema),
    issueId: Type.Optional(Type.String({ description: 'Numeric issue ID.', examples: ['10001'] })),
    requestId: Type.Optional(
      Type.String({
        description: 'The per-item requestId for batch; the shared clientMutationId for uniform.',
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('STARTED'),
          Type.Literal('ALREADY_STARTED'),
          Type.Literal('FAILED'),
          Type.Literal('RATE_LIMITED'),
          Type.Literal('IN_DOUBT'),
        ],
        {
          description:
            'STARTED: session started; ALREADY\\_STARTED: recorded successful retry; FAILED: invocation failed; RATE\\_LIMITED: admission denied; IN\\_DOUBT: start could not be confirmed.',
        },
      ),
    ),
  },
  {
    ref: 'BulkAgentSessionOutcome',
    additionalProperties: false,
    description: 'The start outcome for one invocation.',
  },
)

export type BulkAgentSessionOutcome = Static<typeof BulkAgentSessionOutcomeSchema>

export const BulkAgentSessionsResponseSchema = Type.Object(
  {
    alreadyStartedCount: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of ALREADY\\_STARTED items.' }),
    ),
    failedCount: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of FAILED and IN\\_DOUBT items.' }),
    ),
    rateLimitedCount: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of RATE\\_LIMITED items.' }),
    ),
    results: Type.Optional(
      Type.Array(BulkAgentSessionOutcomeSchema, { description: 'One outcome per requested item.' }),
    ),
    startedCount: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of STARTED items.' }),
    ),
    success: Type.Optional(
      Type.Boolean({
        description:
          'True when startedCount or alreadyStartedCount is greater than zero. Does not indicate that every item succeeded.',
      }),
    ),
  },
  {
    ref: 'BulkAgentSessionsResponse',
    additionalProperties: false,
    description: "Session-start outcomes, not completion of the agent's work.",
  },
)

export type BulkAgentSessionsResponse = Static<typeof BulkAgentSessionsResponseSchema>

export const BulkChangeOwnerDetailsSchema = Type.Object(
  {
    autofixName: Type.Boolean({
      description:
        "Whether the name is fixed automatically if it's duplicated after changing owner.",
    }),
    newOwner: Type.String({ description: 'The account id of the new owner.' }),
  },
  {
    ref: 'BulkChangeOwnerDetails',
    additionalProperties: false,
    description: 'Details for changing owners of shareable entities',
  },
)

export type BulkChangeOwnerDetails = Static<typeof BulkChangeOwnerDetailsSchema>

export const BulkChangelogRequestBeanSchema = Type.Object(
  {
    fieldIds: Type.Optional(
      Type.Array(Type.String({ description: 'List of field IDs to filter changelogs' }), {
        minItems: 0,
        maxItems: 10,
        uniqueItems: true,
        description: 'List of field IDs to filter changelogs',
      }),
    ),
    issueIdsOrKeys: Type.Array(
      Type.String({ description: 'List of issue IDs/keys to fetch changelogs for' }),
      {
        minItems: 1,
        maxItems: 1000,
        description: 'List of issue IDs/keys to fetch changelogs for',
      },
    ),
    maxResults: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'The maximum number of items to return per page',
        default: 1000,
      }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'The cursor for pagination' })),
  },
  {
    ref: 'BulkChangelogRequestBean',
    additionalProperties: false,
    description: 'Request bean for bulk changelog retrieval',
  },
)

export type BulkChangelogRequestBean = Static<typeof BulkChangelogRequestBeanSchema>

export const HistoryMetadataParticipantSchema = Type.Object(
  {
    avatarUrl: Type.Optional(
      Type.String({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the user or system associated with a history record.',
      }),
    ),
    displayNameKey: Type.Optional(
      Type.String({
        description:
          'The key of the display name of the user or system associated with a history record.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the user or system associated with a history record.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the user or system associated with a history record.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the user or system associated with a history record.',
      }),
    ),
  },
  {
    ref: 'HistoryMetadataParticipant',
    description: 'Details of user or system associated with a issue history metadata item.',
  },
)

export type HistoryMetadataParticipant = Static<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = Type.Object(
  {
    activityDescription: Type.Optional(
      Type.String({ description: 'The activity described in the history record.' }),
    ),
    activityDescriptionKey: Type.Optional(
      Type.String({ description: 'The key of the activity described in the history record.' }),
    ),
    actor: Type.Optional(HistoryMetadataParticipantSchema),
    cause: Type.Optional(HistoryMetadataParticipantSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the history record.' }),
    ),
    descriptionKey: Type.Optional(
      Type.String({ description: 'The description key of the history record.' }),
    ),
    emailDescription: Type.Optional(
      Type.String({
        description: 'The description of the email address associated the history record.',
      }),
    ),
    emailDescriptionKey: Type.Optional(
      Type.String({
        description: 'The description key of the email address associated the history record.',
      }),
    ),
    extraData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional arbitrary information about the history record.',
      }),
    ),
    generator: Type.Optional(HistoryMetadataParticipantSchema),
    type: Type.Optional(Type.String({ description: 'The type of the history record.' })),
  },
  { ref: 'HistoryMetadata', description: 'Details of issue history metadata.' },
)

export type HistoryMetadata = Static<typeof HistoryMetadataSchema>

export const ChangeDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: Type.Optional(
      Type.String({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: Type.Optional(
      Type.String({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: Type.Optional(
      Type.String({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: Type.Optional(
      Type.String({
        description: 'The details of the original value as a string.',
        readOnly: true,
      }),
    ),
    to: Type.Optional(
      Type.String({ description: 'The details of the new value.', readOnly: true }),
    ),
    toString: Type.Optional(
      Type.String({ description: 'The details of the new value as a string.', readOnly: true }),
    ),
  },
  { ref: 'ChangeDetails', additionalProperties: false, description: 'A change item.' },
)

export type ChangeDetails = Static<typeof ChangeDetailsSchema>

export const ChangelogSchema = Type.Object(
  {
    author: Type.Optional(UserDetailsSchema),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which the change took place.',
        readOnly: true,
      }),
    ),
    historyMetadata: Type.Optional(HistoryMetadataSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the changelog.', readOnly: true })),
    items: Type.Optional(
      Type.Array(ChangeDetailsSchema, {
        description: 'The list of items changed.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Changelog',
    additionalProperties: false,
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  },
)

export type Changelog = Static<typeof ChangelogSchema>

export const IssueChangeLogSchema = Type.Object(
  {
    changeHistories: Type.Optional(
      Type.Array(ChangelogSchema, {
        description: 'List of changelogs that belongs to given issueId.',
        readOnly: true,
      }),
    ),
    issueId: Type.Optional(Type.String({ description: 'The ID of the issue.', readOnly: true })),
  },
  {
    ref: 'IssueChangeLog',
    additionalProperties: false,
    description: 'List of changelogs that belong to single issue',
  },
)

export type IssueChangeLog = Static<typeof IssueChangeLogSchema>

export const BulkChangelogResponseBeanSchema = Type.Object(
  {
    issueChangeLogs: Type.Optional(
      Type.Array(IssueChangeLogSchema, {
        description: 'The list of issues changelogs.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page, this token will be null.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BulkChangelogResponseBean',
    additionalProperties: false,
    description: 'A page of changelogs which is designed to handle multiple issues',
  },
)

export type BulkChangelogResponseBean = Static<typeof BulkChangelogResponseBeanSchema>

export const BulkContextualConfigurationSchema = Type.Object(
  {
    configuration: Type.Optional(Type.Any({ description: 'The field configuration.' })),
    customFieldId: Type.String({ description: 'The ID of the custom field.' }),
    fieldContextId: Type.String({
      description: 'The ID of the field context the configuration is associated with.',
      readOnly: true,
    }),
    id: Type.String({ description: 'The ID of the configuration.' }),
    schema: Type.Optional(Type.Any({ description: 'The field value schema.' })),
  },
  {
    ref: 'BulkContextualConfiguration',
    additionalProperties: false,
    description: 'Details of the contextual configuration for a custom field.',
  },
)

export type BulkContextualConfiguration = Static<typeof BulkContextualConfigurationSchema>

export const CustomFieldOptionCreateSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean({ description: 'Whether the option is disabled.' })),
    optionId: Type.Optional(
      Type.String({ description: 'For cascading options, the ID of a parent option.' }),
    ),
    value: Type.String({ description: 'The value of the custom field option.' }),
  },
  {
    ref: 'CustomFieldOptionCreate',
    additionalProperties: false,
    description: 'Details of a custom field option to create.',
  },
)

export type CustomFieldOptionCreate = Static<typeof CustomFieldOptionCreateSchema>

export const BulkCustomFieldOptionCreateRequestSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(CustomFieldOptionCreateSchema, { description: 'Details of options to create.' }),
    ),
  },
  {
    ref: 'BulkCustomFieldOptionCreateRequest',
    additionalProperties: false,
    description: 'Details of the options to create for a custom field.',
    writeOnly: true,
  },
)

export type BulkCustomFieldOptionCreateRequest = Static<
  typeof BulkCustomFieldOptionCreateRequestSchema
>

export const CustomFieldOptionUpdateSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean({ description: 'Whether the option is disabled.' })),
    id: Type.String({ description: 'The ID of the custom field option.' }),
    value: Type.Optional(Type.String({ description: 'The value of the custom field option.' })),
  },
  {
    ref: 'CustomFieldOptionUpdate',
    additionalProperties: false,
    description: 'Details of a custom field option for a context.',
  },
)

export type CustomFieldOptionUpdate = Static<typeof CustomFieldOptionUpdateSchema>

export const BulkCustomFieldOptionUpdateRequestSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(CustomFieldOptionUpdateSchema, {
        description: 'Details of the options to update.',
      }),
    ),
  },
  {
    ref: 'BulkCustomFieldOptionUpdateRequest',
    additionalProperties: false,
    description: 'Details of the options to update for a custom field.',
    writeOnly: true,
  },
)

export type BulkCustomFieldOptionUpdateRequest = Static<
  typeof BulkCustomFieldOptionUpdateRequestSchema
>

export const BulkEditActionErrorSchema = Type.Object(
  {
    errorMessages: Type.Array(Type.String(), { description: 'The error messages.' }),
    errors: Type.Record(Type.String(), Type.String(), { description: 'The errors.' }),
  },
  {
    ref: 'BulkEditActionError',
    additionalProperties: false,
    description: 'Errors of bulk edit action.',
  },
)

export type BulkEditActionError = Static<typeof BulkEditActionErrorSchema>

export const IssueBulkOperationsFieldOptionSchema = Type.Object(
  {},
  { ref: 'IssueBulkOperationsFieldOption', additionalProperties: false },
)

export type IssueBulkOperationsFieldOption = Static<typeof IssueBulkOperationsFieldOptionSchema>

export const IssueBulkEditFieldSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the field.' })),
    fieldOptions: Type.Optional(
      Type.Array(IssueBulkOperationsFieldOptionSchema, {
        description:
          'A list of options related to the field, applicable in contexts where multiple selections are allowed.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of the field.' })),
    isRequired: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the field is mandatory for the operation.' }),
    ),
    multiSelectFieldOptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ADD'),
          Type.Literal('REMOVE'),
          Type.Literal('REPLACE'),
          Type.Literal('REMOVE_ALL'),
        ]),
        {
          description:
            'Specifies supported actions (like add, replace, remove) on multi-select fields via an enum.',
        },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The display name of the field.' })),
    searchUrl: Type.Optional(
      Type.String({ description: 'A URL to fetch additional data for the field' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the field.' })),
    unavailableMessage: Type.Optional(
      Type.String({
        description: 'A message indicating why the field is unavailable for editing.',
      }),
    ),
  },
  { ref: 'IssueBulkEditField', additionalProperties: false },
)

export type IssueBulkEditField = Static<typeof IssueBulkEditFieldSchema>

export const BulkEditGetFieldsSchema = Type.Object(
  {
    endingBefore: Type.Optional(
      Type.String({ description: 'The end cursor for use in pagination.', readOnly: true }),
    ),
    fields: Type.Optional(
      Type.Array(IssueBulkEditFieldSchema, {
        description: 'List of all the fields',
        readOnly: true,
      }),
    ),
    startingAfter: Type.Optional(
      Type.String({ description: 'The start cursor for use in pagination.', readOnly: true }),
    ),
  },
  {
    ref: 'BulkEditGetFields',
    additionalProperties: false,
    description: 'Bulk Edit Get Fields Response.',
  },
)

export type BulkEditGetFields = Static<typeof BulkEditGetFieldsSchema>

export const ProjectComponentSchema = Type.Object(
  {
    ari: Type.Optional(
      Type.String({
        description:
          "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      }),
    ),
    assignee: Type.Optional(UserSchema),
    assigneeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROJECT_DEFAULT'),
          Type.Literal('COMPONENT_LEAD'),
          Type.Literal('PROJECT_LEAD'),
          Type.Literal('UNASSIGNED'),
        ],
        {
          description:
            'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the component. Optional when creating or updating a component.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the component.', readOnly: true }),
    ),
    isAssigneeTypeValid: Type.Optional(
      Type.Boolean({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    lead: Type.Optional(UserSchema),
    leadAccountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
        writeOnly: true,
      }),
    ),
    leadUserName: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description:
          "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
      }),
    ),
    projectId: Type.Optional(
      Type.Integer({
        description: 'The ID of the project the component is assigned to.',
        readOnly: true,
      }),
    ),
    realAssignee: Type.Optional(UserSchema),
    realAssigneeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROJECT_DEFAULT'),
          Type.Literal('COMPONENT_LEAD'),
          Type.Literal('PROJECT_LEAD'),
          Type.Literal('UNASSIGNED'),
        ],
        {
          description:
            'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
          readOnly: true,
        },
      ),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the component.', readOnly: true }),
    ),
  },
  {
    ref: 'ProjectComponent',
    additionalProperties: false,
    description: 'Details about a project component.',
  },
)

export type ProjectComponent = Static<typeof ProjectComponentSchema>

export const ProjectInsightSchema = Type.Object(
  {
    lastIssueUpdateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last issue update time.',
        readOnly: true,
      }),
    ),
    totalIssueCount: Type.Optional(
      Type.Integer({ description: 'Total issue count.', readOnly: true }),
    ),
  },
  {
    ref: 'ProjectInsight',
    additionalProperties: false,
    description: 'Additional details about a project.',
  },
)

export type ProjectInsight = Static<typeof ProjectInsightSchema>

export const SimplifiedHierarchyLevelSchema = Type.Object(
  {
    aboveLevelId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    belowLevelId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    externalUuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    hierarchyLevelNumber: Type.Optional(Type.Integer()),
    id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    issueTypeIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The issue types available in this hierarchy level.',
      }),
    ),
    level: Type.Optional(Type.Integer({ description: 'The level of this item in the hierarchy.' })),
    name: Type.Optional(Type.String({ description: 'The name of this hierarchy level.' })),
    projectConfigurationId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
  },
  { ref: 'SimplifiedHierarchyLevel', additionalProperties: false },
)

export type SimplifiedHierarchyLevel = Static<typeof SimplifiedHierarchyLevelSchema>

export const HierarchySchema = Type.Object(
  {
    baseLevelId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    levels: Type.Optional(
      Type.Array(SimplifiedHierarchyLevelSchema, {
        description: 'Details about the hierarchy level.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Hierarchy',
    additionalProperties: false,
    description: 'The project issue type hierarchy.',
  },
)

export type Hierarchy = Static<typeof HierarchySchema>

export const UpdatedProjectCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The description of the project category.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the project category.', readOnly: true }),
    ),
  },
  {
    ref: 'UpdatedProjectCategory',
    additionalProperties: false,
    description: 'A project category.',
  },
)

export type UpdatedProjectCategory = Static<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = Type.Object(
  {
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    key: Type.Optional(Type.String({ description: 'The key of the project.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the project.', readOnly: true })),
    projectCategory: Type.Optional(UpdatedProjectCategorySchema),
    projectTypeKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('product_discovery'),
        ],
        {
          description:
            'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
          readOnly: true,
        },
      ),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: Type.Optional(
      Type.Boolean({ description: 'Whether or not the project is simplified.', readOnly: true }),
    ),
  },
  { ref: 'ProjectDetails', additionalProperties: false, description: 'Details about a project.' },
)

export type ProjectDetails = Static<typeof ProjectDetailsSchema>

export const ScopeSchema = Type.Object(
  {
    project: Type.Optional(ProjectDetailsSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('PROJECT'), Type.Literal('TEMPLATE')], {
        description: 'The type of scope.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Scope',
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const IssueTypeDetailsSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({ description: "The ID of the issue type's avatar.", readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    hierarchyLevel: Type.Optional(
      Type.Integer({ description: 'Hierarchy level of the issue type.', readOnly: true }),
    ),
    iconUrl: Type.Optional(
      Type.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue type.', readOnly: true })),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(
      Type.String({ description: 'The URL of these issue type details.', readOnly: true }),
    ),
    subtask: Type.Optional(
      Type.Boolean({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueTypeDetails',
    additionalProperties: false,
    description: 'Details about an issue type.',
  },
)

export type IssueTypeDetails = Static<typeof IssueTypeDetailsSchema>

export const ProjectLandingPageInfoSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    boardId: Type.Optional(Type.Integer()),
    boardName: Type.Optional(Type.String()),
    projectKey: Type.Optional(Type.String()),
    projectType: Type.Optional(Type.String()),
    queueCategory: Type.Optional(Type.String()),
    queueId: Type.Optional(Type.Integer()),
    queueName: Type.Optional(Type.String()),
    simpleBoard: Type.Optional(Type.Boolean()),
    simplified: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'ProjectLandingPageInfo', additionalProperties: false },
)

export type ProjectLandingPageInfo = Static<typeof ProjectLandingPageInfoSchema>

export const ProjectPermissionsSchema = Type.Object(
  {
    canEdit: Type.Optional(
      Type.Boolean({
        description: 'Whether the logged user can edit the project.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ProjectPermissions',
    additionalProperties: false,
    description: 'Permissions which a user has on a project.',
  },
)

export type ProjectPermissions = Static<typeof ProjectPermissionsSchema>

export const ProjectCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the project category.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the project category. Required on create, optional on update.',
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the project category.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProjectCategory', additionalProperties: false, description: 'A project category.' },
)

export type ProjectCategory = Static<typeof ProjectCategorySchema>

export const VersionApproverSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The Atlassian account ID of the approver.', readOnly: true }),
    ),
    declineReason: Type.Optional(
      Type.String({
        description: 'A description of why the user is declining the approval.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of what the user is approving within the specified version.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the approval, which can be *PENDING*, *APPROVED*, or *DECLINED*',
        readOnly: true,
      }),
    ),
  },
  { ref: 'VersionApprover', description: 'Contains details about a version approver.' },
)

export type VersionApprover = Static<typeof VersionApproverSchema>

export const VersionIssuesStatusSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Integer({ description: 'Count of issues with status *done*.', readOnly: true }),
    ),
    inProgress: Type.Optional(
      Type.Integer({ description: 'Count of issues with status *in progress*.', readOnly: true }),
    ),
    toDo: Type.Optional(
      Type.Integer({ description: 'Count of issues with status *to do*.', readOnly: true }),
    ),
    unmapped: Type.Optional(
      Type.Integer({
        description: 'Count of issues with a status other than *to do*, *in progress*, and *done*.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VersionIssuesStatus',
    description: 'Counts of the number of issues in various statuses.',
  },
)

export type VersionIssuesStatus = Static<typeof VersionIssuesStatusSchema>

export const SimpleLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    iconClass: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    styleClass: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SimpleLink',
    additionalProperties: false,
    description: 'Details about the operations available in this version.',
  },
)

export type SimpleLink = Static<typeof SimpleLinkSchema>

export const VersionSchema = Type.Object(
  {
    approvers: Type.Optional(
      Type.Array(VersionApproverSchema, {
        description:
          'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
        readOnly: true,
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the version is archived. Optional when creating or updating a version.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
      }),
    ),
    driver: Type.Optional(
      Type.String({
        description:
          'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
      }),
    ),
    expand: Type.Optional(
      Type.String({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the version.', readOnly: true })),
    issuesStatusForFixVersion: Type.Optional(VersionIssuesStatusSchema),
    moveUnfixedIssuesTo: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(SimpleLinkSchema, {
        description:
          'If the expand option `operations` is used, returns the list of operations available for this version.',
        readOnly: true,
      }),
    ),
    overdue: Type.Optional(
      Type.Boolean({ description: 'Indicates that the version is overdue.', readOnly: true }),
    ),
    project: Type.Optional(Type.String({ description: 'Deprecated. Use `projectId`.' })),
    projectId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
      }),
    ),
    releaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    released: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the version.', readOnly: true }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    userReleaseDate: Type.Optional(
      Type.String({
        description:
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
    userStartDate: Type.Optional(
      Type.String({
        description:
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'Version', additionalProperties: false, description: 'Details about a project version.' },
)

export type Version = Static<typeof VersionSchema>

export const ProjectSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether the project is archived.', readOnly: true }),
    ),
    archivedBy: Type.Optional(UserSchema),
    archivedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the project was archived.',
        readOnly: true,
      }),
    ),
    assigneeType: Type.Optional(
      Type.Union([Type.Literal('PROJECT_LEAD'), Type.Literal('UNASSIGNED')], {
        description: 'The default assignee when creating issues for this project.',
        readOnly: true,
      }),
    ),
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    components: Type.Optional(
      Type.Array(ProjectComponentSchema, {
        description: 'List of the components contained in the project.',
        readOnly: true,
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the project is marked as deleted.', readOnly: true }),
    ),
    deletedBy: Type.Optional(UserSchema),
    deletedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the project was marked as deleted.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A brief description of the project.', readOnly: true }),
    ),
    email: Type.Optional(
      Type.String({ description: 'An email address associated with the project.' }),
    ),
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    favourite: Type.Optional(
      Type.Boolean({ description: 'Whether the project is selected as a favorite.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    insight: Type.Optional(ProjectInsightSchema),
    isPrivate: Type.Optional(
      Type.Boolean({
        description:
          "Whether the project is private from the user's perspective. This means the user can't see the project or any associated issues.",
        readOnly: true,
      }),
    ),
    issueTypeHierarchy: Type.Optional(HierarchySchema),
    issueTypes: Type.Optional(
      Type.Array(IssueTypeDetailsSchema, {
        description: 'List of the issue types available in the project.',
        readOnly: true,
      }),
    ),
    key: Type.Optional(Type.String({ description: 'The key of the project.', readOnly: true })),
    landingPageInfo: Type.Optional(ProjectLandingPageInfoSchema),
    lead: Type.Optional(UserSchema),
    name: Type.Optional(Type.String({ description: 'The name of the project.', readOnly: true })),
    permissions: Type.Optional(ProjectPermissionsSchema),
    projectCategory: Type.Optional(ProjectCategorySchema),
    projectTypeKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('product_discovery'),
        ],
        {
          description:
            'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
          readOnly: true,
        },
      ),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description:
          "Map of project properties. Only the properties named in the request's properties query parameter are returned, so this is an empty object when that parameter is omitted.",
        readOnly: true,
      }),
    ),
    retentionTillDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the project is deleted permanently.',
        readOnly: true,
      }),
    ),
    roles: Type.Optional(
      Type.Record(Type.String(), Type.String({ format: 'uri', readOnly: true }), {
        description:
          'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the project details.',
        readOnly: true,
      }),
    ),
    simplified: Type.Optional(
      Type.Boolean({ description: 'Whether the project is simplified.', readOnly: true }),
    ),
    style: Type.Optional(
      Type.Union([Type.Literal('classic'), Type.Literal('next-gen')], {
        description: 'The type of the project.',
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A link to information about this project, such as project documentation.',
        readOnly: true,
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    versions: Type.Optional(
      Type.Array(VersionSchema, {
        description:
          'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Project', additionalProperties: false, description: 'Details about a project.' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectRoleGroupSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the group.' })),
    groupId: Type.Optional(Type.String({ description: 'The ID of the group.' })),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
      }),
    ),
  },
  {
    ref: 'ProjectRoleGroup',
    additionalProperties: false,
    description: 'Details of the group associated with the role.',
  },
)

export type ProjectRoleGroup = Static<typeof ProjectRoleGroupSchema>

export const ProjectRoleUserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ProjectRoleUser',
    additionalProperties: false,
    description: 'Details of the user associated with the role.',
  },
)

export type ProjectRoleUser = Static<typeof ProjectRoleUserSchema>

export const RoleActorSchema = Type.Object(
  {
    actorGroup: Type.Optional(ProjectRoleGroupSchema),
    actorUser: Type.Optional(ProjectRoleUserSchema),
    avatarUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The avatar of the role actor.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the role actor.', readOnly: true })),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('atlassian-group-role-actor'), Type.Literal('atlassian-user-role-actor')],
        { description: 'The type of role actor.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'RoleActor',
    additionalProperties: false,
    description: 'Details about a user assigned to a project role.',
  },
)

export type RoleActor = Static<typeof RoleActorSchema>

export const ProjectRoleSchema = Type.Object(
  {
    actors: Type.Optional(
      Type.Array(RoleActorSchema, {
        description: 'The list of users who act in this role.',
        readOnly: true,
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    currentUserRole: Type.Optional(
      Type.Boolean({ description: 'Whether the calling user is part of this role.' }),
    ),
    default: Type.Optional(
      Type.Boolean({
        description: 'Whether this role is the default role for the project',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the project role.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the project role.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the project role.' })),
    roleConfigurable: Type.Optional(
      Type.Boolean({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL the project role details.',
        readOnly: true,
      }),
    ),
    translatedName: Type.Optional(
      Type.String({ description: 'The translated name of the project role.' }),
    ),
  },
  {
    ref: 'ProjectRole',
    additionalProperties: false,
    description: 'Details about the roles in a project.',
  },
)

export type ProjectRole = Static<typeof ProjectRoleSchema>

export const UserBeanAvatarUrlsSchema = Type.Object(
  {
    '16x16': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the user's 16x16 pixel avatar." }),
    ),
    '24x24': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the user's 24x24 pixel avatar." }),
    ),
    '32x32': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the user's 32x32 pixel avatar." }),
    ),
    '48x48': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the user's 48x48 pixel avatar." }),
    ),
  },
  { ref: 'UserBeanAvatarUrls', additionalProperties: false },
)

export type UserBeanAvatarUrls = Static<typeof UserBeanAvatarUrlsSchema>

export const UserBeanSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Whether the user is active.' })),
    avatarUrls: Type.Optional(UserBeanAvatarUrlsSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
      }),
    ),
    self: Type.Optional(Type.String({ format: 'uri', description: 'The URL of the user.' })),
  },
  { ref: 'UserBean', additionalProperties: false },
)

export type UserBean = Static<typeof UserBeanSchema>

export const SharePermissionSchema = Type.Object(
  {
    group: Type.Optional(GroupNameSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier of the share permission.',
        readOnly: true,
      }),
    ),
    project: Type.Optional(ProjectSchema),
    role: Type.Optional(ProjectRoleSchema),
    type: Type.Union(
      [
        Type.Literal('user'),
        Type.Literal('group'),
        Type.Literal('project'),
        Type.Literal('projectRole'),
        Type.Literal('global'),
        Type.Literal('loggedin'),
        Type.Literal('authenticated'),
        Type.Literal('project-unknown'),
      ],
      {
        description:
          'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
      },
    ),
    user: Type.Optional(UserBeanSchema),
  },
  {
    ref: 'SharePermission',
    additionalProperties: false,
    description: 'Details of a share permission for the filter.',
  },
)

export type SharePermission = Static<typeof SharePermissionSchema>

export const PermissionDetailsSchema = Type.Object(
  {
    editPermissions: Type.Array(SharePermissionSchema, {
      description: 'The edit permissions for the shareable entities.',
    }),
    sharePermissions: Type.Array(SharePermissionSchema, {
      description: 'The share permissions for the shareable entities.',
    }),
  },
  {
    ref: 'PermissionDetails',
    additionalProperties: false,
    description: 'Details for permissions of shareable entities',
  },
)

export type PermissionDetails = Static<typeof PermissionDetailsSchema>

export const BulkEditShareableEntityRequestSchema = Type.Object(
  {
    action: Type.Union(
      [
        Type.Literal('changeOwner'),
        Type.Literal('changePermission'),
        Type.Literal('addPermission'),
        Type.Literal('removePermission'),
      ],
      { description: 'Allowed action for bulk edit shareable entity' },
    ),
    changeOwnerDetails: Type.Optional(BulkChangeOwnerDetailsSchema),
    entityIds: Type.Array(Type.Integer(), {
      uniqueItems: true,
      description: 'The id list of shareable entities to be changed.',
    }),
    extendAdminPermissions: Type.Optional(
      Type.Boolean({
        description:
          'Whether the actions are executed by users with Administer Jira global permission.',
      }),
    ),
    permissionDetails: Type.Optional(PermissionDetailsSchema),
  },
  {
    ref: 'BulkEditShareableEntityRequest',
    additionalProperties: false,
    description: 'Details of a request to bulk edit shareable entity.',
  },
)

export type BulkEditShareableEntityRequest = Static<typeof BulkEditShareableEntityRequestSchema>

export const BulkEditShareableEntityResponseSchema = Type.Object(
  {
    action: Type.Union(
      [
        Type.Literal('changeOwner'),
        Type.Literal('changePermission'),
        Type.Literal('addPermission'),
        Type.Literal('removePermission'),
      ],
      { description: 'Allowed action for bulk edit shareable entity' },
    ),
    entityErrors: Type.Optional(
      Type.Record(Type.String(), BulkEditActionErrorSchema, {
        description: 'The mapping dashboard id to errors if any.',
      }),
    ),
  },
  {
    ref: 'BulkEditShareableEntityResponse',
    additionalProperties: false,
    description: 'Details of a request to bulk edit shareable entity.',
  },
)

export type BulkEditShareableEntityResponse = Static<typeof BulkEditShareableEntityResponseSchema>

export const BulkFetchIssueRequestBeanSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent. This returns a maximum of 40 changelogs. If you require more, please refer to [Bulk fetch changelogs](#api-rest-api-3-changelog-bulkfetch-post).\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.\n\nTo request up to 1000 issues in a single call, do not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations` in `expand`. Requests that include any of these can include at most 100 issues; larger requests are rejected with a 400 error.",
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.\n\nTo request up to 1000 issues in a single call, explicitly list the fields you need: at least one field must be a positive include (a request containing only exclusions is not eligible), the `*all` and `*navigable` wildcards and the default navigable field set are not eligible for the higher limit, no more than 100 fields may be listed, and none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`). Requests that do not meet these conditions can include at most 100 issues; larger requests are rejected with a 400 error.',
      }),
    ),
    fieldsByKeys: Type.Optional(
      Type.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    issueIdsOrKeys: Type.Array(Type.String(), {
      description:
        'An array of issue IDs or issue keys to fetch. You can mix issue IDs and keys in the same query. You can request up to 100 issues per call. Requests can include up to 1000 issues per call when they meet all of the conditions described for the `fields` and `expand` parameters. Requests that exceed the applicable limit are rejected with a 400 error.',
    }),
    properties: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of issue property keys of issue properties to be included in the results. A maximum of 5 issue property keys can be specified.',
      }),
    ),
  },
  { ref: 'BulkFetchIssueRequestBean', additionalProperties: false },
)

export type BulkFetchIssueRequestBean = Static<typeof BulkFetchIssueRequestBeanSchema>

export const BulkIssueIsWatchingSchema = Type.Object(
  {
    issuesIsWatching: Type.Optional(
      Type.Record(Type.String(), Type.Boolean({ readOnly: true }), {
        description: 'The map of issue ID to boolean watch status.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BulkIssueIsWatching',
    additionalProperties: false,
    description: 'A container for the watch status of a list of issues.',
  },
)

export type BulkIssueIsWatching = Static<typeof BulkIssueIsWatchingSchema>

export const IssueFilterForBulkPropertySetSchema = Type.Object(
  {
    currentValue: Type.Optional(
      Type.Any({ description: 'The value of properties to perform the bulk operation on.' }),
    ),
    entityIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'List of issues to perform the bulk operation on.',
      }),
    ),
    hasProperty: Type.Optional(
      Type.Boolean({
        description:
          'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
      }),
    ),
  },
  {
    ref: 'IssueFilterForBulkPropertySet',
    additionalProperties: false,
    description: 'Bulk operation filter details.',
  },
)

export type IssueFilterForBulkPropertySet = Static<typeof IssueFilterForBulkPropertySetSchema>

export const BulkIssuePropertyUpdateRequestSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.String({
        description:
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
      }),
    ),
    filter: Type.Optional(IssueFilterForBulkPropertySetSchema),
    value: Type.Optional(
      Type.Any({
        description:
          'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
      }),
    ),
  },
  {
    ref: 'BulkIssuePropertyUpdateRequest',
    additionalProperties: false,
    description: 'Bulk issue property update request details.',
  },
)

export type BulkIssuePropertyUpdateRequest = Static<typeof BulkIssuePropertyUpdateRequestSchema>

export const IssueErrorSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description: 'The error that occurred when fetching this issue.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue.', readOnly: true })),
  },
  {
    ref: 'IssueError',
    additionalProperties: false,
    description: 'Describes the error that occurred when retrieving data for a particular issue.',
  },
)

export type IssueError = Static<typeof IssueErrorSchema>

export const PageOfChangelogsSchema = Type.Object(
  {
    histories: Type.Optional(
      Type.Array(ChangelogSchema, { description: 'The list of changelogs.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of results on the page.', readOnly: true }),
    ),
  },
  { ref: 'PageOfChangelogs', additionalProperties: false, description: 'A page of changelogs.' },
)

export type PageOfChangelogs = Static<typeof PageOfChangelogsSchema>

export const JsonTypeBeanSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: Type.Optional(
      Type.String({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: Type.Optional(
      Type.Integer({
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      }),
    ),
    items: Type.Optional(
      Type.String({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: Type.String({ description: 'The data type of the field.', readOnly: true }),
  },
  { ref: 'JsonTypeBean', additionalProperties: false, description: 'The schema of a field.' },
)

export type JsonTypeBean = Static<typeof JsonTypeBeanSchema>

export const FieldMetadataSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.Any({ readOnly: true }), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: Type.Optional(
      Type.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: Type.Optional(
      Type.Any({ description: 'The default value of the field.', readOnly: true }),
    ),
    hasDefaultValue: Type.Optional(
      Type.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: Type.String({ description: 'The key of the field.', readOnly: true }),
    name: Type.String({ description: 'The name of the field.', readOnly: true }),
    operations: Type.Array(Type.String({ readOnly: true }), {
      description: 'The list of operations that can be performed on the field.',
      readOnly: true,
    }),
    required: Type.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema,
  },
  {
    ref: 'FieldMetadata',
    additionalProperties: false,
    description: 'The metadata describing an issue field.',
  },
)

export type FieldMetadata = Static<typeof FieldMetadataSchema>

export const IssueUpdateMetadataSchema = Type.Object(
  { fields: Type.Optional(Type.Record(Type.String(), FieldMetadataSchema, { readOnly: true })) },
  { ref: 'IssueUpdateMetadata', description: 'A list of editable field details.' },
)

export type IssueUpdateMetadata = Static<typeof IssueUpdateMetadataSchema>

export const IncludedFieldsSchema = Type.Object(
  {
    actuallyIncluded: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    excluded: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    included: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'IncludedFields', additionalProperties: false },
)

export type IncludedFields = Static<typeof IncludedFieldsSchema>

export const LinkGroupSchema = Type.Cyclic(
  {
    LinkGroupSchema: Type.Object(
      {
        groups: Type.Optional(Type.Array(Type.Ref('LinkGroupSchema'))),
        header: Type.Optional(SimpleLinkSchema),
        id: Type.Optional(Type.String()),
        links: Type.Optional(Type.Array(SimpleLinkSchema)),
        styleClass: Type.Optional(Type.String()),
        weight: Type.Optional(Type.Integer()),
      },
      {
        additionalProperties: false,
        description: 'Details a link group, which defines issue operations.',
      },
    ),
  },
  'LinkGroupSchema',
  { ref: 'LinkGroup' },
)

export type LinkGroup = Static<typeof LinkGroupSchema>

export const OperationsSchema = Type.Object(
  {
    linkGroups: Type.Optional(
      Type.Array(LinkGroupSchema, {
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Operations',
    description: 'Details of the operations that can be performed on the issue.',
  },
)

export type Operations = Static<typeof OperationsSchema>

export const StatusCategorySchema = Type.Object(
  {
    colorName: Type.Optional(
      Type.String({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the status category.', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({ description: 'The key of the status category.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the status category.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the status category.', readOnly: true }),
    ),
  },
  { ref: 'StatusCategory', description: 'A status category.' },
)

export type StatusCategory = Static<typeof StatusCategorySchema>

export const StatusDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the status.', readOnly: true }),
    ),
    iconUrl: Type.Optional(
      Type.String({
        description: 'The URL of the icon used to represent the status.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the status.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the status.', readOnly: true })),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(Type.String({ description: 'The URL of the status.', readOnly: true })),
    statusCategory: Type.Optional(StatusCategorySchema),
  },
  { ref: 'StatusDetails', description: 'A status.' },
)

export type StatusDetails = Static<typeof StatusDetailsSchema>

export const IssueTransitionSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), FieldMetadataSchema, {
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      }),
    ),
    hasScreen: Type.Optional(
      Type.Boolean({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      }),
    ),
    isAvailable: Type.Optional(
      Type.Boolean({
        description: 'Whether the transition is available to be performed.',
        readOnly: true,
      }),
    ),
    isConditional: Type.Optional(
      Type.Boolean({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      }),
    ),
    isGlobal: Type.Optional(
      Type.Boolean({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      }),
    ),
    isInitial: Type.Optional(
      Type.Boolean({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      }),
    ),
    looped: Type.Optional(Type.Boolean()),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue transition.', readOnly: true }),
    ),
    to: Type.Optional(StatusDetailsSchema),
  },
  { ref: 'IssueTransition', description: 'Details of an issue transition.' },
)

export type IssueTransition = Static<typeof IssueTransitionSchema>

export const IssueBeanSchema = Type.Object(
  {
    changelog: Type.Optional(PageOfChangelogsSchema),
    editmeta: Type.Optional(IssueUpdateMetadataSchema),
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    fieldsToInclude: Type.Optional(IncludedFieldsSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the issue.', readOnly: true })),
    key: Type.Optional(Type.String({ description: 'The key of the issue.', readOnly: true })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: Type.Optional(OperationsSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(
      Type.Record(Type.String(), JsonTypeBeanSchema, {
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the issue details.', readOnly: true }),
    ),
    transitions: Type.Optional(
      Type.Array(IssueTransitionSchema, {
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Any({ readOnly: true }), { readOnly: true }),
        { description: 'The versions of each field on the issue.', readOnly: true },
      ),
    ),
  },
  { ref: 'IssueBean', additionalProperties: false, description: 'Details about an issue.' },
)

export type IssueBean = Static<typeof IssueBeanSchema>

export const BulkIssueResultsSchema = Type.Object(
  {
    issueErrors: Type.Optional(
      Type.Array(IssueErrorSchema, {
        description:
          "When Jira can't return an issue enumerated in a request due to a retriable error or payload constraint, we'll return the respective issue ID with a corresponding error message. This list is empty when there are no errors Issues which aren't found or that the user doesn't have permission to view won't be returned in this list.",
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(IssueBeanSchema, { description: 'The list of issues.', readOnly: true }),
    ),
  },
  {
    ref: 'BulkIssueResults',
    additionalProperties: false,
    description: 'The list of requested issues & fields.',
  },
)

export type BulkIssueResults = Static<typeof BulkIssueResultsSchema>

export const ErrorMessageSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'ErrorMessage', additionalProperties: false },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BulkOperationErrorResponseSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ErrorMessageSchema)) },
  { ref: 'BulkOperationErrorResponse', additionalProperties: false },
)

export type BulkOperationErrorResponse = Static<typeof BulkOperationErrorResponseSchema>

export const ErrorCollectionSchema = Type.Object(
  {
    errorMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    status: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ErrorCollection',
    additionalProperties: false,
    description: 'Error messages from an operation.',
  },
)

export type ErrorCollection = Static<typeof ErrorCollectionSchema>

export const BulkOperationErrorResultSchema = Type.Object(
  {
    elementErrors: Type.Optional(ErrorCollectionSchema),
    failedElementNumber: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Integer()),
  },
  { ref: 'BulkOperationErrorResult', additionalProperties: false },
)

export type BulkOperationErrorResult = Static<typeof BulkOperationErrorResultSchema>

export const BulkOperationProgressSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when the task was submitted.',
      }),
    ),
    failedAccessibleIssues: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'Map of issue IDs for which the operation failed and that the user has permission to view, to their one or more reasons for failure. These reasons are open-ended text descriptions of the error and are not selected from a predefined list of standard reasons.',
      }),
    ),
    invalidOrInaccessibleIssueCount: Type.Optional(
      Type.Integer({
        description:
          "The number of issues that are either invalid or issues that the user doesn't have permission to view, regardless of the success or failure of the operation.",
      }),
    ),
    processedAccessibleIssues: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of issue IDs for which the operation was successful and that the user has permission to view.',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({ description: 'Progress of the task as a percentage.' }),
    ),
    started: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when the task was started.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENQUEUED'),
          Type.Literal('RUNNING'),
          Type.Literal('COMPLETE'),
          Type.Literal('FAILED'),
          Type.Literal('CANCEL_REQUESTED'),
          Type.Literal('CANCELLED'),
          Type.Literal('DEAD'),
        ],
        { description: 'The status of the task.' },
      ),
    ),
    submittedBy: Type.Optional(UserSchema),
    taskId: Type.Optional(Type.String({ description: 'The ID of the task.', readOnly: true })),
    totalIssueCount: Type.Optional(
      Type.Integer({
        description: 'The number of issues that the bulk operation was attempted on.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp of when the task progress was last updated.',
      }),
    ),
  },
  { ref: 'BulkOperationProgress', additionalProperties: false },
)

export type BulkOperationProgress = Static<typeof BulkOperationProgressSchema>

export const BulkProjectPermissionGrantsSchema = Type.Object(
  {
    issues: Type.Array(Type.Integer(), {
      uniqueItems: true,
      description: 'IDs of the issues the user has the permission for.',
    }),
    permission: Type.String({ description: 'A project permission,' }),
    projects: Type.Array(Type.Integer(), {
      uniqueItems: true,
      description: 'IDs of the projects the user has the permission for.',
    }),
  },
  {
    ref: 'BulkProjectPermissionGrants',
    additionalProperties: false,
    description:
      'List of project permissions and the projects and issues those permissions grant access to.',
  },
)

export type BulkProjectPermissionGrants = Static<typeof BulkProjectPermissionGrantsSchema>

export const BulkPermissionGrantsSchema = Type.Object(
  {
    globalPermissions: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of permissions granted to the user.',
    }),
    projectPermissions: Type.Array(BulkProjectPermissionGrantsSchema, {
      uniqueItems: true,
      description:
        'List of project permissions and the projects and issues those permissions provide access to.',
    }),
  },
  {
    ref: 'BulkPermissionGrants',
    additionalProperties: false,
    description: 'Details of global and project permissions granted to the user.',
  },
)

export type BulkPermissionGrants = Static<typeof BulkPermissionGrantsSchema>

export const BulkProjectPermissionsSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(Type.Integer(), { uniqueItems: true, description: 'List of issue IDs.' }),
    ),
    permissions: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of project permissions.',
    }),
    projects: Type.Optional(
      Type.Array(Type.Integer(), { uniqueItems: true, description: 'List of project IDs.' }),
    ),
  },
  {
    ref: 'BulkProjectPermissions',
    additionalProperties: false,
    description: 'Details of project permissions and associated issues and projects to look up.',
  },
)

export type BulkProjectPermissions = Static<typeof BulkProjectPermissionsSchema>

export const BulkPermissionsRequestBeanSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'The account ID of a user.' })),
    globalPermissions: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'Global permissions to look up.',
      }),
    ),
    projectPermissions: Type.Optional(
      Type.Array(BulkProjectPermissionsSchema, {
        uniqueItems: true,
        description: 'Project permissions with associated projects and issues to look up.',
      }),
    ),
  },
  {
    ref: 'BulkPermissionsRequestBean',
    additionalProperties: false,
    description:
      'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
  },
)

export type BulkPermissionsRequestBean = Static<typeof BulkPermissionsRequestBeanSchema>

export const PolicyApplicationViolationSchema = Type.Object(
  {
    entityId: Type.Optional(Type.String()),
    entityName: Type.Optional(Type.String()),
    entityType: Type.Optional(Type.String()),
    remediationHint: Type.Optional(Type.String()),
    ruleTypeId: Type.Optional(Type.String()),
  },
  { ref: 'PolicyApplicationViolation', additionalProperties: false },
)

export type PolicyApplicationViolation = Static<typeof PolicyApplicationViolationSchema>

export const ProjectResultSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(PolicyApplicationViolationSchema)),
    message: Type.Optional(Type.String()),
    projectId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProjectResult', additionalProperties: false },
)

export type ProjectResult = Static<typeof ProjectResultSchema>

export const BulkPolicyOperationResponseSchema = Type.Object(
  {
    failed: Type.Optional(Type.Array(ProjectResultSchema)),
    successful: Type.Optional(Type.Array(ProjectResultSchema)),
  },
  { ref: 'BulkPolicyOperationResponse', additionalProperties: false },
)

export type BulkPolicyOperationResponse = Static<typeof BulkPolicyOperationResponseSchema>

export const BulkProjectPolicyRequestSchema = Type.Object(
  { projectIds: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'BulkProjectPolicyRequest', additionalProperties: false },
)

export type BulkProjectPolicyRequest = Static<typeof BulkProjectPolicyRequestSchema>

export const ContentItemSchema = Type.Object(
  {
    entityId: Type.String({
      description:
        'The ID of the content entity.\n\n *  For redacting an issue field, this will be the field ID (e.g., summary, customfield\\_10000).\n *  For redacting a comment, this will be the comment ID.\n *  For redacting a worklog, this will be the worklog ID.',
      examples: ['summary'],
    }),
    entityType: Type.Union(
      [
        Type.Literal('issuefieldvalue'),
        Type.Literal('issue-comment'),
        Type.Literal('issue-worklog'),
      ],
      {
        description:
          'The type of the entity to redact; It will be one of the following:\n\n *  **issuefieldvalue** \\- To redact in issue fields\n *  **issue-comment** \\- To redact in issue comments.\n *  **issue-worklog** \\- To redact in issue worklogs',
      },
    ),
    id: Type.String({ description: 'This would be the issue ID', examples: ['10000'] }),
  },
  {
    ref: 'ContentItem',
    additionalProperties: false,
    description: 'Represents the content to redact',
  },
)

export type ContentItem = Static<typeof ContentItemSchema>

export const RedactionPositionSchema = Type.Object(
  {
    adfPointer: Type.Optional(
      Type.String({
        description:
          'The ADF pointer indicating the position of the text to be redacted. This is only required when redacting from rich text(ADF) fields. For plain text fields, this field can be omitted.',
        examples: ['/content/0/content/0/text'],
      }),
    ),
    expectedText: Type.String({
      description: 'The text which will be redacted, encoded using SHA256 hash and Base64 digest',
      examples: [
        'ODFiNjM3ZDhmY2QyYzZkYTYzNTllNjk2MzExM2ExMTcwZGU3OTVlNGI3MjViODRkMWUwYjRjZmQ5ZWM1OGNlOQ==',
      ],
    }),
    from: Type.Integer({
      description: 'The start index(inclusive) for the redaction in specified content',
      examples: [14],
    }),
    to: Type.Integer({
      description: 'The ending index(exclusive) for the redaction in specified content',
      examples: [20],
    }),
  },
  {
    ref: 'RedactionPosition',
    additionalProperties: false,
    description: 'Represents the position of the redaction',
  },
)

export type RedactionPosition = Static<typeof RedactionPositionSchema>

export const SingleRedactionRequestSchema = Type.Object(
  {
    contentItem: ContentItemSchema,
    externalId: Type.String({
      format: 'uuid',
      description: 'Unique id for the redaction request; ID format should be of UUID',
      examples: ['51101de6-d001-429d-a095-b2b96dd57fcb'],
    }),
    reason: Type.String({
      description: 'The reason why the content is being redacted',
      examples: ['PII data'],
    }),
    redactionPosition: RedactionPositionSchema,
  },
  { ref: 'SingleRedactionRequest', additionalProperties: false },
)

export type SingleRedactionRequest = Static<typeof SingleRedactionRequestSchema>

export const BulkRedactionRequestSchema = Type.Object(
  { redactions: Type.Optional(Type.Array(SingleRedactionRequestSchema, { uniqueItems: true })) },
  { ref: 'BulkRedactionRequest', additionalProperties: false },
)

export type BulkRedactionRequest = Static<typeof BulkRedactionRequestSchema>

export const SingleRedactionResponseSchema = Type.Object(
  {
    externalId: Type.String({
      format: 'uuid',
      description: 'An unique id for the redaction request',
    }),
    successful: Type.Boolean({ description: 'Indicates if redaction was success/failure' }),
  },
  {
    ref: 'SingleRedactionResponse',
    additionalProperties: false,
    description: 'Result for requested redactions',
  },
)

export type SingleRedactionResponse = Static<typeof SingleRedactionResponseSchema>

export const BulkRedactionResponseSchema = Type.Object(
  {
    results: Type.Array(SingleRedactionResponseSchema, {
      uniqueItems: true,
      description: 'Result for requested redactions',
    }),
  },
  { ref: 'BulkRedactionResponse', additionalProperties: false },
)

export type BulkRedactionResponse = Static<typeof BulkRedactionResponseSchema>

export const BulkStartAgentSessionsBatchRequestSchema = Type.Object(
  {
    clientMutationId: Type.String({ format: 'uuid', description: 'Caller-supplied UUID' }),
    invocations: Type.Array(BulkAgentSessionInvocationSchema, {
      description: 'Between 1 and 50 invocations. Request IDs must be unique within the request.',
    }),
  },
  {
    ref: 'BulkStartAgentSessionsBatchRequest',
    additionalProperties: false,
    description: 'A batch of agent-session invocations.',
  },
)

export type BulkStartAgentSessionsBatchRequest = Static<
  typeof BulkStartAgentSessionsBatchRequestSchema
>

export const BulkStartUniformAgentSessionsRequestSchema = Type.Object(
  {
    agentId: Type.String({
      description: 'Rovo agent ID.',
      examples: ['0010fa86-cd74-46eb-a2ee-229a98250b9c'],
    }),
    clientMutationId: Type.String({ format: 'uuid', description: 'Caller-supplied UUID.' }),
    issueIds: Type.Array(
      Type.String({
        description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.',
      }),
      { description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.' },
    ),
    userPrompt: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional prompt applied to every issue.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BulkStartUniformAgentSessionsRequest',
    additionalProperties: false,
    description: 'Start one agent across multiple issues with a shared optional prompt.',
  },
)

export type BulkStartUniformAgentSessionsRequest = Static<
  typeof BulkStartUniformAgentSessionsRequestSchema
>

export const IssueTransitionStatusSchema = Type.Object(
  {
    statusId: Type.Optional(
      Type.Integer({ description: 'The unique ID of the status.', readOnly: true }),
    ),
    statusName: Type.Optional(
      Type.String({ description: 'The name of the status.', readOnly: true }),
    ),
  },
  { ref: 'IssueTransitionStatus', additionalProperties: false },
)

export type IssueTransitionStatus = Static<typeof IssueTransitionStatusSchema>

export const SimplifiedIssueTransitionSchema = Type.Object(
  {
    to: Type.Optional(IssueTransitionStatusSchema),
    transitionId: Type.Optional(
      Type.Integer({ description: 'The unique ID of the transition.', readOnly: true }),
    ),
    transitionName: Type.Optional(
      Type.String({ description: 'The name of the transition.', readOnly: true }),
    ),
  },
  { ref: 'SimplifiedIssueTransition', additionalProperties: false },
)

export type SimplifiedIssueTransition = Static<typeof SimplifiedIssueTransitionSchema>

export const IssueBulkTransitionForWorkflowSchema = Type.Object(
  {
    isTransitionsFiltered: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether all the transitions of this workflow are available in the transitions list or not.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'List of issue keys from the request which are associated with this workflow.',
        readOnly: true,
      }),
    ),
    transitions: Type.Optional(
      Type.Array(SimplifiedIssueTransitionSchema, {
        description:
          'List of transitions available for issues from the request which are associated with this workflow.\n\n **This list includes only those transitions that are common across the issues in this workflow and do not involve any additional field updates.** ',
        readOnly: true,
      }),
    ),
  },
  { ref: 'IssueBulkTransitionForWorkflow', additionalProperties: false },
)

export type IssueBulkTransitionForWorkflow = Static<typeof IssueBulkTransitionForWorkflowSchema>

export const BulkTransitionGetAvailableTransitionsSchema = Type.Object(
  {
    availableTransitions: Type.Optional(
      Type.Array(IssueBulkTransitionForWorkflowSchema, {
        description:
          'List of available transitions for bulk transition operation for requested issues grouped by workflow',
        readOnly: true,
      }),
    ),
    endingBefore: Type.Optional(
      Type.String({ description: 'The end cursor for use in pagination.', readOnly: true }),
    ),
    startingAfter: Type.Optional(
      Type.String({ description: 'The start cursor for use in pagination.', readOnly: true }),
    ),
  },
  {
    ref: 'BulkTransitionGetAvailableTransitions',
    additionalProperties: false,
    description: 'Bulk Transition Get Available Transitions Response.',
  },
)

export type BulkTransitionGetAvailableTransitions = Static<
  typeof BulkTransitionGetAvailableTransitionsSchema
>

export const BulkTransitionSubmitInputSchema = Type.Object(
  {
    selectedIssueIdsOrKeys: Type.Array(Type.String({ writeOnly: true }), {
      description: 'List of all the issue IDs or keys that are to be bulk transitioned.',
      writeOnly: true,
    }),
    transitionId: Type.String({
      description: 'The ID of the transition that is to be performed on the issues.',
      writeOnly: true,
    }),
  },
  { ref: 'BulkTransitionSubmitInput', additionalProperties: false, writeOnly: true },
)

export type BulkTransitionSubmitInput = Static<typeof BulkTransitionSubmitInputSchema>

export const WorklogCompositeKeySchema = Type.Object(
  {
    issueId: Type.Optional(Type.Integer({ description: 'The issue ID.' })),
    worklogId: Type.Optional(Type.Integer({ description: 'The worklog ID.' })),
  },
  { ref: 'WorklogCompositeKey', additionalProperties: false },
)

export type WorklogCompositeKey = Static<typeof WorklogCompositeKeySchema>

export const BulkWorklogKeyRequestBeanSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(WorklogCompositeKeySchema, {
        description: 'A list of issue and worklog ID pairs.',
      }),
    ),
  },
  { ref: 'BulkWorklogKeyRequestBean', additionalProperties: false },
)

export type BulkWorklogKeyRequestBean = Static<typeof BulkWorklogKeyRequestBeanSchema>

export const WorklogKeyResultSchema = Type.Object(
  {
    issueId: Type.Optional(Type.Integer({ description: 'The issue ID.' })),
    worklogId: Type.Optional(Type.Integer({ description: 'The worklog ID.' })),
  },
  { ref: 'WorklogKeyResult', additionalProperties: false },
)

export type WorklogKeyResult = Static<typeof WorklogKeyResultSchema>

export const BulkWorklogKeyResponseBeanSchema = Type.Object(
  {
    worklogs: Type.Optional(
      Type.Array(WorklogKeyResultSchema, {
        description: 'A list of successfully retrieved worklogs with their issue and worklog IDs.',
      }),
    ),
  },
  { ref: 'BulkWorklogKeyResponseBean', additionalProperties: false },
)

export type BulkWorklogKeyResponseBean = Static<typeof BulkWorklogKeyResponseBeanSchema>

export const ChangeFilterOwnerSchema = Type.Object(
  { accountId: Type.String({ description: 'The account ID of the new owner.' }) },
  {
    ref: 'ChangeFilterOwner',
    additionalProperties: false,
    description: 'The account ID of the new owner.',
    writeOnly: true,
  },
)

export type ChangeFilterOwner = Static<typeof ChangeFilterOwnerSchema>

export const EntityPropertySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The key of the property. Required on create and update.' }),
    ),
    value: Type.Optional(
      Type.Any({ description: 'The value of the property. Required on create and update.' }),
    ),
  },
  {
    ref: 'EntityProperty',
    additionalProperties: false,
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  },
)

export type EntityProperty = Static<typeof EntityPropertySchema>

export const ChangedWorklogSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Array(EntityPropertySchema, {
        description: 'Details of properties associated with the change.',
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(
      Type.Integer({ description: 'The datetime of the change.', readOnly: true }),
    ),
    worklogId: Type.Optional(
      Type.Integer({ description: 'The ID of the worklog.', readOnly: true }),
    ),
  },
  {
    ref: 'ChangedWorklog',
    additionalProperties: false,
    description: 'Details of a changed worklog.',
  },
)

export type ChangedWorklog = Static<typeof ChangedWorklogSchema>

export const ChangedWorklogsSchema = Type.Object(
  {
    lastPage: Type.Optional(Type.Boolean()),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the next list of changed worklogs.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of this changed worklogs list.',
        readOnly: true,
      }),
    ),
    since: Type.Optional(
      Type.Integer({
        description: 'The datetime of the first worklog item in the list.',
        readOnly: true,
      }),
    ),
    until: Type.Optional(
      Type.Integer({
        description: 'The datetime of the last worklog item in the list.',
        readOnly: true,
      }),
    ),
    values: Type.Optional(
      Type.Array(ChangedWorklogSchema, { description: 'Changed worklog list.', readOnly: true }),
    ),
  },
  { ref: 'ChangedWorklogs', additionalProperties: false, description: 'List of changed worklogs.' },
)

export type ChangedWorklogs = Static<typeof ChangedWorklogsSchema>

export const ColumnItemSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The issue navigator column label.' })),
    value: Type.Optional(Type.String({ description: 'The issue navigator column value.' })),
  },
  {
    ref: 'ColumnItem',
    additionalProperties: false,
    description: 'Details of an issue navigator column item.',
  },
)

export type ColumnItem = Static<typeof ColumnItemSchema>

export const ColumnRequestBodySchema = Type.Object(
  { columns: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ColumnRequestBody', additionalProperties: false },
)

export type ColumnRequestBody = Static<typeof ColumnRequestBodySchema>

export const VisibilitySchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the group or the name of the role that visibility of this item is restricted to.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('group'), Type.Literal('role')], {
        description: 'Whether visibility of this item is restricted to a group or role.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
      }),
    ),
  },
  { ref: 'Visibility', description: 'The group or role to which this item is visible.' },
)

export type Visibility = Static<typeof VisibilitySchema>

export const CommentSchema = Type.Object(
  {
    author: Type.Optional(UserDetailsSchema),
    body: Type.Optional(
      Type.Any({
        description:
          'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time at which the comment was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the comment.', readOnly: true })),
    jsdAuthorCanSeeRequest: Type.Optional(
      Type.Boolean({
        description:
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        readOnly: true,
      }),
    ),
    jsdPublic: Type.Optional(
      Type.Boolean({
        description:
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        readOnly: true,
      }),
    ),
    properties: Type.Optional(
      Type.Array(EntityPropertySchema, {
        description: 'A list of comment properties. Optional on create and update.',
      }),
    ),
    renderedBody: Type.Optional(
      Type.String({ description: 'The rendered version of the comment.', readOnly: true }),
    ),
    self: Type.Optional(Type.String({ description: 'The URL of the comment.', readOnly: true })),
    updateAuthor: Type.Optional(UserDetailsSchema),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time at which the comment was updated last.',
        readOnly: true,
      }),
    ),
    visibility: Type.Optional(VisibilitySchema),
  },
  { ref: 'Comment', description: 'A comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const ComponentIssuesCountSchema = Type.Object(
  {
    issueCount: Type.Optional(
      Type.Integer({ description: 'The count of issues assigned to a component.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL for this count of issues for a component.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ComponentIssuesCount',
    additionalProperties: false,
    description: 'Count of issues assigned to a component.',
  },
)

export type ComponentIssuesCount = Static<typeof ComponentIssuesCountSchema>

export const ComponentJsonBeanSchema = Type.Object(
  {
    ari: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    self: Type.Optional(Type.String()),
  },
  { ref: 'ComponentJsonBean' },
)

export type ComponentJsonBean = Static<typeof ComponentJsonBeanSchema>

export const ComponentWithIssueCountSchema = Type.Object(
  {
    assignee: Type.Optional(UserSchema),
    assigneeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROJECT_DEFAULT'),
          Type.Literal('COMPONENT_LEAD'),
          Type.Literal('PROJECT_LEAD'),
          Type.Literal('UNASSIGNED'),
        ],
        {
          description:
            'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
          readOnly: true,
        },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description for the component.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the component.', readOnly: true }),
    ),
    isAssigneeTypeValid: Type.Optional(
      Type.Boolean({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    issueCount: Type.Optional(
      Type.Integer({ description: 'Count of issues for the component.', readOnly: true }),
    ),
    lead: Type.Optional(UserSchema),
    name: Type.Optional(
      Type.String({ description: 'The name for the component.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The key of the project to which the component is assigned.',
        readOnly: true,
      }),
    ),
    projectId: Type.Optional(Type.Integer({ description: 'Not used.', readOnly: true })),
    realAssignee: Type.Optional(UserSchema),
    realAssigneeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROJECT_DEFAULT'),
          Type.Literal('COMPONENT_LEAD'),
          Type.Literal('PROJECT_LEAD'),
          Type.Literal('UNASSIGNED'),
        ],
        {
          description:
            'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
          readOnly: true,
        },
      ),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL for this count of the issues contained in the component.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ComponentWithIssueCount',
    additionalProperties: false,
    description: 'Details about a component with a count of the issues it contains.',
  },
)

export type ComponentWithIssueCount = Static<typeof ComponentWithIssueCountSchema>

export const JqlQueryFieldEntityPropertySchema = Type.Object(
  {
    entity: Type.String({
      description: 'The object on which the property is set.',
      examples: ['issue'],
    }),
    key: Type.String({ description: 'The key of the property.', examples: ['stats'] }),
    path: Type.String({
      description: 'The path in the property value to query.',
      examples: ['comments.count'],
    }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('number'),
          Type.Literal('string'),
          Type.Literal('text'),
          Type.Literal('date'),
          Type.Literal('user'),
        ],
        {
          description:
            'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
          examples: ['number'],
        },
      ),
    ),
  },
  { ref: 'JqlQueryFieldEntityProperty', description: 'Details of an entity property.' },
)

export type JqlQueryFieldEntityProperty = Static<typeof JqlQueryFieldEntityPropertySchema>

export const JqlQueryFieldSchema = Type.Object(
  {
    encodedName: Type.Optional(
      Type.String({
        description: 'The encoded name of the field, which can be used directly in a JQL query.',
      }),
    ),
    name: Type.String({ description: 'The name of the field.' }),
    property: Type.Optional(
      Type.Array(JqlQueryFieldEntityPropertySchema, {
        description:
          'When the field refers to a value in an entity property, details of the entity property value.',
      }),
    ),
  },
  {
    ref: 'JqlQueryField',
    additionalProperties: false,
    description:
      'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
  },
)

export type JqlQueryField = Static<typeof JqlQueryFieldSchema>

export const ValueOperandSchema = Type.Object(
  {
    encodedValue: Type.Optional(
      Type.String({ description: 'Encoded value, which can be used directly in a JQL query.' }),
    ),
    value: Type.String({ description: 'The operand value.' }),
  },
  { ref: 'ValueOperand', description: 'An operand that is a user-provided value.' },
)

export type ValueOperand = Static<typeof ValueOperandSchema>

export const FunctionOperandSchema = Type.Object(
  {
    arguments: Type.Array(Type.String(), { description: 'The list of function arguments.' }),
    encodedOperand: Type.Optional(
      Type.String({ description: 'Encoded operand, which can be used directly in a JQL query.' }),
    ),
    function: Type.String({ description: 'The name of the function.' }),
  },
  {
    ref: 'FunctionOperand',
    description:
      'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
  },
)

export type FunctionOperand = Static<typeof FunctionOperandSchema>

export const KeywordOperandSchema = Type.Object(
  { keyword: Type.Literal('empty', { description: 'The keyword that is the operand value.' }) },
  {
    ref: 'KeywordOperand',
    description:
      'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  },
)

export type KeywordOperand = Static<typeof KeywordOperandSchema>

export const JqlQueryUnitaryOperandSchema = Type.Union(
  [ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema],
  { ref: 'JqlQueryUnitaryOperand', description: 'An operand that can be part of a list operand.' },
)

export type JqlQueryUnitaryOperand = Static<typeof JqlQueryUnitaryOperandSchema>

export const ListOperandSchema = Type.Object(
  {
    encodedOperand: Type.Optional(
      Type.String({ description: 'Encoded operand, which can be used directly in a JQL query.' }),
    ),
    values: Type.Array(JqlQueryUnitaryOperandSchema, {
      description: 'The list of operand values.',
    }),
  },
  { ref: 'ListOperand', description: 'An operand that is a list of values.' },
)

export type ListOperand = Static<typeof ListOperandSchema>

export const JqlQueryClauseOperandSchema = Type.Union(
  [ListOperandSchema, ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema],
  { ref: 'JqlQueryClauseOperand', description: 'Details of an operand in a JQL clause.' },
)

export type JqlQueryClauseOperand = Static<typeof JqlQueryClauseOperandSchema>

export const FieldValueClauseSchema = Type.Object(
  {
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: Type.Union(
      [
        Type.Literal('='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('<'),
        Type.Literal('>='),
        Type.Literal('<='),
        Type.Literal('in'),
        Type.Literal('not in'),
        Type.Literal('~'),
        Type.Literal('~='),
        Type.Literal('is'),
        Type.Literal('is not'),
      ],
      { description: 'The operator between the field and operand.' },
    ),
  },
  {
    ref: 'FieldValueClause',
    description:
      'A clause that asserts the current value of a field. For example, `summary ~ test`.',
  },
)

export type FieldValueClause = Static<typeof FieldValueClauseSchema>

export const JqlQueryClauseTimePredicateSchema = Type.Object(
  {
    operand: JqlQueryClauseOperandSchema,
    operator: Type.Union(
      [
        Type.Literal('before'),
        Type.Literal('after'),
        Type.Literal('from'),
        Type.Literal('to'),
        Type.Literal('on'),
        Type.Literal('during'),
        Type.Literal('by'),
      ],
      { description: 'The operator between the field and the operand.' },
    ),
  },
  {
    ref: 'JqlQueryClauseTimePredicate',
    description: 'A time predicate for a temporal JQL clause.',
  },
)

export type JqlQueryClauseTimePredicate = Static<typeof JqlQueryClauseTimePredicateSchema>

export const FieldWasClauseSchema = Type.Object(
  {
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: Type.Union(
      [
        Type.Literal('was'),
        Type.Literal('was in'),
        Type.Literal('was not in'),
        Type.Literal('was not'),
      ],
      { description: 'The operator between the field and operand.' },
    ),
    predicates: Type.Array(JqlQueryClauseTimePredicateSchema, {
      description: 'The list of time predicates.',
    }),
  },
  {
    ref: 'FieldWasClause',
    description:
      'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
  },
)

export type FieldWasClause = Static<typeof FieldWasClauseSchema>

export const FieldChangedClauseSchema = Type.Object(
  {
    field: JqlQueryFieldSchema,
    operator: Type.Literal('changed', { description: 'The operator applied to the field.' }),
    predicates: Type.Array(JqlQueryClauseTimePredicateSchema, {
      description: 'The list of time predicates.',
    }),
  },
  {
    ref: 'FieldChangedClause',
    description:
      'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
  },
)

export type FieldChangedClause = Static<typeof FieldChangedClauseSchema>

export const CompoundClauseSchema = Type.Cyclic(
  {
    JqlQueryClauseSchema: Type.Union(
      [
        Type.Ref('CompoundClauseSchema'),
        FieldValueClauseSchema,
        FieldWasClauseSchema,
        FieldChangedClauseSchema,
      ],
      { description: 'A JQL query clause.' },
    ),
    CompoundClauseSchema: Type.Object(
      {
        clauses: Type.Array(Type.Ref('JqlQueryClauseSchema'), {
          description: 'The list of nested clauses.',
        }),
        operator: Type.Union([Type.Literal('and'), Type.Literal('or'), Type.Literal('not')], {
          description: 'The operator between the clauses.',
        }),
      },
      {
        description:
          'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
      },
    ),
  },
  'CompoundClauseSchema',
  { ref: 'CompoundClause' },
)

export type CompoundClause = Static<typeof CompoundClauseSchema>

export const JqlQueryClauseSchema = Type.Cyclic(
  {
    CompoundClauseSchema: Type.Object(
      {
        clauses: Type.Array(Type.Ref('JqlQueryClauseSchema'), {
          description: 'The list of nested clauses.',
        }),
        operator: Type.Union([Type.Literal('and'), Type.Literal('or'), Type.Literal('not')], {
          description: 'The operator between the clauses.',
        }),
      },
      {
        description:
          'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
      },
    ),
    JqlQueryClauseSchema: Type.Union(
      [
        Type.Ref('CompoundClauseSchema'),
        FieldValueClauseSchema,
        FieldWasClauseSchema,
        FieldChangedClauseSchema,
      ],
      { description: 'A JQL query clause.' },
    ),
  },
  'JqlQueryClauseSchema',
  { ref: 'JqlQueryClause' },
)

export type JqlQueryClause = Static<typeof JqlQueryClauseSchema>

export const WorkflowRuleConfigurationSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.Union([Type.String({ description: 'The ID of the rule.' }), Type.Null()]),
      ),
      parameters: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({ description: 'The parameters related to the rule.' }),
          { description: 'The parameters related to the rule.' },
        ),
      ),
      ruleKey: Type.String({ description: 'The rule key of the rule.' }),
    },
    {
      ref: 'WorkflowRuleConfiguration',
      additionalProperties: false,
      description: 'The configuration of the rule.',
    },
  ),
  Type.Null(),
])

export type WorkflowRuleConfiguration = Static<typeof WorkflowRuleConfigurationSchema>

export const ConditionGroupConfigurationSchema = Type.Cyclic(
  {
    ConditionGroupConfigurationSchema: Type.Union([
      Type.Object(
        {
          conditionGroups: Type.Optional(
            Type.Array(Type.Ref('ConditionGroupConfigurationSchema'), {
              description: 'The nested conditions of the condition group.',
            }),
          ),
          conditions: Type.Optional(
            Type.Array(WorkflowRuleConfigurationSchema, {
              description: 'The rules for this condition.',
            }),
          ),
          operation: Type.Optional(
            Type.Union([Type.Literal('ANY'), Type.Literal('ALL')], {
              description:
                'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'The conditions group associated with the transition.',
        },
      ),
      Type.Null(),
    ]),
  },
  'ConditionGroupConfigurationSchema',
  { ref: 'ConditionGroupConfiguration' },
)

export type ConditionGroupConfiguration = Static<typeof ConditionGroupConfigurationSchema>

export const RulePayloadSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'The parameters of the rule' }), {
        description: 'The parameters of the rule',
      }),
    ),
    ruleKey: Type.Optional(
      Type.String({
        description:
          'The key of the rule. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-capabilities-get',
        examples: ['system:update-field'],
      }),
    ),
  },
  {
    ref: 'RulePayload',
    additionalProperties: false,
    description: 'The payload for creating rules in a workflow',
  },
)

export type RulePayload = Static<typeof RulePayloadSchema>

export const ConditionGroupPayloadSchema = Type.Cyclic(
  {
    ConditionGroupPayloadSchema: Type.Object(
      {
        conditionGroup: Type.Optional(
          Type.Array(Type.Ref('ConditionGroupPayloadSchema'), {
            description: 'The nested conditions of the condition group.',
          }),
        ),
        conditions: Type.Optional(
          Type.Array(RulePayloadSchema, { description: 'The rules for this condition.' }),
        ),
        operation: Type.Optional(
          Type.Union([Type.Literal('ANY'), Type.Literal('ALL')], {
            description:
              'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'The payload for creating a condition group in a workflow',
      },
    ),
  },
  'ConditionGroupPayloadSchema',
  { ref: 'ConditionGroupPayload' },
)

export type ConditionGroupPayload = Static<typeof ConditionGroupPayloadSchema>

export const ConditionGroupUpdateSchema = Type.Cyclic(
  {
    ConditionGroupUpdateSchema: Type.Union([
      Type.Object(
        {
          conditionGroups: Type.Optional(
            Type.Array(Type.Ref('ConditionGroupUpdateSchema'), {
              description: 'The nested conditions of the condition group.',
            }),
          ),
          conditions: Type.Optional(
            Type.Array(WorkflowRuleConfigurationSchema, {
              description: 'The rules for this condition.',
            }),
          ),
          operation: Type.Union([Type.Literal('ANY'), Type.Literal('ALL')], {
            description:
              'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
          }),
        },
        {
          additionalProperties: false,
          description: 'The conditions group associated with the transition.',
        },
      ),
      Type.Null(),
    ]),
  },
  'ConditionGroupUpdateSchema',
  { ref: 'ConditionGroupUpdate' },
)

export type ConditionGroupUpdate = Static<typeof ConditionGroupUpdateSchema>

export const TimeTrackingConfigurationSchema = Type.Object(
  {
    defaultUnit: Type.Union(
      [Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day'), Type.Literal('week')],
      { description: 'The default unit of time applied to logged time.' },
    ),
    timeFormat: Type.Union([Type.Literal('pretty'), Type.Literal('days'), Type.Literal('hours')], {
      description: "The format that will appear on an issue's *Time Spent* field.",
    }),
    workingDaysPerWeek: Type.Number({ description: 'The number of days in a working week.' }),
    workingHoursPerDay: Type.Number({ description: 'The number of hours in a working day.' }),
  },
  {
    ref: 'TimeTrackingConfiguration',
    additionalProperties: false,
    description: 'Details of the time tracking configuration.',
  },
)

export type TimeTrackingConfiguration = Static<typeof TimeTrackingConfigurationSchema>

export const ConfigurationSchema = Type.Object(
  {
    attachmentsEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the ability to add attachments to issues is enabled.',
        readOnly: true,
      }),
    ),
    issueLinkingEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the ability to link issues is enabled.',
        readOnly: true,
      }),
    ),
    subTasksEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the ability to create subtasks for issues is enabled.',
        readOnly: true,
      }),
    ),
    timeTrackingConfiguration: Type.Optional(TimeTrackingConfigurationSchema),
    timeTrackingEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the ability to track time is enabled. This property is deprecated.',
        readOnly: true,
      }),
    ),
    unassignedIssuesAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    votingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    watchingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Configuration',
    additionalProperties: false,
    description: 'Details about the configuration of Jira.',
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ConfigurationsListParametersSchema = Type.Object(
  {
    fieldIdsOrKeys: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
    }),
  },
  {
    ref: 'ConfigurationsListParameters',
    additionalProperties: false,
    description: 'List of custom fields identifiers which will be used to filter configurations',
    writeOnly: true,
  },
)

export type ConfigurationsListParameters = Static<typeof ConfigurationsListParametersSchema>

export const ConnectCustomFieldValueSchema = Type.Object(
  {
    _type: Type.Union(
      [
        Type.Literal('StringIssueField'),
        Type.Literal('NumberIssueField'),
        Type.Literal('RichTextIssueField'),
        Type.Literal('SingleSelectIssueField'),
        Type.Literal('MultiSelectIssueField'),
        Type.Literal('TextIssueField'),
      ],
      { description: 'The type of custom field.', writeOnly: true },
    ),
    fieldID: Type.Integer({ description: 'The custom field ID.', writeOnly: true }),
    issueID: Type.Integer({ description: 'The issue ID.', writeOnly: true }),
    number: Type.Optional(
      Type.Number({
        description: 'The value of number type custom field when `_type` is `NumberIssueField`.',
      }),
    ),
    optionID: Type.Optional(
      Type.String({
        description:
          'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
      }),
    ),
    richText: Type.Optional(
      Type.String({
        description:
          'The value of richText type custom field when `_type` is `RichTextIssueField`.',
      }),
    ),
    string: Type.Optional(
      Type.String({
        description: 'The value of string type custom field when `_type` is `StringIssueField`.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'The value of of text custom field type when `_type` is `TextIssueField`.',
      }),
    ),
  },
  {
    ref: 'ConnectCustomFieldValue',
    description: 'A list of custom field details.',
    writeOnly: true,
  },
)

export type ConnectCustomFieldValue = Static<typeof ConnectCustomFieldValueSchema>

export const ConnectCustomFieldValuesSchema = Type.Object(
  {
    updateValueList: Type.Optional(
      Type.Array(ConnectCustomFieldValueSchema, {
        description: 'The list of custom field update details.',
      }),
    ),
  },
  {
    ref: 'ConnectCustomFieldValues',
    additionalProperties: false,
    description: 'Details of updates for a custom field.',
    writeOnly: true,
  },
)

export type ConnectCustomFieldValues = Static<typeof ConnectCustomFieldValuesSchema>

export const ConnectModuleSchema = Type.Object(
  {},
  {
    ref: 'ConnectModule',
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    examples: [
      {
        description: { value: 'field with team' },
        type: 'single_select',
        extractions: [{ path: 'category', type: 'text', name: 'categoryName' }],
        name: { value: 'Team' },
        key: 'team-field',
      },
    ],
  },
)

export type ConnectModule = Static<typeof ConnectModuleSchema>

export const ConnectModulesSchema = Type.Object(
  {
    modules: Type.Array(ConnectModuleSchema, {
      description:
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    }),
  },
  {
    ref: 'ConnectModules',
    examples: [
      {
        jiraEntityProperties: [
          {
            keyConfigurations: [
              {
                extractions: [
                  { objectName: 'extension', type: 'text', alias: 'attachmentExtension' },
                ],
                propertyKey: 'attachment',
              },
            ],
            entityType: 'issue',
            name: { value: 'Attachment Index Document' },
            key: 'dynamic-attachment-entity-property',
          },
        ],
        jiraIssueFields: [
          {
            description: { value: 'A dynamically added single-select field' },
            type: 'single_select',
            extractions: [{ path: 'category', type: 'text', name: 'categoryName' }],
            name: { value: 'Dynamic single select' },
            key: 'dynamic-select-field',
          },
        ],
      },
    ],
  },
)

export type ConnectModules = Static<typeof ConnectModulesSchema>

export const ConnectWorkflowTransitionRuleSchema = Type.Object(
  {
    configuration: RuleConfigurationSchema,
    id: Type.String({ description: 'The ID of the transition rule.', examples: ['123'] }),
    key: Type.String({
      description: 'The key of the rule, as defined in the Connect app descriptor.',
      examples: ['WorkflowKey'],
    }),
    transition: Type.Optional(WorkflowTransitionSchema),
  },
  { ref: 'ConnectWorkflowTransitionRule', description: 'A workflow transition rule.' },
)

export type ConnectWorkflowTransitionRule = Static<typeof ConnectWorkflowTransitionRuleSchema>

export const ProjectFeatureSchema = Type.Object(
  {
    feature: Type.Optional(Type.String({ description: 'The key of the feature.' })),
    imageUri: Type.Optional(
      Type.String({ description: 'URI for the image representing the feature.' }),
    ),
    localisedDescription: Type.Optional(
      Type.String({ description: 'Localized display description for the feature.' }),
    ),
    localisedName: Type.Optional(
      Type.String({ description: 'Localized display name for the feature.' }),
    ),
    prerequisites: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of keys of the features required to enable the feature.',
      }),
    ),
    projectId: Type.Optional(Type.Integer({ description: 'The ID of the project.' })),
    state: Type.Optional(
      Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('COMING_SOON')], {
        description:
          'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
      }),
    ),
    toggleLocked: Type.Optional(
      Type.Boolean({ description: 'Whether the state of the feature can be updated.' }),
    ),
  },
  {
    ref: 'ProjectFeature',
    additionalProperties: false,
    description: 'Details of a project feature.',
  },
)

export type ProjectFeature = Static<typeof ProjectFeatureSchema>

export const ContainerForProjectFeaturesSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(ProjectFeatureSchema, { description: 'The project features.' }),
    ),
  },
  {
    ref: 'ContainerForProjectFeatures',
    additionalProperties: false,
    description: 'The list of features on a project.',
  },
)

export type ContainerForProjectFeatures = Static<typeof ContainerForProjectFeaturesSchema>

export const RegisteredWebhookSchema = Type.Object(
  {
    createdWebhookId: Type.Optional(
      Type.Integer({ description: 'The ID of the webhook. Returned if the webhook is created.' }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.String({ description: 'Error messages specifying why the webhook creation failed.' }),
        { description: 'Error messages specifying why the webhook creation failed.' },
      ),
    ),
  },
  {
    ref: 'RegisteredWebhook',
    additionalProperties: false,
    description:
      "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
  },
)

export type RegisteredWebhook = Static<typeof RegisteredWebhookSchema>

export const ContainerForRegisteredWebhooksSchema = Type.Object(
  {
    webhookRegistrationResult: Type.Optional(
      Type.Array(RegisteredWebhookSchema, { description: 'A list of registered webhooks.' }),
    ),
  },
  {
    ref: 'ContainerForRegisteredWebhooks',
    additionalProperties: false,
    description:
      'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
  },
)

export type ContainerForRegisteredWebhooks = Static<typeof ContainerForRegisteredWebhooksSchema>

export const ContainerForWebhookIDsSchema = Type.Object(
  {
    webhookIds: Type.Array(Type.Integer({ description: 'A list of webhook IDs.' }), {
      description: 'A list of webhook IDs.',
    }),
  },
  {
    ref: 'ContainerForWebhookIDs',
    additionalProperties: false,
    description: 'Container for a list of webhook IDs.',
  },
)

export type ContainerForWebhookIDs = Static<typeof ContainerForWebhookIDsSchema>

export const WorkflowSchemeSchema = Type.Object(
  {
    defaultWorkflow: Type.Optional(
      Type.String({
        description:
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the workflow scheme.' }),
    ),
    draft: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow scheme is a draft or not.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the workflow scheme.', readOnly: true }),
    ),
    issueTypeMappings: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
      }),
    ),
    issueTypes: Type.Optional(
      Type.Record(Type.String(), IssueTypeDetailsSchema, {
        description: 'The issue types available in Jira.',
        readOnly: true,
      }),
    ),
    lastModified: Type.Optional(
      Type.String({
        description:
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        readOnly: true,
      }),
    ),
    lastModifiedUser: Type.Optional(UserSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
      }),
    ),
    originalDefaultWorkflow: Type.Optional(
      Type.String({
        description:
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        readOnly: true,
      }),
    ),
    originalIssueTypeMappings: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description:
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    updateDraftIfNeeded: Type.Optional(
      Type.Boolean({
        description:
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
      }),
    ),
  },
  {
    ref: 'WorkflowScheme',
    additionalProperties: false,
    description: 'Details about a workflow scheme.',
  },
)

export type WorkflowScheme = Static<typeof WorkflowSchemeSchema>

export const WorkflowSchemeAssociationsSchema = Type.Object(
  {
    projectIds: Type.Array(Type.String(), {
      description: 'The list of projects that use the workflow scheme.',
    }),
    workflowScheme: WorkflowSchemeSchema,
  },
  {
    ref: 'WorkflowSchemeAssociations',
    additionalProperties: false,
    description: 'A workflow scheme along with a list of projects that use it.',
  },
)

export type WorkflowSchemeAssociations = Static<typeof WorkflowSchemeAssociationsSchema>

export const ContainerOfWorkflowSchemeAssociationsSchema = Type.Object(
  {
    values: Type.Array(WorkflowSchemeAssociationsSchema, {
      description: 'A list of workflow schemes together with projects they are associated with.',
    }),
  },
  {
    ref: 'ContainerOfWorkflowSchemeAssociations',
    additionalProperties: false,
    description:
      'A container for a list of workflow schemes together with the projects they are associated with.',
  },
)

export type ContainerOfWorkflowSchemeAssociations = Static<
  typeof ContainerOfWorkflowSchemeAssociationsSchema
>

export const ContextSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the context.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the context.', readOnly: true })),
    scope: Type.Optional(ScopeSchema),
  },
  { ref: 'Context', additionalProperties: false, description: 'A context.' },
)

export type Context = Static<typeof ContextSchema>

export const CustomFieldContextDefaultValueCascadingOptionSchema = Type.Object(
  {
    cascadingOptionId: Type.Optional(
      Type.String({ description: 'The ID of the default cascading option.' }),
    ),
    contextId: Type.String({ description: 'The ID of the context.' }),
    optionId: Type.String({ description: 'The ID of the default option.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueCascadingOption',
    description: 'The default value for a cascading select custom field.',
  },
)

export type CustomFieldContextDefaultValueCascadingOption = Static<
  typeof CustomFieldContextDefaultValueCascadingOptionSchema
>

export const CustomFieldContextDefaultValueMultipleOptionSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    optionIds: Type.Array(Type.String({ description: 'The list of IDs of the default options.' }), {
      description: 'The list of IDs of the default options.',
    }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueMultipleOption',
    description: 'The default value for a multi-select custom field.',
  },
)

export type CustomFieldContextDefaultValueMultipleOption = Static<
  typeof CustomFieldContextDefaultValueMultipleOptionSchema
>

export const CustomFieldContextDefaultValueSingleOptionSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    optionId: Type.String({ description: 'The ID of the default option.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueSingleOption',
    description: 'The default value for a single select custom field.',
  },
)

export type CustomFieldContextDefaultValueSingleOption = Static<
  typeof CustomFieldContextDefaultValueSingleOptionSchema
>

export const UserFilterSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the filter is enabled.' }),
    groups: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
        }),
        {
          uniqueItems: true,
          description:
            'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
        },
      ),
    ),
    roleIds: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
        }),
        {
          uniqueItems: true,
          description:
            'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
        },
      ),
    ),
  },
  { ref: 'UserFilter', description: 'Filter for a User Picker (single) custom field.' },
)

export type UserFilter = Static<typeof UserFilterSchema>

export const CustomFieldContextSingleUserPickerDefaultsSchema = Type.Object(
  {
    accountId: Type.String({ description: 'The ID of the default user.' }),
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    userFilter: UserFilterSchema,
  },
  {
    ref: 'CustomFieldContextSingleUserPickerDefaults',
    description: 'Defaults for a User Picker (single) custom field.',
  },
)

export type CustomFieldContextSingleUserPickerDefaults = Static<
  typeof CustomFieldContextSingleUserPickerDefaultsSchema
>

export const CustomFieldContextDefaultValueMultiUserPickerSchema = Type.Object(
  {
    accountIds: Type.Array(Type.String({ description: 'The IDs of the default users.' }), {
      description: 'The IDs of the default users.',
    }),
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueMultiUserPicker',
    description: 'The default value for a User Picker (multiple) custom field.',
  },
)

export type CustomFieldContextDefaultValueMultiUserPicker = Static<
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema
>

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    groupId: Type.String({ description: 'The ID of the the default group.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueSingleGroupPicker',
    description: 'The default value for a group picker custom field.',
  },
)

export type CustomFieldContextDefaultValueSingleGroupPicker = Static<
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema
>

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    groupIds: Type.Array(Type.String({ description: 'The IDs of the default groups.' }), {
      uniqueItems: true,
      description: 'The IDs of the default groups.',
    }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueMultipleGroupPicker',
    description: 'The default value for a multiple group picker custom field.',
  },
)

export type CustomFieldContextDefaultValueMultipleGroupPicker = Static<
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema
>

export const CustomFieldContextDefaultValueDateSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    date: Type.Optional(
      Type.String({
        description: 'The default date in ISO format. Ignored if `useCurrent` is true.',
      }),
    ),
    type: Type.String(),
    useCurrent: Type.Optional(
      Type.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueDate',
    description: 'The default value for a Date custom field.',
  },
)

export type CustomFieldContextDefaultValueDate = Static<
  typeof CustomFieldContextDefaultValueDateSchema
>

export const CustomFieldContextDefaultValueDateTimeSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    dateTime: Type.Optional(
      Type.String({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      }),
    ),
    type: Type.String(),
    useCurrent: Type.Optional(
      Type.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueDateTime',
    description: 'The default value for a date time custom field.',
  },
)

export type CustomFieldContextDefaultValueDateTime = Static<
  typeof CustomFieldContextDefaultValueDateTimeSchema
>

export const CustomFieldContextDefaultValueURLSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    url: Type.String({ description: 'The default URL.' }),
  },
  {
    ref: 'CustomFieldContextDefaultValueURL',
    description: 'The default value for a URL custom field.',
  },
)

export type CustomFieldContextDefaultValueURL = Static<
  typeof CustomFieldContextDefaultValueURLSchema
>

export const CustomFieldContextDefaultValueProjectSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    projectId: Type.String({ description: 'The ID of the default project.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueProject',
    description: 'The default value for a project custom field.',
  },
)

export type CustomFieldContextDefaultValueProject = Static<
  typeof CustomFieldContextDefaultValueProjectSchema
>

export const CustomFieldContextDefaultValueFloatSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    number: Type.Number({ description: 'The default floating-point number.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueFloat',
    description: 'Default value for a float (number) custom field.',
  },
)

export type CustomFieldContextDefaultValueFloat = Static<
  typeof CustomFieldContextDefaultValueFloatSchema
>

export const CustomFieldContextDefaultValueLabelsSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    labels: Type.Array(Type.String({ description: 'The default labels value.' }), {
      description: 'The default labels value.',
    }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueLabels',
    description: 'Default value for a labels custom field.',
  },
)

export type CustomFieldContextDefaultValueLabels = Static<
  typeof CustomFieldContextDefaultValueLabelsSchema
>

export const CustomFieldContextDefaultValueTextFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    text: Type.Optional(
      Type.String({ description: 'The default text. The maximum length is 254 characters.' }),
    ),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueTextField',
    description: 'The default text for a text custom field.',
  },
)

export type CustomFieldContextDefaultValueTextField = Static<
  typeof CustomFieldContextDefaultValueTextFieldSchema
>

export const CustomFieldContextDefaultValueTextAreaSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    text: Type.Optional(
      Type.String({
        description:
          "The default text. The maximum length is the instance's text field character limit.",
      }),
    ),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueTextArea',
    description: 'The default text for a text area custom field.',
  },
)

export type CustomFieldContextDefaultValueTextArea = Static<
  typeof CustomFieldContextDefaultValueTextAreaSchema
>

export const CustomFieldContextDefaultValueLongTextSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    text: Type.Optional(
      Type.String({
        description:
          "The default text. Line breaks are preserved. The maximum length is the instance's text field character limit.",
      }),
    ),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueLongText',
    description: 'The default text for a plain text paragraph custom field.',
  },
)

export type CustomFieldContextDefaultValueLongText = Static<
  typeof CustomFieldContextDefaultValueLongTextSchema
>

export const CustomFieldContextDefaultValueReadOnlySchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    text: Type.Optional(
      Type.String({ description: 'The default text. The maximum length is 255 characters.' }),
    ),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueReadOnly',
    description: 'The default text for a read only custom field.',
  },
)

export type CustomFieldContextDefaultValueReadOnly = Static<
  typeof CustomFieldContextDefaultValueReadOnlySchema
>

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    versionId: Type.String({ description: 'The ID of the default version.' }),
    versionOrder: Type.Optional(
      Type.String({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      }),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueSingleVersionPicker',
    description: 'The default value for a version picker custom field.',
  },
)

export type CustomFieldContextDefaultValueSingleVersionPicker = Static<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    versionIds: Type.Array(Type.String({ description: 'The IDs of the default versions.' }), {
      uniqueItems: true,
      description: 'The IDs of the default versions.',
    }),
    versionOrder: Type.Optional(
      Type.String({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      }),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueMultipleVersionPicker',
    description: 'The default value for a multiple version picker custom field.',
  },
)

export type CustomFieldContextDefaultValueMultipleVersionPicker = Static<
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema
>

export const CustomFieldContextDefaultValueForgeStringFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    text: Type.Optional(
      Type.String({ description: 'The default text. The maximum length is 254 characters.' }),
    ),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeStringField',
    description: 'The default text for a Forge string custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeStringField = Static<
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    values: Type.Optional(
      Type.Array(
        Type.String({
          description: 'List of string values. The maximum length for a value is 254 characters.',
        }),
        { description: 'List of string values. The maximum length for a value is 254 characters.' },
      ),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeMultiStringField',
    description: 'The default text for a Forge collection of strings custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeMultiStringField = Static<
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    object: Type.Optional(Type.Object({}, { description: 'The default JSON object.' })),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeObjectField',
    description: 'The default value for a Forge object custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeObjectField = Static<
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema
>

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    dateTime: Type.Optional(
      Type.String({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      }),
    ),
    type: Type.String(),
    useCurrent: Type.Optional(
      Type.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeDateTimeField',
    description: 'The default value for a Forge date time custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeDateTimeField = Static<
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema
>

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    groupId: Type.String({ description: 'The ID of the the default group.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeGroupField',
    description: 'The default value for a Forge group custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeGroupField = Static<
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    groupIds: Type.Array(Type.String({ description: 'The IDs of the default groups.' }), {
      uniqueItems: true,
      description: 'The IDs of the default groups.',
    }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeMultiGroupField',
    description: 'The default value for a Forge collection of groups custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeMultiGroupField = Static<
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    number: Type.Number({ description: 'The default floating-point number.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeNumberField',
    description: 'Default value for a Forge number custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeNumberField = Static<
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema
>

export const CustomFieldContextDefaultValueForgeUserFieldSchema = Type.Object(
  {
    accountId: Type.String({ description: 'The ID of the default user.' }),
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
    userFilter: UserFilterSchema,
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeUserField',
    description: 'Defaults for a Forge user custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeUserField = Static<
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = Type.Object(
  {
    accountIds: Type.Array(Type.String({ description: 'The IDs of the default users.' }), {
      description: 'The IDs of the default users.',
    }),
    contextId: Type.String({ description: 'The ID of the context.' }),
    type: Type.String(),
  },
  {
    ref: 'CustomFieldContextDefaultValueForgeMultiUserField',
    description: 'Defaults for a Forge collection of users custom field.',
  },
)

export type CustomFieldContextDefaultValueForgeMultiUserField = Static<
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema
>

export const CustomFieldContextDefaultValueSchema = Type.Union(
  [
    Type.Intersect([
      CustomFieldContextDefaultValueCascadingOptionSchema,
      Type.Object({ type: Type.Literal('option.cascading') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueMultipleOptionSchema,
      Type.Object({ type: Type.Literal('option.multiple') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueSingleOptionSchema,
      Type.Object({ type: Type.Literal('option.single') }),
    ]),
    Type.Intersect([
      CustomFieldContextSingleUserPickerDefaultsSchema,
      Type.Object({ type: Type.Literal('single.user.select') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueMultiUserPickerSchema,
      Type.Object({ type: Type.Literal('multi.user.select') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueSingleGroupPickerSchema,
      Type.Object({ type: Type.Literal('grouppicker.single') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueMultipleGroupPickerSchema,
      Type.Object({ type: Type.Literal('grouppicker.multiple') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueDateSchema,
      Type.Object({ type: Type.Literal('datepicker') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueDateTimeSchema,
      Type.Object({ type: Type.Literal('datetimepicker') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueURLSchema,
      Type.Object({ type: Type.Literal('url') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueProjectSchema,
      Type.Object({ type: Type.Literal('project') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueFloatSchema,
      Type.Object({ type: Type.Literal('float') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueLabelsSchema,
      Type.Object({ type: Type.Literal('labels') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueTextFieldSchema,
      Type.Object({ type: Type.Literal('textfield') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueTextAreaSchema,
      Type.Object({ type: Type.Literal('textarea') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueLongTextSchema,
      Type.Object({ type: Type.Literal('longtext') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueReadOnlySchema,
      Type.Object({ type: Type.Literal('readonly') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueSingleVersionPickerSchema,
      Type.Object({ type: Type.Literal('version.single') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueMultipleVersionPickerSchema,
      Type.Object({ type: Type.Literal('version.multiple') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeStringFieldSchema,
      Type.Object({ type: Type.Literal('forge.string') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
      Type.Object({ type: Type.Literal('forge.string.list') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeObjectFieldSchema,
      Type.Object({ type: Type.Literal('forge.object') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
      Type.Object({ type: Type.Literal('forge.datetime') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeGroupFieldSchema,
      Type.Object({ type: Type.Literal('forge.group') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
      Type.Object({ type: Type.Literal('forge.group.list') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeNumberFieldSchema,
      Type.Object({ type: Type.Literal('forge.number') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeUserFieldSchema,
      Type.Object({ type: Type.Literal('forge.user') }),
    ]),
    Type.Intersect([
      CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
      Type.Object({ type: Type.Literal('forge.user.list') }),
    ]),
  ],
  { ref: 'CustomFieldContextDefaultValue' },
)

export type CustomFieldContextDefaultValue = Static<typeof CustomFieldContextDefaultValueSchema>

export const IssueTypeDefaultValueUpdateSchema = Type.Object(
  {
    isAnyIssueType: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'True when targeting the base default, independently of context applicability.',
        }),
        Type.Null(),
      ]),
    ),
    issueTypeId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the issue type this default value applies to.' }),
        Type.Null(),
      ]),
    ),
    operation: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('set'), Type.Literal('removeOverride')], {
          description: 'The write operation. Defaults to set when omitted or null.',
          default: 'set',
        }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(CustomFieldContextDefaultValueSchema),
  },
  {
    ref: 'IssueTypeDefaultValueUpdate',
    additionalProperties: false,
    description: 'A default value update for one issue-type scope in a context.',
  },
)

export type IssueTypeDefaultValueUpdate = Static<typeof IssueTypeDefaultValueUpdateSchema>

export const ContextDefaultValueUpdateSchema = Type.Object(
  {
    contextId: Type.Integer({ description: 'The ID of the context.' }),
    defaultValues: Type.Array(IssueTypeDefaultValueUpdateSchema, {
      description: 'The default values to update.',
    }),
    mode: Type.Optional(
      Type.Union([Type.Literal('merge'), Type.Literal('replace')], {
        description: 'How to handle omitted defaults.',
        default: 'merge',
      }),
    ),
  },
  {
    ref: 'ContextDefaultValueUpdate',
    additionalProperties: false,
    description: 'Updates for one custom field context.',
  },
)

export type ContextDefaultValueUpdate = Static<typeof ContextDefaultValueUpdateSchema>

export const IssueTypeDefaultValueSchema = Type.Object(
  {
    isAnyIssueType: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'True when this entry is the base default scope, independently of context applicability. Only present when true; omitted otherwise.',
        }),
        Type.Null(),
      ]),
    ),
    issueTypeId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the issue type this default value applies to. Null when isAnyIssueType is true.',
        }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(CustomFieldContextDefaultValueSchema),
  },
  {
    ref: 'IssueTypeDefaultValue',
    additionalProperties: false,
    description: 'A default value associated with an issue type within a context.',
  },
)

export type IssueTypeDefaultValue = Static<typeof IssueTypeDefaultValueSchema>

export const ContextDefaultValuesSchema = Type.Object(
  {
    contextId: Type.Integer({ description: 'The ID of the context.' }),
    defaultValues: Type.Optional(
      Type.Array(IssueTypeDefaultValueSchema, {
        description:
          'The base default and explicitly stored issue-type overrides for this context. Inherited defaults are not duplicated.',
      }),
    ),
  },
  {
    ref: 'ContextDefaultValues',
    additionalProperties: false,
    description: 'Default values grouped by custom field context.',
  },
)

export type ContextDefaultValues = Static<typeof ContextDefaultValuesSchema>

export const ContextForProjectAndIssueTypeSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the custom field context.' }),
    issueTypeId: Type.String({ description: 'The ID of the issue type.' }),
    projectId: Type.String({ description: 'The ID of the project.' }),
  },
  {
    ref: 'ContextForProjectAndIssueType',
    additionalProperties: false,
    description: 'The project and issue type mapping with a matching custom field context.',
  },
)

export type ContextForProjectAndIssueType = Static<typeof ContextForProjectAndIssueTypeSchema>

export const ContextualConfigurationSchema = Type.Object(
  {
    configuration: Type.Optional(Type.Any({ description: 'The field configuration.' })),
    fieldContextId: Type.String({
      description: 'The ID of the field context the configuration is associated with.',
      readOnly: true,
    }),
    id: Type.String({ description: 'The ID of the configuration.' }),
    schema: Type.Optional(Type.Any({ description: 'The field value schema.' })),
  },
  {
    ref: 'ContextualConfiguration',
    additionalProperties: false,
    description: 'Details of the contextual configuration for a custom field.',
  },
)

export type ContextualConfiguration = Static<typeof ContextualConfigurationSchema>

export const JQLQueryWithUnknownUsersSchema = Type.Object(
  {
    convertedQuery: Type.Optional(
      Type.String({
        description:
          "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
      }),
    ),
    originalQuery: Type.Optional(Type.String({ description: 'The original query, for reference' })),
  },
  {
    ref: 'JQLQueryWithUnknownUsers',
    additionalProperties: false,
    description: 'JQL queries that contained users that could not be found',
  },
)

export type JQLQueryWithUnknownUsers = Static<typeof JQLQueryWithUnknownUsersSchema>

export const ConvertedJQLQueriesSchema = Type.Object(
  {
    queriesWithUnknownUsers: Type.Optional(
      Type.Array(JQLQueryWithUnknownUsersSchema, {
        description:
          'List of queries containing user information that could not be mapped to an existing user',
      }),
    ),
    queryStrings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of converted query strings with account IDs in place of user identifiers.',
      }),
    ),
  },
  {
    ref: 'ConvertedJQLQueries',
    additionalProperties: false,
    description: 'The converted JQL queries.',
  },
)

export type ConvertedJQLQueries = Static<typeof ConvertedJQLQueriesSchema>

export const CreateCrossProjectReleaseRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The cross-project release name.' }),
    releaseIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the releases to include in the cross-project release.',
      }),
    ),
  },
  { ref: 'CreateCrossProjectReleaseRequest', additionalProperties: false },
)

export type CreateCrossProjectReleaseRequest = Static<typeof CreateCrossProjectReleaseRequestSchema>

export const CreateCustomFieldContextSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the context.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the context.', readOnly: true })),
    issueTypeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
      }),
    ),
    name: Type.String({ description: 'The name of the context.' }),
    projectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
      }),
    ),
  },
  {
    ref: 'CreateCustomFieldContext',
    additionalProperties: false,
    description: 'The details of a created custom field context.',
  },
)

export type CreateCustomFieldContext = Static<typeof CreateCustomFieldContextSchema>

export const CreateCustomFieldRequestSchema = Type.Object(
  {
    customFieldId: Type.Integer({ description: 'The custom field ID.' }),
    filter: Type.Optional(
      Type.Boolean({
        description: 'Allows filtering issues based on their values for the custom field.',
      }),
    ),
  },
  { ref: 'CreateCustomFieldRequest', additionalProperties: false },
)

export type CreateCustomFieldRequest = Static<typeof CreateCustomFieldRequestSchema>

export const CreateDateFieldRequestSchema = Type.Object(
  {
    dateCustomFieldId: Type.Optional(
      Type.Integer({
        description: 'A date custom field ID. This is required if the type is "DateCustomField".',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('DueDate'),
        Type.Literal('TargetStartDate'),
        Type.Literal('TargetEndDate'),
        Type.Literal('DateCustomField'),
      ],
      {
        description:
          'The date field type. This must be "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      },
    ),
  },
  { ref: 'CreateDateFieldRequest', additionalProperties: false },
)

export type CreateDateFieldRequest = Static<typeof CreateDateFieldRequestSchema>

export const CreateExclusionRulesRequestSchema = Type.Object(
  {
    issueIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the issues to exclude from the plan.',
      }),
    ),
    issueTypeIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the issue types to exclude from the plan.',
      }),
    ),
    numberOfDaysToShowCompletedIssues: Type.Optional(
      Type.Integer({
        description: 'Issues completed this number of days ago will be excluded from the plan.',
      }),
    ),
    releaseIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the releases to exclude from the plan.',
      }),
    ),
    workStatusCategoryIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the work status categories to exclude from the plan.',
      }),
    ),
    workStatusIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the work statuses to exclude from the plan.',
      }),
    ),
  },
  { ref: 'CreateExclusionRulesRequest', additionalProperties: false },
)

export type CreateExclusionRulesRequest = Static<typeof CreateExclusionRulesRequestSchema>

export const CreateFieldAssociationSchemeLinksBeanSchema = Type.Object(
  { associations: Type.Optional(Type.String()), projects: Type.Optional(Type.String()) },
  { ref: 'CreateFieldAssociationSchemeLinksBean', additionalProperties: false },
)

export type CreateFieldAssociationSchemeLinksBean = Static<
  typeof CreateFieldAssociationSchemeLinksBeanSchema
>

export const CreateFieldAssociationSchemeRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the scheme to be created' }),
    ),
    name: Type.String({ description: 'The name of the scheme to be created' }),
  },
  {
    ref: 'CreateFieldAssociationSchemeRequest',
    additionalProperties: false,
    description: 'Request object for creating a new field association scheme.',
    writeOnly: true,
  },
)

export type CreateFieldAssociationSchemeRequest = Static<
  typeof CreateFieldAssociationSchemeRequestSchema
>

export const CreateFieldAssociationSchemeResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(CreateFieldAssociationSchemeLinksBeanSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'CreateFieldAssociationSchemeResponse',
    additionalProperties: false,
    description: 'Response object after successfully creating a new field association scheme.',
  },
)

export type CreateFieldAssociationSchemeResponse = Static<
  typeof CreateFieldAssociationSchemeResponseSchema
>

export const CreateIssueSecuritySchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the issue security scheme.',
        writeOnly: true,
      }),
    ),
    levels: Type.Optional(
      Type.Array(SecuritySchemeLevelBeanSchema, {
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 60,
      description: 'The name of the issue security scheme. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
  },
  {
    ref: 'CreateIssueSecuritySchemeDetails',
    description: "Issue security scheme and it's details",
  },
)

export type CreateIssueSecuritySchemeDetails = Static<typeof CreateIssueSecuritySchemeDetailsSchema>

export const CreateIssueSourceRequestSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('Board'), Type.Literal('Project'), Type.Literal('Filter')], {
      description: 'The issue source type. This must be "Board", "Project" or "Filter".',
    }),
    value: Type.Integer({
      description:
        'The issue source value. This must be a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    }),
  },
  { ref: 'CreateIssueSourceRequest', additionalProperties: false },
)

export type CreateIssueSourceRequest = Static<typeof CreateIssueSourceRequestSchema>

export const CreateNotificationSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The description of the notification scheme.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 255,
      description: 'The name of the notification scheme. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
    notificationSchemeEvents: Type.Optional(
      Type.Array(NotificationSchemeEventDetailsSchema, {
        description: 'The list of notifications which should be added to the notification scheme.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CreateNotificationSchemeDetails', description: 'Details of an notification scheme.' },
)

export type CreateNotificationSchemeDetails = Static<typeof CreateNotificationSchemeDetailsSchema>

export const CreatePermissionHolderRequestSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('Group'), Type.Literal('AccountId')], {
      description: 'The permission holder type. This must be "Group" or "AccountId".',
    }),
    value: Type.String({
      description:
        'The permission holder value. This must be a group name if the type is "Group" or an account ID if the type is "AccountId".',
    }),
  },
  { ref: 'CreatePermissionHolderRequest', additionalProperties: false },
)

export type CreatePermissionHolderRequest = Static<typeof CreatePermissionHolderRequestSchema>

export const CreatePermissionRequestSchema = Type.Object(
  {
    holder: CreatePermissionHolderRequestSchema,
    type: Type.Union([Type.Literal('View'), Type.Literal('Edit')], {
      description: 'The permission type. This must be "View" or "Edit".',
    }),
  },
  { ref: 'CreatePermissionRequest', additionalProperties: false },
)

export type CreatePermissionRequest = Static<typeof CreatePermissionRequestSchema>

export const CreatePlanOnlyTeamRequestSchema = Type.Object(
  {
    capacity: Type.Optional(Type.Number({ description: 'The capacity for the plan-only team.' })),
    issueSourceId: Type.Optional(
      Type.Integer({ description: 'The ID of the issue source for the plan-only team.' }),
    ),
    memberAccountIds: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'The account IDs of the plan-only team members.',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 255, description: 'The plan-only team name.' }),
    planningStyle: Type.Union([Type.Literal('Scrum'), Type.Literal('Kanban')], {
      description: 'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
    }),
    sprintLength: Type.Optional(
      Type.Integer({ description: 'The sprint length for the plan-only team.' }),
    ),
  },
  { ref: 'CreatePlanOnlyTeamRequest', additionalProperties: false },
)

export type CreatePlanOnlyTeamRequest = Static<typeof CreatePlanOnlyTeamRequestSchema>

export const CreateSchedulingRequestSchema = Type.Object(
  {
    dependencies: Type.Optional(
      Type.Union([Type.Literal('Sequential'), Type.Literal('Concurrent')], {
        description: 'The dependencies for the plan. This must be "Sequential" or "Concurrent".',
      }),
    ),
    endDate: Type.Optional(CreateDateFieldRequestSchema),
    estimation: Type.Union(
      [Type.Literal('StoryPoints'), Type.Literal('Days'), Type.Literal('Hours')],
      {
        description:
          'The estimation unit for the plan. This must be "StoryPoints", "Days" or "Hours".',
      },
    ),
    inferredDates: Type.Optional(
      Type.Union(
        [
          Type.Literal('None'),
          Type.Literal('SprintDates'),
          Type.Literal('ReleaseDates'),
          Type.Literal('AnySprintDates'),
        ],
        {
          description:
            'The inferred dates for the plan. This must be "None", "SprintDates" or "ReleaseDates".',
        },
      ),
    ),
    startDate: Type.Optional(CreateDateFieldRequestSchema),
  },
  { ref: 'CreateSchedulingRequest', additionalProperties: false },
)

export type CreateSchedulingRequest = Static<typeof CreateSchedulingRequestSchema>

export const CreatePlanRequestSchema = Type.Object(
  {
    crossProjectReleases: Type.Optional(
      Type.Array(CreateCrossProjectReleaseRequestSchema, {
        uniqueItems: true,
        description: 'The cross-project releases to include in the plan.',
      }),
    ),
    customFields: Type.Optional(
      Type.Array(CreateCustomFieldRequestSchema, {
        uniqueItems: true,
        description: 'The custom fields for the plan.',
      }),
    ),
    exclusionRules: Type.Optional(CreateExclusionRulesRequestSchema),
    issueSources: Type.Array(CreateIssueSourceRequestSchema, {
      uniqueItems: true,
      description: 'The issue sources to include in the plan.',
    }),
    leadAccountId: Type.Optional(Type.String({ description: 'The account ID of the plan lead.' })),
    name: Type.String({ minLength: 1, maxLength: 255, description: 'The plan name.' }),
    permissions: Type.Optional(
      Type.Array(CreatePermissionRequestSchema, {
        uniqueItems: true,
        description: 'The permissions for the plan.',
      }),
    ),
    scheduling: CreateSchedulingRequestSchema,
  },
  { ref: 'CreatePlanRequest', additionalProperties: false },
)

export type CreatePlanRequest = Static<typeof CreatePlanRequestSchema>

export const CreatePriorityDetailsSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({
        description:
          'The ID for the avatar for the priority. Either the iconUrl or avatarId must be defined, but not both. This parameter is nullable and will become mandatory once the iconUrl parameter is deprecated.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The description of the priority.',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    iconUrl: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('/images/icons/priorities/blocker.png'),
            Type.Literal('/images/icons/priorities/critical.png'),
            Type.Literal('/images/icons/priorities/high.png'),
            Type.Literal('/images/icons/priorities/highest.png'),
            Type.Literal('/images/icons/priorities/low.png'),
            Type.Literal('/images/icons/priorities/lowest.png'),
            Type.Literal('/images/icons/priorities/major.png'),
            Type.Literal('/images/icons/priorities/medium.png'),
            Type.Literal('/images/icons/priorities/minor.png'),
            Type.Literal('/images/icons/priorities/trivial.png'),
            Type.Literal('/images/icons/priorities/blocker_new.png'),
            Type.Literal('/images/icons/priorities/critical_new.png'),
            Type.Literal('/images/icons/priorities/high_new.png'),
            Type.Literal('/images/icons/priorities/highest_new.png'),
            Type.Literal('/images/icons/priorities/low_new.png'),
            Type.Literal('/images/icons/priorities/lowest_new.png'),
            Type.Literal('/images/icons/priorities/major_new.png'),
            Type.Literal('/images/icons/priorities/medium_new.png'),
            Type.Literal('/images/icons/priorities/minor_new.png'),
            Type.Literal('/images/icons/priorities/trivial_new.png'),
          ],
          {
            description:
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Either the iconUrl or avatarId must be defined, but not both.',
            writeOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      maxLength: 60,
      description: 'The name of the priority. Must be unique.',
      writeOnly: true,
    }),
    statusColor: Type.String({
      description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
      writeOnly: true,
    }),
  },
  { ref: 'CreatePriorityDetails', description: 'Details of an issue priority.' },
)

export type CreatePriorityDetails = Static<typeof CreatePriorityDetailsSchema>

export const PriorityMappingSchema = Type.Object(
  {
    in: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ writeOnly: true }), {
        description:
          'The mapping of priorities for issues being migrated **into** this priority scheme. Key is the old priority ID, value is the new priority ID (must exist in this priority scheme).\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10000` are being migrated into this priority scheme will need mapping to new priorities. The `in` mapping would be `{"10000": 10001}`.',
        writeOnly: true,
      }),
    ),
    out: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ writeOnly: true }), {
        description:
          'The mapping of priorities for issues being migrated **out of** this priority scheme. Key is the old priority ID (must exist in this priority scheme), value is the new priority ID (must exist in the default priority scheme). Required for updating an existing priority scheme. Not used when creating a new priority scheme.\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10001` are being migrated out of this priority scheme will need mapping to new priorities. The `out` mapping would be `{"10001": 10000}`.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'PriorityMapping',
    additionalProperties: false,
    description: 'Mapping of issue priorities for changes in priority schemes.',
    writeOnly: true,
  },
)

export type PriorityMapping = Static<typeof PriorityMappingSchema>

export const CreatePrioritySchemeDetailsSchema = Type.Object(
  {
    defaultPriorityId: Type.Integer({
      description: 'The ID of the default priority for the priority scheme.',
      writeOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The description of the priority scheme.',
        writeOnly: true,
      }),
    ),
    mappings: Type.Optional(PriorityMappingSchema),
    name: Type.String({
      maxLength: 255,
      description: 'The name of the priority scheme. Must be unique.',
      writeOnly: true,
    }),
    priorityIds: Type.Array(Type.Integer({ writeOnly: true }), {
      description: 'The IDs of priorities in the scheme.',
      writeOnly: true,
    }),
    projectIds: Type.Optional(
      Type.Array(Type.Integer({ writeOnly: true }), {
        uniqueItems: true,
        description: 'The IDs of projects that will use the priority scheme.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'CreatePrioritySchemeDetails',
    additionalProperties: false,
    description: 'Details of a new priority scheme',
  },
)

export type CreatePrioritySchemeDetails = Static<typeof CreatePrioritySchemeDetailsSchema>

export const CreateProjectDetailsSchema = Type.Object(
  {
    assigneeType: Type.Optional(
      Type.Union([Type.Literal('PROJECT_LEAD'), Type.Literal('UNASSIGNED')], {
        description: 'The default assignee when creating issues for this project.',
      }),
    ),
    avatarId: Type.Optional(
      Type.Integer({ description: "An integer value for the project's avatar." }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A brief description of the project.' })),
    fieldConfigurationScheme: Type.Optional(
      Type.Integer({
        description:
          'Deprecated use [fieldScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead. The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
        deprecated: true,
      }),
    ),
    fieldScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the field scheme for the project. Use the [Get field schemes](#api-rest-api-3-config-fieldschemes-get) operation to get a list of field scheme IDs. If you specify the field scheme you cannot specify the project template key.',
      }),
    ),
    issueSecurityScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      }),
    ),
    issueTypeScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
      }),
    ),
    issueTypeScreenScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
      }),
    ),
    key: Type.String({
      description:
        'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
    }),
    lead: Type.Optional(
      Type.String({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
      }),
    ),
    name: Type.String({ description: 'The name of the project.' }),
    notificationScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      }),
    ),
    permissionScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      }),
    ),
    projectTemplateKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('com.pyxis.greenhopper.jira:gh-simplified-agility-kanban'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-simplified-agility-scrum'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-simplified-basic'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-simplified-kanban-classic'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-simplified-scrum-classic'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-cross-team-template'),
          Type.Literal('com.pyxis.greenhopper.jira:gh-cross-team-planning-template'),
          Type.Literal('com.atlassian.servicedesk:simplified-it-service-management'),
          Type.Literal('com.atlassian.servicedesk:simplified-it-service-management-basic'),
          Type.Literal('com.atlassian.servicedesk:simplified-it-service-management-operations'),
          Type.Literal('com.atlassian.servicedesk:simplified-internal-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-external-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-hr-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-facilities-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-legal-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-marketing-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-finance-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-analytics-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-design-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-sales-service-desk'),
          Type.Literal('com.atlassian.servicedesk:simplified-halp-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-it-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-hr-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-legal-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-marketing-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-facilities-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-analytics-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-finance-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-design-service-desk'),
          Type.Literal('com.atlassian.servicedesk:next-gen-sales-service-desk'),
          Type.Literal('com.atlassian.servicedesk:company-managed-blank-service-project'),
          Type.Literal('com.atlassian.servicedesk:company-managed-general-service-project'),
          Type.Literal('com.atlassian.servicedesk:team-managed-general-service-project'),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-content-management',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-process-control',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-procurement',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-project-management',
          ),
          Type.Literal(
            'com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment',
          ),
          Type.Literal('com.atlassian.jira-core-project-templates:jira-core-simplified-task-'),
          Type.Literal('com.atlassian.jcs:customer-service-management'),
        ],
        {
          description:
            'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
        },
      ),
    ),
    projectTypeKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('customer_service'),
        ],
        {
          description:
            "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
    workflowScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
      }),
    ),
  },
  {
    ref: 'CreateProjectDetails',
    additionalProperties: false,
    description: 'Details about the project.',
  },
)

export type CreateProjectDetails = Static<typeof CreateProjectDetailsSchema>

export const CreateResolutionDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the resolution.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 60,
      description: 'The name of the resolution. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
  },
  { ref: 'CreateResolutionDetails', description: 'Details of an issue resolution.' },
)

export type CreateResolutionDetails = Static<typeof CreateResolutionDetailsSchema>

export const UiModificationContextDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the UI modification context.', readOnly: true }),
    ),
    isAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
        readOnly: true,
      }),
    ),
    issueTypeId: Type.Optional(
      Type.String({
        description:
          'The issue type ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all issue types. Each UI modification context can have a maximum of one wildcard.',
      }),
    ),
    portalId: Type.Optional(
      Type.String({
        description:
          'The portal ID of the context. Only required for Jira Service Management request create portal view (`JSMRequestCreate`).',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'The project ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all projects. Each UI modification context can have a maximum of one wildcard.',
      }),
    ),
    requestTypeId: Type.Optional(
      Type.String({
        description:
          'The request type ID of the context. Required for Jira Service Management request create portal view (`JSMRequestCreate`). Optional for Agent view types (`GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`): when set on an agent view context, the UI modification applies only to issues with that request type. Omitting `requestTypeId` does not create a wildcard — it means the context is not scoped to any specific request type.',
      }),
    ),
    viewType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GIC'),
          Type.Literal('IssueView'),
          Type.Literal('IssueTransition'),
          Type.Literal('JSMRequestCreate'),
          Type.Literal('GICAgentView'),
          Type.Literal('IssueViewAgentView'),
          Type.Literal('IssueTransitionAgentView'),
        ],
        {
          description:
            'The view type of the context.  \nSupported values:\n\n *  `GIC` \\- Jira global issue create\n *  `IssueView` \\- Jira issue view\n *  `IssueTransition` \\- Jira issue transition\n *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  `GICAgentView` \\- Agent view variant of Jira global issue create\n *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\nFor Jira and Agent view types (`GIC`, `IssueView`, `IssueTransition`, `GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`), null is treated as a wildcard, meaning the UI modification will be applied to all view types. Each Jira or Agent context can have a maximum of one wildcard.  \n  \nAgent view contexts use `projectId` and `issueTypeId` like Jira contexts, and may optionally also set `requestTypeId`. Agent view contexts must not set `portalId`.  \n  \nWildcards are not applicable for JSM contexts.',
        },
      ),
    ),
  },
  {
    ref: 'UiModificationContextDetails',
    additionalProperties: false,
    description:
      "The details of a UI modification's context, which define where to activate the UI modification.",
    writeOnly: true,
  },
)

export type UiModificationContextDetails = Static<typeof UiModificationContextDetailsSchema>

export const CreateUiModificationDetailsSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        writeOnly: true,
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      description: 'The name of the UI modification. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  {
    ref: 'CreateUiModificationDetails',
    additionalProperties: false,
    description: 'The details of a UI modification.',
  },
)

export type CreateUiModificationDetails = Static<typeof CreateUiModificationDetailsSchema>

export const CreateUpdateRoleRequestBeanSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
      }),
    ),
  },
  { ref: 'CreateUpdateRoleRequestBean', additionalProperties: false },
)

export type CreateUpdateRoleRequestBean = Static<typeof CreateUpdateRoleRequestBeanSchema>

export const WarningCollectionSchema = Type.Object(
  { warnings: Type.Optional(Type.Array(Type.String())) },
  { ref: 'WarningCollection', additionalProperties: false },
)

export type WarningCollection = Static<typeof WarningCollectionSchema>

export const NestedResponseSchema = Type.Object(
  {
    errorCollection: Type.Optional(ErrorCollectionSchema),
    status: Type.Optional(Type.Integer()),
    warningCollection: Type.Optional(WarningCollectionSchema),
  },
  { ref: 'NestedResponse', additionalProperties: false },
)

export type NestedResponse = Static<typeof NestedResponseSchema>

export const CreatedIssueSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the created issue or subtask.', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({ description: 'The key of the created issue or subtask.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the created issue or subtask.', readOnly: true }),
    ),
    transition: Type.Optional(NestedResponseSchema),
    watchers: Type.Optional(NestedResponseSchema),
  },
  {
    ref: 'CreatedIssue',
    additionalProperties: false,
    description: 'Details about a created issue or subtask.',
  },
)

export type CreatedIssue = Static<typeof CreatedIssueSchema>

export const CreatedIssuesSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(BulkOperationErrorResultSchema, {
        description: 'Error details for failed issue creation requests.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(CreatedIssueSchema, {
        description: 'Details of the issues created.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CreatedIssues',
    additionalProperties: false,
    description: 'Details about the issues created and the errors for requests that failed.',
  },
)

export type CreatedIssues = Static<typeof CreatedIssuesSchema>

export const UserContextVariableSchema = Type.Object(
  {
    accountId: Type.String({ description: 'The account ID of the user.' }),
    type: Type.String({ description: 'Type of custom context variable.' }),
  },
  {
    ref: 'UserContextVariable',
    description:
      'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
  },
)

export type UserContextVariable = Static<typeof UserContextVariableSchema>

export const IssueContextVariableSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The issue ID.' })),
    key: Type.Optional(Type.String({ description: 'The issue key.' })),
    type: Type.String({ description: 'Type of custom context variable.' }),
  },
  {
    ref: 'IssueContextVariable',
    description:
      'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
  },
)

export type IssueContextVariable = Static<typeof IssueContextVariableSchema>

export const JsonContextVariableSchema = Type.Object(
  {
    type: Type.String({ description: 'Type of custom context variable.' }),
    value: Type.Optional(
      Type.Object({}, { description: 'A JSON object containing custom content.' }),
    ),
  },
  { ref: 'JsonContextVariable', description: 'A JSON object with custom content.' },
)

export type JsonContextVariable = Static<typeof JsonContextVariableSchema>

export const CustomContextVariableSchema = Type.Union(
  [
    Type.Intersect([UserContextVariableSchema, Type.Object({ type: Type.Literal('user') })]),
    Type.Intersect([IssueContextVariableSchema, Type.Object({ type: Type.Literal('issue') })]),
    Type.Intersect([JsonContextVariableSchema, Type.Object({ type: Type.Literal('json') })]),
  ],
  { ref: 'CustomContextVariable' },
)

export type CustomContextVariable = Static<typeof CustomContextVariableSchema>

export const CustomFieldConfigurationsSchema = Type.Object(
  {
    configurations: Type.Array(ContextualConfigurationSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'The list of custom field configuration details.',
    }),
  },
  {
    ref: 'CustomFieldConfigurations',
    additionalProperties: false,
    description: 'Details of configurations for a custom field.',
    writeOnly: true,
  },
)

export type CustomFieldConfigurations = Static<typeof CustomFieldConfigurationsSchema>

export const CustomFieldContextSchema = Type.Object(
  {
    description: Type.String({ description: 'The description of the context.' }),
    id: Type.String({ description: 'The ID of the context.' }),
    isAnyIssueType: Type.Boolean({ description: 'Whether the context apply to all issue types.' }),
    isGlobalContext: Type.Boolean({ description: 'Whether the context is global.' }),
    name: Type.String({ description: 'The name of the context.' }),
  },
  {
    ref: 'CustomFieldContext',
    additionalProperties: false,
    description: 'The details of a custom field context.',
  },
)

export type CustomFieldContext = Static<typeof CustomFieldContextSchema>

export const CustomFieldContextDefaultValueUpdateSchema = Type.Object(
  { defaultValues: Type.Optional(Type.Array(CustomFieldContextDefaultValueSchema)) },
  {
    ref: 'CustomFieldContextDefaultValueUpdate',
    additionalProperties: false,
    description: 'Default values to update.',
  },
)

export type CustomFieldContextDefaultValueUpdate = Static<
  typeof CustomFieldContextDefaultValueUpdateSchema
>

export const CustomFieldContextDefaultValuesUpdateSchema = Type.Object(
  {
    contexts: Type.Array(ContextDefaultValueUpdateSchema, {
      description: 'The contexts to update.',
    }),
  },
  {
    ref: 'CustomFieldContextDefaultValuesUpdate',
    additionalProperties: false,
    description: 'Default value updates grouped by context and issue type.',
  },
)

export type CustomFieldContextDefaultValuesUpdate = Static<
  typeof CustomFieldContextDefaultValuesUpdateSchema
>

export const CustomFieldContextOptionSchema = Type.Object(
  {
    disabled: Type.Boolean({ description: 'Whether the option is disabled.' }),
    id: Type.String({ description: 'The ID of the custom field option.' }),
    optionId: Type.Optional(
      Type.String({
        description:
          'For cascading options, the ID of the custom field option containing the cascading option.',
      }),
    ),
    value: Type.String({ description: 'The value of the custom field option.' }),
  },
  {
    ref: 'CustomFieldContextOption',
    additionalProperties: false,
    description: 'Details of the custom field options for a context.',
  },
)

export type CustomFieldContextOption = Static<typeof CustomFieldContextOptionSchema>

export const CustomFieldContextProjectMappingSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.', readOnly: true }),
    isGlobalContext: Type.Optional(
      Type.Boolean({ description: 'Whether context is global.', readOnly: true }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the project.', readOnly: true }),
    ),
  },
  {
    ref: 'CustomFieldContextProjectMapping',
    additionalProperties: false,
    description: 'Details of a context to project association.',
  },
)

export type CustomFieldContextProjectMapping = Static<typeof CustomFieldContextProjectMappingSchema>

export const CustomFieldContextUpdateDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of the custom field context. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'CustomFieldContextUpdateDetails',
    additionalProperties: false,
    description: 'Details of a custom field context.',
  },
)

export type CustomFieldContextUpdateDetails = Static<typeof CustomFieldContextUpdateDetailsSchema>

export const CustomFieldCreatedContextOptionsListSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(CustomFieldContextOptionSchema, {
        description: 'The created custom field options.',
      }),
    ),
  },
  {
    ref: 'CustomFieldCreatedContextOptionsList',
    additionalProperties: false,
    description: 'A list of custom field options for a context.',
  },
)

export type CustomFieldCreatedContextOptionsList = Static<
  typeof CustomFieldCreatedContextOptionsListSchema
>

export const CustomFieldDefinitionJsonBeanSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the custom field, which is displayed in Jira.',
      }),
    ),
    name: Type.String({
      description:
        'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
    }),
    searcherKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:daterange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:datetimerange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:exactnumber'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:numberrange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:textsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'),
        ],
        {
          description:
            "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
        },
      ),
    ),
    type: Type.String({
      description:
        'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
    }),
  },
  { ref: 'CustomFieldDefinitionJsonBean', additionalProperties: false },
)

export type CustomFieldDefinitionJsonBean = Static<typeof CustomFieldDefinitionJsonBeanSchema>

export const CustomFieldOptionSchema = Type.Object(
  {
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of these custom field option details.',
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the custom field option.', readOnly: true }),
    ),
  },
  {
    ref: 'CustomFieldOption',
    additionalProperties: false,
    description: 'Details of a custom option for a field.',
  },
)

export type CustomFieldOption = Static<typeof CustomFieldOptionSchema>

export const CustomFieldPayloadSchema = Type.Union([
  Type.Object(
    {
      cfType: Type.Optional(
        Type.String({
          description: 'The type of the custom field',
          examples: [
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `type` for values',
          ],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the custom field',
          examples: ['This is a custom field'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the custom field', examples: ['My Custom Field'] }),
      ),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description:
            'The strategy to use when there is a conflict with an existing custom field. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
      scope: Type.Optional(
        Type.Union([Type.Literal('GLOBAL'), Type.Literal('TEMPLATE'), Type.Literal('PROJECT')], {
          description:
            "Allows an overwrite to declare the new Custom Field to be created as a GLOBAL-scoped field. Leave this as empty or null to use the project's default scope.",
        }),
      ),
      searcherKey: Type.Optional(
        Type.String({
          description: 'The searcher key of the custom field',
          examples: [
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `searcherKey` for values',
          ],
        }),
      ),
    },
    {
      ref: 'CustomFieldPayload',
      additionalProperties: false,
      description:
        'Defines the payload for the custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
    },
  ),
  Type.Null(),
])

export type CustomFieldPayload = Static<typeof CustomFieldPayloadSchema>

export const CustomFieldReplacementSchema = Type.Object(
  {
    customFieldId: Type.Optional(
      Type.Integer({
        description: 'The ID of the custom field in which to replace the version number.',
      }),
    ),
    moveTo: Type.Optional(
      Type.Integer({
        description: 'The version number to use as a replacement for the deleted version.',
      }),
    ),
  },
  {
    ref: 'CustomFieldReplacement',
    additionalProperties: false,
    description: 'Details about the replacement for a deleted version.',
  },
)

export type CustomFieldReplacement = Static<typeof CustomFieldReplacementSchema>

export const CustomFieldUpdatedContextOptionsListSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(CustomFieldOptionUpdateSchema, {
        description: 'The updated custom field options.',
      }),
    ),
  },
  {
    ref: 'CustomFieldUpdatedContextOptionsList',
    additionalProperties: false,
    description: 'A list of custom field options for a context.',
  },
)

export type CustomFieldUpdatedContextOptionsList = Static<
  typeof CustomFieldUpdatedContextOptionsListSchema
>

export const CustomFieldValueUpdateSchema = Type.Object(
  {
    issueIds: Type.Array(Type.Integer({ writeOnly: true }), {
      description: 'The list of issue IDs.',
      writeOnly: true,
    }),
    value: Type.Any({
      description:
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
    }),
  },
  {
    ref: 'CustomFieldValueUpdate',
    additionalProperties: false,
    description: 'A list of issue IDs and the value to update a custom field to.',
    writeOnly: true,
  },
)

export type CustomFieldValueUpdate = Static<typeof CustomFieldValueUpdateSchema>

export const CustomFieldValueUpdateDetailsSchema = Type.Object(
  {
    updates: Type.Optional(
      Type.Array(CustomFieldValueUpdateSchema, {
        description: 'The list of custom field update details.',
      }),
    ),
  },
  {
    ref: 'CustomFieldValueUpdateDetails',
    additionalProperties: false,
    description: 'Details of updates for a custom field.',
    writeOnly: true,
  },
)

export type CustomFieldValueUpdateDetails = Static<typeof CustomFieldValueUpdateDetailsSchema>

export const CustomTemplateOptionsSchema = Type.Object(
  {
    enableScreenDelegatedAdminSupport: Type.Optional(
      Type.Boolean({
        description:
          'Enable screen delegated admin support for the template. This means screen and associated schemes will be copied rather than referenced.',
      }),
    ),
    enableWorkflowDelegatedAdminSupport: Type.Optional(
      Type.Boolean({
        description:
          'Enable workflow delegated admin support for the template. This means workflows and workflow schemes will be copied rather than referenced.',
      }),
    ),
  },
  { ref: 'CustomTemplateOptions', additionalProperties: false },
)

export type CustomTemplateOptions = Static<typeof CustomTemplateOptionsSchema>

export const FieldLayoutSchemePayloadSchema = Type.Union([
  Type.Object(
    {
      defaultFieldLayout: Type.Optional(ProjectCreateResourceIdentifierSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the field layout scheme',
          examples: ['This is a field layout scheme'],
        }),
      ),
      explicitMappings: Type.Optional(
        Type.Record(Type.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            'There is a default configuration "fieldlayout" that is applied to all issue types using this scheme that don\'t have an explicit mapping users can create (or re-use existing) configurations for other issue types and map them to this scheme',
        }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the field layout scheme',
          examples: ['My Field Layout Scheme'],
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'FieldLayoutSchemePayload',
      additionalProperties: false,
      description:
        'Deprecated use [fieldAssociationScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead Defines the payload for the field layout schemes. See [ Field configuration scheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/#api-rest-api-3-fieldconfigurationscheme-post).\n\n[ How to configure a field configuration scheme](https://support.atlassian.com/jira-cloud-administration/docs/configure-a-field-configuration-scheme/).',
      deprecated: true,
    },
  ),
  Type.Null(),
])

export type FieldLayoutSchemePayload = Static<typeof FieldLayoutSchemePayloadSchema>

export const FieldLayoutConfigurationSchema = Type.Object(
  {
    field: Type.Optional(Type.Boolean({ description: 'Whether to show the field' })),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    required: Type.Optional(Type.Boolean({ description: 'Whether the field is required' })),
  },
  {
    ref: 'FieldLayoutConfiguration',
    additionalProperties: false,
    description:
      'Defines the payload for the field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
  },
)

export type FieldLayoutConfiguration = Static<typeof FieldLayoutConfigurationSchema>

export const FieldLayoutPayloadSchema = Type.Union([
  Type.Object(
    {
      configuration: Type.Optional(
        Type.Array(FieldLayoutConfigurationSchema, {
          description:
            'The field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the field layout',
          examples: ['This is a field layout'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the field layout', examples: ['My Field Layout'] }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'FieldLayoutPayload',
      additionalProperties: false,
      description:
        'Defines the payload for the field layouts. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-group-issue-field-configurations" + fieldlayout is what users would see as "Field Configuration" in Jira\'s UI - https://support.atlassian.com/jira-cloud-administration/docs/manage-issue-field-configurations/',
      deprecated: true,
    },
  ),
  Type.Null(),
])

export type FieldLayoutPayload = Static<typeof FieldLayoutPayloadSchema>

export const FieldAssociationItemPayloadSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the field association item',
        examples: ['The description of the field association item'],
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    qualifierId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    qualifierType: Type.Optional(ProjectCreateResourceIdentifierSchema),
    rendererType: Type.Optional(
      Type.String({
        description: 'The renderer type of the field',
        examples: ['jira-text-renderer'],
      }),
    ),
    required: Type.Optional(Type.Boolean({ description: 'Whether the field is required' })),
  },
  {
    ref: 'FieldAssociationItemPayload',
    additionalProperties: false,
    description: 'Defines the payload for the field association scheme.',
  },
)

export type FieldAssociationItemPayload = Static<typeof FieldAssociationItemPayloadSchema>

export const FieldSchemePayloadSchema = Type.Union([
  Type.Object(
    {
      description: Type.Optional(
        Type.String({
          description: 'The description of the field scheme',
          examples: ['This is a field scheme'],
        }),
      ),
      items: Type.Optional(
        Type.Array(FieldAssociationItemPayloadSchema, {
          description: 'The field association items for this field scheme.',
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the field scheme', examples: ['My Field Scheme'] }),
      ),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description:
            'The strategy to use when there is a conflict with an existing field scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'FieldSchemePayload',
      additionalProperties: false,
      description:
        'Defines the payload to configure the field scheme for a project. See [Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes).',
    },
  ),
  Type.Null(),
])

export type FieldSchemePayload = Static<typeof FieldSchemePayloadSchema>

export const IssueLayoutItemPayloadSchema = Type.Object(
  {
    itemKey: Type.Optional(ProjectCreateResourceIdentifierSchema),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({
          description:
            'Additional properties for this item. This field is only used when the type is FIELD.',
        }),
        {
          description:
            'Additional properties for this item. This field is only used when the type is FIELD.',
        },
      ),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [Type.Literal('content'), Type.Literal('primaryContext'), Type.Literal('secondaryContext')],
        { description: 'The item section type' },
      ),
    ),
    type: Type.Optional(
      Type.Literal('FIELD', { description: 'The item type. Currently only support FIELD' }),
    ),
  },
  {
    ref: 'IssueLayoutItemPayload',
    additionalProperties: false,
    description: 'Defines the payload to configure the issue layout item for a project.',
  },
)

export type IssueLayoutItemPayload = Static<typeof IssueLayoutItemPayloadSchema>

export const IssueLayoutPayloadSchema = Type.Union([
  Type.Object(
    {
      containerId: Type.Optional(ProjectCreateResourceIdentifierSchema),
      issueLayoutType: Type.Optional(
        Type.Union(
          [Type.Literal('ISSUE_VIEW'), Type.Literal('ISSUE_CREATE'), Type.Literal('REQUEST_FORM')],
          { description: 'The issue layout type' },
        ),
      ),
      items: Type.Optional(
        Type.Array(IssueLayoutItemPayloadSchema, {
          description: 'The configuration of items in the issue layout',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'IssueLayoutPayload',
      additionalProperties: false,
      description: 'Defines the payload to configure the issue layouts for a project.',
    },
  ),
  Type.Null(),
])

export type IssueLayoutPayload = Static<typeof IssueLayoutPayloadSchema>

export const IssueTypeScreenSchemePayloadSchema = Type.Union([
  Type.Object(
    {
      defaultScreenScheme: Type.Optional(ProjectCreateResourceIdentifierSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the issue type screen scheme',
          examples: ['This is an issue type screen scheme'],
        }),
      ),
      explicitMappings: Type.Optional(
        Type.Record(Type.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            'The IDs of the screen schemes for the issue type IDs and default. A default entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
        }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the issue type screen scheme',
          examples: ['My Issue Type Screen Scheme'],
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'IssueTypeScreenSchemePayload',
      additionalProperties: false,
      description:
        'Defines the payload for the issue type screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-screen-schemes/\\#api-rest-api-3-issuetypescreenscheme-post',
    },
  ),
  Type.Null(),
])

export type IssueTypeScreenSchemePayload = Static<typeof IssueTypeScreenSchemePayloadSchema>

export const ScreenSchemePayloadSchema = Type.Union([
  Type.Object(
    {
      defaultScreen: Type.Optional(ProjectCreateResourceIdentifierSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the screen scheme',
          examples: ['This is a screen scheme'],
        }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the screen scheme',
          examples: ['My Screen Scheme'],
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
      screens: Type.Optional(
        Type.Record(Type.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            "Similar to the field layout scheme those mappings allow users to set different screens for different operations: default - always there, applied to all operations that don't have an explicit mapping `create`, `view`, `edit` - specific operations that are available and users can assign a different screen for each one of them https://support.atlassian.com/jira-cloud-administration/docs/manage-screen-schemes/\\#Associating-a-screen-with-an-issue-operation",
        }),
      ),
    },
    {
      ref: 'ScreenSchemePayload',
      additionalProperties: false,
      description:
        'Defines the payload for the screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
    },
  ),
  Type.Null(),
])

export type ScreenSchemePayload = Static<typeof ScreenSchemePayloadSchema>

export const TabPayloadSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, {
        description:
          'The list of resource identifier of the field associated to the tab. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the tab' })),
  },
  {
    ref: 'TabPayload',
    additionalProperties: false,
    description:
      'Defines the payload for the tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
  },
)

export type TabPayload = Static<typeof TabPayloadSchema>

export const ScreenPayloadSchema = Type.Union([
  Type.Object(
    {
      description: Type.Optional(
        Type.String({
          description: 'The description of the screen',
          examples: ['This is a screen'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the screen', examples: ['My Screen'] }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
      tabs: Type.Optional(
        Type.Array(TabPayloadSchema, {
          description:
            'The tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
        }),
      ),
    },
    {
      ref: 'ScreenPayload',
      additionalProperties: false,
      description:
        'Defines the payload for the field screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
    },
  ),
  Type.Null(),
])

export type ScreenPayload = Static<typeof ScreenPayloadSchema>

export const FieldCapabilityPayloadSchema = Type.Union([
  Type.Object(
    {
      customFieldDefinitions: Type.Optional(
        Type.Union([
          Type.Array(CustomFieldPayloadSchema, {
            description:
              'The custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
          }),
          Type.Null(),
        ]),
      ),
      fieldLayoutScheme: Type.Optional(FieldLayoutSchemePayloadSchema),
      fieldLayouts: Type.Optional(
        Type.Union([
          Type.Array(FieldLayoutPayloadSchema, {
            description: 'The field layouts configuration.',
            deprecated: true,
          }),
          Type.Null(),
        ]),
      ),
      fieldScheme: Type.Optional(FieldSchemePayloadSchema),
      issueLayouts: Type.Optional(
        Type.Union([
          Type.Array(IssueLayoutPayloadSchema, { description: 'The issue layouts configuration' }),
          Type.Null(),
        ]),
      ),
      issueTypeScreenScheme: Type.Optional(IssueTypeScreenSchemePayloadSchema),
      screenScheme: Type.Optional(
        Type.Union([
          Type.Array(ScreenSchemePayloadSchema, {
            description:
              'The screen schemes See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
          }),
          Type.Null(),
        ]),
      ),
      screens: Type.Optional(
        Type.Union([
          Type.Array(ScreenPayloadSchema, {
            description:
              'The screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'FieldCapabilityPayload',
      additionalProperties: false,
      description:
        'Defines the payload for the fields, screens, screen schemes, issue type screen schemes, field layouts, and field layout schemes',
    },
  ),
  Type.Null(),
])

export type FieldCapabilityPayload = Static<typeof FieldCapabilityPayloadSchema>

export const IssueTypeHierarchyPayloadSchema = Type.Union([
  Type.Object(
    {
      hierarchyLevel: Type.Optional(
        Type.Integer({
          description:
            'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
        }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the issue type' })),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description:
            'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'IssueTypeHierarchyPayload',
      additionalProperties: false,
      description: 'The payload for creating an issue type hierarchy',
    },
  ),
  Type.Null(),
])

export type IssueTypeHierarchyPayload = Static<typeof IssueTypeHierarchyPayloadSchema>

export const IssueTypeSchemePayloadSchema = Type.Object(
  {
    defaultIssueTypeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the issue type scheme' }),
        Type.Null(),
      ]),
    ),
    issueTypeIds: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, {
        description: 'The issue type IDs for the issue type scheme',
        examples: ['pcri:issueType:id:10001'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the issue type scheme' })),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    ref: 'IssueTypeSchemePayload',
    additionalProperties: false,
    description: 'The payload for creating issue type schemes',
  },
)

export type IssueTypeSchemePayload = Static<typeof IssueTypeSchemePayloadSchema>

export const IssueTypePayloadSchema = Type.Union([
  Type.Object(
    {
      avatarId: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The avatar ID of the issue type. Go to https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/\\#api-rest-api-3-avatar-type-system-get to choose an avatarId existing in Jira',
          }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: 'The description of the issue type' }),
          Type.Null(),
        ]),
      ),
      hierarchyLevel: Type.Optional(
        Type.Integer({
          description:
            'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
        }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the issue type' })),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description:
            'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'IssueTypePayload',
      additionalProperties: false,
      description: 'The payload for creating an issue type',
    },
  ),
  Type.Null(),
])

export type IssueTypePayload = Static<typeof IssueTypePayloadSchema>

export const IssueTypeProjectCreatePayloadSchema = Type.Union([
  Type.Object(
    {
      issueTypeHierarchy: Type.Optional(
        Type.Union([
          Type.Array(IssueTypeHierarchyPayloadSchema, {
            description:
              "Defines the issue type hierarhy to be created and used during this project creation. This will only add new levels if there isn't an existing level",
          }),
          Type.Null(),
        ]),
      ),
      issueTypeScheme: Type.Optional(IssueTypeSchemePayloadSchema),
      issueTypes: Type.Optional(
        Type.Union([
          Type.Array(IssueTypePayloadSchema, {
            description:
              'Only needed if you want to create issue types, you can otherwise use the ids of issue types in the scheme configuration',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'IssueTypeProjectCreatePayload',
      additionalProperties: false,
      description: 'The payload for creating issue types in a project',
    },
  ),
  Type.Null(),
])

export type IssueTypeProjectCreatePayload = Static<typeof IssueTypeProjectCreatePayloadSchema>

export const NotificationSchemeEventIDPayloadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The event ID to use for reference in the payload',
        examples: ['1'],
      }),
    ),
  },
  {
    ref: 'NotificationSchemeEventIDPayload',
    additionalProperties: false,
    description: 'The event ID to use for reference in the payload',
  },
)

export type NotificationSchemeEventIDPayload = Static<typeof NotificationSchemeEventIDPayloadSchema>

export const NotificationSchemeNotificationDetailsPayloadSchema = Type.Object(
  {
    notificationType: Type.Optional(Type.String({ description: 'The type of notification.' })),
    parameter: Type.Optional(
      Type.String({
        description:
          'The parameter of the notification, should be eiither null if not required, or PCRI.',
      }),
    ),
  },
  {
    ref: 'NotificationSchemeNotificationDetailsPayload',
    additionalProperties: false,
    description: 'The configuration for notification recipents',
  },
)

export type NotificationSchemeNotificationDetailsPayload = Static<
  typeof NotificationSchemeNotificationDetailsPayloadSchema
>

export const NotificationSchemeEventPayloadSchema = Type.Object(
  {
    event: Type.Optional(NotificationSchemeEventIDPayloadSchema),
    notifications: Type.Optional(
      Type.Array(NotificationSchemeNotificationDetailsPayloadSchema, {
        description: 'The configuration for notification recipents',
      }),
    ),
  },
  {
    ref: 'NotificationSchemeEventPayload',
    additionalProperties: false,
    description:
      'The payload for creating a notification scheme event. Defines which notifications should be sent for a specific event',
  },
)

export type NotificationSchemeEventPayload = Static<typeof NotificationSchemeEventPayloadSchema>

export const NotificationSchemePayloadSchema = Type.Union([
  Type.Object(
    {
      description: Type.Optional(
        Type.String({ description: 'The description of the notification scheme' }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the notification scheme' })),
      notificationSchemeEvents: Type.Optional(
        Type.Array(NotificationSchemeEventPayloadSchema, {
          description: 'The events and notifications for the notification scheme',
        }),
      ),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description: 'The strategy to use when there is a conflict with an existing entity',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'NotificationSchemePayload',
      additionalProperties: false,
      description:
        "The payload for creating a notification scheme. The user has to supply the ID for the default notification scheme. For CMP this is provided in the project payload and should be left empty, for TMP it's provided using this payload",
      examples: [
        'CMP:  "project": {\n                 "pcri": "pcri:project:ref:new-project1",\n                 "notificationSchemeId": "pcri:notificationScheme:id:10000",\n                 ...\n              }\nTMP: "notification": {\n       "pcri": "pcri:notificationScheme:ref:notification1",\n       "name": "Simplified Notification Scheme",\n       "notificationSchemeEvents": [\n         {\n           "event": {\n             "id": "1"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },\n         {\n           "event": {\n             "id": "2"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },...\n       ]\n     }\n',
      ],
    },
  ),
  Type.Null(),
])

export type NotificationSchemePayload = Static<typeof NotificationSchemePayloadSchema>

export const PermissionGrantDTOSchema = Type.Object(
  {
    applicationAccess: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    groupCustomFields: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true }),
    ),
    groups: Type.Optional(Type.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true })),
    permissionKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    projectRoles: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true }),
    ),
    specialGrants: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    userCustomFields: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true }),
    ),
    users: Type.Optional(Type.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true })),
  },
  {
    ref: 'PermissionGrantDTO',
    additionalProperties: false,
    description: 'List of permission grants',
  },
)

export type PermissionGrantDTO = Static<typeof PermissionGrantDTOSchema>

export const PermissionPayloadDTOSchema = Type.Union([
  Type.Object(
    {
      addAddonRole: Type.Optional(
        Type.Boolean({
          description:
            'Configuration to generate addon role. Default is false if null. Only applies to GLOBAL-scoped permission scheme',
        }),
      ),
      description: Type.Optional(
        Type.String({ description: 'The description of the permission scheme' }),
      ),
      grants: Type.Optional(
        Type.Array(PermissionGrantDTOSchema, {
          uniqueItems: true,
          description: 'List of permission grants',
        }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the permission scheme' })),
      onConflict: Type.Optional(
        Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
          description:
            'The strategy to use when there is a conflict with an existing permission scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - If the entity exist, try and create a new one with a different name',
          default: 'FAIL',
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      ref: 'PermissionPayloadDTO',
      additionalProperties: false,
      description: 'The payload to create a permission scheme',
    },
  ),
  Type.Null(),
])

export type PermissionPayloadDTO = Static<typeof PermissionPayloadDTOSchema>

export const ProjectPayloadSchema = Type.Object(
  {
    fieldLayoutSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    issueSecuritySchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    issueTypeSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    issueTypeScreenSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    notificationSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    permissionSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
    projectTypeKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('software'),
          Type.Literal('business'),
          Type.Literal('service_desk'),
          Type.Literal('product_discovery'),
        ],
        {
          description:
            "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
          examples: ['software'],
        },
      ),
    ),
    workflowSchemeId: Type.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    ref: 'ProjectPayload',
    additionalProperties: false,
    description: 'The payload for creating a project',
  },
)

export type ProjectPayload = Static<typeof ProjectPayloadSchema>

export const RolePayloadSchema = Type.Object(
  {
    defaultActors: Type.Optional(
      Type.Array(ProjectCreateResourceIdentifierSchema, {
        description:
          'The default actors for the role. By adding default actors, the role will be added to any future projects created',
        examples: ['[pcri:user:id:1234]'],
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the role' })),
    name: Type.Optional(Type.String({ description: 'The name of the role' })),
    onConflict: Type.Optional(
      Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
        description:
          'The strategy to use when there is a conflict with an existing project role. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        default: 'USE',
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('HIDDEN'),
          Type.Literal('VIEWABLE'),
          Type.Literal('AI_AGENT'),
          Type.Literal('EDITABLE'),
          Type.Literal('GUEST'),
        ],
        {
          description: 'The type of the role. Only used by project-scoped project',
          examples: ['EDITABLE'],
        },
      ),
    ),
  },
  {
    ref: 'RolePayload',
    additionalProperties: false,
    description:
      'The payload used to create a project role. It is optional for CMP projects, as a default role actor will be provided. TMP will add new role actors to the table.',
  },
)

export type RolePayload = Static<typeof RolePayloadSchema>

export const RolesCapabilityPayloadSchema = Type.Union([
  Type.Object(
    {
      roleToProjectActors: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Array(ProjectCreateResourceIdentifierSchema, {
            description:
              'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
          }),
          {
            description:
              'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
          },
        ),
      ),
      roles: Type.Optional(
        Type.Array(RolePayloadSchema, { description: 'The list of roles to create.' }),
      ),
    },
    { ref: 'RolesCapabilityPayload', additionalProperties: false },
  ),
  Type.Null(),
])

export type RolesCapabilityPayload = Static<typeof RolesCapabilityPayloadSchema>

export const ScopePayloadSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([Type.Literal('GLOBAL'), Type.Literal('PROJECT')], {
          description:
            'The type of the scope. Use `GLOBAL` or empty for company-managed project, and `PROJECT` for team-managed project',
        }),
      ),
    },
    {
      ref: 'ScopePayload',
      additionalProperties: false,
      description:
        'The payload for creating a scope. Defines if a project is team-managed project or company-managed project',
    },
  ),
  Type.Null(),
])

export type ScopePayload = Static<typeof ScopePayloadSchema>

export const SecurityLevelMemberPayloadSchema = Type.Object(
  {
    parameter: Type.Optional(
      Type.String({
        description:
          'Defines the value associated with the type. For reporter this would be \\{"null"\\}; for users this would be the names of specific users); for group this would be group names like \\{"administrators", "jira-administrators", "jira-users"\\}',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('group'), Type.Literal('reporter'), Type.Literal('users')], {
        description: 'The type of the security level member',
      }),
    ),
  },
  {
    ref: 'SecurityLevelMemberPayload',
    additionalProperties: false,
    description:
      'The payload for creating a security level member. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  },
)

export type SecurityLevelMemberPayload = Static<typeof SecurityLevelMemberPayloadSchema>

export const SecurityLevelPayloadSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the security level',
        examples: ['Newly created issue security level'],
      }),
    ),
    isDefault: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether the security level is default for the security scheme',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the security level',
        examples: ['New Security Level'],
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    securityLevelMembers: Type.Optional(
      Type.Array(SecurityLevelMemberPayloadSchema, {
        description: 'The members of the security level',
      }),
    ),
  },
  {
    ref: 'SecurityLevelPayload',
    additionalProperties: false,
    description:
      'The payload for creating a security level. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  },
)

export type SecurityLevelPayload = Static<typeof SecurityLevelPayloadSchema>

export const SecuritySchemePayloadSchema = Type.Union([
  Type.Object(
    {
      description: Type.Optional(
        Type.String({
          description: 'The description of the security scheme',
          examples: ['Newly created issue security scheme'],
        }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the security scheme',
          examples: ['New Security Scheme'],
        }),
      ),
      pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
      securityLevels: Type.Optional(
        Type.Array(SecurityLevelPayloadSchema, {
          description: 'The security levels for the security scheme',
        }),
      ),
    },
    {
      ref: 'SecuritySchemePayload',
      additionalProperties: false,
      description:
        'The payload for creating a security scheme. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
    },
  ),
  Type.Null(),
])

export type SecuritySchemePayload = Static<typeof SecuritySchemePayloadSchema>

export const StatusPayloadSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status' })),
    name: Type.Optional(Type.String({ description: 'The name of the status' })),
    onConflict: Type.Optional(
      Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
        description:
          'The conflict strategy for the status already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - Create a new entity',
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    scope: Type.Optional(
      Type.Literal('GLOBAL', {
        description:
          'The scope of the status. Set to GLOBAL to make the status shared across projects. Leave null for the default (project-scoped) behaviour.',
      }),
    ),
    statusCategory: Type.Optional(
      Type.Union([Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
        description: 'The status category of the status. The value is case-sensitive.',
      }),
    ),
  },
  {
    ref: 'StatusPayload',
    additionalProperties: false,
    description: 'The payload for creating a status',
  },
)

export type StatusPayload = Static<typeof StatusPayloadSchema>

export const WorkflowSchemePayloadSchema = Type.Object(
  {
    defaultWorkflow: Type.Optional(ProjectCreateResourceIdentifierSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the workflow scheme' }),
    ),
    explicitMappings: Type.Optional(
      Type.Record(Type.String(), ProjectCreateResourceIdentifierSchema, {
        description: 'Association between issuetypes and workflows',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the workflow scheme' })),
    onConflict: Type.Optional(
      Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
        description: 'The strategy to use if there is a conflict with another workflow scheme',
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    ref: 'WorkflowSchemePayload',
    additionalProperties: false,
    description:
      'The payload for creating a workflow scheme. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow-scheme',
  },
)

export type WorkflowSchemePayload = Static<typeof WorkflowSchemePayloadSchema>

export const WorkflowStatusLayoutPayloadSchema = Type.Object(
  {
    x: Type.Optional(
      Type.Number({ description: 'The x coordinate of the status.', examples: [1] }),
    ),
    y: Type.Optional(
      Type.Number({ description: 'The y coordinate of the status.', examples: [2] }),
    ),
  },
  {
    ref: 'WorkflowStatusLayoutPayload',
    additionalProperties: false,
    description: 'The layout of the workflow status.',
  },
)

export type WorkflowStatusLayoutPayload = Static<typeof WorkflowStatusLayoutPayloadSchema>

export const WorkflowStatusPayloadSchema = Type.Object(
  {
    layout: Type.Optional(WorkflowStatusLayoutPayloadSchema),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'The properties of the workflow status.' }),
        { description: 'The properties of the workflow status.' },
      ),
    ),
  },
  {
    ref: 'WorkflowStatusPayload',
    additionalProperties: false,
    description: 'The statuses to be used in the workflow',
  },
)

export type WorkflowStatusPayload = Static<typeof WorkflowStatusPayloadSchema>

export const FromLayoutPayloadSchema = Type.Object(
  {
    fromPort: Type.Optional(
      Type.Integer({ description: 'The port that the transition can be made from' }),
    ),
    status: Type.Optional(ProjectCreateResourceIdentifierSchema),
    toPortOverride: Type.Optional(
      Type.Integer({ description: 'The port that the transition goes to' }),
    ),
  },
  {
    ref: 'FromLayoutPayload',
    additionalProperties: false,
    description: 'The payload for the layout details for the start end of a transition',
  },
)

export type FromLayoutPayload = Static<typeof FromLayoutPayloadSchema>

export const ToLayoutPayloadSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Integer({
        description:
          'Defines where the transition line will be connected to a status. Port 0 to 7 are acceptable values.',
        examples: [1],
      }),
    ),
    status: Type.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    ref: 'ToLayoutPayload',
    additionalProperties: false,
    description: 'The payload for the layout details for the destination end of a transition',
  },
)

export type ToLayoutPayload = Static<typeof ToLayoutPayloadSchema>

export const TransitionPayloadSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(RulePayloadSchema, {
        description: 'The actions that are performed when the transition is made',
      }),
    ),
    conditions: Type.Optional(ConditionGroupPayloadSchema),
    customIssueEventId: Type.Optional(
      Type.String({
        description:
          "Mechanism in Jira for triggering certain actions, like notifications, automations, etc. Unless a custom notification scheme is configure, it's better not to provide any value here",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the transition' })),
    from: Type.Optional(
      Type.Array(FromLayoutPayloadSchema, {
        description: 'The statuses that the transition can be made from',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The id of the transition' })),
    name: Type.Optional(Type.String({ description: 'The name of the transition' })),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'The properties of the transition' }), {
        description: 'The properties of the transition',
      }),
    ),
    to: Type.Optional(ToLayoutPayloadSchema),
    transitionScreen: Type.Optional(RulePayloadSchema),
    triggers: Type.Optional(
      Type.Array(RulePayloadSchema, {
        description: 'The triggers that are performed when the transition is made',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('global'), Type.Literal('initial'), Type.Literal('directed')], {
        description: 'The type of the transition',
      }),
    ),
    validators: Type.Optional(
      Type.Array(RulePayloadSchema, {
        description: 'The validators that are performed when the transition is made',
      }),
    ),
  },
  {
    ref: 'TransitionPayload',
    additionalProperties: false,
    description:
      'The payload for creating a transition in a workflow. Can be DIRECTED, GLOBAL, SELF-LOOPED, GLOBAL LOOPED',
  },
)

export type TransitionPayload = Static<typeof TransitionPayloadSchema>

export const WorkflowPayloadSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the workflow',
        examples: ['a software workflow'],
      }),
    ),
    loopedTransitionContainerLayout: Type.Optional(WorkflowStatusLayoutPayloadSchema),
    name: Type.Optional(
      Type.String({
        description: 'The name of the workflow',
        examples: ['Software Simplified Workflow'],
      }),
    ),
    onConflict: Type.Optional(
      Type.Union([Type.Literal('FAIL'), Type.Literal('USE'), Type.Literal('NEW')], {
        description: 'The strategy to use if there is a conflict with another workflow',
        default: 'NEW',
      }),
    ),
    pcri: Type.Optional(ProjectCreateResourceIdentifierSchema),
    startPointLayout: Type.Optional(WorkflowStatusLayoutPayloadSchema),
    statuses: Type.Optional(
      Type.Array(WorkflowStatusPayloadSchema, {
        description: 'The statuses to be used in the workflow',
      }),
    ),
    transitions: Type.Optional(
      Type.Array(TransitionPayloadSchema, { description: 'The transitions for the workflow' }),
    ),
  },
  {
    ref: 'WorkflowPayload',
    additionalProperties: false,
    description:
      'The payload for creating workflow, see https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-create-post',
  },
)

export type WorkflowPayload = Static<typeof WorkflowPayloadSchema>

export const WorkflowCapabilityPayloadSchema = Type.Union([
  Type.Object(
    {
      statuses: Type.Optional(
        Type.Array(StatusPayloadSchema, { description: 'The statuses for the workflow' }),
      ),
      workflowScheme: Type.Optional(WorkflowSchemePayloadSchema),
      workflows: Type.Optional(
        Type.Array(WorkflowPayloadSchema, { description: 'The transitions for the workflow' }),
      ),
    },
    {
      ref: 'WorkflowCapabilityPayload',
      additionalProperties: false,
      description:
        'The payload for creating a workflows. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow',
    },
  ),
  Type.Null(),
])

export type WorkflowCapabilityPayload = Static<typeof WorkflowCapabilityPayloadSchema>

export const CustomTemplateRequestDTOSchema = Type.Object(
  {
    boardFeatures: Type.Optional(BoardFeaturesPayloadSchema),
    boards: Type.Optional(BoardsPayloadSchema),
    field: Type.Optional(FieldCapabilityPayloadSchema),
    issueType: Type.Optional(IssueTypeProjectCreatePayloadSchema),
    notification: Type.Optional(NotificationSchemePayloadSchema),
    permissionScheme: Type.Optional(PermissionPayloadDTOSchema),
    project: Type.Optional(ProjectPayloadSchema),
    role: Type.Optional(RolesCapabilityPayloadSchema),
    scope: Type.Optional(ScopePayloadSchema),
    security: Type.Optional(SecuritySchemePayloadSchema),
    workflow: Type.Optional(WorkflowCapabilityPayloadSchema),
  },
  {
    ref: 'CustomTemplateRequestDTO',
    additionalProperties: false,
    description: 'The specific request object for creating a project with template.',
  },
)

export type CustomTemplateRequestDTO = Static<typeof CustomTemplateRequestDTOSchema>

export const CustomTemplatesProjectDetailsSchema = Type.Object(
  {
    accessLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('limited'),
          Type.Literal('private'),
          Type.Literal('free'),
        ],
        {
          description: 'The access level of the project. Only used by team-managed project',
          examples: ['private'],
        },
      ),
    ),
    additionalProperties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'Additional properties of the project' }),
        { description: 'Additional properties of the project' },
      ),
    ),
    assigneeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROJECT_DEFAULT'),
          Type.Literal('COMPONENT_LEAD'),
          Type.Literal('PROJECT_LEAD'),
          Type.Literal('UNASSIGNED'),
        ],
        {
          description: 'The default assignee when creating issues in the project',
          examples: ['PROJECT_LEAD'],
        },
      ),
    ),
    avatarId: Type.Optional(
      Type.Integer({
        description:
          "The ID of the project's avatar. Use the \\[Get project avatars\\](\\#api-rest-api-3-project-projectIdOrKey-avatar-get) operation to list the available avatars in a project.",
        examples: [10200],
      }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Brief description of the project',
        examples: ['This is a project for Foo Bar'],
      }),
    ),
    enableComponents: Type.Optional(
      Type.Boolean({
        description:
          'Whether components are enabled for the project. Only used by company-managed project',
        examples: [false],
        default: false,
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
        examples: ['PRJ'],
      }),
    ),
    language: Type.Optional(
      Type.String({ description: 'The default language for the project', examples: ['en'] }),
    ),
    leadAccountId: Type.Optional(
      Type.String({
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
        examples: ['1234567890'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the project', examples: ['Project Foo Bar'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A link to information about this project, such as project documentation',
        examples: ['https://www.example.com'],
      }),
    ),
  },
  {
    ref: 'CustomTemplatesProjectDetails',
    additionalProperties: false,
    description: 'Project Details',
  },
)

export type CustomTemplatesProjectDetails = Static<typeof CustomTemplatesProjectDetailsSchema>

export const DashboardSchema = Type.Object(
  {
    automaticRefreshMs: Type.Optional(
      Type.Integer({
        description: 'The automatic refresh interval for the dashboard in milliseconds.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String()),
    editPermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description: 'The details of any edit share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the dashboard.', readOnly: true })),
    isFavourite: Type.Optional(
      Type.Boolean({
        description: 'Whether the dashboard is selected as a favorite by the user.',
        readOnly: true,
      }),
    ),
    isWritable: Type.Optional(
      Type.Boolean({
        description: 'Whether the current user has permission to edit the dashboard.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the dashboard.', readOnly: true })),
    owner: Type.Optional(UserBeanSchema),
    popularity: Type.Optional(
      Type.Integer({
        description: 'The number of users who have this dashboard as a favorite.',
        readOnly: true,
      }),
    ),
    rank: Type.Optional(
      Type.Integer({ description: 'The rank of this dashboard.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of these dashboard details.',
        readOnly: true,
      }),
    ),
    sharePermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description: 'The details of any view share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    systemDashboard: Type.Optional(
      Type.Boolean({
        description: 'Whether the current dashboard is system dashboard.',
        readOnly: true,
      }),
    ),
    view: Type.Optional(Type.String({ description: 'The URL of the dashboard.', readOnly: true })),
  },
  { ref: 'Dashboard', additionalProperties: false, description: 'Details of a dashboard.' },
)

export type Dashboard = Static<typeof DashboardSchema>

export const DashboardDetailsSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the dashboard.' })),
    editPermissions: Type.Array(SharePermissionSchema, {
      description: 'The edit permissions for the dashboard.',
    }),
    name: Type.String({ description: 'The name of the dashboard.' }),
    sharePermissions: Type.Array(SharePermissionSchema, {
      description: 'The share permissions for the dashboard.',
    }),
  },
  { ref: 'DashboardDetails', additionalProperties: false, description: 'Details of a dashboard.' },
)

export type DashboardDetails = Static<typeof DashboardDetailsSchema>

export const DashboardGadgetPositionSchema = Type.Object(
  {
    'The column position of the gadget.': Type.Integer(),
    'The row position of the gadget.': Type.Integer(),
  },
  {
    ref: 'DashboardGadgetPosition',
    additionalProperties: false,
    description: 'Details of a gadget position.',
    writeOnly: true,
  },
)

export type DashboardGadgetPosition = Static<typeof DashboardGadgetPositionSchema>

export const DashboardGadgetSchema = Type.Object(
  {
    color: Type.Union(
      [
        Type.Literal('blue'),
        Type.Literal('red'),
        Type.Literal('yellow'),
        Type.Literal('green'),
        Type.Literal('cyan'),
        Type.Literal('purple'),
        Type.Literal('gray'),
        Type.Literal('white'),
      ],
      {
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        readOnly: true,
      },
    ),
    id: Type.Integer({ description: 'The ID of the gadget instance.', readOnly: true }),
    moduleKey: Type.Optional(
      Type.String({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    position: DashboardGadgetPositionSchema,
    title: Type.String({ description: 'The title of the gadget.', readOnly: true }),
    uri: Type.Optional(Type.String({ description: 'The URI of the gadget type.', readOnly: true })),
  },
  { ref: 'DashboardGadget', additionalProperties: false, description: 'Details of a gadget.' },
)

export type DashboardGadget = Static<typeof DashboardGadgetSchema>

export const DashboardGadgetResponseSchema = Type.Object(
  {
    gadgets: Type.Array(DashboardGadgetSchema, {
      description: 'The list of gadgets.',
      readOnly: true,
    }),
  },
  {
    ref: 'DashboardGadgetResponse',
    additionalProperties: false,
    description: 'The list of gadgets on the dashboard.',
  },
)

export type DashboardGadgetResponse = Static<typeof DashboardGadgetResponseSchema>

export const DashboardGadgetSettingsSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    ignoreUriAndModuleKeyValidation: Type.Optional(
      Type.Boolean({
        description:
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        writeOnly: true,
      }),
    ),
    moduleKey: Type.Optional(
      Type.String({
        description: "The module key of the gadget type. Can't be provided with `uri`.",
        writeOnly: true,
      }),
    ),
    position: Type.Optional(DashboardGadgetPositionSchema),
    title: Type.Optional(Type.String({ description: 'The title of the gadget.', writeOnly: true })),
    uri: Type.Optional(
      Type.String({
        description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'DashboardGadgetSettings',
    additionalProperties: false,
    description: 'Details of the settings for a dashboard gadget.',
  },
)

export type DashboardGadgetSettings = Static<typeof DashboardGadgetSettingsSchema>

export const DashboardGadgetUpdateRequestSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    position: Type.Optional(DashboardGadgetPositionSchema),
    title: Type.Optional(Type.String({ description: 'The title of the gadget.', writeOnly: true })),
  },
  {
    ref: 'DashboardGadgetUpdateRequest',
    additionalProperties: false,
    description: 'The details of the gadget to update.',
  },
)

export type DashboardGadgetUpdateRequest = Static<typeof DashboardGadgetUpdateRequestSchema>

export const DataClassificationTagBeanSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'The color of the data classification object.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the data classification object.' }),
    ),
    guideline: Type.Optional(
      Type.String({ description: 'The guideline of the data classification object.' }),
    ),
    guidelineADF: Type.Optional(
      Type.String({
        description: 'The guideline in ADF (Atlassian Document Format) for rich text rendering.',
      }),
    ),
    id: Type.String({ description: 'The ID of the data classification object.' }),
    name: Type.Optional(
      Type.String({ description: 'The name of the data classification object.' }),
    ),
    rank: Type.Optional(
      Type.Integer({ description: 'The rank of the data classification object.' }),
    ),
    status: Type.String({ description: 'The status of the data classification object.' }),
  },
  {
    ref: 'DataClassificationTagBean',
    additionalProperties: false,
    description: 'The data classification.',
  },
)

export type DataClassificationTagBean = Static<typeof DataClassificationTagBeanSchema>

export const DataClassificationLevelsBeanSchema = Type.Object(
  {
    classifications: Type.Optional(
      Type.Array(DataClassificationTagBeanSchema, { description: 'The data classifications.' }),
    ),
  },
  {
    ref: 'DataClassificationLevelsBean',
    additionalProperties: false,
    description: 'The data classification.',
  },
)

export type DataClassificationLevelsBean = Static<typeof DataClassificationLevelsBeanSchema>

export const DefaultLevelValueSchema = Type.Object(
  {
    defaultLevelId: Type.String({
      description:
        'The ID of the issue security level to set as default for the specified scheme. Providing null will reset the default level.',
      writeOnly: true,
    }),
    issueSecuritySchemeId: Type.String({
      description: 'The ID of the issue security scheme to set default level for.',
      writeOnly: true,
    }),
  },
  {
    ref: 'DefaultLevelValue',
    description: 'Details of scheme and new default level.',
    writeOnly: true,
  },
)

export type DefaultLevelValue = Static<typeof DefaultLevelValueSchema>

export const DefaultShareScopeSchema = Type.Object(
  {
    scope: Type.Union(
      [Type.Literal('GLOBAL'), Type.Literal('AUTHENTICATED'), Type.Literal('PRIVATE')],
      {
        description:
          'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
      },
    ),
  },
  {
    ref: 'DefaultShareScope',
    additionalProperties: false,
    description: 'Details of the scope of the default sharing for new filters and dashboards.',
  },
)

export type DefaultShareScope = Static<typeof DefaultShareScopeSchema>

export const DefaultWorkflowSchema = Type.Object(
  {
    updateDraftIfNeeded: Type.Optional(
      Type.Boolean({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
      }),
    ),
    workflow: Type.String({
      description: 'The name of the workflow to set as the default workflow.',
    }),
  },
  {
    ref: 'DefaultWorkflow',
    additionalProperties: false,
    description: 'Details about the default workflow.',
  },
)

export type DefaultWorkflow = Static<typeof DefaultWorkflowSchema>

export const DefaultWorkflowEditorResponseSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.Literal('NEW'), Type.Literal('LEGACY')])) },
  { ref: 'DefaultWorkflowEditorResponse', additionalProperties: false },
)

export type DefaultWorkflowEditorResponse = Static<typeof DefaultWorkflowEditorResponseSchema>

export const DeleteAndReplaceVersionBeanSchema = Type.Object(
  {
    customFieldReplacementList: Type.Optional(
      Type.Array(CustomFieldReplacementSchema, {
        description:
          'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
      }),
    ),
    moveAffectedIssuesTo: Type.Optional(
      Type.Integer({
        description:
          'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
      }),
    ),
    moveFixIssuesTo: Type.Optional(
      Type.Integer({
        description:
          'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
      }),
    ),
  },
  { ref: 'DeleteAndReplaceVersionBean', additionalProperties: false },
)

export type DeleteAndReplaceVersionBean = Static<typeof DeleteAndReplaceVersionBeanSchema>

export const DeleteFieldAssociationSchemeResponseSchema = Type.Object(
  { deleted: Type.Optional(Type.Boolean()), id: Type.Optional(Type.String()) },
  {
    ref: 'DeleteFieldAssociationSchemeResponse',
    additionalProperties: false,
    description: 'Response object after successfully deleting a field association scheme.',
  },
)

export type DeleteFieldAssociationSchemeResponse = Static<
  typeof DeleteFieldAssociationSchemeResponseSchema
>

export const DetailedErrorCollectionSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Map of objects representing additional details for an error',
      }),
    ),
    errorMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
  },
  { ref: 'DetailedErrorCollection', additionalProperties: false },
)

export type DetailedErrorCollection = Static<typeof DetailedErrorCollectionSchema>

export const DocumentVersionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The version UUID.' })),
    versionNumber: Type.Optional(Type.Integer({ description: 'The version number.' })),
  },
  {
    ref: 'DocumentVersion',
    additionalProperties: false,
    description: 'The current version details of this workflow scheme.',
  },
)

export type DocumentVersion = Static<typeof DocumentVersionSchema>

export const DuplicatePlanRequestSchema = Type.Object(
  { name: Type.String({ description: 'The plan name.' }) },
  { ref: 'DuplicatePlanRequest', additionalProperties: false },
)

export type DuplicatePlanRequest = Static<typeof DuplicatePlanRequestSchema>

export const EditTemplateRequestSchema = Type.Object(
  {
    templateDescription: Type.Optional(
      Type.String({ maxLength: 150, description: 'The description of the template' }),
    ),
    templateGenerationOptions: Type.Optional(CustomTemplateOptionsSchema),
    templateKey: Type.Optional(
      Type.String({ description: 'The unique identifier of the template' }),
    ),
    templateName: Type.Optional(
      Type.String({ maxLength: 50, description: 'The name of the template' }),
    ),
  },
  {
    ref: 'EditTemplateRequest',
    additionalProperties: false,
    description: 'Request to edit a custom template',
  },
)

export type EditTemplateRequest = Static<typeof EditTemplateRequestSchema>

export const EntityPropertyDetailsSchema = Type.Object(
  {
    entityId: Type.Number({ description: 'The entity property ID.', examples: [123] }),
    key: Type.String({ description: 'The entity property key.', examples: ['mykey'] }),
    value: Type.String({
      description: 'The new value of the entity property.',
      examples: ['newValue'],
    }),
  },
  { ref: 'EntityPropertyDetails' },
)

export type EntityPropertyDetails = Static<typeof EntityPropertyDetailsSchema>

export const ErrorSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    issueIdsOrKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Error', additionalProperties: false },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorCollectionsSchema = Type.Object(
  {},
  { ref: 'ErrorCollections', additionalProperties: false },
)

export type ErrorCollections = Static<typeof ErrorCollectionsSchema>

export const ErrorResponseSchema = Type.Object(
  {
    errorMessages: Type.Optional(Type.Array(Type.String())),
    errors: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ErrorResponse', additionalProperties: false },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ErrorsSchema = Type.Object(
  {
    issueIsSubtask: Type.Optional(ErrorSchema),
    issuesInArchivedProjects: Type.Optional(ErrorSchema),
    issuesInUnlicensedProjects: Type.Optional(ErrorSchema),
    issuesNotFound: Type.Optional(ErrorSchema),
    userDoesNotHavePermission: Type.Optional(ErrorSchema),
  },
  { ref: 'Errors', additionalProperties: false },
)

export type Errors = Static<typeof ErrorsSchema>

export const FieldDetailsSchema = Type.Object(
  {
    clauseNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
      }),
    ),
    custom: Type.Optional(Type.Boolean({ description: 'Whether the field is a custom field.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the field.' })),
    key: Type.Optional(Type.String({ description: 'The key of the field.' })),
    name: Type.Optional(Type.String({ description: 'The name of the field.' })),
    navigable: Type.Optional(
      Type.Boolean({
        description: 'Whether the field can be used as a column on the issue navigator.',
      }),
    ),
    orderable: Type.Optional(
      Type.Boolean({ description: 'Whether the content of the field can be used to order lists.' }),
    ),
    schema: Type.Optional(JsonTypeBeanSchema),
    scope: Type.Optional(ScopeSchema),
    searchable: Type.Optional(
      Type.Boolean({ description: 'Whether the content of the field can be searched.' }),
    ),
  },
  { ref: 'FieldDetails', additionalProperties: false, description: 'Details about a field.' },
)

export type FieldDetails = Static<typeof FieldDetailsSchema>

export const EventNotificationSchema = Type.Object(
  {
    emailAddress: Type.Optional(Type.String({ description: 'The email address.' })),
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional event notification details in the response.',
      }),
    ),
    field: Type.Optional(FieldDetailsSchema),
    group: Type.Optional(GroupNameSchema),
    id: Type.Optional(Type.Integer({ description: 'The ID of the notification.' })),
    notificationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CurrentAssignee'),
          Type.Literal('Reporter'),
          Type.Literal('CurrentUser'),
          Type.Literal('ProjectLead'),
          Type.Literal('ComponentLead'),
          Type.Literal('User'),
          Type.Literal('Group'),
          Type.Literal('ProjectRole'),
          Type.Literal('EmailAddress'),
          Type.Literal('AllWatchers'),
          Type.Literal('UserCustomField'),
          Type.Literal('GroupCustomField'),
        ],
        { description: 'Identifies the recipients of the notification.' },
      ),
    ),
    parameter: Type.Optional(
      Type.String({
        description:
          "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
      }),
    ),
    projectRole: Type.Optional(ProjectRoleSchema),
    recipient: Type.Optional(
      Type.String({
        description:
          "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
      }),
    ),
    user: Type.Optional(UserDetailsSchema),
  },
  {
    ref: 'EventNotification',
    additionalProperties: false,
    description: 'Details about a notification associated with an event.',
  },
)

export type EventNotification = Static<typeof EventNotificationSchema>

export const ExpandPrioritySchemeBeanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the priority scheme.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the priority scheme.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the priority scheme.', readOnly: true }),
    ),
  },
  {
    ref: 'ExpandPrioritySchemeBean',
    additionalProperties: false,
    description: 'A priority scheme with less fields to be used in for an API expand response.',
  },
)

export type ExpandPrioritySchemeBean = Static<typeof ExpandPrioritySchemeBeanSchema>

export const ExpandPrioritySchemePageSchema = Type.Object(
  {
    maxResults: Type.Optional(Type.Integer()),
    startAt: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'ExpandPrioritySchemePage' },
)

export type ExpandPrioritySchemePage = Static<typeof ExpandPrioritySchemePageSchema>

export const ExportArchivedIssuesTaskProgressResponseSchema = Type.Object(
  {
    fileUrl: Type.Optional(Type.String()),
    payload: Type.Optional(Type.String()),
    progress: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    submittedTime: Type.Optional(Type.String({ format: 'date-time' })),
    taskId: Type.Optional(Type.String()),
  },
  {
    ref: 'ExportArchivedIssuesTaskProgressResponse',
    additionalProperties: false,
    description: 'The response for status request for a running/completed export task.',
  },
)

export type ExportArchivedIssuesTaskProgressResponse = Static<
  typeof ExportArchivedIssuesTaskProgressResponseSchema
>

export const FailedWebhookSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The webhook body.' })),
    failureTime: Type.Integer({
      description:
        'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
    }),
    id: Type.String({
      description:
        'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
    }),
    url: Type.String({ description: 'The original webhook destination.' }),
  },
  {
    ref: 'FailedWebhook',
    additionalProperties: false,
    description: 'Details about a failed webhook.',
  },
)

export type FailedWebhook = Static<typeof FailedWebhookSchema>

export const FailedWebhooksSchema = Type.Object(
  {
    maxResults: Type.Integer({
      description:
        'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
    }),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
      }),
    ),
    values: Type.Array(FailedWebhookSchema, { description: 'The list of webhooks.' }),
  },
  { ref: 'FailedWebhooks', additionalProperties: false, description: 'A page of failed webhooks.' },
)

export type FailedWebhooks = Static<typeof FailedWebhooksSchema>

export const FieldLastUsedSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TRACKED'), Type.Literal('NOT_TRACKED'), Type.Literal('NO_INFORMATION')],
        {
          description:
            'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
        },
      ),
    ),
    value: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the value of the field last changed.',
      }),
    ),
  },
  {
    ref: 'FieldLastUsed',
    additionalProperties: false,
    description: 'Information about the most recent use of a field.',
  },
)

export type FieldLastUsed = Static<typeof FieldLastUsedSchema>

export const FieldSchema = Type.Object(
  {
    contextsCount: Type.Optional(
      Type.Integer({ description: 'Number of contexts where the field is used.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the field.' })),
    id: Type.String({ description: 'The ID of the field.' }),
    isLocked: Type.Optional(Type.Boolean({ description: 'Whether the field is locked.' })),
    isUnscreenable: Type.Optional(
      Type.Boolean({ description: 'Whether the field is shown on screen or not.' }),
    ),
    key: Type.Optional(Type.String({ description: 'The key of the field.' })),
    lastUsed: Type.Optional(FieldLastUsedSchema),
    name: Type.String({ description: 'The name of the field.' }),
    projectsCount: Type.Optional(
      Type.Integer({ description: 'Number of projects where the field is used.' }),
    ),
    schema: JsonTypeBeanSchema,
    screensCount: Type.Optional(
      Type.Integer({ description: 'Number of screens where the field is used.' }),
    ),
    searcherKey: Type.Optional(
      Type.String({ description: 'The searcher key of the field. Returned for custom fields.' }),
    ),
    stableId: Type.Optional(Type.String({ description: 'The stable ID of the field.' })),
    translatedDescription: Type.Optional(
      Type.String({
        description:
          'The translated (i18n) description of the field for the current locale. Returned for custom fields.',
      }),
    ),
    translatedName: Type.Optional(
      Type.String({
        description:
          'The translated (i18n) name of the field for the current locale. Returned for custom fields.',
      }),
    ),
    typeDisplayName: Type.Optional(
      Type.String({ description: 'The display name of the field type' }),
    ),
  },
  { ref: 'Field', additionalProperties: false, description: 'Details of a field.' },
)

export type Field = Static<typeof FieldSchema>

export const FieldAssociationParametersSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    isRequired: Type.Boolean(),
    rendererType: Type.Optional(Type.String()),
  },
  { ref: 'FieldAssociationParameters', additionalProperties: false },
)

export type FieldAssociationParameters = Static<typeof FieldAssociationParametersSchema>

export const SearchResultFieldParametersSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    isRequired: Type.Optional(Type.Boolean()),
    rendererType: Type.Optional(Type.String()),
  },
  { ref: 'SearchResultFieldParameters', additionalProperties: false },
)

export type SearchResultFieldParameters = Static<typeof SearchResultFieldParametersSchema>

export const SearchResultWorkTypeParametersSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    isRequired: Type.Optional(Type.Boolean()),
    rendererType: Type.Optional(Type.String()),
    workTypeId: Type.Optional(Type.String()),
  },
  { ref: 'SearchResultWorkTypeParameters', additionalProperties: false },
)

export type SearchResultWorkTypeParameters = Static<typeof SearchResultWorkTypeParametersSchema>

export const FieldAssociationSchemeFieldSearchResultSchema = Type.Object(
  {
    allowedOperations: Type.Optional(Type.Array(Type.String())),
    fieldId: Type.Optional(Type.String()),
    parameters: Type.Optional(SearchResultFieldParametersSchema),
    restrictedToWorkTypes: Type.Optional(Type.Array(Type.String())),
    workTypeParameters: Type.Optional(Type.Array(SearchResultWorkTypeParametersSchema)),
  },
  {
    ref: 'FieldAssociationSchemeFieldSearchResult',
    additionalProperties: false,
    description: 'Field association scheme field search results.',
  },
)

export type FieldAssociationSchemeFieldSearchResult = Static<
  typeof FieldAssociationSchemeFieldSearchResultSchema
>

export const FieldAssociationSchemeLinksSchema = Type.Object(
  { associations: Type.Optional(Type.String()), projects: Type.Optional(Type.String()) },
  { ref: 'FieldAssociationSchemeLinks', additionalProperties: false },
)

export type FieldAssociationSchemeLinks = Static<typeof FieldAssociationSchemeLinksSchema>

export const FieldAssociationSchemeLinksBeanSchema = Type.Object(
  { associations: Type.Optional(Type.String()), projects: Type.Optional(Type.String()) },
  { ref: 'FieldAssociationSchemeLinksBean', additionalProperties: false },
)

export type FieldAssociationSchemeLinksBean = Static<typeof FieldAssociationSchemeLinksBeanSchema>

export const FieldAssociationSchemeMatchedFiltersSchema = Type.Object(
  {
    projectIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
    query: Type.Optional(Type.String()),
  },
  {
    ref: 'FieldAssociationSchemeMatchedFilters',
    additionalProperties: false,
    description: 'Matched filters for field association scheme search.',
  },
)

export type FieldAssociationSchemeMatchedFilters = Static<
  typeof FieldAssociationSchemeMatchedFiltersSchema
>

export const FieldAssociationSchemeProjectSearchResultSchema = Type.Object(
  {
    avatarUrls: Type.Optional(Type.Record(Type.String(), Type.String())),
    deleted: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'FieldAssociationSchemeProjectSearchResult',
    additionalProperties: false,
    description: 'Project search results for field association scheme.',
  },
)

export type FieldAssociationSchemeProjectSearchResult = Static<
  typeof FieldAssociationSchemeProjectSearchResultSchema
>

export const FieldIdentifierObjectSchema = Type.Object(
  { identifier: Type.Optional(Type.Object({})), type: Type.String() },
  {
    ref: 'FieldIdentifierObject',
    additionalProperties: false,
    description: 'Identifier for a field for example FIELD\\_ID.',
    writeOnly: true,
  },
)

export type FieldIdentifierObject = Static<typeof FieldIdentifierObjectSchema>

export const FieldAssociationsRequestSchema = Type.Object(
  {
    associationContexts: Type.Array(AssociationContextObjectSchema, {
      description: 'Contexts to associate/unassociate the fields with.',
      writeOnly: true,
    }),
    fields: Type.Array(FieldIdentifierObjectSchema, {
      description: 'Fields to associate/unassociate with projects.',
      writeOnly: true,
    }),
  },
  {
    ref: 'FieldAssociationsRequest',
    additionalProperties: false,
    description: 'Details of field associations with projects.',
  },
)

export type FieldAssociationsRequest = Static<typeof FieldAssociationsRequestSchema>

export const FieldConfigurationSchema = Type.Object(
  {
    description: Type.String({ description: 'The description of the field configuration.' }),
    id: Type.Integer({ description: 'The ID of the field configuration.' }),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Whether the field configuration is the default.' }),
    ),
    name: Type.String({ description: 'The name of the field configuration.' }),
  },
  {
    ref: 'FieldConfiguration',
    additionalProperties: false,
    description: 'Details of a field configuration.',
  },
)

export type FieldConfiguration = Static<typeof FieldConfigurationSchema>

export const FieldConfigurationDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the field configuration.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 255,
      description: 'The name of the field configuration. Must be unique.',
      writeOnly: true,
    }),
  },
  {
    ref: 'FieldConfigurationDetails',
    additionalProperties: false,
    description: 'Details of a field configuration.',
  },
)

export type FieldConfigurationDetails = Static<typeof FieldConfigurationDetailsSchema>

export const FieldConfigurationIssueTypeItemSchema = Type.Object(
  {
    fieldConfigurationId: Type.String({ description: 'The ID of the field configuration.' }),
    fieldConfigurationSchemeId: Type.String({
      description: 'The ID of the field configuration scheme.',
    }),
    issueTypeId: Type.String({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
    }),
  },
  {
    ref: 'FieldConfigurationIssueTypeItem',
    additionalProperties: false,
    description: 'The field configuration for an issue type.',
  },
)

export type FieldConfigurationIssueTypeItem = Static<typeof FieldConfigurationIssueTypeItemSchema>

export const FieldConfigurationItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the field within the field configuration.' }),
    ),
    id: Type.String({ description: 'The ID of the field within the field configuration.' }),
    isHidden: Type.Optional(
      Type.Boolean({ description: 'Whether the field is hidden in the field configuration.' }),
    ),
    isRequired: Type.Optional(
      Type.Boolean({ description: 'Whether the field is required in the field configuration.' }),
    ),
    renderer: Type.Optional(
      Type.String({
        description: 'The renderer type for the field within the field configuration.',
      }),
    ),
  },
  {
    ref: 'FieldConfigurationItem',
    additionalProperties: false,
    description: 'A field within a field configuration.',
  },
)

export type FieldConfigurationItem = Static<typeof FieldConfigurationItemSchema>

export const FieldConfigurationItemsDetailsSchema = Type.Object(
  {
    fieldConfigurationItems: Type.Array(FieldConfigurationItemSchema, {
      description: 'Details of fields in a field configuration.',
      writeOnly: true,
    }),
  },
  {
    ref: 'FieldConfigurationItemsDetails',
    additionalProperties: false,
    description: 'Details of field configuration items.',
  },
)

export type FieldConfigurationItemsDetails = Static<typeof FieldConfigurationItemsDetailsSchema>

export const FieldConfigurationSchemeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the field configuration scheme.' }),
    ),
    id: Type.String({ description: 'The ID of the field configuration scheme.' }),
    name: Type.String({ description: 'The name of the field configuration scheme.' }),
  },
  {
    ref: 'FieldConfigurationScheme',
    additionalProperties: false,
    description: 'Details of a field configuration scheme.',
  },
)

export type FieldConfigurationScheme = Static<typeof FieldConfigurationSchemeSchema>

export const FieldConfigurationSchemeProjectAssociationSchema = Type.Object(
  {
    fieldConfigurationSchemeId: Type.Optional(
      Type.String({
        description:
          'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
        writeOnly: true,
      }),
    ),
    projectId: Type.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    ref: 'FieldConfigurationSchemeProjectAssociation',
    additionalProperties: false,
    description: 'Associated field configuration scheme and project.',
  },
)

export type FieldConfigurationSchemeProjectAssociation = Static<
  typeof FieldConfigurationSchemeProjectAssociationSchema
>

export const FieldConfigurationSchemeProjectsSchema = Type.Object(
  {
    fieldConfigurationScheme: Type.Optional(FieldConfigurationSchemeSchema),
    projectIds: Type.Array(
      Type.String({ description: 'The IDs of projects using the field configuration scheme.' }),
      { description: 'The IDs of projects using the field configuration scheme.' },
    ),
  },
  {
    ref: 'FieldConfigurationSchemeProjects',
    additionalProperties: false,
    description: 'Project list with assigned field configuration schema.',
  },
)

export type FieldConfigurationSchemeProjects = Static<typeof FieldConfigurationSchemeProjectsSchema>

export const FieldCreateMetadataSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.Any({ readOnly: true }), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: Type.Optional(
      Type.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: Type.Optional(
      Type.Any({ description: 'The default value of the field.', readOnly: true }),
    ),
    fieldId: Type.String({ description: 'The field id.', readOnly: true }),
    hasDefaultValue: Type.Optional(
      Type.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: Type.String({ description: 'The key of the field.', readOnly: true }),
    name: Type.String({ description: 'The name of the field.', readOnly: true }),
    operations: Type.Array(Type.String({ readOnly: true }), {
      description: 'The list of operations that can be performed on the field.',
      readOnly: true,
    }),
    required: Type.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema,
  },
  {
    ref: 'FieldCreateMetadata',
    additionalProperties: false,
    description: 'The metadata describing an issue field for createmeta.',
  },
)

export type FieldCreateMetadata = Static<typeof FieldCreateMetadataSchema>

export const FieldIdIdentifierSchema = Type.Intersect(
  [FieldIdentifierObjectSchema, Type.Object({ identifier: Type.Optional(Type.String()) })],
  { ref: 'FieldIdIdentifier' },
)

export type FieldIdIdentifier = Static<typeof FieldIdIdentifierSchema>

export const FieldProjectAssociationSchema = Type.Object(
  { projectId: Type.Optional(Type.String()) },
  {
    ref: 'FieldProjectAssociation',
    additionalProperties: false,
    description: 'List of project associations.',
  },
)

export type FieldProjectAssociation = Static<typeof FieldProjectAssociationSchema>

export const FieldReferenceDataSchema = Type.Object(
  {
    auto: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether the field provide auto-complete suggestions.',
      }),
    ),
    cfid: Type.Optional(
      Type.String({ description: 'If the item is a custom field, the ID of the custom field.' }),
    ),
    deprecated: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether this field has been deprecated.',
      }),
    ),
    deprecatedSearcherKey: Type.Optional(
      Type.String({
        description: 'The searcher key of the field, only passed when the field is deprecated.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
      }),
    ),
    operators: Type.Optional(
      Type.Array(Type.String(), { description: 'The valid search operators for the field.' }),
    ),
    orderable: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: "Whether the field can be used in a query's `ORDER BY` clause.",
      }),
    ),
    searchable: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether the content of this field can be searched.',
      }),
    ),
    types: Type.Optional(
      Type.Array(Type.String(), { description: 'The data types of items in the field.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The field identifier.' })),
  },
  {
    ref: 'FieldReferenceData',
    additionalProperties: false,
    description: 'Details of a field that can be used in advanced searches.',
  },
)

export type FieldReferenceData = Static<typeof FieldReferenceDataSchema>

export const FieldSchemeToFieldsPartialFailureSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    fieldId: Type.String(),
    schemeId: Type.Integer(),
    success: Type.Boolean(),
    workTypeIds: Type.Array(Type.Integer(), { uniqueItems: true }),
  },
  {
    ref: 'FieldSchemeToFieldsPartialFailure',
    additionalProperties: false,
    description: 'Partial failure result when updating field scheme to fields associations.',
  },
)

export type FieldSchemeToFieldsPartialFailure = Static<
  typeof FieldSchemeToFieldsPartialFailureSchema
>

export const FieldSchemeToFieldsResponseSchema = Type.Object(
  { results: Type.Array(FieldSchemeToFieldsPartialFailureSchema, { uniqueItems: true }) },
  {
    ref: 'FieldSchemeToFieldsResponse',
    additionalProperties: false,
    description: 'Response for updating field associations.',
  },
)

export type FieldSchemeToFieldsResponse = Static<typeof FieldSchemeToFieldsResponseSchema>

export const FieldSchemeToProjectsPartialFailureSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    projectId: Type.Integer(),
    schemeId: Type.Integer(),
    success: Type.Boolean(),
  },
  {
    ref: 'FieldSchemeToProjectsPartialFailure',
    additionalProperties: false,
    description: 'Partial failure result when updating field scheme to projects associations.',
  },
)

export type FieldSchemeToProjectsPartialFailure = Static<
  typeof FieldSchemeToProjectsPartialFailureSchema
>

export const FieldSchemeToProjectsRequestSchema = Type.Object(
  {
    projectIds: Type.Array(
      Type.Integer({ description: 'List of project IDs to associate with field schemes' }),
      { description: 'List of project IDs to associate with field schemes' },
    ),
  },
  {
    ref: 'FieldSchemeToProjectsRequest',
    additionalProperties: false,
    description: 'Request for associating field schemes to projects.',
    writeOnly: true,
  },
)

export type FieldSchemeToProjectsRequest = Static<typeof FieldSchemeToProjectsRequestSchema>

export const FieldSchemeToProjectsResponseSchema = Type.Object(
  { results: Type.Array(FieldSchemeToProjectsPartialFailureSchema, { uniqueItems: true }) },
  {
    ref: 'FieldSchemeToProjectsResponse',
    additionalProperties: false,
    description: 'Response for updating field scheme to projects associations.',
  },
)

export type FieldSchemeToProjectsResponse = Static<typeof FieldSchemeToProjectsResponseSchema>

export const FieldUpdateOperationSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Any({ description: 'The value to add to the field.', examples: ['triaged'] }),
    ),
    copy: Type.Optional(
      Type.Any({
        description: 'The field value to copy from another issue.',
        examples: [{ issuelinks: { sourceIssues: [{ key: 'FP-5' }] } }],
      }),
    ),
    edit: Type.Optional(
      Type.Any({
        description: 'The value to edit in the field.',
        examples: [{ originalEstimate: '1w 1d', remainingEstimate: '4d' }],
      }),
    ),
    remove: Type.Optional(
      Type.Any({ description: 'The value to removed from the field.', examples: ['blocker'] }),
    ),
    set: Type.Optional(
      Type.Any({ description: 'The value to set in the field.', examples: ['A new summary'] }),
    ),
  },
  {
    ref: 'FieldUpdateOperation',
    additionalProperties: false,
    description: 'Details of an operation to perform on a field.',
  },
)

export type FieldUpdateOperation = Static<typeof FieldUpdateOperationSchema>

export const PrioritySchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({
        description:
          'The avatarId of the avatar for the issue priority. This parameter is nullable and when set, this avatar references the universal avatar APIs.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue priority.' }),
    ),
    iconUrl: Type.Optional(
      Type.String({ description: 'The URL of the icon for the issue priority.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue priority.' })),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Whether this priority is the default.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the issue priority.' })),
    schemes: Type.Optional(ExpandPrioritySchemePageSchema),
    self: Type.Optional(Type.String({ description: 'The URL of the issue priority.' })),
    statusColor: Type.Optional(
      Type.String({ description: 'The color used to indicate the issue priority.' }),
    ),
  },
  { ref: 'Priority', description: 'An issue priority.' },
)

export type Priority = Static<typeof PrioritySchema>

export const TimeTrackingDetailsSchema = Type.Object(
  {
    originalEstimate: Type.Optional(
      Type.String({
        description: 'The original estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    originalEstimateSeconds: Type.Optional(
      Type.Integer({
        description: 'The original estimate of time needed for this issue in seconds.',
        readOnly: true,
      }),
    ),
    remainingEstimate: Type.Optional(
      Type.String({
        description: 'The remaining estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    remainingEstimateSeconds: Type.Optional(
      Type.Integer({
        description: 'The remaining estimate of time needed for this issue in seconds.',
        readOnly: true,
      }),
    ),
    timeSpent: Type.Optional(
      Type.String({ description: 'Time worked on this issue in readable format.', readOnly: true }),
    ),
    timeSpentSeconds: Type.Optional(
      Type.Integer({ description: 'Time worked on this issue in seconds.', readOnly: true }),
    ),
  },
  {
    ref: 'TimeTrackingDetails',
    additionalProperties: false,
    description: 'Time tracking details.',
  },
)

export type TimeTrackingDetails = Static<typeof TimeTrackingDetailsSchema>

export const FieldsSchema = Type.Object(
  {
    assignee: Type.Optional(UserDetailsSchema),
    issueType: Type.Optional(IssueTypeDetailsSchema),
    issuetype: Type.Optional(IssueTypeDetailsSchema),
    priority: Type.Optional(PrioritySchema),
    status: Type.Optional(StatusDetailsSchema),
    summary: Type.Optional(
      Type.String({ description: 'The summary description of the linked issue.', readOnly: true }),
    ),
    timetracking: Type.Optional(TimeTrackingDetailsSchema),
  },
  { ref: 'Fields', additionalProperties: false, description: 'Key fields from the linked issue.' },
)

export type Fields = Static<typeof FieldsSchema>

export const FieldsSchemeItemParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The custom description for the field, null to preserve current description',
      }),
    ),
    isRequired: Type.Optional(
      Type.Boolean({
        description: 'Whether the field is required, null to preserve current requirement setting',
      }),
    ),
    rendererType: Type.Optional(
      Type.Union([Type.Literal('jira-text-renderer'), Type.Literal('atlassian-wiki-renderer')], {
        description: 'The renderer type for the field, null to preserve current renderer type',
      }),
    ),
  },
  {
    ref: 'FieldsSchemeItemParameter',
    additionalProperties: false,
    description:
      'The default parameters to apply to the field across all work types in the specified schemes, may be null if only work type-specific updates are needed',
  },
)

export type FieldsSchemeItemParameter = Static<typeof FieldsSchemeItemParameterSchema>

export const FieldsSchemeItemWorkTypeParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The custom description for the field for this work type, null to use default or preserve current',
      }),
    ),
    isRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether the field is required for this work type, null to use default or preserve current',
      }),
    ),
    rendererType: Type.Optional(
      Type.Union([Type.Literal('jira-text-renderer'), Type.Literal('atlassian-wiki-renderer')], {
        description:
          'The renderer type for the field for this work type, null to use default or preserve current',
      }),
    ),
    workTypeId: Type.Optional(
      Type.Integer({
        description: 'The ID of the work type (issue type) for which these parameters apply',
      }),
    ),
  },
  {
    ref: 'FieldsSchemeItemWorkTypeParameter',
    additionalProperties: false,
    description:
      'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
  },
)

export type FieldsSchemeItemWorkTypeParameter = Static<
  typeof FieldsSchemeItemWorkTypeParameterSchema
>

export const UserListSchema = Type.Object(
  {
    'end-index': Type.Optional(
      Type.Integer({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(UserSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The number of items on the page.', readOnly: true }),
    ),
    'start-index': Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserList',
    additionalProperties: false,
    description:
      'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  },
)

export type UserList = Static<typeof UserListSchema>

export const FilterSubscriptionSchema = Type.Object(
  {
    group: Type.Optional(GroupNameSchema),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the filter subscription.', readOnly: true }),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'FilterSubscription',
    additionalProperties: false,
    description: 'Details of a user or group subscribing to a filter.',
  },
)

export type FilterSubscription = Static<typeof FilterSubscriptionSchema>

export const FilterSubscriptionsListSchema = Type.Object(
  {
    'end-index': Type.Optional(
      Type.Integer({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(FilterSubscriptionSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The number of items on the page.', readOnly: true }),
    ),
    'start-index': Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FilterSubscriptionsList',
    additionalProperties: false,
    description: 'A paginated list of subscriptions to a filter.',
  },
)

export type FilterSubscriptionsList = Static<typeof FilterSubscriptionsListSchema>

export const FilterSchema = Type.Object(
  {
    approximateLastUsed: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the filter.' })),
    editPermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description: 'The groups and projects that can edit the filter.',
      }),
    ),
    favourite: Type.Optional(
      Type.Boolean({ description: 'Whether the filter is selected as a favorite.' }),
    ),
    favouritedCount: Type.Optional(
      Type.Integer({
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the filter.', readOnly: true }),
    ),
    jql: Type.Optional(
      Type.String({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
      }),
    ),
    name: Type.String({ description: 'The name of the filter. Must be unique.' }),
    owner: Type.Optional(UserSchema),
    searchUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the filter.', readOnly: true }),
    ),
    sharePermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description: 'The groups and projects that the filter is shared with.',
      }),
    ),
    sharedUsers: Type.Optional(UserListSchema),
    subscriptions: Type.Optional(FilterSubscriptionsListSchema),
    viewUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Filter', additionalProperties: false, description: 'Details about a filter.' },
)

export type Filter = Static<typeof FilterSchema>

export const FilterDetailsSchema = Type.Object(
  {
    approximateLastUsed: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the filter.' })),
    editPermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description:
          'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional filter details in the response.',
        readOnly: true,
      }),
    ),
    favourite: Type.Optional(
      Type.Boolean({
        description:
          'Whether the filter is selected as a favorite by any users, not including the filter owner.',
        readOnly: true,
      }),
    ),
    favouritedCount: Type.Optional(
      Type.Integer({
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the filter.', readOnly: true }),
    ),
    jql: Type.Optional(
      Type.String({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        readOnly: true,
      }),
    ),
    name: Type.String({ description: 'The name of the filter.' }),
    owner: Type.Optional(UserSchema),
    searchUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the filter.', readOnly: true }),
    ),
    sharePermissions: Type.Optional(
      Type.Array(SharePermissionSchema, {
        description:
          'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(FilterSubscriptionSchema, {
        description: 'The users that are subscribed to the filter.',
        readOnly: true,
      }),
    ),
    viewUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'FilterDetails', additionalProperties: false, description: 'Details of a filter.' },
)

export type FilterDetails = Static<typeof FilterDetailsSchema>

export const ForgePanelProjectPinAsyncResponseSchema = Type.Object(
  { taskId: Type.Optional(Type.String()) },
  { ref: 'ForgePanelProjectPinAsyncResponse', additionalProperties: false },
)

export type ForgePanelProjectPinAsyncResponse = Static<
  typeof ForgePanelProjectPinAsyncResponseSchema
>

export const ProjectPinActionSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('PIN'), Type.Literal('UNPIN')], {
      description: 'The action to perform: PIN or UNPIN.',
    }),
    projectIdOrKey: Type.String({ description: 'The project ID or key.' }),
  },
  {
    ref: 'ProjectPinAction',
    additionalProperties: false,
    description: 'The list of projects to pin or unpin the issue panel to or from.',
  },
)

export type ProjectPinAction = Static<typeof ProjectPinActionSchema>

export const ForgePanelProjectPinRequestSchema = Type.Object(
  {
    moduleId: Type.String({
      description:
        'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
    }),
    projectList: Type.Array(ProjectPinActionSchema, {
      minItems: 0,
      maxItems: 1000,
      description: 'The list of projects to pin or unpin the issue panel to or from.',
    }),
  },
  { ref: 'ForgePanelProjectPinRequest', additionalProperties: false },
)

export type ForgePanelProjectPinRequest = Static<typeof ForgePanelProjectPinRequestSchema>

export const ForgePanelProjectPinStatusSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'The reason the pin status could not be read for the project. Null if the pin status was read successfully.',
      }),
    ),
    pinned: Type.Optional(
      Type.Boolean({ description: 'Whether the issue panel is currently pinned to the project.' }),
    ),
    pinnedAt: Type.Optional(
      Type.Integer({
        description: 'The time the issue panel was pinned to the project, in epoch milliseconds.',
      }),
    ),
    projectIdOrKey: Type.Optional(
      Type.String({ description: 'The project ID or key supplied in the request.' }),
    ),
  },
  {
    ref: 'ForgePanelProjectPinStatus',
    additionalProperties: false,
    description: 'The pin status of an issue panel (added by a Forge app) for a single project.',
  },
)

export type ForgePanelProjectPinStatus = Static<typeof ForgePanelProjectPinStatusSchema>

export const ForgePanelProjectPinStatusRequestSchema = Type.Object(
  {
    moduleId: Type.String({
      description:
        'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
    }),
    projectList: Type.Array(
      Type.String({
        description: 'The IDs or keys of the projects to check the issue panel pin status for.',
      }),
      {
        minItems: 0,
        maxItems: 1000,
        description: 'The IDs or keys of the projects to check the issue panel pin status for.',
      },
    ),
  },
  { ref: 'ForgePanelProjectPinStatusRequest', additionalProperties: false },
)

export type ForgePanelProjectPinStatusRequest = Static<
  typeof ForgePanelProjectPinStatusRequestSchema
>

export const ForgePanelProjectPinStatusResponseSchema = Type.Object(
  {
    moduleId: Type.Optional(
      Type.String({ description: 'The moduleId of the Forge panel that was requested.' }),
    ),
    statuses: Type.Optional(
      Type.Array(ForgePanelProjectPinStatusSchema, {
        description: 'The pin status of the issue panel, with one entry per requested project.',
      }),
    ),
  },
  { ref: 'ForgePanelProjectPinStatusResponse', additionalProperties: false },
)

export type ForgePanelProjectPinStatusResponse = Static<
  typeof ForgePanelProjectPinStatusResponseSchema
>

export const GroupLabelSchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'The group label name.' })),
    title: Type.Optional(Type.String({ description: 'The title of the group label.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('ADMIN'), Type.Literal('SINGLE'), Type.Literal('MULTIPLE')], {
        description: 'The type of the group label.',
      }),
    ),
  },
  { ref: 'GroupLabel', additionalProperties: false, description: 'A group label.' },
)

export type GroupLabel = Static<typeof GroupLabelSchema>

export const FoundGroupSchema = Type.Object(
  {
    avatarUrl: Type.Optional(
      Type.String({ description: 'Avatar url for the group/team if present.' }),
    ),
    groupId: Type.Optional(
      Type.String({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'The group name with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    labels: Type.Optional(Type.Array(GroupLabelSchema)),
    managedBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL'),
          Type.Literal('ADMINS'),
          Type.Literal('TEAM_MEMBERS'),
          Type.Literal('OPEN'),
        ],
        {
          description:
            'Describes who/how the team is managed. The possible values are  \n\\* external - when team is synced from an external directory like SCIM or HRIS, and team members cannot be modified.  \n\\* admins - when a team is managed by an admin (team members can only be modified by admins).  \n\\* team-members - managed by existing team members, new members need to be invited to join.  \n\\* open - anyone can join or modify this team.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
      }),
    ),
    usageType: Type.Optional(
      Type.Union(
        [
          Type.Literal('USERBASE_GROUP'),
          Type.Literal('TEAM_COLLABORATION'),
          Type.Literal('ADMIN_OVERSIGHT'),
        ],
        {
          description:
            'Describes the type of group. The possible values are  \n\\* team-collaboration - A platform team managed in people directory.  \n\\* userbase-group - a group of users created in adminhub.  \n\\* admin-oversight - currently unused.',
        },
      ),
    ),
  },
  { ref: 'FoundGroup', additionalProperties: false, description: 'A group found in a search.' },
)

export type FoundGroup = Static<typeof FoundGroupSchema>

export const FoundGroupsSchema = Type.Object(
  {
    groups: Type.Optional(Type.Array(FoundGroupSchema)),
    header: Type.Optional(
      Type.String({
        description:
          'Header text indicating the number of groups in the response and the total number of groups found in the search.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of groups found in the search.' }),
    ),
  },
  {
    ref: 'FoundGroups',
    additionalProperties: false,
    description:
      'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
  },
)

export type FoundGroups = Static<typeof FoundGroupsSchema>

export const UserPickerUserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('atlassian'),
          Type.Literal('app'),
          Type.Literal('customer'),
          Type.Literal('unknown'),
        ],
        {
          description:
            'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        },
      ),
    ),
    avatarUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The avatar URL of the user.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
      }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  },
  { ref: 'UserPickerUser', additionalProperties: false, description: 'A user found in a search.' },
)

export type UserPickerUser = Static<typeof UserPickerUserSchema>

export const FoundUsersSchema = Type.Object(
  {
    header: Type.Optional(
      Type.String({
        description:
          'Header text indicating the number of users in the response and the total number of users found in the search.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of users found in the search.' }),
    ),
    users: Type.Optional(Type.Array(UserPickerUserSchema)),
  },
  {
    ref: 'FoundUsers',
    additionalProperties: false,
    description:
      'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
  },
)

export type FoundUsers = Static<typeof FoundUsersSchema>

export const FoundUsersAndGroupsSchema = Type.Object(
  { groups: Type.Optional(FoundGroupsSchema), users: Type.Optional(FoundUsersSchema) },
  {
    ref: 'FoundUsersAndGroups',
    additionalProperties: false,
    description: 'List of users and groups found in a search.',
  },
)

export type FoundUsersAndGroups = Static<typeof FoundUsersAndGroupsSchema>

export const FunctionReferenceDataSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the function.' })),
    isList: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether the function can take a list of arguments.',
      }),
    ),
    supportsListAndSingleValueOperators: Type.Optional(
      Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description: 'Whether the function supports both single and list value operators.',
      }),
    ),
    types: Type.Optional(
      Type.Array(Type.String(), { description: 'The data types returned by the function.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The function identifier.' })),
  },
  {
    ref: 'FunctionReferenceData',
    additionalProperties: false,
    description: 'Details of functions that can be used in advanced searches.',
  },
)

export type FunctionReferenceData = Static<typeof FunctionReferenceDataSchema>

export const GetAtlassianTeamResponseSchema = Type.Object(
  {
    capacity: Type.Optional(Type.Number({ description: 'The capacity for the Atlassian team.' })),
    id: Type.String({ description: 'The Atlassian team ID.' }),
    issueSourceId: Type.Optional(
      Type.Integer({ description: 'The ID of the issue source for the Atlassian team.' }),
    ),
    planningStyle: Type.Union([Type.Literal('Scrum'), Type.Literal('Kanban')], {
      description: 'The planning style for the Atlassian team. This is "Scrum" or "Kanban".',
    }),
    sprintLength: Type.Optional(
      Type.Integer({ description: 'The sprint length for the Atlassian team.' }),
    ),
  },
  { ref: 'GetAtlassianTeamResponse', additionalProperties: false },
)

export type GetAtlassianTeamResponse = Static<typeof GetAtlassianTeamResponseSchema>

export const GetCrossProjectReleaseResponseSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The cross-project release name.' })),
    releaseIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the releases included in the cross-project release.',
      }),
    ),
  },
  { ref: 'GetCrossProjectReleaseResponse', additionalProperties: false },
)

export type GetCrossProjectReleaseResponse = Static<typeof GetCrossProjectReleaseResponseSchema>

export const GetCustomFieldResponseSchema = Type.Object(
  {
    customFieldId: Type.Integer({ description: 'The custom field ID.' }),
    filter: Type.Optional(
      Type.Boolean({
        description: 'Allows filtering issues based on their values for the custom field.',
      }),
    ),
  },
  { ref: 'GetCustomFieldResponse', additionalProperties: false },
)

export type GetCustomFieldResponse = Static<typeof GetCustomFieldResponseSchema>

export const GetDateFieldResponseSchema = Type.Object(
  {
    dateCustomFieldId: Type.Optional(
      Type.Integer({
        description: 'A date custom field ID. This is returned if the type is "DateCustomField".',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('DueDate'),
        Type.Literal('TargetStartDate'),
        Type.Literal('TargetEndDate'),
        Type.Literal('DateCustomField'),
      ],
      {
        description:
          'The date field type. This is "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      },
    ),
  },
  { ref: 'GetDateFieldResponse', additionalProperties: false },
)

export type GetDateFieldResponse = Static<typeof GetDateFieldResponseSchema>

export const GetExclusionRulesResponseSchema = Type.Object(
  {
    issueIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the issues excluded from the plan.',
      }),
    ),
    issueTypeIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the issue types excluded from the plan.',
      }),
    ),
    numberOfDaysToShowCompletedIssues: Type.Integer({
      description: 'Issues completed this number of days ago are excluded from the plan.',
    }),
    releaseIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the releases excluded from the plan.',
      }),
    ),
    workStatusCategoryIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the work status categories excluded from the plan.',
      }),
    ),
    workStatusIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'The IDs of the work statuses excluded from the plan.',
      }),
    ),
  },
  { ref: 'GetExclusionRulesResponse', additionalProperties: false },
)

export type GetExclusionRulesResponse = Static<typeof GetExclusionRulesResponseSchema>

export const WorkTypeParametersSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    isRequired: Type.Boolean(),
    rendererType: Type.Optional(Type.String()),
    workTypeId: Type.Integer(),
  },
  { ref: 'WorkTypeParameters', additionalProperties: false },
)

export type WorkTypeParameters = Static<typeof WorkTypeParametersSchema>

export const GetFieldAssociationParametersResponseSchema = Type.Object(
  {
    fieldId: Type.String(),
    parameters: Type.Optional(FieldAssociationParametersSchema),
    workTypeParameters: Type.Optional(Type.Array(WorkTypeParametersSchema)),
  },
  {
    ref: 'GetFieldAssociationParametersResponse',
    additionalProperties: false,
    description: 'Response object for getting field association parameters.',
  },
)

export type GetFieldAssociationParametersResponse = Static<
  typeof GetFieldAssociationParametersResponseSchema
>

export const GetFieldAssociationSchemeByIdResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    fieldsCount: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    isDefault: Type.Optional(Type.Boolean()),
    links: Type.Optional(FieldAssociationSchemeLinksSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'GetFieldAssociationSchemeByIdResponse',
    additionalProperties: false,
    description: 'Response object for getting a field association scheme by ID.',
  },
)

export type GetFieldAssociationSchemeByIdResponse = Static<
  typeof GetFieldAssociationSchemeByIdResponseSchema
>

export const GetFieldAssociationSchemeResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    fieldsCount: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    isDefault: Type.Optional(Type.Boolean()),
    links: Type.Optional(FieldAssociationSchemeLinksBeanSchema),
    matchedFilters: Type.Optional(FieldAssociationSchemeMatchedFiltersSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'GetFieldAssociationSchemeResponse',
    additionalProperties: false,
    description: 'Response object for getting a field association scheme.',
  },
)

export type GetFieldAssociationSchemeResponse = Static<
  typeof GetFieldAssociationSchemeResponseSchema
>

export const GetIssueSourceResponseSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('Board'),
        Type.Literal('Project'),
        Type.Literal('Filter'),
        Type.Literal('Custom'),
      ],
      { description: 'The issue source type. This is "Board", "Project" or "Filter".' },
    ),
    value: Type.Integer({
      description:
        'The issue source value. This is a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    }),
  },
  { ref: 'GetIssueSourceResponse', additionalProperties: false },
)

export type GetIssueSourceResponse = Static<typeof GetIssueSourceResponseSchema>

export const GetPermissionHolderResponseSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('Group'), Type.Literal('AccountId')], {
      description: 'The permission holder type. This is "Group" or "AccountId".',
    }),
    value: Type.String({
      description:
        'The permission holder value. This is a group name if the type is "Group" or an account ID if the type is "AccountId".',
    }),
  },
  { ref: 'GetPermissionHolderResponse', additionalProperties: false },
)

export type GetPermissionHolderResponse = Static<typeof GetPermissionHolderResponseSchema>

export const GetPermissionResponseSchema = Type.Object(
  {
    holder: GetPermissionHolderResponseSchema,
    type: Type.Union([Type.Literal('View'), Type.Literal('Edit')], {
      description: 'The permission type. This is "View" or "Edit".',
    }),
  },
  { ref: 'GetPermissionResponse', additionalProperties: false },
)

export type GetPermissionResponse = Static<typeof GetPermissionResponseSchema>

export const GetPlanOnlyTeamResponseSchema = Type.Object(
  {
    capacity: Type.Optional(Type.Number({ description: 'The capacity for the plan-only team.' })),
    id: Type.Integer({ description: 'The plan-only team ID.' }),
    issueSourceId: Type.Optional(
      Type.Integer({ description: 'The ID of the issue source for the plan-only team.' }),
    ),
    memberAccountIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The account IDs of the plan-only team members.' }),
    ),
    name: Type.String({ description: 'The plan-only team name.' }),
    planningStyle: Type.Union([Type.Literal('Scrum'), Type.Literal('Kanban')], {
      description: 'The planning style for the plan-only team. This is "Scrum" or "Kanban".',
    }),
    sprintLength: Type.Optional(
      Type.Integer({ description: 'The sprint length for the plan-only team.' }),
    ),
  },
  { ref: 'GetPlanOnlyTeamResponse', additionalProperties: false },
)

export type GetPlanOnlyTeamResponse = Static<typeof GetPlanOnlyTeamResponseSchema>

export const GetSchedulingResponseSchema = Type.Object(
  {
    dependencies: Type.Union([Type.Literal('Sequential'), Type.Literal('Concurrent')], {
      description: 'The dependencies for the plan. This is "Sequential" or "Concurrent".',
    }),
    endDate: GetDateFieldResponseSchema,
    estimation: Type.Union(
      [Type.Literal('StoryPoints'), Type.Literal('Days'), Type.Literal('Hours')],
      {
        description: 'The estimation unit for the plan. This is "StoryPoints", "Days" or "Hours".',
      },
    ),
    inferredDates: Type.Union(
      [
        Type.Literal('None'),
        Type.Literal('SprintDates'),
        Type.Literal('ReleaseDates'),
        Type.Literal('AnySprintDates'),
      ],
      {
        description:
          'The inferred dates for the plan. This is "None", "SprintDates" or "ReleaseDates".',
      },
    ),
    startDate: GetDateFieldResponseSchema,
  },
  { ref: 'GetSchedulingResponse', additionalProperties: false },
)

export type GetSchedulingResponse = Static<typeof GetSchedulingResponseSchema>

export const GetPlanResponseSchema = Type.Object(
  {
    crossProjectReleases: Type.Optional(
      Type.Array(GetCrossProjectReleaseResponseSchema, {
        description: 'The cross-project releases included in the plan.',
      }),
    ),
    customFields: Type.Optional(
      Type.Array(GetCustomFieldResponseSchema, { description: 'The custom fields for the plan.' }),
    ),
    exclusionRules: Type.Optional(GetExclusionRulesResponseSchema),
    id: Type.Integer({ description: 'The plan ID.' }),
    issueSources: Type.Optional(
      Type.Array(GetIssueSourceResponseSchema, {
        description: 'The issue sources included in the plan.',
      }),
    ),
    lastSaved: Type.Optional(
      Type.String({ description: 'The date when the plan was last saved in UTC.' }),
    ),
    leadAccountId: Type.Optional(Type.String({ description: 'The account ID of the plan lead.' })),
    name: Type.Optional(Type.String({ description: 'The plan name.' })),
    permissions: Type.Optional(
      Type.Array(GetPermissionResponseSchema, { description: 'The permissions for the plan.' }),
    ),
    scheduling: GetSchedulingResponseSchema,
    status: Type.Union(
      [Type.Literal('Active'), Type.Literal('Trashed'), Type.Literal('Archived')],
      { description: 'The plan status. This is "Active", "Trashed" or "Archived".' },
    ),
  },
  { ref: 'GetPlanResponse', additionalProperties: false },
)

export type GetPlanResponse = Static<typeof GetPlanResponseSchema>

export const GetPlanResponseForPageSchema = Type.Object(
  {
    id: Type.String({ description: 'The plan ID.' }),
    issueSources: Type.Optional(
      Type.Array(GetIssueSourceResponseSchema, {
        uniqueItems: true,
        description: 'The issue sources included in the plan.',
      }),
    ),
    name: Type.String({ description: 'The plan name.' }),
    scenarioId: Type.String({ description: 'Default scenario ID.' }),
    status: Type.Union(
      [Type.Literal('Active'), Type.Literal('Trashed'), Type.Literal('Archived')],
      { description: 'The plan status. This is "Active", "Trashed" or "Archived".' },
    ),
  },
  { ref: 'GetPlanResponseForPage', additionalProperties: false },
)

export type GetPlanResponseForPage = Static<typeof GetPlanResponseForPageSchema>

export const GetProjectsWithFieldSchemesResponseSchema = Type.Object(
  { projectId: Type.Optional(Type.Integer()), schemeId: Type.Optional(Type.Integer()) },
  {
    ref: 'GetProjectsWithFieldSchemesResponse',
    additionalProperties: false,
    description: 'Response item returned from get projects with field schemes.',
  },
)

export type GetProjectsWithFieldSchemesResponse = Static<
  typeof GetProjectsWithFieldSchemesResponseSchema
>

export const GetTeamResponseForPageSchema = Type.Object(
  {
    id: Type.String({ description: 'The team ID.' }),
    name: Type.Optional(
      Type.String({ description: 'The team name. This is returned if the type is "PlanOnly".' }),
    ),
    type: Type.Union([Type.Literal('PlanOnly'), Type.Literal('Atlassian')], {
      description: 'The team type. This is "PlanOnly" or "Atlassian".',
    }),
  },
  { ref: 'GetTeamResponseForPage', additionalProperties: false },
)

export type GetTeamResponseForPage = Static<typeof GetTeamResponseForPageSchema>

export const GlobalScopeBeanSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('notSelectable'), Type.Literal('defaultValue')]), {
        uniqueItems: true,
        description:
          "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      }),
    ),
  },
  { ref: 'GlobalScopeBean', additionalProperties: false },
)

export type GlobalScopeBean = Static<typeof GlobalScopeBeanSchema>

export const PagedListUserDetailsApplicationUserSchema = Type.Object(
  {
    'end-index': Type.Optional(
      Type.Integer({
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: Type.Optional(
      Type.Array(UserDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The number of items on the page.', readOnly: true }),
    ),
    'start-index': Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PagedListUserDetailsApplicationUser',
    additionalProperties: false,
    description:
      'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
  },
)

export type PagedListUserDetailsApplicationUser = Static<
  typeof PagedListUserDetailsApplicationUserSchema
>

export const GroupSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional group details in the response.',
        readOnly: true,
      }),
    ),
    groupId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of group.' })),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL for these group details.',
        readOnly: true,
      }),
    ),
    users: Type.Optional(PagedListUserDetailsApplicationUserSchema),
  },
  { ref: 'Group', additionalProperties: false },
)

export type Group = Static<typeof GroupSchema>

export const GroupDetailsSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the group.' })),
  },
  { ref: 'GroupDetails', additionalProperties: false, description: 'Details about a group.' },
)

export type GroupDetails = Static<typeof GroupDetailsSchema>

export const HealthCheckResultSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the Jira health check item.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the Jira health check item.' })),
    passed: Type.Optional(
      Type.Boolean({ description: 'Whether the Jira health check item passed or failed.' }),
    ),
  },
  {
    ref: 'HealthCheckResult',
    additionalProperties: false,
    description: 'Jira instance health check results. Deprecated and no longer returned.',
  },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const IconSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description:
          'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
      }),
    ),
    url16x16: Type.Optional(
      Type.String({ description: 'The URL of an icon that displays at 16x16 pixel in Jira.' }),
    ),
  },
  {
    ref: 'Icon',
    description:
      'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
  },
)

export type Icon = Static<typeof IconSchema>

export const IconBeanSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({ description: 'The URL of the tooltip, used only for a status icon.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the icon, for use as a tooltip on the icon.' }),
    ),
    url16x16: Type.Optional(Type.String({ description: 'The URL of a 16x16 pixel icon.' })),
  },
  { ref: 'IconBean', additionalProperties: false, description: 'An icon.' },
)

export type IconBean = Static<typeof IconBeanSchema>

export const IdBeanSchema = Type.Object(
  {
    id: Type.Integer({
      description:
        'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    }),
  },
  { ref: 'IdBean', additionalProperties: false },
)

export type IdBean = Static<typeof IdBeanSchema>

export const IdOrKeyBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the referenced item.' })),
    key: Type.Optional(Type.String({ description: 'The key of the referenced item.' })),
  },
  { ref: 'IdOrKeyBean', additionalProperties: false },
)

export type IdOrKeyBean = Static<typeof IdOrKeyBeanSchema>

export const InputStreamSourceSchema = Type.Object(
  { inputStream: Type.Optional(Type.Object({})) },
  { ref: 'InputStreamSource', additionalProperties: false },
)

export type InputStreamSource = Static<typeof InputStreamSourceSchema>

export const IssueArchivalSyncRequestSchema = Type.Object(
  { issueIdsOrKeys: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'IssueArchivalSyncRequest',
    additionalProperties: false,
    description: 'List of Issue Ids Or Keys that are to be archived or unarchived',
  },
)

export type IssueArchivalSyncRequest = Static<typeof IssueArchivalSyncRequestSchema>

export const IssueArchivalSyncResponseSchema = Type.Object(
  { errors: Type.Optional(ErrorsSchema), numberOfIssuesUpdated: Type.Optional(Type.Integer()) },
  {
    ref: 'IssueArchivalSyncResponse',
    additionalProperties: false,
    description:
      'Number of archived/unarchived issues and list of errors that occurred during the action, if any.',
  },
)

export type IssueArchivalSyncResponse = Static<typeof IssueArchivalSyncResponseSchema>

export const IssueBulkDeletePayloadSchema = Type.Object(
  {
    selectedIssueIdsOrKeys: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk deleted. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
    sendBulkNotification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being deleted.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IssueBulkDeletePayload',
    additionalProperties: false,
    description: 'Issue Bulk Delete Payload',
  },
)

export type IssueBulkDeletePayload = Static<typeof IssueBulkDeletePayloadSchema>

export const JiraSelectedOptionFieldSchema = Type.Object(
  { optionId: Type.Optional(Type.Integer()) },
  { ref: 'JiraSelectedOptionField', additionalProperties: false },
)

export type JiraSelectedOptionField = Static<typeof JiraSelectedOptionFieldSchema>

export const JiraCascadingSelectFieldSchema = Type.Object(
  {
    childOptionValue: Type.Optional(JiraSelectedOptionFieldSchema),
    fieldId: Type.String(),
    parentOptionValue: JiraSelectedOptionFieldSchema,
  },
  { ref: 'JiraCascadingSelectField', additionalProperties: false },
)

export type JiraCascadingSelectField = Static<typeof JiraCascadingSelectFieldSchema>

export const JiraNumberFieldSchema = Type.Object(
  { fieldId: Type.String(), value: Type.Optional(Type.Number()) },
  { ref: 'JiraNumberField', additionalProperties: false },
)

export type JiraNumberField = Static<typeof JiraNumberFieldSchema>

export const JiraColorInputSchema = Type.Object(
  { name: Type.String() },
  { ref: 'JiraColorInput', additionalProperties: false },
)

export type JiraColorInput = Static<typeof JiraColorInputSchema>

export const JiraColorFieldSchema = Type.Object(
  { color: JiraColorInputSchema, fieldId: Type.String() },
  { ref: 'JiraColorField', additionalProperties: false },
)

export type JiraColorField = Static<typeof JiraColorFieldSchema>

export const JiraDateInputSchema = Type.Object(
  { formattedDate: Type.String() },
  { ref: 'JiraDateInput', additionalProperties: false },
)

export type JiraDateInput = Static<typeof JiraDateInputSchema>

export const JiraDateFieldSchema = Type.Object(
  { date: Type.Optional(JiraDateInputSchema), fieldId: Type.String() },
  { ref: 'JiraDateField', additionalProperties: false },
)

export type JiraDateField = Static<typeof JiraDateFieldSchema>

export const JiraDateTimeInputSchema = Type.Object(
  { formattedDateTime: Type.String() },
  { ref: 'JiraDateTimeInput', additionalProperties: false },
)

export type JiraDateTimeInput = Static<typeof JiraDateTimeInputSchema>

export const JiraDateTimeFieldSchema = Type.Object(
  { dateTime: JiraDateTimeInputSchema, fieldId: Type.String() },
  { ref: 'JiraDateTimeField', additionalProperties: false },
)

export type JiraDateTimeField = Static<typeof JiraDateTimeFieldSchema>

export const JiraIssueTypeFieldSchema = Type.Object(
  { issueTypeId: Type.String() },
  { ref: 'JiraIssueTypeField', additionalProperties: false },
)

export type JiraIssueTypeField = Static<typeof JiraIssueTypeFieldSchema>

export const JiraLabelPropertiesInputJackson1Schema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([
        Type.Literal('GREY_LIGHTEST'),
        Type.Literal('GREY_LIGHTER'),
        Type.Literal('GREY'),
        Type.Literal('GREY_DARKER'),
        Type.Literal('GREY_DARKEST'),
        Type.Literal('PURPLE_LIGHTEST'),
        Type.Literal('PURPLE_LIGHTER'),
        Type.Literal('PURPLE'),
        Type.Literal('PURPLE_DARKER'),
        Type.Literal('PURPLE_DARKEST'),
        Type.Literal('BLUE_LIGHTEST'),
        Type.Literal('BLUE_LIGHTER'),
        Type.Literal('BLUE'),
        Type.Literal('BLUE_DARKER'),
        Type.Literal('BLUE_DARKEST'),
        Type.Literal('TEAL_LIGHTEST'),
        Type.Literal('TEAL_LIGHTER'),
        Type.Literal('TEAL'),
        Type.Literal('TEAL_DARKER'),
        Type.Literal('TEAL_DARKEST'),
        Type.Literal('GREEN_LIGHTEST'),
        Type.Literal('GREEN_LIGHTER'),
        Type.Literal('GREEN'),
        Type.Literal('GREEN_DARKER'),
        Type.Literal('GREEN_DARKEST'),
        Type.Literal('LIME_LIGHTEST'),
        Type.Literal('LIME_LIGHTER'),
        Type.Literal('LIME'),
        Type.Literal('LIME_DARKER'),
        Type.Literal('LIME_DARKEST'),
        Type.Literal('YELLOW_LIGHTEST'),
        Type.Literal('YELLOW_LIGHTER'),
        Type.Literal('YELLOW'),
        Type.Literal('YELLOW_DARKER'),
        Type.Literal('YELLOW_DARKEST'),
        Type.Literal('ORANGE_LIGHTEST'),
        Type.Literal('ORANGE_LIGHTER'),
        Type.Literal('ORANGE'),
        Type.Literal('ORANGE_DARKER'),
        Type.Literal('ORANGE_DARKEST'),
        Type.Literal('RED_LIGHTEST'),
        Type.Literal('RED_LIGHTER'),
        Type.Literal('RED'),
        Type.Literal('RED_DARKER'),
        Type.Literal('RED_DARKEST'),
        Type.Literal('MAGENTA_LIGHTEST'),
        Type.Literal('MAGENTA_LIGHTER'),
        Type.Literal('MAGENTA'),
        Type.Literal('MAGENTA_DARKER'),
        Type.Literal('MAGENTA_DARKEST'),
      ]),
    ),
    name: Type.Optional(Type.String()),
  },
  { ref: 'JiraLabelPropertiesInputJackson1', additionalProperties: false },
)

export type JiraLabelPropertiesInputJackson1 = Static<typeof JiraLabelPropertiesInputJackson1Schema>

export const JiraLabelsInputSchema = Type.Object(
  { name: Type.String() },
  { ref: 'JiraLabelsInput', additionalProperties: false },
)

export type JiraLabelsInput = Static<typeof JiraLabelsInputSchema>

export const JiraLabelsFieldSchema = Type.Object(
  {
    bulkEditMultiSelectFieldOption: Type.Union([
      Type.Literal('ADD'),
      Type.Literal('REMOVE'),
      Type.Literal('REPLACE'),
      Type.Literal('REMOVE_ALL'),
    ]),
    fieldId: Type.String(),
    labelProperties: Type.Optional(Type.Array(JiraLabelPropertiesInputJackson1Schema)),
    labels: Type.Array(JiraLabelsInputSchema),
  },
  { ref: 'JiraLabelsField', additionalProperties: false },
)

export type JiraLabelsField = Static<typeof JiraLabelsFieldSchema>

export const JiraGroupInputSchema = Type.Object(
  { groupName: Type.String() },
  { ref: 'JiraGroupInput', additionalProperties: false },
)

export type JiraGroupInput = Static<typeof JiraGroupInputSchema>

export const JiraMultipleGroupPickerFieldSchema = Type.Object(
  { fieldId: Type.String(), groups: Type.Array(JiraGroupInputSchema) },
  { ref: 'JiraMultipleGroupPickerField', additionalProperties: false },
)

export type JiraMultipleGroupPickerField = Static<typeof JiraMultipleGroupPickerFieldSchema>

export const JiraUserFieldSchema = Type.Object(
  { accountId: Type.String() },
  { ref: 'JiraUserField', additionalProperties: false },
)

export type JiraUserField = Static<typeof JiraUserFieldSchema>

export const JiraMultipleSelectUserPickerFieldSchema = Type.Object(
  { fieldId: Type.String(), users: Type.Optional(Type.Array(JiraUserFieldSchema)) },
  { ref: 'JiraMultipleSelectUserPickerField', additionalProperties: false },
)

export type JiraMultipleSelectUserPickerField = Static<
  typeof JiraMultipleSelectUserPickerFieldSchema
>

export const JiraMultipleSelectFieldSchema = Type.Object(
  { fieldId: Type.String(), options: Type.Array(JiraSelectedOptionFieldSchema) },
  { ref: 'JiraMultipleSelectField', additionalProperties: false },
)

export type JiraMultipleSelectField = Static<typeof JiraMultipleSelectFieldSchema>

export const JiraVersionFieldSchema = Type.Object(
  { versionId: Type.Optional(Type.String()) },
  { ref: 'JiraVersionField', additionalProperties: false },
)

export type JiraVersionField = Static<typeof JiraVersionFieldSchema>

export const JiraMultipleVersionPickerFieldSchema = Type.Object(
  {
    bulkEditMultiSelectFieldOption: Type.Union([
      Type.Literal('ADD'),
      Type.Literal('REMOVE'),
      Type.Literal('REPLACE'),
      Type.Literal('REMOVE_ALL'),
    ]),
    fieldId: Type.String(),
    versions: Type.Array(JiraVersionFieldSchema),
  },
  { ref: 'JiraMultipleVersionPickerField', additionalProperties: false },
)

export type JiraMultipleVersionPickerField = Static<typeof JiraMultipleVersionPickerFieldSchema>

export const JiraComponentFieldSchema = Type.Object(
  { componentId: Type.Integer() },
  { ref: 'JiraComponentField', additionalProperties: false },
)

export type JiraComponentField = Static<typeof JiraComponentFieldSchema>

export const JiraMultiSelectComponentFieldSchema = Type.Object(
  {
    bulkEditMultiSelectFieldOption: Type.Union([
      Type.Literal('ADD'),
      Type.Literal('REMOVE'),
      Type.Literal('REPLACE'),
      Type.Literal('REMOVE_ALL'),
    ]),
    components: Type.Array(JiraComponentFieldSchema),
    fieldId: Type.String(),
  },
  { ref: 'JiraMultiSelectComponentField', additionalProperties: false },
)

export type JiraMultiSelectComponentField = Static<typeof JiraMultiSelectComponentFieldSchema>

export const JiraDurationFieldSchema = Type.Object(
  { originalEstimateField: Type.String() },
  { ref: 'JiraDurationField', additionalProperties: false },
)

export type JiraDurationField = Static<typeof JiraDurationFieldSchema>

export const JiraPriorityFieldSchema = Type.Object(
  { priorityId: Type.String() },
  { ref: 'JiraPriorityField', additionalProperties: false },
)

export type JiraPriorityField = Static<typeof JiraPriorityFieldSchema>

export const JiraRichTextInputSchema = Type.Object(
  { adfValue: Type.Optional(Type.Record(Type.String(), Type.Any())) },
  { ref: 'JiraRichTextInput', additionalProperties: false },
)

export type JiraRichTextInput = Static<typeof JiraRichTextInputSchema>

export const JiraRichTextFieldSchema = Type.Object(
  { fieldId: Type.String(), richText: JiraRichTextInputSchema },
  { ref: 'JiraRichTextField', additionalProperties: false },
)

export type JiraRichTextField = Static<typeof JiraRichTextFieldSchema>

export const JiraSingleGroupPickerFieldSchema = Type.Object(
  { fieldId: Type.String(), group: JiraGroupInputSchema },
  { ref: 'JiraSingleGroupPickerField', additionalProperties: false },
)

export type JiraSingleGroupPickerField = Static<typeof JiraSingleGroupPickerFieldSchema>

export const JiraSingleLineTextFieldSchema = Type.Object(
  { fieldId: Type.String(), text: Type.String() },
  { ref: 'JiraSingleLineTextField', additionalProperties: false },
)

export type JiraSingleLineTextField = Static<typeof JiraSingleLineTextFieldSchema>

export const JiraSingleSelectUserPickerFieldSchema = Type.Object(
  { fieldId: Type.String(), user: Type.Optional(JiraUserFieldSchema) },
  { ref: 'JiraSingleSelectUserPickerField', additionalProperties: false },
)

export type JiraSingleSelectUserPickerField = Static<typeof JiraSingleSelectUserPickerFieldSchema>

export const JiraSingleSelectFieldSchema = Type.Object(
  { fieldId: Type.String(), option: JiraSelectedOptionFieldSchema },
  {
    ref: 'JiraSingleSelectField',
    additionalProperties: false,
    description:
      'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
  },
)

export type JiraSingleSelectField = Static<typeof JiraSingleSelectFieldSchema>

export const JiraSingleVersionPickerFieldSchema = Type.Object(
  { fieldId: Type.String(), version: JiraVersionFieldSchema },
  { ref: 'JiraSingleVersionPickerField', additionalProperties: false },
)

export type JiraSingleVersionPickerField = Static<typeof JiraSingleVersionPickerFieldSchema>

export const JiraStatusInputSchema = Type.Object(
  { statusId: Type.String() },
  { ref: 'JiraStatusInput', additionalProperties: false },
)

export type JiraStatusInput = Static<typeof JiraStatusInputSchema>

export const JiraTimeTrackingFieldSchema = Type.Object(
  { timeRemaining: Type.String() },
  { ref: 'JiraTimeTrackingField', additionalProperties: false },
)

export type JiraTimeTrackingField = Static<typeof JiraTimeTrackingFieldSchema>

export const JiraUrlFieldSchema = Type.Object(
  { fieldId: Type.String(), url: Type.String() },
  { ref: 'JiraUrlField', additionalProperties: false },
)

export type JiraUrlField = Static<typeof JiraUrlFieldSchema>

export const JiraIssueFieldsSchema = Type.Object(
  {
    cascadingSelectFields: Type.Optional(
      Type.Array(JiraCascadingSelectFieldSchema, {
        description:
          "Add or clear a cascading select field:\n\n *  To add, specify `optionId` for both parent and child.\n *  To clear the child, set its `optionId` to null.\n *  To clear both, set the parent's `optionId` to null.",
      }),
    ),
    clearableNumberFields: Type.Optional(
      Type.Array(JiraNumberFieldSchema, {
        description:
          'Add or clear a number field:\n\n *  To add, specify a numeric `value`.\n *  To clear, set `value` to `null`.',
      }),
    ),
    colorFields: Type.Optional(
      Type.Array(JiraColorFieldSchema, {
        description:
          'Add or clear a color field:\n\n *  To add, specify the color `name`. Available colors are: `purple`, `blue`, `green`, `teal`, `yellow`, `orange`, `grey`, `dark purple`, `dark blue`, `dark green`, `dark teal`, `dark yellow`, `dark orange`, `dark grey`.\n *  To clear, set the color `name` to an empty string.',
      }),
    ),
    datePickerFields: Type.Optional(
      Type.Array(JiraDateFieldSchema, {
        description:
          'Add or clear a date picker field:\n\n *  To add, specify the date in `d/mmm/yy` format or ISO format `dd-mm-yyyy`.\n *  To clear, set `formattedDate` to an empty string.',
      }),
    ),
    dateTimePickerFields: Type.Optional(
      Type.Array(JiraDateTimeFieldSchema, {
        description:
          'Add or clear the planned start date and time:\n\n *  To add, specify the date and time in ISO format for `formattedDateTime`.\n *  To clear, provide an empty string for `formattedDateTime`.',
      }),
    ),
    issueType: Type.Optional(JiraIssueTypeFieldSchema),
    labelsFields: Type.Optional(
      Type.Array(JiraLabelsFieldSchema, {
        description:
          'Edit a labels field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear labels, use the `REMOVE_ALL` option with an empty `labels` array.',
      }),
    ),
    multipleGroupPickerFields: Type.Optional(
      Type.Array(JiraMultipleGroupPickerFieldSchema, {
        description:
          'Add or clear a multi-group picker field:\n\n *  To add groups, provide an array of groups with `groupName`s.\n *  To clear all groups, use an empty `groups` array.',
      }),
    ),
    multipleSelectClearableUserPickerFields: Type.Optional(
      Type.Array(JiraMultipleSelectUserPickerFieldSchema, {
        description:
          'Assign or unassign multiple users to/from a field:\n\n *  To assign, provide an array of user `accountId`s.\n *  To clear, set `users` to `null`.',
      }),
    ),
    multipleSelectFields: Type.Optional(
      Type.Array(JiraMultipleSelectFieldSchema, {
        description:
          'Add or clear a multi-select field:\n\n *  To add, provide an array of options with `optionId`s.\n *  To clear, use an empty `options` array.',
      }),
    ),
    multipleVersionPickerFields: Type.Optional(
      Type.Array(JiraMultipleVersionPickerFieldSchema, {
        description:
          'Edit a multi-version picker field like Fix Versions/Affects Versions:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear the field, use the `REMOVE_ALL` option with an empty `versions` array.',
      }),
    ),
    multiselectComponents: Type.Optional(JiraMultiSelectComponentFieldSchema),
    originalEstimateField: Type.Optional(JiraDurationFieldSchema),
    priority: Type.Optional(JiraPriorityFieldSchema),
    richTextFields: Type.Optional(
      Type.Array(JiraRichTextFieldSchema, {
        description:
          'Add or clear a rich text field:\n\n *  To add, provide `adfValue`. Note that rich text fields only support ADF values.\n *  To clear, use an empty `richText` object.\n\nFor ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure).',
      }),
    ),
    singleGroupPickerFields: Type.Optional(
      Type.Array(JiraSingleGroupPickerFieldSchema, {
        description:
          'Add or clear a single group picker field:\n\n *  To add, specify the group with `groupName`.\n *  To clear, set `groupName` to an empty string.',
      }),
    ),
    singleLineTextFields: Type.Optional(
      Type.Array(JiraSingleLineTextFieldSchema, {
        description:
          'Add or clear a single line text field:\n\n *  To add, provide the `text` value.\n *  To clear, set `text` to an empty string.',
      }),
    ),
    singleSelectClearableUserPickerFields: Type.Optional(
      Type.Array(JiraSingleSelectUserPickerFieldSchema, {
        description:
          "Edit assignment for single select user picker fields like Assignee/Reporter:\n\n *  To assign an issue, specify the user's `accountId`.\n *  To unassign an issue, set `user` to `null`.\n *  For automatic assignment, set `accountId` to `-1`.",
      }),
    ),
    singleSelectFields: Type.Optional(
      Type.Array(JiraSingleSelectFieldSchema, {
        description:
          'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
      }),
    ),
    singleVersionPickerFields: Type.Optional(
      Type.Array(JiraSingleVersionPickerFieldSchema, {
        description:
          'Add or clear a single version picker field:\n\n *  To add, specify the version with a `versionId`.\n *  To clear, set `versionId` to `-1`.',
      }),
    ),
    status: Type.Optional(JiraStatusInputSchema),
    timeTrackingField: Type.Optional(JiraTimeTrackingFieldSchema),
    urlFields: Type.Optional(
      Type.Array(JiraUrlFieldSchema, {
        description:
          'Add or clear a URL field:\n\n *  To add, provide the `url` with the desired URL value.\n *  To clear, set `url` to an empty string.',
      }),
    ),
  },
  { ref: 'JiraIssueFields', additionalProperties: false, writeOnly: true },
)

export type JiraIssueFields = Static<typeof JiraIssueFieldsSchema>

export const IssueBulkEditPayloadSchema = Type.Object(
  {
    editedFieldsInput: JiraIssueFieldsSchema,
    selectedActions: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'List of all the field IDs that are to be bulk edited. Each field ID in this list corresponds to a specific attribute of an issue that is set to be modified in the bulk edit operation. The relevant field ID can be obtained by calling the Bulk Edit Get Fields REST API (documentation available on this page itself).',
      writeOnly: true,
    }),
    selectedIssueIdsOrKeys: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk edited. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
    sendBulkNotification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being edited.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IssueBulkEditPayload',
    additionalProperties: false,
    description: 'Issue Bulk Edit Payload',
  },
)

export type IssueBulkEditPayload = Static<typeof IssueBulkEditPayloadSchema>

export const TargetClassificationSchema = Type.Union([
  Type.Object(
    {
      classifications: Type.Record(
        Type.String(),
        Type.Array(Type.String({ writeOnly: true }), { writeOnly: true }),
        {
          description:
            'An object with the key as the ID of the target classification and value with the list of the IDs of the current source classifications.',
          writeOnly: true,
        },
      ),
      issueType: Type.Optional(
        Type.String({
          description:
            'ID of the source issueType to which issues present in `issueIdOrKeys` belongs.',
          writeOnly: true,
        }),
      ),
      projectKeyOrId: Type.Optional(
        Type.String({
          description:
            'ID or key of the source project to which issues present in `issueIdOrKeys` belongs.',
          writeOnly: true,
        }),
      ),
    },
    {
      ref: 'targetClassification',
      additionalProperties: false,
      description:
        'Classification mapping for classifications in source issues to respective target classification.',
      writeOnly: true,
    },
  ),
  Type.Null(),
])

export type TargetClassification = Static<typeof TargetClassificationSchema>

export const MandatoryFieldValueSchema = Type.Object(
  {
    retain: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If `true`, will try to retain original non-null issue field values on move.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('adf'), Type.Literal('raw')], {
          description: 'Will treat as `MandatoryFieldValue` if type is `raw` or `empty`',
          writeOnly: true,
          default: 'raw',
        }),
        Type.Null(),
      ]),
    ),
    value: Type.Array(
      Type.String({
        description:
          'Value for each field. Provide a <code>list of strings</code> for non-ADF fields.',
        writeOnly: true,
      }),
      {
        description: 'Value for each field. Provide a `list of strings` for non-ADF fields.',
        writeOnly: true,
      },
    ),
  },
  { ref: 'MandatoryFieldValue', description: 'List of string of inputs' },
)

export type MandatoryFieldValue = Static<typeof MandatoryFieldValueSchema>

export const MandatoryFieldValueForADFSchema = Type.Object(
  {
    retain: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If `true`, will try to retain original non-null issue field values on move.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('adf'), Type.Literal('raw')], {
        description: 'Will treat as `MandatoryFieldValueForADF` if type is `adf`',
        writeOnly: true,
        default: 'raw',
      }),
    ),
    value: Type.Object(
      {},
      {
        description:
          'Value for each field. Accepts Atlassian Document Format (ADF) for rich text fields like `description`, `environments`. For ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure)',
        writeOnly: true,
      },
    ),
  },
  { ref: 'MandatoryFieldValueForADF', description: 'An object notation input' },
)

export type MandatoryFieldValueForADF = Static<typeof MandatoryFieldValueForADFSchema>

export const Fields2Schema = Type.Union(
  [MandatoryFieldValueSchema, MandatoryFieldValueForADFSchema],
  {
    ref: 'fields',
    description: 'Can contain multiple field values of following types depending on `type` key',
    writeOnly: true,
  },
)

export type Fields2 = Static<typeof Fields2Schema>

export const TargetMandatoryFieldsSchema = Type.Union([
  Type.Object(
    {
      fields: Type.Record(Type.String(), Fields2Schema, {
        description: 'Contains the value of mandatory fields',
        writeOnly: true,
      }),
    },
    {
      ref: 'targetMandatoryFields',
      additionalProperties: false,
      description: 'Field mapping for mandatory fields in target',
      writeOnly: true,
    },
  ),
  Type.Null(),
])

export type TargetMandatoryFields = Static<typeof TargetMandatoryFieldsSchema>

export const TargetStatusSchema = Type.Union([
  Type.Object(
    {
      statuses: Type.Record(
        Type.String(),
        Type.Array(Type.String({ writeOnly: true }), { writeOnly: true }),
        {
          description:
            'An object with the key as the ID of the target status and value with the list of the IDs of the current source statuses.',
          writeOnly: true,
        },
      ),
    },
    {
      ref: 'targetStatus',
      additionalProperties: false,
      description:
        'Status mapping for statuses in source workflow to respective target status in target workflow.',
      writeOnly: true,
    },
  ),
  Type.Null(),
])

export type TargetStatus = Static<typeof TargetStatusSchema>

export const TargetToSourcesMappingSchema = Type.Object(
  {
    inferClassificationDefaults: Type.Boolean({
      description:
        "If `true`, when issues are moved into this target group, they will adopt the target project's default classification, if they don't have a classification already. If they do have a classification, it will be kept the same even after the move. Leave `targetClassification` empty when using this.\n\nIf `false`, you must provide a `targetClassification` mapping for each classification associated with the selected issues.\n\n[Benefit from data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/)",
      writeOnly: true,
    }),
    inferFieldDefaults: Type.Boolean({
      description:
        "If `true`, values from the source issues will be retained for the mandatory fields in the field configuration of the destination project. The `targetMandatoryFields` property shouldn't be defined.\n\nIf `false`, the user is required to set values for mandatory fields present in the field configuration of the destination project. Provide input by defining the `targetMandatoryFields` property",
      writeOnly: true,
    }),
    inferStatusDefaults: Type.Boolean({
      description:
        'If `true`, the statuses of issues being moved in this target group that are not present in the target workflow will be changed to the default status of the target workflow (see below). Leave `targetStatus` empty when using this.\n\nIf `false`, you must provide a `targetStatus` for each status not present in the target workflow.\n\nThe default status in a workflow is referred to as the "initial status". Each workflow has its own unique initial status. When an issue is created, it is automatically assigned to this initial status. Read more about configuring initial statuses: [Configure the initial status | Atlassian Support.](https://support.atlassian.com/jira-cloud-administration/docs/configure-the-initial-status/)',
      writeOnly: true,
    }),
    inferSubtaskTypeDefault: Type.Boolean({
      description:
        'When an issue is moved, its subtasks (if there are any) need to be moved with it. `inferSubtaskTypeDefault` helps with moving the subtasks by picking a random subtask type in the target project.\n\nIf `true`, subtasks will automatically move to the same project as their parent.\n\nWhen they move:\n\n *  Their `issueType` will be set to the default for subtasks in the target project.\n *  Values for mandatory fields will be retained from the source issues\n *  Specifying separate mapping for implicit subtasks won’t be allowed.\n\nIf `false`, you must manually move the subtasks. They will retain the parent which they had in the current project after being moved.',
      writeOnly: true,
    }),
    issueIdsOrKeys: Type.Optional(
      Type.Array(Type.String({ writeOnly: true }), {
        description: 'List of issue IDs or keys to be moved.',
        writeOnly: true,
      }),
    ),
    targetClassification: Type.Optional(
      Type.Union([
        Type.Array(TargetClassificationSchema, {
          description:
            'List of the objects containing classifications in the source issues and their new values which need to be set during the bulk move operation.\n\nIt is mandatory to provide source classification to target classification mapping when the source classification is invalid for the target project and issue type.\n\n *  **You should only define this property when `inferClassificationDefaults` is `false`.**\n *  **In order to provide mapping for issues which don\'t have a classification, use `"-1"`.**',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    targetMandatoryFields: Type.Optional(
      Type.Union([
        Type.Array(TargetMandatoryFieldsSchema, {
          description:
            'List of objects containing mandatory fields in the target field configuration and new values that need to be set during the bulk move operation.\n\nThe new values will only be applied if the field is mandatory in the target project and at least one issue from the source has that field empty, or if the field context is different in the target project (e.g. project-scoped version fields).\n\n**You should only define this property when `inferFieldDefaults` is `false`.**',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    targetStatus: Type.Optional(
      Type.Union([
        Type.Array(TargetStatusSchema, {
          description:
            'List of the objects containing statuses in the source workflow and their new values which need to be set during the bulk move operation.\n\nThe new values will only be applied if the source status is invalid for the target project and issue type.\n\nIt is mandatory to provide source status to target status mapping when the source status is invalid for the target project and issue type.\n\n**You should only define this property when `inferStatusDefaults` is `false`.**',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    issueIdOrKeys: Type.Unknown(),
  },
  {
    ref: 'targetToSourcesMapping',
    additionalProperties: false,
    description:
      'An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.',
  },
)

export type TargetToSourcesMapping = Static<typeof TargetToSourcesMappingSchema>

export const IssueBulkMovePayloadSchema = Type.Object(
  {
    sendBulkNotification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being moved.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    targetToSourcesMapping: Type.Optional(
      Type.Record(Type.String(), TargetToSourcesMappingSchema, {
        description:
          "An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.\n\nThe key is a string that is created by concatenating the following three entities in order, separated by commas. The format is `<project ID or key>,<issueType ID>,<parent ID or key>`. It should be unique across mappings provided in the payload. If you provide multiple mappings for the same key, only one will be processed. However, the operation won't fail, so the error may be hard to track down.\n\n *  ***Destination project*** (Required): ID or key of the project to which the issues are being moved.\n *  ***Destination issueType*** (Required): ID of the issueType to which the issues are being moved.\n *  ***Destination parent ID or key*** (Optional): ID or key of the issue which will become the parent of the issues being moved. Only required when the destination issueType is a subtask.",
      }),
    ),
    targetToMultipleSourceMapping: Type.Unknown(),
  },
  {
    ref: 'IssueBulkMovePayload',
    additionalProperties: false,
    description: 'Issue Bulk Move Payload',
  },
)

export type IssueBulkMovePayload = Static<typeof IssueBulkMovePayloadSchema>

export const IssueBulkTransitionPayloadSchema = Type.Object(
  {
    bulkTransitionInputs: Type.Array(BulkTransitionSubmitInputSchema, {
      description:
        'List of objects and each object has two properties:\n\n *  Issues that will be bulk transitioned.\n *  TransitionId that corresponds to a specific transition of issues that share the same workflow.',
      writeOnly: true,
    }),
    sendBulkNotification: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being transitioned.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          writeOnly: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IssueBulkTransitionPayload',
    additionalProperties: false,
    description: 'Issue Bulk Transition Payload',
  },
)

export type IssueBulkTransitionPayload = Static<typeof IssueBulkTransitionPayloadSchema>

export const IssueBulkWatchOrUnwatchPayloadSchema = Type.Object(
  {
    selectedIssueIdsOrKeys: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk watched or unwatched. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
  },
  {
    ref: 'IssueBulkWatchOrUnwatchPayload',
    additionalProperties: false,
    description: 'Issue Bulk Watch Or Unwatch Payload',
  },
)

export type IssueBulkWatchOrUnwatchPayload = Static<typeof IssueBulkWatchOrUnwatchPayloadSchema>

export const IssueChangelogIdsSchema = Type.Object(
  {
    changelogIds: Type.Array(Type.Integer(), {
      uniqueItems: true,
      description: 'The list of changelog IDs.',
    }),
  },
  {
    ref: 'IssueChangelogIds',
    additionalProperties: false,
    description: 'A list of changelog IDs.',
  },
)

export type IssueChangelogIds = Static<typeof IssueChangelogIdsSchema>

export const IssueCommentListRequestBeanSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer(), {
      uniqueItems: true,
      description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.',
    }),
  },
  { ref: 'IssueCommentListRequestBean', additionalProperties: false },
)

export type IssueCommentListRequestBean = Static<typeof IssueCommentListRequestBeanSchema>

export const IssueTypeIssueCreateMetadataSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({ description: "The ID of the issue type's avatar.", readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID for next-gen projects.',
        readOnly: true,
      }),
    ),
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional issue type metadata details in the response.',
        readOnly: true,
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), FieldMetadataSchema, {
        description: 'List of the fields available when creating an issue for the issue type.',
        readOnly: true,
      }),
    ),
    hierarchyLevel: Type.Optional(
      Type.Integer({ description: 'Hierarchy level of the issue type.', readOnly: true }),
    ),
    iconUrl: Type.Optional(
      Type.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue type.', readOnly: true })),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(
      Type.String({ description: 'The URL of these issue type details.', readOnly: true }),
    ),
    subtask: Type.Optional(
      Type.Boolean({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueTypeIssueCreateMetadata',
    additionalProperties: false,
    description: 'Details of the issue creation metadata for an issue type.',
  },
)

export type IssueTypeIssueCreateMetadata = Static<typeof IssueTypeIssueCreateMetadataSchema>

export const ProjectIssueCreateMetadataSchema = Type.Object(
  {
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional project issue create metadata details in the response.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the project.', readOnly: true })),
    issuetypes: Type.Optional(
      Type.Array(IssueTypeIssueCreateMetadataSchema, {
        description: 'List of the issue types supported by the project.',
        readOnly: true,
      }),
    ),
    key: Type.Optional(Type.String({ description: 'The key of the project.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the project.', readOnly: true })),
    self: Type.Optional(Type.String({ description: 'The URL of the project.', readOnly: true })),
  },
  {
    ref: 'ProjectIssueCreateMetadata',
    additionalProperties: false,
    description: 'Details of the issue creation metadata for a project.',
  },
)

export type ProjectIssueCreateMetadata = Static<typeof ProjectIssueCreateMetadataSchema>

export const IssueCreateMetadataSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectIssueCreateMetadataSchema, {
        description: 'List of projects and their issue creation metadata.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueCreateMetadata',
    additionalProperties: false,
    description: 'The wrapper for the issue creation metadata for a list of projects.',
  },
)

export type IssueCreateMetadata = Static<typeof IssueCreateMetadataSchema>

export const JsonNodeSchema = Type.Object(
  {
    array: Type.Optional(Type.Boolean()),
    bigDecimal: Type.Optional(Type.Boolean()),
    bigInteger: Type.Optional(Type.Boolean()),
    bigIntegerValue: Type.Optional(Type.Integer()),
    binary: Type.Optional(Type.Boolean()),
    binaryValue: Type.Optional(Type.Array(Type.String())),
    boolean: Type.Optional(Type.Boolean()),
    booleanValue: Type.Optional(Type.Boolean()),
    containerNode: Type.Optional(Type.Boolean()),
    decimalValue: Type.Optional(Type.Number()),
    double: Type.Optional(Type.Boolean()),
    doubleValue: Type.Optional(Type.Number()),
    elements: Type.Optional(Type.Object({})),
    fieldNames: Type.Optional(Type.Object({})),
    fields: Type.Optional(Type.Object({})),
    floatingPointNumber: Type.Optional(Type.Boolean()),
    int: Type.Optional(Type.Boolean()),
    intValue: Type.Optional(Type.Integer()),
    integralNumber: Type.Optional(Type.Boolean()),
    long: Type.Optional(Type.Boolean()),
    longValue: Type.Optional(Type.Integer()),
    missingNode: Type.Optional(Type.Boolean()),
    null: Type.Optional(Type.Boolean()),
    number: Type.Optional(Type.Boolean()),
    numberType: Type.Optional(
      Type.Union([
        Type.Literal('INT'),
        Type.Literal('LONG'),
        Type.Literal('BIG_INTEGER'),
        Type.Literal('FLOAT'),
        Type.Literal('DOUBLE'),
        Type.Literal('BIG_DECIMAL'),
      ]),
    ),
    numberValue: Type.Optional(Type.Number()),
    object: Type.Optional(Type.Boolean()),
    pojo: Type.Optional(Type.Boolean()),
    textValue: Type.Optional(Type.String()),
    textual: Type.Optional(Type.Boolean()),
    valueAsBoolean: Type.Optional(Type.Boolean()),
    valueAsDouble: Type.Optional(Type.Number()),
    valueAsInt: Type.Optional(Type.Integer()),
    valueAsLong: Type.Optional(Type.Integer()),
    valueAsText: Type.Optional(Type.String()),
    valueNode: Type.Optional(Type.Boolean()),
  },
  { ref: 'JsonNode', additionalProperties: false, minProperties: 1, maxProperties: 10 },
)

export type JsonNode = Static<typeof JsonNodeSchema>

export const IssueEntityPropertiesSchema = Type.Object(
  {
    entitiesIds: Type.Optional(
      Type.Array(Type.Integer(), {
        minItems: 1,
        maxItems: 10000,
        uniqueItems: true,
        description: 'A list of entity property IDs.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), JsonNodeSchema, {
        minProperties: 1,
        maxProperties: 10,
        description: 'A list of entity property keys and values.',
      }),
    ),
  },
  {
    ref: 'IssueEntityProperties',
    additionalProperties: false,
    description:
      'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export type IssueEntityProperties = Static<typeof IssueEntityPropertiesSchema>

export const IssueEntityPropertiesForMultiUpdateSchema = Type.Object(
  {
    issueID: Type.Optional(Type.Integer({ description: 'The ID of the issue.' })),
    properties: Type.Optional(
      Type.Record(Type.String(), JsonNodeSchema, {
        minProperties: 1,
        maxProperties: 10,
        description:
          'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
      }),
    ),
  },
  {
    ref: 'IssueEntityPropertiesForMultiUpdate',
    additionalProperties: false,
    minProperties: 1,
    maxProperties: 100,
    description:
      'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export type IssueEntityPropertiesForMultiUpdate = Static<
  typeof IssueEntityPropertiesForMultiUpdateSchema
>

export const IssueEventSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the event.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the event.', readOnly: true })),
  },
  { ref: 'IssueEvent', additionalProperties: false, description: 'Details about an issue event.' },
)

export type IssueEvent = Static<typeof IssueEventSchema>

export const ProjectScopeBeanSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('notSelectable'), Type.Literal('defaultValue')]), {
        uniqueItems: true,
        description:
          "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: "The ID of the project that the option's behavior applies to." }),
    ),
  },
  { ref: 'ProjectScopeBean', additionalProperties: false },
)

export type ProjectScopeBean = Static<typeof ProjectScopeBeanSchema>

export const IssueFieldOptionScopeBeanSchema = Type.Object(
  {
    global: Type.Optional(GlobalScopeBeanSchema),
    projects: Type.Optional(
      Type.Array(Type.Integer(), { uniqueItems: true, description: 'DEPRECATED' }),
    ),
    projects2: Type.Optional(
      Type.Array(ProjectScopeBeanSchema, {
        uniqueItems: true,
        description:
          'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
      }),
    ),
  },
  { ref: 'IssueFieldOptionScopeBean', additionalProperties: false },
)

export type IssueFieldOptionScopeBean = Static<typeof IssueFieldOptionScopeBeanSchema>

export const IssueFieldOptionConfigurationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('notSelectable'), Type.Literal('defaultValue')]), {
        uniqueItems: true,
        description: 'DEPRECATED',
      }),
    ),
    scope: Type.Optional(IssueFieldOptionScopeBeanSchema),
  },
  {
    ref: 'IssueFieldOptionConfiguration',
    additionalProperties: false,
    description: 'Details of the projects the option is available in.',
  },
)

export type IssueFieldOptionConfiguration = Static<typeof IssueFieldOptionConfigurationSchema>

export const IssueFieldOptionSchema = Type.Object(
  {
    config: Type.Optional(IssueFieldOptionConfigurationSchema),
    id: Type.Integer({
      description:
        "The unique identifier for the option. This is only unique within the select field's set of options.",
    }),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
      }),
    ),
    value: Type.String({ description: "The option's name, which is displayed in Jira." }),
  },
  {
    ref: 'IssueFieldOption',
    additionalProperties: false,
    description: 'Details of the options for a select list issue field.',
  },
)

export type IssueFieldOption = Static<typeof IssueFieldOptionSchema>

export const IssueFieldOptionCreateBeanSchema = Type.Object(
  {
    config: Type.Optional(IssueFieldOptionConfigurationSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
      }),
    ),
    value: Type.String({ description: "The option's name, which is displayed in Jira." }),
  },
  { ref: 'IssueFieldOptionCreateBean' },
)

export type IssueFieldOptionCreateBean = Static<typeof IssueFieldOptionCreateBeanSchema>

export const IssueFilterForBulkPropertyDeleteSchema = Type.Object(
  {
    currentValue: Type.Optional(
      Type.Any({ description: 'The value of properties to perform the bulk operation on.' }),
    ),
    entityIds: Type.Optional(
      Type.Array(Type.Integer(), {
        uniqueItems: true,
        description: 'List of issues to perform the bulk delete operation on.',
      }),
    ),
  },
  {
    ref: 'IssueFilterForBulkPropertyDelete',
    additionalProperties: false,
    description: 'Bulk operation filter details.',
  },
)

export type IssueFilterForBulkPropertyDelete = Static<typeof IssueFilterForBulkPropertyDeleteSchema>

export const IssueLimitReportResponseBeanSchema = Type.Object(
  {
    entitiesBreachingLimit: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Array(Type.Integer())), {
        description:
          'For each field, the ids of the individual entities breaching the limit, grouped by the id or key of the issue they belong to. Fields that hold a single value, such as description and environment, map to an empty list because the issue itself identifies the breaching content',
      }),
    ),
    issuesApproachingLimit: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Integer()), {
        description: 'A list of ids of issues approaching the limit and their field count',
      }),
    ),
    issuesBreachingLimit: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Integer()), {
        description: 'A list of ids of issues breaching the limit and their field count',
      }),
    ),
    limits: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description: 'The fields and their defined limits',
      }),
    ),
  },
  { ref: 'IssueLimitReportResponseBean', additionalProperties: false },
)

export type IssueLimitReportResponseBean = Static<typeof IssueLimitReportResponseBeanSchema>

export const LinkedIssueSchema = Type.Object(
  {
    fields: Type.Optional(FieldsSchema),
    id: Type.Optional(
      Type.String({ description: "The ID of an issue. Required if `key` isn't provided." }),
    ),
    key: Type.Optional(
      Type.String({ description: "The key of an issue. Required if `id` isn't provided." }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the issue.', readOnly: true }),
    ),
  },
  {
    ref: 'LinkedIssue',
    additionalProperties: false,
    description: 'The ID or key of a linked issue.',
  },
)

export type LinkedIssue = Static<typeof LinkedIssueSchema>

export const IssueLinkTypeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
      }),
    ),
    inward: Type.Optional(
      Type.String({
        description:
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
      }),
    ),
    outward: Type.Optional(
      Type.String({
        description:
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the issue link type. Read only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueLinkType',
    additionalProperties: false,
    description:
      'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
  },
)

export type IssueLinkType = Static<typeof IssueLinkTypeSchema>

export const IssueLinkSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the issue link.', readOnly: true })),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the issue link.', readOnly: true }),
    ),
    type: IssueLinkTypeSchema,
  },
  {
    ref: 'IssueLink',
    additionalProperties: false,
    description: 'Details of a link between issues.',
  },
)

export type IssueLink = Static<typeof IssueLinkSchema>

export const IssueLinkTypesSchema = Type.Object(
  {
    issueLinkTypes: Type.Optional(
      Type.Array(IssueLinkTypeSchema, { description: 'The issue link type bean.', readOnly: true }),
    ),
  },
  {
    ref: 'IssueLinkTypes',
    additionalProperties: false,
    description: 'A list of issue link type beans.',
  },
)

export type IssueLinkTypes = Static<typeof IssueLinkTypesSchema>

export const IssueListSchema = Type.Object(
  { issueIds: Type.Array(Type.String(), { description: 'The list of issue IDs.' }) },
  { ref: 'IssueList', additionalProperties: false, description: 'A list of issue IDs.' },
)

export type IssueList = Static<typeof IssueListSchema>

export const IssueMatchesForJQLSchema = Type.Object(
  {
    errors: Type.Array(Type.String({ description: 'A list of errors.' }), {
      uniqueItems: true,
      description: 'A list of errors.',
    }),
    matchedIssues: Type.Array(Type.Integer({ description: 'A list of issue IDs.' }), {
      uniqueItems: true,
      description: 'A list of issue IDs.',
    }),
  },
  {
    ref: 'IssueMatchesForJQL',
    additionalProperties: false,
    description:
      'A list of the issues matched to a JQL query or details of errors encountered during matching.',
  },
)

export type IssueMatchesForJQL = Static<typeof IssueMatchesForJQLSchema>

export const IssueMatchesSchema = Type.Object(
  { matches: Type.Array(IssueMatchesForJQLSchema) },
  {
    ref: 'IssueMatches',
    additionalProperties: false,
    description:
      'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  },
)

export type IssueMatches = Static<typeof IssueMatchesSchema>

export const SuggestedIssueSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the issue.', readOnly: true })),
    img: Type.Optional(
      Type.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    key: Type.Optional(Type.String({ description: 'The key of the issue.', readOnly: true })),
    keyHtml: Type.Optional(
      Type.String({ description: 'The key of the issue in HTML format.', readOnly: true }),
    ),
    summary: Type.Optional(
      Type.String({
        description:
          'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
        readOnly: true,
      }),
    ),
    summaryText: Type.Optional(
      Type.String({
        description: 'The phrase containing the query string, as plain text.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SuggestedIssue',
    additionalProperties: false,
    description: 'An issue suggested for use in the issue picker auto-completion.',
  },
)

export type SuggestedIssue = Static<typeof SuggestedIssueSchema>

export const IssuePickerSuggestionsIssueTypeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(SuggestedIssueSchema, {
        description: 'A list of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'The label of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    msg: Type.Optional(
      Type.String({
        description:
          'If no issue suggestions are found, returns a message indicating no suggestions were found,',
        readOnly: true,
      }),
    ),
    sub: Type.Optional(
      Type.String({
        description:
          'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssuePickerSuggestionsIssueType',
    additionalProperties: false,
    description: 'A type of issue suggested for use in auto-completion.',
  },
)

export type IssuePickerSuggestionsIssueType = Static<typeof IssuePickerSuggestionsIssueTypeSchema>

export const IssuePickerSuggestionsSchema = Type.Object(
  {
    sections: Type.Optional(
      Type.Array(IssuePickerSuggestionsIssueTypeSchema, {
        description: 'A list of issues for an issue type suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IssuePickerSuggestions',
    additionalProperties: false,
    description: 'A list of issues suggested for use in auto-completion.',
  },
)

export type IssuePickerSuggestions = Static<typeof IssuePickerSuggestionsSchema>

export const PermissionHolderSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional permission holder details in the response.',
        readOnly: true,
      }),
    ),
    parameter: Type.Optional(
      Type.String({
        description:
          "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
      }),
    ),
    type: Type.String({ description: 'The type of permission holder.' }),
    value: Type.Optional(
      Type.String({
        description:
          'The identifier associated with the `type` value that defines the holder of the permission.',
      }),
    ),
  },
  {
    ref: 'PermissionHolder',
    additionalProperties: false,
    description:
      'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  },
)

export type PermissionHolder = Static<typeof PermissionHolderSchema>

export const IssueSecurityLevelMemberSchema = Type.Object(
  {
    holder: PermissionHolderSchema,
    id: Type.Integer({ description: 'The ID of the issue security level member.' }),
    issueSecurityLevelId: Type.Integer({ description: 'The ID of the issue security level.' }),
  },
  {
    ref: 'IssueSecurityLevelMember',
    additionalProperties: false,
    description: 'Issue security level member.',
  },
)

export type IssueSecurityLevelMember = Static<typeof IssueSecurityLevelMemberSchema>

export const IssueSecuritySchemeToProjectMappingSchema = Type.Object(
  {
    issueSecuritySchemeId: Type.Optional(Type.String({ readOnly: true })),
    projectId: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'IssueSecuritySchemeToProjectMapping',
    description: 'Details about an project using security scheme mapping.',
  },
)

export type IssueSecuritySchemeToProjectMapping = Static<
  typeof IssueSecuritySchemeToProjectMappingSchema
>

export const IssueTypeCreateBeanSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the issue type.' })),
    hierarchyLevel: Type.Optional(
      Type.Integer({
        description:
          'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
      }),
    ),
    name: Type.String({
      description: 'The unique name for the issue type. The maximum length is 60 characters.',
    }),
    type: Type.Optional(
      Type.Union([Type.Literal('subtask'), Type.Literal('standard')], {
        description:
          'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
      }),
    ),
  },
  { ref: 'IssueTypeCreateBean', additionalProperties: false },
)

export type IssueTypeCreateBean = Static<typeof IssueTypeCreateBeanSchema>

export const IssueTypeIdsSchema = Type.Object(
  {
    issueTypeIds: Type.Array(Type.String({ writeOnly: true }), {
      description: 'The list of issue type IDs.',
      writeOnly: true,
    }),
  },
  { ref: 'IssueTypeIds', additionalProperties: false, description: 'The list of issue type IDs.' },
)

export type IssueTypeIds = Static<typeof IssueTypeIdsSchema>

export const IssueTypeIdsToRemoveSchema = Type.Object(
  {
    issueTypeIds: Type.Array(Type.String(), {
      description:
        'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
    }),
  },
  {
    ref: 'IssueTypeIdsToRemove',
    additionalProperties: false,
    description: 'The list of issue type IDs to be removed from the field configuration scheme.',
  },
)

export type IssueTypeIdsToRemove = Static<typeof IssueTypeIdsToRemoveSchema>

export const IssueTypeInfoSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({ description: 'The avatar of the issue type.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the issue type.', readOnly: true })),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
  },
  { ref: 'IssueTypeInfo', additionalProperties: false, description: 'Details of an issue type.' },
)

export type IssueTypeInfo = Static<typeof IssueTypeInfoSchema>

export const IssueTypeSchemeSchema = Type.Object(
  {
    defaultIssueTypeId: Type.Optional(
      Type.String({ description: 'The ID of the default issue type of the issue type scheme.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue type scheme.' }),
    ),
    id: Type.String({ description: 'The ID of the issue type scheme.' }),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Whether the issue type scheme is the default.' }),
    ),
    name: Type.String({ description: 'The name of the issue type scheme.' }),
  },
  {
    ref: 'IssueTypeScheme',
    additionalProperties: false,
    description: 'Details of an issue type scheme.',
  },
)

export type IssueTypeScheme = Static<typeof IssueTypeSchemeSchema>

export const IssueTypeSchemeDetailsSchema = Type.Object(
  {
    defaultIssueTypeId: Type.Optional(
      Type.String({
        description:
          'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeIds: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
      writeOnly: true,
    }),
    name: Type.String({
      description:
        'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  {
    ref: 'IssueTypeSchemeDetails',
    additionalProperties: false,
    description: 'Details of an issue type scheme and its associated issue types.',
  },
)

export type IssueTypeSchemeDetails = Static<typeof IssueTypeSchemeDetailsSchema>

export const IssueTypeSchemeIDSchema = Type.Object(
  {
    issueTypeSchemeId: Type.String({
      description: 'The ID of the issue type scheme.',
      readOnly: true,
    }),
  },
  {
    ref: 'IssueTypeSchemeID',
    additionalProperties: false,
    description: 'The ID of an issue type scheme.',
  },
)

export type IssueTypeSchemeID = Static<typeof IssueTypeSchemeIDSchema>

export const IssueTypeSchemeMappingSchema = Type.Object(
  {
    issueTypeId: Type.String({ description: 'The ID of the issue type.' }),
    issueTypeSchemeId: Type.String({ description: 'The ID of the issue type scheme.' }),
  },
  {
    ref: 'IssueTypeSchemeMapping',
    additionalProperties: false,
    description: 'Issue type scheme item.',
  },
)

export type IssueTypeSchemeMapping = Static<typeof IssueTypeSchemeMappingSchema>

export const IssueTypeSchemeProjectAssociationSchema = Type.Object(
  {
    issueTypeSchemeId: Type.String({
      description: 'The ID of the issue type scheme.',
      writeOnly: true,
    }),
    projectId: Type.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    ref: 'IssueTypeSchemeProjectAssociation',
    additionalProperties: false,
    description: 'Details of the association between an issue type scheme and project.',
  },
)

export type IssueTypeSchemeProjectAssociation = Static<
  typeof IssueTypeSchemeProjectAssociationSchema
>

export const IssueTypeSchemeProjectsSchema = Type.Object(
  {
    issueTypeScheme: IssueTypeSchemeSchema,
    projectIds: Type.Array(Type.String(), {
      description: 'The IDs of the projects using the issue type scheme.',
    }),
  },
  {
    ref: 'IssueTypeSchemeProjects',
    additionalProperties: false,
    description: 'Issue type scheme with a list of the projects that use it.',
  },
)

export type IssueTypeSchemeProjects = Static<typeof IssueTypeSchemeProjectsSchema>

export const IssueTypeSchemeUpdateDetailsSchema = Type.Object(
  {
    defaultIssueTypeId: Type.Optional(
      Type.String({
        description: 'The ID of the default issue type of the issue type scheme.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueTypeSchemeUpdateDetails',
    additionalProperties: false,
    description:
      'Details of the name, description, and default issue type for an issue type scheme.',
  },
)

export type IssueTypeSchemeUpdateDetails = Static<typeof IssueTypeSchemeUpdateDetailsSchema>

export const IssueTypeScreenSchemeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the issue type screen scheme.' }),
    ),
    id: Type.String({ description: 'The ID of the issue type screen scheme.' }),
    name: Type.String({ description: 'The name of the issue type screen scheme.' }),
  },
  {
    ref: 'IssueTypeScreenScheme',
    additionalProperties: false,
    description: 'Details of an issue type screen scheme.',
  },
)

export type IssueTypeScreenScheme = Static<typeof IssueTypeScreenSchemeSchema>

export const IssueTypeScreenSchemeMappingSchema = Type.Object(
  {
    issueTypeId: Type.String({
      description:
        'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    screenSchemeId: Type.String({
      description:
        'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
      writeOnly: true,
    }),
  },
  {
    ref: 'IssueTypeScreenSchemeMapping',
    additionalProperties: false,
    description: 'The IDs of the screen schemes for the issue type IDs.',
    writeOnly: true,
  },
)

export type IssueTypeScreenSchemeMapping = Static<typeof IssueTypeScreenSchemeMappingSchema>

export const IssueTypeScreenSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeMappings: Type.Array(IssueTypeScreenSchemeMappingSchema, {
      description:
        'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    name: Type.String({
      description:
        'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  {
    ref: 'IssueTypeScreenSchemeDetails',
    additionalProperties: false,
    description: 'The details of an issue type screen scheme.',
  },
)

export type IssueTypeScreenSchemeDetails = Static<typeof IssueTypeScreenSchemeDetailsSchema>

export const IssueTypeScreenSchemeIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the issue type screen scheme.', readOnly: true }) },
  {
    ref: 'IssueTypeScreenSchemeId',
    additionalProperties: false,
    description: 'The ID of an issue type screen scheme.',
  },
)

export type IssueTypeScreenSchemeId = Static<typeof IssueTypeScreenSchemeIdSchema>

export const IssueTypeScreenSchemeItemSchema = Type.Object(
  {
    issueTypeId: Type.String({
      description:
        "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
    }),
    issueTypeScreenSchemeId: Type.String({
      description: 'The ID of the issue type screen scheme.',
    }),
    screenSchemeId: Type.String({ description: 'The ID of the screen scheme.' }),
  },
  {
    ref: 'IssueTypeScreenSchemeItem',
    additionalProperties: false,
    description: 'The screen scheme for an issue type.',
  },
)

export type IssueTypeScreenSchemeItem = Static<typeof IssueTypeScreenSchemeItemSchema>

export const IssueTypeScreenSchemeMappingDetailsSchema = Type.Object(
  {
    issueTypeMappings: Type.Array(IssueTypeScreenSchemeMappingSchema, {
      description:
        'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
      writeOnly: true,
    }),
  },
  {
    ref: 'IssueTypeScreenSchemeMappingDetails',
    additionalProperties: false,
    description: 'A list of issue type screen scheme mappings.',
  },
)

export type IssueTypeScreenSchemeMappingDetails = Static<
  typeof IssueTypeScreenSchemeMappingDetailsSchema
>

export const IssueTypeScreenSchemeProjectAssociationSchema = Type.Object(
  {
    issueTypeScreenSchemeId: Type.Optional(
      Type.String({ description: 'The ID of the issue type screen scheme.', writeOnly: true }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the project.', writeOnly: true }),
    ),
  },
  {
    ref: 'IssueTypeScreenSchemeProjectAssociation',
    additionalProperties: false,
    description: 'Associated issue type screen scheme and project.',
  },
)

export type IssueTypeScreenSchemeProjectAssociation = Static<
  typeof IssueTypeScreenSchemeProjectAssociationSchema
>

export const IssueTypeScreenSchemeUpdateDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'IssueTypeScreenSchemeUpdateDetails',
    additionalProperties: false,
    description: 'Details of an issue type screen scheme.',
  },
)

export type IssueTypeScreenSchemeUpdateDetails = Static<
  typeof IssueTypeScreenSchemeUpdateDetailsSchema
>

export const IssueTypeScreenSchemesProjectsSchema = Type.Object(
  {
    issueTypeScreenScheme: IssueTypeScreenSchemeSchema,
    projectIds: Type.Array(Type.String(), {
      description: 'The IDs of the projects using the issue type screen scheme.',
    }),
  },
  {
    ref: 'IssueTypeScreenSchemesProjects',
    additionalProperties: false,
    description: 'Issue type screen scheme with a list of the projects that use it.',
  },
)

export type IssueTypeScreenSchemesProjects = Static<typeof IssueTypeScreenSchemesProjectsSchema>

export const IssueTypeToContextMappingSchema = Type.Object(
  {
    contextId: Type.String({ description: 'The ID of the context.' }),
    isAnyIssueType: Type.Optional(
      Type.Boolean({ description: 'Whether the context is mapped to any issue type.' }),
    ),
    issueTypeId: Type.Optional(Type.String({ description: 'The ID of the issue type.' })),
  },
  {
    ref: 'IssueTypeToContextMapping',
    additionalProperties: false,
    description: 'Mapping of an issue type to a context.',
  },
)

export type IssueTypeToContextMapping = Static<typeof IssueTypeToContextMappingSchema>

export const IssueTypeUpdateBeanSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({
        description:
          'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the issue type.' })),
    name: Type.Optional(
      Type.String({
        description: 'The unique name for the issue type. The maximum length is 60 characters.',
      }),
    ),
  },
  { ref: 'IssueTypeUpdateBean', additionalProperties: false },
)

export type IssueTypeUpdateBean = Static<typeof IssueTypeUpdateBeanSchema>

export const IssueTypeWithStatusSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the issue type.', readOnly: true }),
    name: Type.String({ description: 'The name of the issue type.', readOnly: true }),
    self: Type.String({
      description: "The URL of the issue type's status details.",
      readOnly: true,
    }),
    statuses: Type.Array(StatusDetailsSchema, {
      description: 'List of status details for the issue type.',
      readOnly: true,
    }),
    subtask: Type.Boolean({
      description: 'Whether this issue type represents subtasks.',
      readOnly: true,
    }),
  },
  {
    ref: 'IssueTypeWithStatus',
    additionalProperties: false,
    description: 'Status details for an issue type.',
  },
)

export type IssueTypeWithStatus = Static<typeof IssueTypeWithStatusSchema>

export const IssueTypeWorkflowMappingSchema = Type.Object(
  {
    issueType: Type.Optional(
      Type.String({
        description:
          'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
      }),
    ),
    updateDraftIfNeeded: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
      }),
    ),
    workflow: Type.Optional(Type.String({ description: 'The name of the workflow.' })),
  },
  {
    ref: 'IssueTypeWorkflowMapping',
    additionalProperties: false,
    description: 'Details about the mapping between an issue type and a workflow.',
  },
)

export type IssueTypeWorkflowMapping = Static<typeof IssueTypeWorkflowMappingSchema>

export const IssueTypesWorkflowMappingSchema = Type.Object(
  {
    defaultMapping: Type.Optional(
      Type.Boolean({
        description: 'Whether the workflow is the default workflow for the workflow scheme.',
      }),
    ),
    issueTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of issue type IDs.' }),
    ),
    updateDraftIfNeeded: Type.Optional(
      Type.Boolean({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
      }),
    ),
    workflow: Type.Optional(
      Type.String({
        description:
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
      }),
    ),
  },
  {
    ref: 'IssueTypesWorkflowMapping',
    additionalProperties: false,
    description: 'Details about the mapping between issue types and a workflow.',
  },
)

export type IssueTypesWorkflowMapping = Static<typeof IssueTypesWorkflowMappingSchema>

export const IssueUpdateDetailsSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
      }),
    ),
    historyMetadata: Type.Optional(HistoryMetadataSchema),
    properties: Type.Optional(
      Type.Array(EntityPropertySchema, {
        description: 'Details of issue properties to be add or update.',
      }),
    ),
    transition: Type.Optional(IssueTransitionSchema),
    update: Type.Optional(
      Type.Record(Type.String(), Type.Array(FieldUpdateOperationSchema), {
        description:
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
      }),
    ),
  },
  { ref: 'IssueUpdateDetails', description: 'Details of an issue update request.' },
)

export type IssueUpdateDetails = Static<typeof IssueUpdateDetailsSchema>

export const IssuesAndJQLQueriesSchema = Type.Object(
  {
    issueIds: Type.Array(Type.Integer({ description: 'A list of up to 50 issue IDs.' }), {
      uniqueItems: true,
      description: 'A list of up to 50 issue IDs.',
    }),
    jqls: Type.Array(Type.String({ description: 'A list of up to 10 JQL queries.' }), {
      description: 'A list of up to 10 JQL queries.',
    }),
  },
  {
    ref: 'IssuesAndJQLQueries',
    additionalProperties: false,
    description: 'List of issues and JQL queries.',
  },
)

export type IssuesAndJQLQueries = Static<typeof IssuesAndJQLQueriesSchema>

export const IssuesJqlMetaDataBeanSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The number of issues that were loaded in this evaluation.',
    }),
    maxResults: Type.Integer({
      description: 'The maximum number of issues that could be loaded in this evaluation.',
    }),
    startAt: Type.Integer({ description: 'The index of the first issue.' }),
    totalCount: Type.Integer({ description: 'The total number of issues the JQL returned.' }),
    validationWarnings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
      }),
    ),
  },
  {
    ref: 'IssuesJqlMetaDataBean',
    additionalProperties: false,
    description: 'The description of the page of issues loaded by the provided JQL query.',
  },
)

export type IssuesJqlMetaDataBean = Static<typeof IssuesJqlMetaDataBeanSchema>

export const IssuesMetaBeanSchema = Type.Object(
  { jql: Type.Optional(IssuesJqlMetaDataBeanSchema) },
  {
    ref: 'IssuesMetaBean',
    additionalProperties: false,
    description: 'Meta data describing the `issues` context variable.',
  },
)

export type IssuesMetaBean = Static<typeof IssuesMetaBeanSchema>

export const IssuesUpdateBeanSchema = Type.Object(
  { issueUpdates: Type.Optional(Type.Array(IssueUpdateDetailsSchema)) },
  { ref: 'IssuesUpdateBean' },
)

export type IssuesUpdateBean = Static<typeof IssuesUpdateBeanSchema>

export const JExpEvaluateIssuesJqlMetaDataBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.String({ description: 'Next Page token for the next page of issues.' }),
  },
  {
    ref: 'JExpEvaluateIssuesJqlMetaDataBean',
    additionalProperties: false,
    description:
      'The description of the page of issues loaded by the provided JQL query.This bean will be replacing IssuesJqlMetaDataBean bean as part of new `evaluate` endpoint',
  },
)

export type JExpEvaluateIssuesJqlMetaDataBean = Static<
  typeof JExpEvaluateIssuesJqlMetaDataBeanSchema
>

export const JExpEvaluateIssuesMetaBeanSchema = Type.Object(
  { jql: Type.Optional(JExpEvaluateIssuesJqlMetaDataBeanSchema) },
  {
    ref: 'JExpEvaluateIssuesMetaBean',
    additionalProperties: false,
    description:
      'Meta data describing the `issues` context variable.This bean will be replacing IssuesMetaBean bean as part of new `evaluate` endpoint',
  },
)

export type JExpEvaluateIssuesMetaBean = Static<typeof JExpEvaluateIssuesMetaBeanSchema>

export const JiraExpressionsComplexityValueBeanSchema = Type.Object(
  {
    limit: Type.Integer({
      description:
        'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
    }),
    value: Type.Integer({ description: 'The complexity value of the current expression.' }),
  },
  { ref: 'JiraExpressionsComplexityValueBean', additionalProperties: false },
)

export type JiraExpressionsComplexityValueBean = Static<
  typeof JiraExpressionsComplexityValueBeanSchema
>

export const JiraExpressionsComplexityBeanSchema = Type.Object(
  {
    beans: JiraExpressionsComplexityValueBeanSchema,
    expensiveOperations: JiraExpressionsComplexityValueBeanSchema,
    primitiveValues: JiraExpressionsComplexityValueBeanSchema,
    steps: JiraExpressionsComplexityValueBeanSchema,
  },
  { ref: 'JiraExpressionsComplexityBean', additionalProperties: false },
)

export type JiraExpressionsComplexityBean = Static<typeof JiraExpressionsComplexityBeanSchema>

export const JExpEvaluateMetaDataBeanSchema = Type.Object(
  {
    complexity: Type.Optional(JiraExpressionsComplexityBeanSchema),
    issues: Type.Optional(JExpEvaluateIssuesMetaBeanSchema),
  },
  {
    ref: 'JExpEvaluateMetaDataBean',
    additionalProperties: false,
    description:
      'Contains information about the expression evaluation. This bean will be replacing `JiraExpressionEvaluationMetaDataBean` bean as part of new `evaluate` endpoint',
  },
)

export type JExpEvaluateMetaDataBean = Static<typeof JExpEvaluateMetaDataBeanSchema>

export const JExpEvaluateJiraExpressionResultBeanSchema = Type.Object(
  {
    meta: Type.Optional(JExpEvaluateMetaDataBeanSchema),
    value: Type.Any({
      description:
        "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
    }),
  },
  {
    ref: 'JExpEvaluateJiraExpressionResultBean',
    additionalProperties: false,
    description:
      'The result of evaluating a Jira expression.This bean will be replacing `JiraExpressionResultBean` bean as part of new evaluate endpoint',
  },
)

export type JExpEvaluateJiraExpressionResultBean = Static<
  typeof JExpEvaluateJiraExpressionResultBeanSchema
>

export const JQLCountRequestBeanSchema = Type.Object(
  {
    jql: Type.Optional(
      Type.String({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.',
      }),
    ),
  },
  { ref: 'JQLCountRequestBean', additionalProperties: false },
)

export type JQLCountRequestBean = Static<typeof JQLCountRequestBeanSchema>

export const JQLCountResultsBeanSchema = Type.Object(
  { count: Type.Optional(Type.Integer({ description: 'Number of issues matching JQL query.' })) },
  { ref: 'JQLCountResultsBean', additionalProperties: false },
)

export type JQLCountResultsBean = Static<typeof JQLCountResultsBeanSchema>

export const JQLPersonalDataMigrationRequestSchema = Type.Object(
  {
    queryStrings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of queries with user identifiers. Maximum of 100 queries.',
      }),
    ),
  },
  {
    ref: 'JQLPersonalDataMigrationRequest',
    additionalProperties: false,
    description: 'The JQL queries to be converted.',
  },
)

export type JQLPersonalDataMigrationRequest = Static<typeof JQLPersonalDataMigrationRequestSchema>

export const JQLReferenceDataSchema = Type.Object(
  {
    jqlReservedWords: Type.Optional(
      Type.Array(Type.String(), { description: 'List of JQL query reserved words.' }),
    ),
    visibleFieldNames: Type.Optional(
      Type.Array(FieldReferenceDataSchema, {
        description: 'List of fields usable in JQL queries.',
      }),
    ),
    visibleFunctionNames: Type.Optional(
      Type.Array(FunctionReferenceDataSchema, {
        description: 'List of functions usable in JQL queries.',
      }),
    ),
  },
  {
    ref: 'JQLReferenceData',
    additionalProperties: false,
    description: 'Lists of JQL reference data.',
  },
)

export type JQLReferenceData = Static<typeof JQLReferenceDataSchema>

export const JexpEvaluateCtxJqlIssuesSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of issues to return from the JQL query. max results value considered may be lower than the number specific here.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'The JQL query, required to be bounded. Additionally, `orderBy` clause can contain a maximum of 7 fields',
      }),
    ),
  },
  {
    ref: 'JexpEvaluateCtxJqlIssues',
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `nextPageToken` and `maxResults` properties. This bean will be replacing JexpJqlIssues bean as part of new `evaluate` endpoint',
  },
)

export type JexpEvaluateCtxJqlIssues = Static<typeof JexpEvaluateCtxJqlIssuesSchema>

export const JexpEvaluateCtxIssuesSchema = Type.Object(
  { jql: Type.Optional(JexpEvaluateCtxJqlIssuesSchema) },
  {
    ref: 'JexpEvaluateCtxIssues',
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. This bean will be replacing `JexpIssues` bean as part of new `evaluate` endpoint',
  },
)

export type JexpEvaluateCtxIssues = Static<typeof JexpEvaluateCtxIssuesSchema>

export const JexpJqlIssuesSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
      }),
    ),
    query: Type.Optional(Type.String({ description: 'The JQL query.' })),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first issue to return from the JQL query.' }),
    ),
    validation: Type.Optional(
      Type.Union([Type.Literal('strict'), Type.Literal('warn'), Type.Literal('none')], {
        description: 'Determines how to validate the JQL query and treat the validation results.',
        default: 'strict',
      }),
    ),
  },
  {
    ref: 'JexpJqlIssues',
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
  },
)

export type JexpJqlIssues = Static<typeof JexpJqlIssuesSchema>

export const JexpIssuesSchema = Type.Object(
  { jql: Type.Optional(JexpJqlIssuesSchema) },
  {
    ref: 'JexpIssues',
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
  },
)

export type JexpIssues = Static<typeof JexpIssuesSchema>

export const JiraExpressionComplexitySchema = Type.Object(
  {
    expensiveOperations: Type.String({
      description:
        'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
    }),
    variables: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Variables used in the formula, mapped to the parts of the expression they refer to.',
        }),
        {
          description:
            'Variables used in the formula, mapped to the parts of the expression they refer to.',
        },
      ),
    ),
  },
  {
    ref: 'JiraExpressionComplexity',
    additionalProperties: false,
    description: 'Details about the complexity of the analysed Jira expression.',
  },
)

export type JiraExpressionComplexity = Static<typeof JiraExpressionComplexitySchema>

export const JiraExpressionValidationErrorSchema = Type.Object(
  {
    column: Type.Optional(
      Type.Integer({ description: 'The text column in which the error occurred.' }),
    ),
    expression: Type.Optional(
      Type.String({ description: 'The part of the expression in which the error occurred.' }),
    ),
    line: Type.Optional(
      Type.Integer({ description: 'The text line in which the error occurred.' }),
    ),
    message: Type.String({
      description: 'Details about the error.',
      examples: [
        '!, -, typeof, (, IDENTIFIER, null, true, false, NUMBER, STRING, TEMPLATE_LITERAL, new, [ or { expected, > encountered.',
      ],
    }),
    type: Type.Union([Type.Literal('syntax'), Type.Literal('type'), Type.Literal('other')], {
      description: 'The error type.',
    }),
  },
  {
    ref: 'JiraExpressionValidationError',
    additionalProperties: false,
    description:
      'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
  },
)

export type JiraExpressionValidationError = Static<typeof JiraExpressionValidationErrorSchema>

export const JiraExpressionAnalysisSchema = Type.Object(
  {
    complexity: Type.Optional(JiraExpressionComplexitySchema),
    errors: Type.Optional(
      Type.Array(JiraExpressionValidationErrorSchema, {
        description: 'A list of validation errors. Not included if the expression is valid.',
      }),
    ),
    expression: Type.String({ description: 'The analysed expression.' }),
    type: Type.Optional(
      Type.String({ description: 'EXPERIMENTAL. The inferred type of the expression.' }),
    ),
    valid: Type.Boolean({
      description:
        'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
    }),
  },
  {
    ref: 'JiraExpressionAnalysis',
    additionalProperties: false,
    description: 'Details about the analysed Jira expression.',
  },
)

export type JiraExpressionAnalysis = Static<typeof JiraExpressionAnalysisSchema>

export const JiraExpressionEvalContextBeanSchema = Type.Object(
  {
    board: Type.Optional(
      Type.Integer({
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      }),
    ),
    custom: Type.Optional(
      Type.Array(CustomContextVariableSchema, {
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      }),
    ),
    customerRequest: Type.Optional(
      Type.Integer({
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      }),
    ),
    issue: Type.Optional(IdOrKeyBeanSchema),
    issues: Type.Optional(JexpIssuesSchema),
    project: Type.Optional(IdOrKeyBeanSchema),
    serviceDesk: Type.Optional(
      Type.Integer({
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      }),
    ),
    sprint: Type.Optional(
      Type.Integer({
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      }),
    ),
  },
  { ref: 'JiraExpressionEvalContextBean', additionalProperties: false },
)

export type JiraExpressionEvalContextBean = Static<typeof JiraExpressionEvalContextBeanSchema>

export const JiraExpressionEvalRequestBeanSchema = Type.Object(
  {
    context: Type.Optional(JiraExpressionEvalContextBeanSchema),
    expression: Type.String({
      description: 'The Jira expression to evaluate.',
      examples: [
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      ],
    }),
  },
  { ref: 'JiraExpressionEvalRequestBean', additionalProperties: false },
)

export type JiraExpressionEvalRequestBean = Static<typeof JiraExpressionEvalRequestBeanSchema>

export const JiraExpressionEvaluateContextBeanSchema = Type.Object(
  {
    board: Type.Optional(
      Type.Integer({
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      }),
    ),
    custom: Type.Optional(
      Type.Array(CustomContextVariableSchema, {
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      }),
    ),
    customerRequest: Type.Optional(
      Type.Integer({
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      }),
    ),
    issue: Type.Optional(IdOrKeyBeanSchema),
    issues: Type.Optional(JexpEvaluateCtxIssuesSchema),
    project: Type.Optional(IdOrKeyBeanSchema),
    serviceDesk: Type.Optional(
      Type.Integer({
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      }),
    ),
    sprint: Type.Optional(
      Type.Integer({
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      }),
    ),
  },
  { ref: 'JiraExpressionEvaluateContextBean', additionalProperties: false },
)

export type JiraExpressionEvaluateContextBean = Static<
  typeof JiraExpressionEvaluateContextBeanSchema
>

export const JiraExpressionEvaluateRequestBeanSchema = Type.Object(
  {
    context: Type.Optional(JiraExpressionEvaluateContextBeanSchema),
    expression: Type.String({
      description: 'The Jira expression to evaluate.',
      examples: [
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      ],
    }),
  },
  {
    ref: 'JiraExpressionEvaluateRequestBean',
    additionalProperties: false,
    description:
      'The request to evaluate a Jira expression. This bean will be replacing `JiraExpressionEvaluateRequest` as part of new `evaluate` endpoint',
  },
)

export type JiraExpressionEvaluateRequestBean = Static<
  typeof JiraExpressionEvaluateRequestBeanSchema
>

export const JiraExpressionEvaluationMetaDataBeanSchema = Type.Object(
  {
    complexity: Type.Optional(JiraExpressionsComplexityBeanSchema),
    issues: Type.Optional(IssuesMetaBeanSchema),
  },
  { ref: 'JiraExpressionEvaluationMetaDataBean', additionalProperties: false },
)

export type JiraExpressionEvaluationMetaDataBean = Static<
  typeof JiraExpressionEvaluationMetaDataBeanSchema
>

export const JiraExpressionForAnalysisSchema = Type.Object(
  {
    contextVariables: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        }),
        {
          description:
            'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        },
      ),
    ),
    expressions: Type.Array(
      Type.String({
        description: 'The list of Jira expressions to analyse.',
        examples: ["issues.map(issue => issue.properties['property_key'])"],
      }),
      {
        description: 'The list of Jira expressions to analyse.',
        examples: ["issues.map(issue => issue.properties['property_key'])"],
      },
    ),
  },
  {
    ref: 'JiraExpressionForAnalysis',
    additionalProperties: false,
    description: 'Details of Jira expressions for analysis.',
  },
)

export type JiraExpressionForAnalysis = Static<typeof JiraExpressionForAnalysisSchema>

export const JiraExpressionResultSchema = Type.Object(
  {
    meta: Type.Optional(JiraExpressionEvaluationMetaDataBeanSchema),
    value: Type.Any({
      description:
        "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
    }),
  },
  {
    ref: 'JiraExpressionResult',
    additionalProperties: false,
    description: 'The result of evaluating a Jira expression.',
  },
)

export type JiraExpressionResult = Static<typeof JiraExpressionResultSchema>

export const JiraExpressionsAnalysisSchema = Type.Object(
  {
    results: Type.Array(JiraExpressionAnalysisSchema, {
      description: 'The results of Jira expressions analysis.',
    }),
  },
  {
    ref: 'JiraExpressionsAnalysis',
    additionalProperties: false,
    description: 'Details about the analysed Jira expression.',
  },
)

export type JiraExpressionsAnalysis = Static<typeof JiraExpressionsAnalysisSchema>

export const ProjectIdSchema = Type.Union([
  Type.Object(
    { id: Type.String({ description: 'The ID of the project.' }) },
    { ref: 'ProjectId', additionalProperties: false, description: 'Project ID details.' },
  ),
  Type.Null(),
])

export type ProjectId = Static<typeof ProjectIdSchema>

export const StatusScopeSchema = Type.Object(
  {
    project: Type.Optional(ProjectIdSchema),
    type: Type.Union([Type.Literal('PROJECT'), Type.Literal('GLOBAL')], {
      description:
        'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
    }),
  },
  { ref: 'StatusScope', additionalProperties: false, description: 'The scope of the status.' },
)

export type StatusScope = Static<typeof StatusScopeSchema>

export const JiraStatusSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the status.' })),
    name: Type.Optional(Type.String({ description: 'The name of the status.' })),
    scope: Type.Optional(StatusScopeSchema),
    statusCategory: Type.Optional(
      Type.Union([Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
        description: 'The category of the status.',
      }),
    ),
  },
  { ref: 'JiraStatus', additionalProperties: false, description: 'Details of a status.' },
)

export type JiraStatus = Static<typeof JiraStatusSchema>

export const WorkflowLayoutSchema = Type.Union([
  Type.Object(
    {
      x: Type.Optional(Type.Number({ description: 'The x axis location.' })),
      y: Type.Optional(Type.Number({ description: 'The y axis location.' })),
    },
    {
      ref: 'WorkflowLayout',
      additionalProperties: false,
      description: 'The starting point for the statuses in the workflow.',
    },
  ),
  Type.Null(),
])

export type WorkflowLayout = Static<typeof WorkflowLayoutSchema>

export const WorkflowScopeSchema = Type.Object(
  {
    project: Type.Optional(ProjectIdSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('PROJECT'), Type.Literal('GLOBAL')], {
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      }),
    ),
  },
  { ref: 'WorkflowScope', additionalProperties: false, description: 'The scope of the workflow.' },
)

export type WorkflowScope = Static<typeof WorkflowScopeSchema>

export const WorkflowStatusLayoutSchema = Type.Union([
  Type.Object(
    {
      x: Type.Optional(
        Type.Union([Type.Number({ description: 'The x axis location.' }), Type.Null()]),
      ),
      y: Type.Optional(
        Type.Union([Type.Number({ description: 'The y axis location.' }), Type.Null()]),
      ),
    },
    {
      ref: 'WorkflowStatusLayout',
      additionalProperties: false,
      description: 'The x and y location of the status in the workflow.',
    },
  ),
  Type.Null(),
])

export type WorkflowStatusLayout = Static<typeof WorkflowStatusLayoutSchema>

export const WorkflowReferenceStatusSchema = Type.Object(
  {
    approvalConfiguration: Type.Optional(ApprovalConfigurationSchema),
    deprecated: Type.Optional(
      Type.Boolean({ description: 'Indicates if the status is deprecated.' }),
    ),
    layout: Type.Optional(WorkflowStatusLayoutSchema),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'The properties associated with the status.' }),
        { description: 'The properties associated with the status.' },
      ),
    ),
    statusReference: Type.Optional(Type.String({ description: 'The reference of the status.' })),
  },
  {
    ref: 'WorkflowReferenceStatus',
    additionalProperties: false,
    description: 'The statuses referenced in the workflow.',
  },
)

export type WorkflowReferenceStatus = Static<typeof WorkflowReferenceStatusSchema>

export const WorkflowTransitionLinksSchema = Type.Union([
  Type.Object(
    {
      fromPort: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'The port that the transition starts from.' }),
          Type.Null(),
        ]),
      ),
      fromStatusReference: Type.Optional(
        Type.Union([
          Type.String({ description: 'The status that the transition starts from.' }),
          Type.Null(),
        ]),
      ),
      toPort: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'The port that the transition goes to.' }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'WorkflowTransitionLinks',
      additionalProperties: false,
      description:
        'The statuses the transition can start from, and the mapping of ports between the statuses.',
    },
  ),
  Type.Null(),
])

export type WorkflowTransitionLinks = Static<typeof WorkflowTransitionLinksSchema>

export const WorkflowTriggerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the trigger.' })),
    parameters: Type.Record(
      Type.String(),
      Type.String({ description: 'The parameters of the trigger.' }),
      { description: 'The parameters of the trigger.' },
    ),
    ruleKey: Type.String({ description: 'The rule key of the trigger.' }),
  },
  {
    ref: 'WorkflowTrigger',
    additionalProperties: false,
    description: 'The trigger configuration associated with a workflow.',
  },
)

export type WorkflowTrigger = Static<typeof WorkflowTriggerSchema>

export const WorkflowTransitionsSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(WorkflowRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: Type.Optional(ConditionGroupConfigurationSchema),
    customIssueEventId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The custom event ID of the transition.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the transition.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the transition.' })),
    links: Type.Optional(
      Type.Array(WorkflowTransitionLinksSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the transition.' })),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'The properties of the transition.' }),
        { description: 'The properties of the transition.' },
      ),
    ),
    toStatusReference: Type.Optional(
      Type.String({ description: 'The status the transition goes to.' }),
    ),
    transitionScreen: Type.Optional(WorkflowRuleConfigurationSchema),
    triggers: Type.Optional(
      Type.Array(WorkflowTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('INITIAL'), Type.Literal('GLOBAL'), Type.Literal('DIRECTED')], {
        description: 'The transition type.',
      }),
    ),
    validators: Type.Optional(
      Type.Array(WorkflowRuleConfigurationSchema, {
        description: 'The validators of the transition.',
      }),
    ),
  },
  {
    ref: 'WorkflowTransitions',
    additionalProperties: false,
    description: 'The transitions of the workflow.',
  },
)

export type WorkflowTransitions = Static<typeof WorkflowTransitionsSchema>

export const JiraWorkflowSchema = Type.Object(
  {
    created: Type.Optional(
      Type.Union([Type.String({ description: 'The creation date of the workflow.' }), Type.Null()]),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the workflow.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the workflow.' })),
    isEditable: Type.Optional(
      Type.Boolean({ description: 'Indicates if the workflow can be edited.' }),
    ),
    loopedTransitionContainerLayout: Type.Optional(WorkflowLayoutSchema),
    name: Type.Optional(Type.String({ description: 'The name of the workflow.' })),
    scope: Type.Optional(WorkflowScopeSchema),
    startPointLayout: Type.Optional(WorkflowLayoutSchema),
    statuses: Type.Optional(
      Type.Array(WorkflowReferenceStatusSchema, {
        uniqueItems: true,
        description: 'The statuses referenced in this workflow.',
      }),
    ),
    taskId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If there is a current [asynchronous task](#async-operations) operation for this workflow.',
        }),
        Type.Null(),
      ]),
    ),
    transitions: Type.Optional(
      Type.Array(WorkflowTransitionsSchema, {
        uniqueItems: true,
        description: 'The transitions of the workflow.',
      }),
    ),
    updated: Type.Optional(
      Type.Union([
        Type.String({ description: 'The last edited date of the workflow.' }),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(DocumentVersionSchema),
  },
  { ref: 'JiraWorkflow', additionalProperties: false, description: 'Details of a workflow.' },
)

export type JiraWorkflow = Static<typeof JiraWorkflowSchema>

export const WorkflowProjectIdScopeSchema = Type.Union([
  Type.Object(
    { id: Type.Optional(Type.String({ description: 'The ID of the project.' })) },
    {
      ref: 'WorkflowProjectIdScope',
      additionalProperties: false,
      description: 'Project ID details.',
    },
  ),
  Type.Null(),
])

export type WorkflowProjectIdScope = Static<typeof WorkflowProjectIdScopeSchema>

export const WorkflowPreviewScopeSchema = Type.Object(
  {
    project: Type.Optional(WorkflowProjectIdScopeSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('PROJECT'), Type.Literal('GLOBAL')], {
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      }),
    ),
  },
  {
    ref: 'WorkflowPreviewScope',
    additionalProperties: false,
    description: 'The scope of the workflow.',
  },
)

export type WorkflowPreviewScope = Static<typeof WorkflowPreviewScopeSchema>

export const JiraWorkflowPreviewStatusSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the status.' })),
    name: Type.Optional(Type.String({ description: 'The name of the status.' })),
    rawName: Type.Optional(Type.String({ description: 'The raw name of the status.' })),
    scope: Type.Optional(WorkflowPreviewScopeSchema),
    statusCategory: Type.Optional(
      Type.Union([Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
        description: 'The category of the status.',
      }),
    ),
    statusReference: Type.Optional(
      Type.String({
        description:
          'The reference of the status. Unique within this response but not guaranteed to be stable across requests.',
      }),
    ),
  },
  {
    ref: 'JiraWorkflowPreviewStatus',
    additionalProperties: false,
    description: 'Details of a status.',
  },
)

export type JiraWorkflowPreviewStatus = Static<typeof JiraWorkflowPreviewStatusSchema>

export const JiraWorkflowStatusSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the status.' })),
    name: Type.Optional(Type.String({ description: 'The name of the status.' })),
    scope: Type.Optional(WorkflowScopeSchema),
    statusCategory: Type.Optional(
      Type.Union([Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
        description: 'The category of the status.',
      }),
    ),
    statusReference: Type.Optional(Type.String({ description: 'The reference of the status.' })),
  },
  { ref: 'JiraWorkflowStatus', additionalProperties: false, description: 'Details of a status.' },
)

export type JiraWorkflowStatus = Static<typeof JiraWorkflowStatusSchema>

export const JqlFunctionPrecomputationBeanSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'The list of arguments function was invoked with.',
        readOnly: true,
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the precomputation creation.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(
      Type.String({
        description: 'The error message to be displayed to the user.',
        readOnly: true,
      }),
    ),
    field: Type.Optional(
      Type.String({ description: 'The field the function was executed against.', readOnly: true }),
    ),
    functionKey: Type.Optional(Type.String({ description: 'The function key.', readOnly: true })),
    functionName: Type.Optional(
      Type.String({ description: 'The name of the function.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id of the precomputation.', readOnly: true }),
    ),
    operator: Type.Optional(
      Type.String({
        description: 'The operator in context of which function was executed.',
        readOnly: true,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the precomputation last update.',
        readOnly: true,
      }),
    ),
    used: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the precomputation last usage.',
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The JQL fragment stored as the precomputation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationBean',
    additionalProperties: false,
    description: 'Jql function precomputation.',
  },
)

export type JqlFunctionPrecomputationBean = Static<typeof JqlFunctionPrecomputationBeanSchema>

export const JqlFunctionPrecomputationGetByIdRequestSchema = Type.Object(
  {
    precomputationIDs: Type.Optional(
      Type.Array(Type.String({ writeOnly: true }), { writeOnly: true }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationGetByIdRequest',
    additionalProperties: false,
    description: 'Request to fetch precomputations by ID.',
    writeOnly: true,
  },
)

export type JqlFunctionPrecomputationGetByIdRequest = Static<
  typeof JqlFunctionPrecomputationGetByIdRequestSchema
>

export const JqlFunctionPrecomputationGetByIdResponseSchema = Type.Object(
  {
    notFoundPrecomputationIDs: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'List of precomputations that were not found.',
        readOnly: true,
      }),
    ),
    precomputations: Type.Optional(
      Type.Array(JqlFunctionPrecomputationBeanSchema, {
        description: 'The list of precomputations.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationGetByIdResponse',
    additionalProperties: false,
    description: 'Get precomputations by ID response.',
  },
)

export type JqlFunctionPrecomputationGetByIdResponse = Static<
  typeof JqlFunctionPrecomputationGetByIdResponseSchema
>

export const JqlFunctionPrecomputationUpdateBeanSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'The error message to be displayed to the user if the given function clause is no longer valid during recalculation of the precomputation.',
        writeOnly: true,
      }),
    ),
    id: Type.String({ description: 'The id of the precomputation to update.', writeOnly: true }),
    value: Type.Optional(
      Type.String({ description: 'The new value of the precomputation.', writeOnly: true }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationUpdateBean',
    additionalProperties: false,
    description: 'Precomputation id and its new value.',
    writeOnly: true,
  },
)

export type JqlFunctionPrecomputationUpdateBean = Static<
  typeof JqlFunctionPrecomputationUpdateBeanSchema
>

export const JqlFunctionPrecomputationUpdateErrorResponseSchema = Type.Object(
  {
    errorMessages: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'The list of error messages produced by this operation.',
        readOnly: true,
      }),
    ),
    notFoundPrecomputationIDs: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        uniqueItems: true,
        description: 'List of precomputations that were not found.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationUpdateErrorResponse',
    additionalProperties: false,
    description: 'Error response returned updating JQL Function precomputations fails.',
  },
)

export type JqlFunctionPrecomputationUpdateErrorResponse = Static<
  typeof JqlFunctionPrecomputationUpdateErrorResponseSchema
>

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = Type.Object(
  { values: Type.Optional(Type.Array(JqlFunctionPrecomputationUpdateBeanSchema)) },
  {
    ref: 'JqlFunctionPrecomputationUpdateRequestBean',
    additionalProperties: false,
    description: 'List of pairs (id and value) for precomputation updates.',
    writeOnly: true,
  },
)

export type JqlFunctionPrecomputationUpdateRequestBean = Static<
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema
>

export const JqlFunctionPrecomputationUpdateResponseSchema = Type.Object(
  {
    notFoundPrecomputationIDs: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        uniqueItems: true,
        description:
          'List of precomputations that were not found and skipped. Only returned if the request passed skipNotFoundPrecomputations=true.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'JqlFunctionPrecomputationUpdateResponse',
    additionalProperties: false,
    description: 'Result of updating JQL Function precomputations.',
  },
)

export type JqlFunctionPrecomputationUpdateResponse = Static<
  typeof JqlFunctionPrecomputationUpdateResponseSchema
>

export const JqlQueriesToParseSchema = Type.Object(
  {
    queries: Type.Array(Type.String({ minLength: 1 }), {
      description: 'A list of queries to parse.',
    }),
  },
  {
    ref: 'JqlQueriesToParse',
    additionalProperties: false,
    description: 'A list of JQL queries to parse.',
    writeOnly: true,
  },
)

export type JqlQueriesToParse = Static<typeof JqlQueriesToParseSchema>

export const JqlQueryToSanitizeSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        }),
        Type.Null(),
      ]),
    ),
    query: Type.String({ description: 'The query to sanitize.' }),
  },
  {
    ref: 'JqlQueryToSanitize',
    additionalProperties: false,
    description:
      'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
    writeOnly: true,
  },
)

export type JqlQueryToSanitize = Static<typeof JqlQueryToSanitizeSchema>

export const JqlQueriesToSanitizeSchema = Type.Object(
  {
    queries: Type.Array(JqlQueryToSanitizeSchema, {
      description:
        'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
    }),
  },
  {
    ref: 'JqlQueriesToSanitize',
    additionalProperties: false,
    description: 'The list of JQL queries to sanitize for the given account IDs.',
    writeOnly: true,
  },
)

export type JqlQueriesToSanitize = Static<typeof JqlQueriesToSanitizeSchema>

export const JqlQueryOrderByClauseElementSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description: 'The direction in which to order the results.',
      }),
    ),
    field: JqlQueryFieldSchema,
  },
  {
    ref: 'JqlQueryOrderByClauseElement',
    additionalProperties: false,
    description: 'An element of the order-by JQL clause.',
  },
)

export type JqlQueryOrderByClauseElement = Static<typeof JqlQueryOrderByClauseElementSchema>

export const JqlQueryOrderByClauseSchema = Type.Object(
  {
    fields: Type.Array(JqlQueryOrderByClauseElementSchema, {
      description: 'The list of order-by clause fields and their ordering directives.',
    }),
  },
  {
    ref: 'JqlQueryOrderByClause',
    additionalProperties: false,
    description: 'Details of the order-by JQL clause.',
  },
)

export type JqlQueryOrderByClause = Static<typeof JqlQueryOrderByClauseSchema>

export const JqlQuerySchema = Type.Object(
  {
    orderBy: Type.Optional(JqlQueryOrderByClauseSchema),
    where: Type.Optional(JqlQueryClauseSchema),
  },
  { ref: 'JqlQuery', additionalProperties: false, description: 'A parsed JQL query.' },
)

export type JqlQuery = Static<typeof JqlQuerySchema>

export const LegacyJackson1ListAttachmentSchema = Type.Array(AttachmentSchema, {
  ref: 'LegacyJackson1ListAttachment',
})

export type LegacyJackson1ListAttachment = Static<typeof LegacyJackson1ListAttachmentSchema>

export const LegacyJackson1ListColumnItemSchema = Type.Array(ColumnItemSchema, {
  ref: 'LegacyJackson1ListColumnItem',
})

export type LegacyJackson1ListColumnItem = Static<typeof LegacyJackson1ListColumnItemSchema>

export const LegacyJackson1ListIssueEventSchema = Type.Array(IssueEventSchema, {
  ref: 'LegacyJackson1ListIssueEvent',
})

export type LegacyJackson1ListIssueEvent = Static<typeof LegacyJackson1ListIssueEventSchema>

export const LegacyJackson1ListIssueTypeWithStatusSchema = Type.Array(IssueTypeWithStatusSchema, {
  ref: 'LegacyJackson1ListIssueTypeWithStatus',
})

export type LegacyJackson1ListIssueTypeWithStatus = Static<
  typeof LegacyJackson1ListIssueTypeWithStatusSchema
>

export const LegacyJackson1ListProjectSchema = Type.Array(ProjectSchema, {
  ref: 'LegacyJackson1ListProject',
})

export type LegacyJackson1ListProject = Static<typeof LegacyJackson1ListProjectSchema>

export const LegacyJackson1ListProjectComponentSchema = Type.Array(ProjectComponentSchema, {
  ref: 'LegacyJackson1ListProjectComponent',
})

export type LegacyJackson1ListProjectComponent = Static<
  typeof LegacyJackson1ListProjectComponentSchema
>

export const ProjectRoleDetailsSchema = Type.Object(
  {
    admin: Type.Optional(
      Type.Boolean({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    default: Type.Optional(
      Type.Boolean({
        description: 'Whether this role is the default role for the project.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the project role.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the project role.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the project role.' })),
    roleConfigurable: Type.Optional(
      Type.Boolean({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL the project role details.',
        readOnly: true,
      }),
    ),
    translatedName: Type.Optional(
      Type.String({ description: 'The translated name of the project role.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('DEFAULT'), Type.Literal('GUEST_ROLE'), Type.Literal('AI_AGENT_ROLE')],
        {
          description: 'The type of the project role. This is "DEFAULT" or "GUEST\\_ROLE".',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'ProjectRoleDetails',
    additionalProperties: false,
    description: 'Details about a project role.',
  },
)

export type ProjectRoleDetails = Static<typeof ProjectRoleDetailsSchema>

export const LegacyJackson1ListProjectRoleDetailsSchema = Type.Array(ProjectRoleDetailsSchema, {
  ref: 'LegacyJackson1ListProjectRoleDetails',
})

export type LegacyJackson1ListProjectRoleDetails = Static<
  typeof LegacyJackson1ListProjectRoleDetailsSchema
>

export const ProjectTypeSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'The color of the project type.', readOnly: true }),
    ),
    descriptionI18nKey: Type.Optional(
      Type.String({ description: "The key of the project type's description.", readOnly: true }),
    ),
    formattedKey: Type.Optional(
      Type.String({ description: 'The formatted key of the project type.', readOnly: true }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'The icon of the project type.', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({ description: 'The key of the project type.', readOnly: true }),
    ),
  },
  { ref: 'ProjectType', additionalProperties: false, description: 'Details about a project type.' },
)

export type ProjectType = Static<typeof ProjectTypeSchema>

export const LegacyJackson1ListProjectTypeSchema = Type.Array(ProjectTypeSchema, {
  ref: 'LegacyJackson1ListProjectType',
})

export type LegacyJackson1ListProjectType = Static<typeof LegacyJackson1ListProjectTypeSchema>

export const UserMigrationBeanSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'UserMigrationBean', additionalProperties: false },
)

export type UserMigrationBean = Static<typeof UserMigrationBeanSchema>

export const LegacyJackson1ListUserMigrationBeanSchema = Type.Array(UserMigrationBeanSchema, {
  ref: 'LegacyJackson1ListUserMigrationBean',
})

export type LegacyJackson1ListUserMigrationBean = Static<
  typeof LegacyJackson1ListUserMigrationBeanSchema
>

export const LegacyJackson1ListVersionSchema = Type.Array(VersionSchema, {
  ref: 'LegacyJackson1ListVersion',
})

export type LegacyJackson1ListVersion = Static<typeof LegacyJackson1ListVersionSchema>

export const WorklogSchema = Type.Object(
  {
    author: Type.Optional(UserDetailsSchema),
    comment: Type.Optional(
      Type.Any({
        description:
          'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The datetime on which the worklog was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the worklog record.', readOnly: true }),
    ),
    issueId: Type.Optional(
      Type.String({ description: 'The ID of the issue this worklog is for.', readOnly: true }),
    ),
    properties: Type.Optional(
      Type.Array(EntityPropertySchema, {
        description:
          'Details of properties for the worklog. Optional when creating or updating a worklog.',
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the worklog item.', readOnly: true }),
    ),
    started: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
      }),
    ),
    timeSpent: Type.Optional(
      Type.String({
        description:
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
      }),
    ),
    timeSpentSeconds: Type.Optional(
      Type.Integer({
        description:
          "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
      }),
    ),
    updateAuthor: Type.Optional(UserDetailsSchema),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The datetime on which the worklog was last updated.',
        readOnly: true,
      }),
    ),
    visibility: Type.Optional(VisibilitySchema),
  },
  { ref: 'Worklog', description: 'Details of a worklog.' },
)

export type Worklog = Static<typeof WorklogSchema>

export const LegacyJackson1ListWorklogSchema = Type.Array(WorklogSchema, {
  ref: 'LegacyJackson1ListWorklog',
})

export type LegacyJackson1ListWorklog = Static<typeof LegacyJackson1ListWorklogSchema>

export const LicensedApplicationSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the application.', readOnly: true }),
    plan: Type.Union([Type.Literal('UNLICENSED'), Type.Literal('FREE'), Type.Literal('PAID')], {
      description: 'The licensing plan.',
      readOnly: true,
    }),
  },
  {
    ref: 'LicensedApplication',
    additionalProperties: false,
    description: 'Details about a licensed Jira application.',
  },
)

export type LicensedApplication = Static<typeof LicensedApplicationSchema>

export const LicenseSchema = Type.Object(
  {
    applications: Type.Array(LicensedApplicationSchema, {
      description: 'The applications under this license.',
      readOnly: true,
    }),
  },
  {
    ref: 'License',
    additionalProperties: false,
    description: 'Details about a license for the Jira instance.',
  },
)

export type License = Static<typeof LicenseSchema>

export const LicenseMetricSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of a specific license metric.' })),
    value: Type.Optional(
      Type.String({
        description:
          'The calculated value of a licence metric linked to the key. An example licence metric is the approximate number of user accounts.',
      }),
    ),
  },
  {
    ref: 'LicenseMetric',
    additionalProperties: false,
    description: 'A metric that provides insight into the active licence details',
  },
)

export type LicenseMetric = Static<typeof LicenseMetricSchema>

export const LimitExceededResponseBeanSchema = Type.Object(
  {
    current_count: Type.Optional(Type.Integer()),
    entity_type: Type.Optional(Type.String()),
    error_code: Type.Optional(Type.String()),
    limit_type: Type.Optional(Type.String()),
    max_allowed_limit: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    scope_id: Type.Optional(Type.String()),
  },
  { ref: 'LimitExceededResponseBean', additionalProperties: false },
)

export type LimitExceededResponseBean = Static<typeof LimitExceededResponseBeanSchema>

export const LinkIssueRequestJsonBeanSchema = Type.Object(
  {
    comment: Type.Optional(CommentSchema),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    type: IssueLinkTypeSchema,
  },
  { ref: 'LinkIssueRequestJsonBean', additionalProperties: false },
)

export type LinkIssueRequestJsonBean = Static<typeof LinkIssueRequestJsonBeanSchema>

export const LocaleSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({
        description:
          'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
      }),
    ),
  },
  { ref: 'Locale', additionalProperties: false, description: 'Details of a locale.' },
)

export type Locale = Static<typeof LocaleSchema>

export const WorkflowAssociationStatusMappingSchema = Type.Object(
  { newStatusId: Type.Optional(Type.String()), oldStatusId: Type.Optional(Type.String()) },
  { ref: 'WorkflowAssociationStatusMapping', additionalProperties: false },
)

export type WorkflowAssociationStatusMapping = Static<typeof WorkflowAssociationStatusMappingSchema>

export const MappingsByIssueTypeOverrideSchema = Type.Object(
  {
    issueTypeId: Type.Optional(Type.String()),
    statusMappings: Type.Optional(Type.Array(WorkflowAssociationStatusMappingSchema)),
  },
  {
    ref: 'MappingsByIssueTypeOverride',
    additionalProperties: false,
    description:
      "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
  },
)

export type MappingsByIssueTypeOverride = Static<typeof MappingsByIssueTypeOverrideSchema>

export const MappingsByWorkflowSchema = Type.Object(
  {
    newWorkflowId: Type.String({ description: 'The ID of the new workflow.' }),
    oldWorkflowId: Type.String({ description: 'The ID of the old workflow.' }),
    statusMappings: Type.Array(WorkflowAssociationStatusMappingSchema, {
      description: 'The list of status mappings.',
    }),
  },
  {
    ref: 'MappingsByWorkflow',
    additionalProperties: false,
    description:
      "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
  },
)

export type MappingsByWorkflow = Static<typeof MappingsByWorkflowSchema>

export const MinimalFieldSchemeToFieldsPartialFailureSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    fieldId: Type.String(),
    schemeId: Type.Integer(),
    success: Type.Boolean(),
  },
  {
    ref: 'MinimalFieldSchemeToFieldsPartialFailure',
    additionalProperties: false,
    description:
      'Minimal partial failure result when updating field scheme to fields associations.',
  },
)

export type MinimalFieldSchemeToFieldsPartialFailure = Static<
  typeof MinimalFieldSchemeToFieldsPartialFailureSchema
>

export const MinimalFieldSchemeToFieldsResponseSchema = Type.Object(
  { results: Type.Array(MinimalFieldSchemeToFieldsPartialFailureSchema, { uniqueItems: true }) },
  {
    ref: 'MinimalFieldSchemeToFieldsResponse',
    additionalProperties: false,
    description: 'Minimal response for updating field scheme to fields associations.',
  },
)

export type MinimalFieldSchemeToFieldsResponse = Static<
  typeof MinimalFieldSchemeToFieldsResponseSchema
>

export const MoveFieldBeanSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
      }),
    ),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('Earlier'),
          Type.Literal('Later'),
          Type.Literal('First'),
          Type.Literal('Last'),
        ],
        {
          description:
            "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
        },
      ),
    ),
  },
  { ref: 'MoveFieldBean', additionalProperties: false },
)

export type MoveFieldBean = Static<typeof MoveFieldBeanSchema>

export const MultiIssueEntityPropertiesSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(IssueEntityPropertiesForMultiUpdateSchema, {
        description: 'A list of issue IDs and their respective properties.',
      }),
    ),
  },
  {
    ref: 'MultiIssueEntityProperties',
    additionalProperties: false,
    description:
      'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export type MultiIssueEntityProperties = Static<typeof MultiIssueEntityPropertiesSchema>

export const ResourceSchema = Type.Object(
  {
    contentAsByteArray: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    inputStream: Type.Optional(Type.Object({})),
    open: Type.Optional(Type.Boolean()),
    readable: Type.Optional(Type.Boolean()),
    uri: Type.Optional(Type.String({ format: 'uri' })),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Resource', additionalProperties: false },
)

export type Resource = Static<typeof ResourceSchema>

export const MultipartFileSchema = Type.Object(
  {
    bytes: Type.Optional(Type.Array(Type.String())),
    contentType: Type.Optional(Type.String()),
    empty: Type.Optional(Type.Boolean()),
    inputStream: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    originalFilename: Type.Optional(Type.String()),
    resource: Type.Optional(ResourceSchema),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'MultipartFile', additionalProperties: false },
)

export type MultipartFile = Static<typeof MultipartFileSchema>

export const MultipleCustomFieldValuesUpdateSchema = Type.Object(
  {
    customField: Type.String({
      description: 'The ID or key of the custom field. For example, `customfield_10010`.',
      writeOnly: true,
    }),
    issueIds: Type.Array(Type.Integer({ writeOnly: true }), {
      description: 'The list of issue IDs.',
      writeOnly: true,
    }),
    value: Type.Any({
      description:
        'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
    }),
  },
  {
    ref: 'MultipleCustomFieldValuesUpdate',
    additionalProperties: false,
    description: 'A custom field and its new value with a list of issue to update.',
    writeOnly: true,
  },
)

export type MultipleCustomFieldValuesUpdate = Static<typeof MultipleCustomFieldValuesUpdateSchema>

export const MultipleCustomFieldValuesUpdateDetailsSchema = Type.Object(
  { updates: Type.Optional(Type.Array(MultipleCustomFieldValuesUpdateSchema)) },
  {
    ref: 'MultipleCustomFieldValuesUpdateDetails',
    additionalProperties: false,
    description: 'List of updates for a custom fields.',
    writeOnly: true,
  },
)

export type MultipleCustomFieldValuesUpdateDetails = Static<
  typeof MultipleCustomFieldValuesUpdateDetailsSchema
>

export const NewUserDetailsSchema = Type.Object(
  {
    applicationKeys: Type.Optional(
      Type.Array(Type.String(), { description: 'Deprecated, do not use.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      }),
    ),
    emailAddress: Type.String({ description: 'The email address for the user.' }),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      }),
    ),
    products: Type.Array(Type.String(), {
      uniqueItems: true,
      description:
        'Products the new user has access to. Valid products are: jira-core, jira-servicedesk, jira-product-discovery, jira-software. To create a user without product access, set this field to be an empty array.',
    }),
    self: Type.Optional(Type.String({ description: 'The URL of the user.', readOnly: true })),
  },
  { ref: 'NewUserDetails', description: 'The user details.' },
)

export type NewUserDetails = Static<typeof NewUserDetailsSchema>

export const RestrictedPermissionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
  },
  { ref: 'RestrictedPermission', description: 'Details of the permission.' },
)

export type RestrictedPermission = Static<typeof RestrictedPermissionSchema>

export const NotificationRecipientsRestrictionsSchema = Type.Object(
  {
    groupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of groupId memberships required to receive the notification.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(GroupNameSchema, {
        description: 'List of group memberships required to receive the notification.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(RestrictedPermissionSchema, {
        description: 'List of permissions required to receive the notification.',
      }),
    ),
  },
  {
    ref: 'NotificationRecipientsRestrictions',
    additionalProperties: false,
    description:
      'Details of the group membership or permissions needed to receive the notification.',
  },
)

export type NotificationRecipientsRestrictions = Static<
  typeof NotificationRecipientsRestrictionsSchema
>

export const NotificationRecipientsSchema = Type.Object(
  {
    assignee: Type.Optional(
      Type.Boolean({
        description: "Whether the notification should be sent to the issue's assignees.",
      }),
    ),
    groupIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of groupIds to receive the notification.' }),
    ),
    groups: Type.Optional(
      Type.Array(GroupNameSchema, { description: 'List of groups to receive the notification.' }),
    ),
    reporter: Type.Optional(
      Type.Boolean({
        description: "Whether the notification should be sent to the issue's reporter.",
      }),
    ),
    users: Type.Optional(
      Type.Array(UserDetailsSchema, { description: 'List of users to receive the notification.' }),
    ),
    voters: Type.Optional(
      Type.Boolean({
        description: "Whether the notification should be sent to the issue's voters.",
      }),
    ),
    watchers: Type.Optional(
      Type.Boolean({
        description: "Whether the notification should be sent to the issue's watchers.",
      }),
    ),
  },
  {
    ref: 'NotificationRecipients',
    description: 'Details of the users and groups to receive the notification.',
  },
)

export type NotificationRecipients = Static<typeof NotificationRecipientsSchema>

export const NotificationSchema = Type.Object(
  {
    htmlBody: Type.Optional(
      Type.String({ description: 'The HTML body of the email notification for the issue.' }),
    ),
    restrict: Type.Optional(NotificationRecipientsRestrictionsSchema),
    subject: Type.Optional(
      Type.String({
        description:
          'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
      }),
    ),
    textBody: Type.Optional(
      Type.String({ description: 'The plain text body of the email notification for the issue.' }),
    ),
    to: Type.Optional(NotificationRecipientsSchema),
  },
  { ref: 'Notification', description: 'Details about a notification.' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationEventSchema = Type.Cyclic(
  {
    NotificationEventSchema: Type.Object(
      {
        description: Type.Optional(Type.String({ description: 'The description of the event.' })),
        id: Type.Optional(
          Type.Integer({
            description:
              'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the event.' })),
        templateEvent: Type.Optional(Type.Ref('NotificationEventSchema')),
      },
      { additionalProperties: false, description: 'Details about a notification event.' },
    ),
  },
  'NotificationEventSchema',
  { ref: 'NotificationEvent' },
)

export type NotificationEvent = Static<typeof NotificationEventSchema>

export const NotificationSchemeEventSchema = Type.Object(
  {
    event: Type.Optional(NotificationEventSchema),
    notifications: Type.Optional(Type.Array(EventNotificationSchema)),
  },
  {
    ref: 'NotificationSchemeEvent',
    additionalProperties: false,
    description: 'Details about a notification scheme event.',
  },
)

export type NotificationSchemeEvent = Static<typeof NotificationSchemeEventSchema>

export const NotificationSchemeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the notification scheme.' }),
    ),
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional notification scheme details in the response.',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the notification scheme.' })),
    name: Type.Optional(Type.String({ description: 'The name of the notification scheme.' })),
    notificationSchemeEvents: Type.Optional(
      Type.Array(NotificationSchemeEventSchema, {
        description: 'The notification events and associated recipients.',
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The list of project IDs associated with the notification scheme.',
      }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(Type.String()),
  },
  {
    ref: 'NotificationScheme',
    additionalProperties: false,
    description: 'Details about a notification scheme.',
  },
)

export type NotificationScheme = Static<typeof NotificationSchemeSchema>

export const NotificationSchemeAndProjectMappingJsonBeanSchema = Type.Object(
  { notificationSchemeId: Type.Optional(Type.String()), projectId: Type.Optional(Type.String()) },
  { ref: 'NotificationSchemeAndProjectMappingJsonBean', additionalProperties: false },
)

export type NotificationSchemeAndProjectMappingJsonBean = Static<
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema
>

export const NotificationSchemeIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of a notification scheme.', readOnly: true }) },
  { ref: 'NotificationSchemeId', description: 'The ID of a notification scheme.' },
)

export type NotificationSchemeId = Static<typeof NotificationSchemeIdSchema>

export const OperationMessageSchema = Type.Object(
  {
    message: Type.String({ description: 'The human-readable message that describes the result.' }),
    statusCode: Type.Integer({ description: 'The status code of the response.' }),
  },
  {
    ref: 'OperationMessage',
    additionalProperties: false,
    examples: [{ message: 'An example message.', statusCode: 200 }],
  },
)

export type OperationMessage = Static<typeof OperationMessageSchema>

export const OrderOfCustomFieldOptionsSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        description:
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    customFieldOptionIds: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
      writeOnly: true,
    }),
    position: Type.Optional(
      Type.Union([Type.Literal('First'), Type.Literal('Last')], {
        description:
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'OrderOfCustomFieldOptions',
    additionalProperties: false,
    description:
      'An ordered list of custom field option IDs and information on where to move them.',
  },
)

export type OrderOfCustomFieldOptions = Static<typeof OrderOfCustomFieldOptionsSchema>

export const OrderOfIssueTypesSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        description:
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    issueTypeIds: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
      writeOnly: true,
    }),
    position: Type.Optional(
      Type.Union([Type.Literal('First'), Type.Literal('Last')], {
        description:
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'OrderOfIssueTypes',
    additionalProperties: false,
    description: 'An ordered list of issue type IDs and information about where to move them.',
  },
)

export type OrderOfIssueTypes = Static<typeof OrderOfIssueTypesSchema>

export const PageBean2ComponentJsonBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ComponentJsonBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBean2ComponentJsonBean',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2ComponentJsonBean = Static<typeof PageBean2ComponentJsonBeanSchema>

export const PageBean2FieldAssociationSchemeFieldSearchResultSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldAssociationSchemeFieldSearchResultSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBean2FieldAssociationSchemeFieldSearchResult',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2FieldAssociationSchemeFieldSearchResult = Static<
  typeof PageBean2FieldAssociationSchemeFieldSearchResultSchema
>

export const PageBean2FieldAssociationSchemeProjectSearchResultSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldAssociationSchemeProjectSearchResultSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBean2FieldAssociationSchemeProjectSearchResult',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2FieldAssociationSchemeProjectSearchResult = Static<
  typeof PageBean2FieldAssociationSchemeProjectSearchResultSchema
>

export const PageBean2GetFieldAssociationSchemeResponseSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(GetFieldAssociationSchemeResponseSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBean2GetFieldAssociationSchemeResponse',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2GetFieldAssociationSchemeResponse = Static<
  typeof PageBean2GetFieldAssociationSchemeResponseSchema
>

export const PageBean2GetProjectsWithFieldSchemesResponseSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(GetProjectsWithFieldSchemesResponseSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBean2GetProjectsWithFieldSchemesResponse',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2GetProjectsWithFieldSchemesResponse = Static<
  typeof PageBean2GetProjectsWithFieldSchemesResponseSchema
>

export const PageBean2JqlFunctionPrecomputationBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(JqlFunctionPrecomputationBeanSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBean2JqlFunctionPrecomputationBean',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2JqlFunctionPrecomputationBean = Static<
  typeof PageBean2JqlFunctionPrecomputationBeanSchema
>

export const ProjectFieldBeanSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    fieldId: Type.Optional(Type.String()),
    isRequired: Type.Optional(Type.Boolean()),
    projectId: Type.Optional(Type.Integer()),
    workTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'ProjectFieldBean', additionalProperties: false },
)

export type ProjectFieldBean = Static<typeof ProjectFieldBeanSchema>

export const PageBean2ProjectFieldBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ProjectFieldBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBean2ProjectFieldBean',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBean2ProjectFieldBean = Static<typeof PageBean2ProjectFieldBeanSchema>

export const PageBeanBulkContextualConfigurationSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(BulkContextualConfigurationSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanBulkContextualConfiguration',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanBulkContextualConfiguration = Static<
  typeof PageBeanBulkContextualConfigurationSchema
>

export const PageBeanChangelogSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ChangelogSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanChangelog', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanChangelog = Static<typeof PageBeanChangelogSchema>

export const PageBeanCommentSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(CommentSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanComment', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanComment = Static<typeof PageBeanCommentSchema>

export const PageBeanComponentWithIssueCountSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ComponentWithIssueCountSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanComponentWithIssueCount',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanComponentWithIssueCount = Static<typeof PageBeanComponentWithIssueCountSchema>

export const PageBeanContextSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ContextSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanContext', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanContext = Static<typeof PageBeanContextSchema>

export const PageBeanContextDefaultValuesSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ContextDefaultValuesSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanContextDefaultValues',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanContextDefaultValues = Static<typeof PageBeanContextDefaultValuesSchema>

export const PageBeanContextForProjectAndIssueTypeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ContextForProjectAndIssueTypeSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanContextForProjectAndIssueType',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanContextForProjectAndIssueType = Static<
  typeof PageBeanContextForProjectAndIssueTypeSchema
>

export const PageBeanContextualConfigurationSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ContextualConfigurationSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanContextualConfiguration',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanContextualConfiguration = Static<typeof PageBeanContextualConfigurationSchema>

export const PageBeanCustomFieldContextSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(CustomFieldContextSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanCustomFieldContext',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanCustomFieldContext = Static<typeof PageBeanCustomFieldContextSchema>

export const PageBeanCustomFieldContextDefaultValueSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(CustomFieldContextDefaultValueSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanCustomFieldContextDefaultValue',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanCustomFieldContextDefaultValue = Static<
  typeof PageBeanCustomFieldContextDefaultValueSchema
>

export const PageBeanCustomFieldContextOptionSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(CustomFieldContextOptionSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanCustomFieldContextOption',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanCustomFieldContextOption = Static<typeof PageBeanCustomFieldContextOptionSchema>

export const PageBeanCustomFieldContextProjectMappingSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(CustomFieldContextProjectMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanCustomFieldContextProjectMapping',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanCustomFieldContextProjectMapping = Static<
  typeof PageBeanCustomFieldContextProjectMappingSchema
>

export const PageBeanDashboardSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(DashboardSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanDashboard', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanDashboard = Static<typeof PageBeanDashboardSchema>

export const PageBeanFieldSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanField', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanField = Static<typeof PageBeanFieldSchema>

export const PageBeanFieldConfigurationDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldConfigurationDetailsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldConfigurationDetails',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldConfigurationDetails = Static<
  typeof PageBeanFieldConfigurationDetailsSchema
>

export const PageBeanFieldConfigurationIssueTypeItemSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldConfigurationIssueTypeItemSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldConfigurationIssueTypeItem',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldConfigurationIssueTypeItem = Static<
  typeof PageBeanFieldConfigurationIssueTypeItemSchema
>

export const PageBeanFieldConfigurationItemSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldConfigurationItemSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldConfigurationItem',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldConfigurationItem = Static<typeof PageBeanFieldConfigurationItemSchema>

export const PageBeanFieldConfigurationSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldConfigurationSchemeSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldConfigurationScheme',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldConfigurationScheme = Static<typeof PageBeanFieldConfigurationSchemeSchema>

export const PageBeanFieldConfigurationSchemeProjectsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldConfigurationSchemeProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldConfigurationSchemeProjects',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldConfigurationSchemeProjects = Static<
  typeof PageBeanFieldConfigurationSchemeProjectsSchema
>

export const PageBeanFieldProjectAssociationSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FieldProjectAssociationSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanFieldProjectAssociation',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanFieldProjectAssociation = Static<typeof PageBeanFieldProjectAssociationSchema>

export const PageBeanFilterDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(FilterDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanFilterDetails', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanFilterDetails = Static<typeof PageBeanFilterDetailsSchema>

export const PageBeanGroupDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(GroupDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanGroupDetails', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanGroupDetails = Static<typeof PageBeanGroupDetailsSchema>

export const PageBeanIssueFieldOptionSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueFieldOptionSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanIssueFieldOption', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanIssueFieldOption = Static<typeof PageBeanIssueFieldOptionSchema>

export const PageBeanIssueSecurityLevelMemberSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueSecurityLevelMemberSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueSecurityLevelMember',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueSecurityLevelMember = Static<typeof PageBeanIssueSecurityLevelMemberSchema>

export const PageBeanIssueSecuritySchemeToProjectMappingSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueSecuritySchemeToProjectMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueSecuritySchemeToProjectMapping',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueSecuritySchemeToProjectMapping = Static<
  typeof PageBeanIssueSecuritySchemeToProjectMappingSchema
>

export const PageBeanIssueTypeSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanIssueTypeScheme', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanIssueTypeScheme = Static<typeof PageBeanIssueTypeSchemeSchema>

export const PageBeanIssueTypeSchemeMappingSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeSchemeMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeSchemeMapping',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeSchemeMapping = Static<typeof PageBeanIssueTypeSchemeMappingSchema>

export const PageBeanIssueTypeSchemeProjectsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeSchemeProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeSchemeProjects',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeSchemeProjects = Static<typeof PageBeanIssueTypeSchemeProjectsSchema>

export const PageBeanIssueTypeScreenSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeScreenSchemeSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeScreenScheme',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeScreenScheme = Static<typeof PageBeanIssueTypeScreenSchemeSchema>

export const PageBeanIssueTypeScreenSchemeItemSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeScreenSchemeItemSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeScreenSchemeItem',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeScreenSchemeItem = Static<
  typeof PageBeanIssueTypeScreenSchemeItemSchema
>

export const PageBeanIssueTypeScreenSchemesProjectsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeScreenSchemesProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeScreenSchemesProjects',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeScreenSchemesProjects = Static<
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema
>

export const PageBeanIssueTypeToContextMappingSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(IssueTypeToContextMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanIssueTypeToContextMapping',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanIssueTypeToContextMapping = Static<
  typeof PageBeanIssueTypeToContextMappingSchema
>

export const PageBeanNotificationSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(NotificationSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanNotificationScheme',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanNotificationScheme = Static<typeof PageBeanNotificationSchemeSchema>

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(NotificationSchemeAndProjectMappingJsonBeanSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanNotificationSchemeAndProjectMappingJsonBean',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanNotificationSchemeAndProjectMappingJsonBean = Static<
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema
>

export const PageBeanPrioritySchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(PrioritySchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanPriority', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanPriority = Static<typeof PageBeanPrioritySchema>

export const PriorityWithSequenceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the issue priority.' }),
    ),
    iconUrl: Type.Optional(
      Type.String({ description: 'The URL of the icon for the issue priority.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue priority.' })),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Whether this priority is the default.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the issue priority.' })),
    self: Type.Optional(Type.String({ description: 'The URL of the issue priority.' })),
    sequence: Type.Optional(Type.String({ description: 'The sequence of the issue priority.' })),
    statusColor: Type.Optional(
      Type.String({ description: 'The color used to indicate the issue priority.' }),
    ),
  },
  {
    ref: 'PriorityWithSequence',
    additionalProperties: false,
    description: 'An issue priority with sequence information.',
  },
)

export type PriorityWithSequence = Static<typeof PriorityWithSequenceSchema>

export const PageBeanPriorityWithSequenceSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(PriorityWithSequenceSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanPriorityWithSequence',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanPriorityWithSequence = Static<typeof PageBeanPriorityWithSequenceSchema>

export const PageBeanProjectDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ProjectDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanProjectDetails', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanProjectDetails = Static<typeof PageBeanProjectDetailsSchema>

export const PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    defaultPriorityId: Type.Optional(
      Type.String({ description: 'The ID of the default issue priority.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the priority scheme' }),
    ),
    id: Type.String({ description: 'The ID of the priority scheme.' }),
    isDefault: Type.Optional(Type.Boolean({ writeOnly: true })),
    name: Type.String({ description: 'The name of the priority scheme' }),
    priorities: Type.Optional(PageBeanPriorityWithSequenceSchema),
    projects: Type.Optional(PageBeanProjectDetailsSchema),
    self: Type.Optional(Type.String({ description: 'The URL of the priority scheme.' })),
  },
  {
    ref: 'PrioritySchemeWithPaginatedPrioritiesAndProjects',
    description: 'A priority scheme with paginated priorities and projects.',
  },
)

export type PrioritySchemeWithPaginatedPrioritiesAndProjects = Static<
  typeof PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema
>

export const PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects = Static<
  typeof PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema
>

export const PageBeanProjectSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ProjectSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanProject', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanProject = Static<typeof PageBeanProjectSchema>

export const ResolutionJsonBeanSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    iconUrl: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    self: Type.Optional(Type.String()),
  },
  { ref: 'ResolutionJsonBean', additionalProperties: false },
)

export type ResolutionJsonBean = Static<typeof ResolutionJsonBeanSchema>

export const PageBeanResolutionJsonBeanSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ResolutionJsonBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanResolutionJsonBean',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanResolutionJsonBean = Static<typeof PageBeanResolutionJsonBeanSchema>

export const ScreenSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the screen.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the screen.', readOnly: true })),
    scope: Type.Optional(ScopeSchema),
  },
  { ref: 'Screen', additionalProperties: false, description: 'A screen.' },
)

export type Screen = Static<typeof ScreenSchema>

export const PageBeanScreenSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ScreenSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanScreen', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanScreen = Static<typeof PageBeanScreenSchema>

export const ScreenTypesSchema = Type.Object(
  {
    create: Type.Optional(Type.Integer({ description: 'The ID of the create screen.' })),
    default: Type.Integer({
      description: 'The ID of the default screen. Required when creating a screen scheme.',
    }),
    edit: Type.Optional(Type.Integer({ description: 'The ID of the edit screen.' })),
    view: Type.Optional(Type.Integer({ description: 'The ID of the view screen.' })),
  },
  {
    ref: 'ScreenTypes',
    additionalProperties: false,
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  },
)

export type ScreenTypes = Static<typeof ScreenTypesSchema>

export const ScreenSchemeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the screen scheme.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the screen scheme.' })),
    issueTypeScreenSchemes: Type.Optional(PageBeanIssueTypeScreenSchemeSchema),
    name: Type.Optional(Type.String({ description: 'The name of the screen scheme.' })),
    screens: Type.Optional(ScreenTypesSchema),
  },
  { ref: 'ScreenScheme', additionalProperties: false, description: 'A screen scheme.' },
)

export type ScreenScheme = Static<typeof ScreenSchemeSchema>

export const PageBeanScreenSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ScreenSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanScreenScheme', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanScreenScheme = Static<typeof PageBeanScreenSchemeSchema>

export const ScreenableTabSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the screen tab.', readOnly: true })),
    name: Type.String({
      description: 'The name of the screen tab. The maximum length is 255 characters.',
    }),
  },
  { ref: 'ScreenableTab', additionalProperties: false, description: 'A screen tab.' },
)

export type ScreenableTab = Static<typeof ScreenableTabSchema>

export const ScreenWithTabSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the screen.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the screen.', readOnly: true })),
    scope: Type.Optional(ScopeSchema),
    tab: Type.Optional(ScreenableTabSchema),
  },
  { ref: 'ScreenWithTab', additionalProperties: false, description: 'A screen with tab details.' },
)

export type ScreenWithTab = Static<typeof ScreenWithTabSchema>

export const PageBeanScreenWithTabSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(ScreenWithTabSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanScreenWithTab', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanScreenWithTab = Static<typeof PageBeanScreenWithTabSchema>

export const SecurityLevelSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the issue level security item.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the issue level security item.', readOnly: true }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({
        description: 'Whether the issue level security item is the default.',
        readOnly: true,
      }),
    ),
    issueSecuritySchemeId: Type.Optional(
      Type.String({ description: 'The ID of the issue level security scheme.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue level security item.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the issue level security item.', readOnly: true }),
    ),
  },
  {
    ref: 'SecurityLevel',
    additionalProperties: false,
    description: 'Details of an issue level security item.',
  },
)

export type SecurityLevel = Static<typeof SecurityLevelSchema>

export const PageBeanSecurityLevelSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(SecurityLevelSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanSecurityLevel', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanSecurityLevel = Static<typeof PageBeanSecurityLevelSchema>

export const SecurityLevelMemberSchema = Type.Object(
  {
    holder: PermissionHolderSchema,
    id: Type.String({ description: 'The ID of the issue security level member.', readOnly: true }),
    issueSecurityLevelId: Type.String({
      description: 'The ID of the issue security level.',
      readOnly: true,
    }),
    issueSecuritySchemeId: Type.String({
      description: 'The ID of the issue security scheme.',
      readOnly: true,
    }),
    managed: Type.Optional(Type.Boolean({ writeOnly: true })),
  },
  { ref: 'SecurityLevelMember', description: 'Issue security level member.' },
)

export type SecurityLevelMember = Static<typeof SecurityLevelMemberSchema>

export const PageBeanSecurityLevelMemberSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(SecurityLevelMemberSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  {
    ref: 'PageBeanSecurityLevelMember',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanSecurityLevelMember = Static<typeof PageBeanSecurityLevelMemberSchema>

export const SecuritySchemeWithProjectsSchema = Type.Object(
  {
    defaultLevel: Type.Optional(
      Type.Integer({
        description: 'The default level ID of the issue security scheme.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue security scheme.', readOnly: true }),
    ),
    id: Type.Integer({ description: 'The ID of the issue security scheme.', readOnly: true }),
    name: Type.String({ description: 'The name of the issue security scheme.', readOnly: true }),
    projectIds: Type.Optional(
      Type.Array(Type.Integer({ readOnly: true }), {
        uniqueItems: true,
        description: 'The list of project IDs associated with the issue security scheme.',
        readOnly: true,
      }),
    ),
    self: Type.String({ description: 'The URL of the issue security scheme.', readOnly: true }),
  },
  { ref: 'SecuritySchemeWithProjects', description: 'Details about an issue security scheme.' },
)

export type SecuritySchemeWithProjects = Static<typeof SecuritySchemeWithProjectsSchema>

export const PageBeanSecuritySchemeWithProjectsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(SecuritySchemeWithProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanSecuritySchemeWithProjects',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanSecuritySchemeWithProjects = Static<
  typeof PageBeanSecuritySchemeWithProjectsSchema
>

export const PageBeanStringSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PageBeanString', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanString = Static<typeof PageBeanStringSchema>

export const UiModificationDetailsSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      }),
    ),
    id: Type.String({ description: 'The ID of the UI modification.', readOnly: true }),
    name: Type.String({
      description: 'The name of the UI modification. The maximum length is 255 characters.',
      readOnly: true,
    }),
    self: Type.String({ description: 'The URL of the UI modification.', readOnly: true }),
  },
  {
    ref: 'UiModificationDetails',
    additionalProperties: false,
    description: 'The details of a UI modification.',
  },
)

export type UiModificationDetails = Static<typeof UiModificationDetailsSchema>

export const PageBeanUiModificationDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(UiModificationDetailsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanUiModificationDetails',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanUiModificationDetails = Static<typeof PageBeanUiModificationDetailsSchema>

export const PageBeanUserSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(UserSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanUser', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanUser = Static<typeof PageBeanUserSchema>

export const PageBeanUserDetailsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(UserDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanUserDetails', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanUserDetails = Static<typeof PageBeanUserDetailsSchema>

export const UserKeySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  },
  { ref: 'UserKey', additionalProperties: false, description: 'List of user account IDs.' },
)

export type UserKey = Static<typeof UserKeySchema>

export const PageBeanUserKeySchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(UserKeySchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanUserKey', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanUserKey = Static<typeof PageBeanUserKeySchema>

export const PageBeanVersionSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(VersionSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanVersion', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanVersion = Static<typeof PageBeanVersionSchema>

export const WebhookSchema = Type.Object(
  {
    events: Type.Array(
      Type.Union([
        Type.Literal('jira:issue_created'),
        Type.Literal('jira:issue_updated'),
        Type.Literal('jira:issue_deleted'),
        Type.Literal('comment_created'),
        Type.Literal('comment_updated'),
        Type.Literal('comment_deleted'),
        Type.Literal('issue_property_set'),
        Type.Literal('issue_property_deleted'),
        Type.Literal('sprint_created'),
        Type.Literal('sprint_updated'),
        Type.Literal('sprint_closed'),
        Type.Literal('sprint_deleted'),
        Type.Literal('sprint_started'),
        Type.Literal('jira:version_released'),
        Type.Literal('jira:version_unreleased'),
        Type.Literal('jira:version_created'),
        Type.Literal('jira:version_moved'),
        Type.Literal('jira:version_updated'),
        Type.Literal('jira:version_merged'),
        Type.Literal('jira:version_deleted'),
      ]),
      { description: 'The Jira events that trigger the webhook.' },
    ),
    expirationDate: Type.Optional(
      Type.Integer({
        description:
          'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
        readOnly: true,
      }),
    ),
    fieldIdsFilter: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
        {
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        },
      ),
    ),
    id: Type.Integer({ description: 'The ID of the webhook.' }),
    issuePropertyKeysFilter: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
        {
          description:
            'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        },
      ),
    ),
    jqlFilter: Type.String({
      description: 'The JQL filter that specifies which issues the webhook is sent for.',
    }),
    url: Type.String({ description: 'The URL that specifies where the webhooks are sent.' }),
  },
  { ref: 'Webhook', additionalProperties: false, description: 'A webhook.' },
)

export type Webhook = Static<typeof WebhookSchema>

export const PageBeanWebhookSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(WebhookSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanWebhook', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanWebhook = Static<typeof PageBeanWebhookSchema>

export const PublishedWorkflowIdSchema = Type.Object(
  {
    entityId: Type.Optional(Type.String({ description: 'The entity ID of the workflow.' })),
    name: Type.String({ description: 'The name of the workflow.' }),
  },
  {
    ref: 'PublishedWorkflowId',
    additionalProperties: false,
    description: 'Properties that identify a published workflow.',
  },
)

export type PublishedWorkflowId = Static<typeof PublishedWorkflowIdSchema>

export const WorkflowOperationsSchema = Type.Object(
  {
    canDelete: Type.Boolean({ description: 'Whether the workflow can be deleted.' }),
    canEdit: Type.Boolean({ description: 'Whether the workflow can be updated.' }),
  },
  {
    ref: 'WorkflowOperations',
    additionalProperties: false,
    description: 'Operations allowed on a workflow',
  },
)

export type WorkflowOperations = Static<typeof WorkflowOperationsSchema>

export const WorkflowSchemeIdNameSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the workflow scheme.' }),
    name: Type.String({ description: 'The name of the workflow scheme.' }),
  },
  {
    ref: 'WorkflowSchemeIdName',
    additionalProperties: false,
    description: 'The ID and the name of the workflow scheme.',
  },
)

export type WorkflowSchemeIdName = Static<typeof WorkflowSchemeIdNameSchema>

export const WorkflowStatusSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the issue status.' }),
    name: Type.String({ description: 'The name of the status in the workflow.' }),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({
          description:
            'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
        }),
        {
          description:
            'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
        },
      ),
    ),
  },
  {
    ref: 'WorkflowStatus',
    additionalProperties: false,
    description: 'Details of a workflow status.',
  },
)

export type WorkflowStatus = Static<typeof WorkflowStatusSchema>

export const WorkflowSimpleConditionSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Object({}, { description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
    ),
    nodeType: Type.String(),
    type: Type.String({ description: 'The type of the transition rule.' }),
  },
  {
    ref: 'WorkflowSimpleCondition',
    description:
      'A workflow transition rule condition. This object returns `nodeType` as `simple`.',
  },
)

export type WorkflowSimpleCondition = Static<typeof WorkflowSimpleConditionSchema>

export const WorkflowConditionSchema = Type.Cyclic(
  {
    WorkflowCompoundConditionSchema: Type.Object(
      {
        conditions: Type.Array(Type.Ref('WorkflowConditionSchema'), {
          description: 'The list of workflow conditions.',
        }),
        nodeType: Type.String(),
        operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
          description: 'The compound condition operator.',
        }),
      },
      {
        description:
          'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
      },
    ),
    WorkflowConditionSchema: Type.Union(
      [
        Type.Intersect([
          WorkflowSimpleConditionSchema,
          Type.Object({ nodeType: Type.Literal('simple') }),
        ]),
        Type.Intersect([
          Type.Ref('WorkflowCompoundConditionSchema'),
          Type.Object({ nodeType: Type.Literal('compound') }),
        ]),
      ],
      { description: 'The workflow transition rule conditions tree.' },
    ),
  },
  'WorkflowConditionSchema',
  { ref: 'WorkflowCondition' },
)

export type WorkflowCondition = Static<typeof WorkflowConditionSchema>

export const WorkflowCompoundConditionSchema = Type.Cyclic(
  {
    WorkflowConditionSchema: Type.Union(
      [
        Type.Intersect([
          WorkflowSimpleConditionSchema,
          Type.Object({ nodeType: Type.Literal('simple') }),
        ]),
        Type.Intersect([
          Type.Ref('WorkflowCompoundConditionSchema'),
          Type.Object({ nodeType: Type.Literal('compound') }),
        ]),
      ],
      { description: 'The workflow transition rule conditions tree.' },
    ),
    WorkflowCompoundConditionSchema: Type.Object(
      {
        conditions: Type.Array(Type.Ref('WorkflowConditionSchema'), {
          description: 'The list of workflow conditions.',
        }),
        nodeType: Type.String(),
        operator: Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
          description: 'The compound condition operator.',
        }),
      },
      {
        description:
          'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
      },
    ),
  },
  'WorkflowCompoundConditionSchema',
  { ref: 'WorkflowCompoundCondition' },
)

export type WorkflowCompoundCondition = Static<typeof WorkflowCompoundConditionSchema>

export const WorkflowTransitionRuleSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Any({ description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
    ),
    type: Type.String({ description: 'The type of the transition rule.' }),
  },
  {
    ref: 'WorkflowTransitionRule',
    additionalProperties: false,
    description: 'A workflow transition rule.',
  },
)

export type WorkflowTransitionRule = Static<typeof WorkflowTransitionRuleSchema>

export const WorkflowRulesSchema = Type.Object(
  {
    conditionsTree: Type.Optional(WorkflowConditionSchema),
    postFunctions: Type.Optional(
      Type.Array(WorkflowTransitionRuleSchema, { description: 'The workflow post functions.' }),
    ),
    validators: Type.Optional(
      Type.Array(WorkflowTransitionRuleSchema, { description: 'The workflow validators.' }),
    ),
  },
  {
    ref: 'WorkflowRules',
    additionalProperties: false,
    description: 'A collection of transition rules.',
  },
)

export type WorkflowRules = Static<typeof WorkflowRulesSchema>

export const TransitionScreenDetailsSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the screen.' }),
    name: Type.Optional(Type.String({ description: 'The name of the screen.' })),
  },
  {
    ref: 'TransitionScreenDetails',
    additionalProperties: false,
    description: 'The details of a transition screen.',
  },
)

export type TransitionScreenDetails = Static<typeof TransitionScreenDetailsSchema>

export const TransitionSchema = Type.Object(
  {
    description: Type.String({ description: 'The description of the transition.' }),
    from: Type.Array(Type.String({ description: 'The statuses the transition can start from.' }), {
      description: 'The statuses the transition can start from.',
    }),
    id: Type.String({ description: 'The ID of the transition.' }),
    name: Type.String({ description: 'The name of the transition.' }),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'The properties of the transition.' }), {
        description: 'The properties of the transition.',
      }),
    ),
    rules: Type.Optional(WorkflowRulesSchema),
    screen: Type.Optional(TransitionScreenDetailsSchema),
    to: Type.String({ description: 'The status the transition goes to.' }),
    type: Type.Union([Type.Literal('global'), Type.Literal('initial'), Type.Literal('directed')], {
      description: 'The type of the transition.',
    }),
  },
  {
    ref: 'Transition',
    additionalProperties: false,
    description: 'Details of a workflow transition.',
  },
)

export type Transition = Static<typeof TransitionSchema>

export const WorkflowSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of the workflow.' }),
    ),
    description: Type.String({ description: 'The description of the workflow.' }),
    hasDraftWorkflow: Type.Optional(
      Type.Boolean({ description: 'Whether the workflow has a draft version.' }),
    ),
    id: PublishedWorkflowIdSchema,
    isDefault: Type.Optional(
      Type.Boolean({ description: 'Whether this is the default workflow.' }),
    ),
    operations: Type.Optional(WorkflowOperationsSchema),
    projects: Type.Optional(
      Type.Array(ProjectDetailsSchema, {
        description: 'The projects the workflow is assigned to, through workflow schemes.',
      }),
    ),
    schemes: Type.Optional(
      Type.Array(WorkflowSchemeIdNameSchema, {
        description: 'The workflow schemes the workflow is assigned to.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(WorkflowStatusSchema, { description: 'The statuses of the workflow.' }),
    ),
    transitions: Type.Optional(
      Type.Array(TransitionSchema, { description: 'The transitions of the workflow.' }),
    ),
    updated: Type.Optional(
      Type.String({ format: 'date-time', description: 'The last edited date of the workflow.' }),
    ),
  },
  { ref: 'Workflow', additionalProperties: false, description: 'Details about a workflow.' },
)

export type Workflow = Static<typeof WorkflowSchema>

export const PageBeanWorkflowSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(WorkflowSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanWorkflow', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanWorkflow = Static<typeof PageBeanWorkflowSchema>

export const PageBeanWorkflowSchemeSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(WorkflowSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { ref: 'PageBeanWorkflowScheme', additionalProperties: false, description: 'A page of items.' },
)

export type PageBeanWorkflowScheme = Static<typeof PageBeanWorkflowSchemeSchema>

export const WorkflowIdSchema = Type.Object(
  {
    draft: Type.Optional(
      Type.Boolean({
        description:
          "**Deprecated:** Whether the workflow is in the draft state. The 'draft' parameter will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).",
      }),
    ),
    name: Type.String({ description: 'The name of the workflow.' }),
  },
  {
    ref: 'WorkflowId',
    additionalProperties: false,
    description: 'Properties that identify a workflow.',
  },
)

export type WorkflowId = Static<typeof WorkflowIdSchema>

export const WorkflowTransitionRulesSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of conditions within the workflow.',
      }),
    ),
    postFunctions: Type.Optional(
      Type.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of post functions within the workflow.',
      }),
    ),
    validators: Type.Optional(
      Type.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of validators within the workflow.',
      }),
    ),
    workflowId: WorkflowIdSchema,
  },
  {
    ref: 'WorkflowTransitionRules',
    additionalProperties: false,
    description: 'A workflow with transition rules.',
  },
)

export type WorkflowTransitionRules = Static<typeof WorkflowTransitionRulesSchema>

export const PageBeanWorkflowTransitionRulesSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
    values: Type.Optional(
      Type.Array(WorkflowTransitionRulesSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PageBeanWorkflowTransitionRules',
    additionalProperties: false,
    description: 'A page of items.',
  },
)

export type PageBeanWorkflowTransitionRules = Static<typeof PageBeanWorkflowTransitionRulesSchema>

export const PageOfCommentsSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Array(CommentSchema, { description: 'The list of comments.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of items returned.', readOnly: true }),
    ),
  },
  { ref: 'PageOfComments', description: 'A page of comments.' },
)

export type PageOfComments = Static<typeof PageOfCommentsSchema>

export const PageOfCreateMetaIssueTypeWithFieldSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldCreateMetadataSchema, {
        description: 'The collection of FieldCreateMetaBeans.',
        readOnly: true,
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items to return per page.',
        readOnly: true,
      }),
    ),
    results: Type.Optional(Type.Array(FieldCreateMetadataSchema)),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of items in all pages.', readOnly: true }),
    ),
  },
  {
    ref: 'PageOfCreateMetaIssueTypeWithField',
    description: 'A page of CreateMetaIssueType with Field.',
  },
)

export type PageOfCreateMetaIssueTypeWithField = Static<
  typeof PageOfCreateMetaIssueTypeWithFieldSchema
>

export const PageOfCreateMetaIssueTypesSchema = Type.Object(
  {
    createMetaIssueType: Type.Optional(
      Type.Array(IssueTypeIssueCreateMetadataSchema, { writeOnly: true }),
    ),
    issueTypes: Type.Optional(
      Type.Array(IssueTypeIssueCreateMetadataSchema, {
        description: 'The list of CreateMetaIssueType.',
        readOnly: true,
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of items to return per page.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned.', readOnly: true }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of items in all pages.', readOnly: true }),
    ),
  },
  { ref: 'PageOfCreateMetaIssueTypes', description: 'A page of CreateMetaIssueTypes.' },
)

export type PageOfCreateMetaIssueTypes = Static<typeof PageOfCreateMetaIssueTypesSchema>

export const PageOfDashboardsSchema = Type.Object(
  {
    dashboards: Type.Optional(
      Type.Array(DashboardSchema, { description: 'List of dashboards.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'The URL of the next page of results, if any.', readOnly: true }),
    ),
    prev: Type.Optional(
      Type.String({
        description: 'The URL of the previous page of results, if any.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of results on the page.', readOnly: true }),
    ),
  },
  {
    ref: 'PageOfDashboards',
    additionalProperties: false,
    description: 'A page containing dashboard details.',
  },
)

export type PageOfDashboards = Static<typeof PageOfDashboardsSchema>

export const PageOfStatusesSchema = Type.Object(
  {
    isLast: Type.Optional(Type.Boolean({ description: 'Whether this is the last page.' })),
    maxResults: Type.Optional(
      Type.Integer({ description: 'The maximum number of items that could be returned.' }),
    ),
    nextPage: Type.Optional(
      Type.String({ description: 'The URL of the next page of results, if any.' }),
    ),
    self: Type.Optional(Type.String({ description: 'The URL of this page.' })),
    startAt: Type.Optional(
      Type.Integer({ description: 'The index of the first item returned on the page.' }),
    ),
    total: Type.Optional(Type.Integer({ description: 'Number of items that satisfy the search.' })),
    values: Type.Optional(Type.Array(JiraStatusSchema, { description: 'The list of items.' })),
  },
  { ref: 'PageOfStatuses', additionalProperties: false },
)

export type PageOfStatuses = Static<typeof PageOfStatusesSchema>

export const PageOfWorklogsSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of results on the page.', readOnly: true }),
    ),
    worklogs: Type.Optional(
      Type.Array(WorklogSchema, { description: 'List of worklogs.', readOnly: true }),
    ),
  },
  { ref: 'PageOfWorklogs', description: 'Paginated list of worklog details' },
)

export type PageOfWorklogs = Static<typeof PageOfWorklogsSchema>

export const PageWithCursorGetPlanResponseForPageSchema = Type.Object(
  {
    cursor: Type.Optional(Type.String()),
    last: Type.Optional(Type.Boolean()),
    nextPageCursor: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(GetPlanResponseForPageSchema)),
  },
  { ref: 'PageWithCursorGetPlanResponseForPage', additionalProperties: false },
)

export type PageWithCursorGetPlanResponseForPage = Static<
  typeof PageWithCursorGetPlanResponseForPageSchema
>

export const PageWithCursorGetTeamResponseForPageSchema = Type.Object(
  {
    cursor: Type.Optional(Type.String()),
    last: Type.Optional(Type.Boolean()),
    nextPageCursor: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(GetTeamResponseForPageSchema)),
  },
  { ref: 'PageWithCursorGetTeamResponseForPage', additionalProperties: false },
)

export type PageWithCursorGetTeamResponseForPage = Static<
  typeof PageWithCursorGetTeamResponseForPageSchema
>

export const PaginatedResponseCommentSchema = Type.Object(
  {
    maxResults: Type.Optional(Type.Integer()),
    results: Type.Optional(Type.Array(CommentSchema)),
    startAt: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'PaginatedResponseComment', additionalProperties: false },
)

export type PaginatedResponseComment = Static<typeof PaginatedResponseCommentSchema>

export const PaginatedResponseFieldCreateMetadataSchema = Type.Object(
  {
    maxResults: Type.Optional(Type.Integer()),
    results: Type.Optional(Type.Array(FieldCreateMetadataSchema)),
    startAt: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'PaginatedResponseFieldCreateMetadata', additionalProperties: false },
)

export type PaginatedResponseFieldCreateMetadata = Static<
  typeof PaginatedResponseFieldCreateMetadataSchema
>

export const PaginatedResponseIssueTypeIssueCreateMetadataSchema = Type.Object(
  {
    maxResults: Type.Optional(Type.Integer()),
    results: Type.Optional(Type.Array(IssueTypeIssueCreateMetadataSchema)),
    startAt: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'PaginatedResponseIssueTypeIssueCreateMetadata', additionalProperties: false },
)

export type PaginatedResponseIssueTypeIssueCreateMetadata = Static<
  typeof PaginatedResponseIssueTypeIssueCreateMetadataSchema
>

export const ParameterRemovalDetailsSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(Type.String({ description: 'Set of parameter names to remove' }), {
        uniqueItems: true,
        description: 'Set of parameter names to remove',
      }),
    ),
    schemeId: Type.Optional(Type.Integer({ description: 'ID of the field scheme' })),
    workTypeIds: Type.Optional(
      Type.Array(Type.Integer({ description: 'Set of work type (issue type) IDs' }), {
        uniqueItems: true,
        description: 'Set of work type (issue type) IDs',
      }),
    ),
  },
  { ref: 'ParameterRemovalDetails', additionalProperties: false },
)

export type ParameterRemovalDetails = Static<typeof ParameterRemovalDetailsSchema>

export const ParsedJqlQuerySchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'The list of syntax or validation errors.',
      }),
    ),
    query: Type.String({ description: 'The JQL query that was parsed and validated.' }),
    structure: Type.Optional(JqlQuerySchema),
    warnings: Type.Optional(
      Type.Array(Type.String(), { uniqueItems: true, description: 'The list of warning messages' }),
    ),
  },
  {
    ref: 'ParsedJqlQuery',
    additionalProperties: false,
    description: 'Details of a parsed JQL query.',
  },
)

export type ParsedJqlQuery = Static<typeof ParsedJqlQuerySchema>

export const ParsedJqlQueriesSchema = Type.Object(
  { queries: Type.Array(ParsedJqlQuerySchema, { description: 'A list of parsed JQL queries.' }) },
  {
    ref: 'ParsedJqlQueries',
    additionalProperties: false,
    description: 'A list of parsed JQL queries.',
  },
)

export type ParsedJqlQueries = Static<typeof ParsedJqlQueriesSchema>

export const PermissionGrantSchema = Type.Object(
  {
    holder: Type.Optional(PermissionHolderSchema),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the permission granted details.', readOnly: true }),
    ),
    permission: Type.Optional(
      Type.String({
        description:
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the permission granted details.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PermissionGrant', description: 'Details about a permission granted to a user or group.' },
)

export type PermissionGrant = Static<typeof PermissionGrantSchema>

export const PermissionGrantsSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional permission grant details in the response.',
        readOnly: true,
      }),
    ),
    permissions: Type.Optional(
      Type.Array(PermissionGrantSchema, { description: 'Permission grants list.', readOnly: true }),
    ),
  },
  {
    ref: 'PermissionGrants',
    additionalProperties: false,
    description: 'List of permission grants.',
  },
)

export type PermissionGrants = Static<typeof PermissionGrantsSchema>

export const PermissionSchemeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description for the permission scheme.' }),
    ),
    expand: Type.Optional(
      Type.String({
        description: 'The expand options available for the permission scheme.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the permission scheme.', readOnly: true }),
    ),
    name: Type.String({ description: 'The name of the permission scheme. Must be unique.' }),
    permissions: Type.Optional(
      Type.Array(PermissionGrantSchema, {
        description:
          'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
      }),
    ),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the permission scheme.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PermissionScheme', description: 'Details of a permission scheme.' },
)

export type PermissionScheme = Static<typeof PermissionSchemeSchema>

export const PermissionSchemesSchema = Type.Object(
  {
    permissionSchemes: Type.Optional(
      Type.Array(PermissionSchemeSchema, {
        description: 'Permission schemes list.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PermissionSchemes',
    additionalProperties: false,
    description: 'List of all permission schemes.',
  },
)

export type PermissionSchemes = Static<typeof PermissionSchemesSchema>

export const UserPermissionSchema = Type.Object(
  {
    deprecatedKey: Type.Optional(
      Type.Boolean({
        description:
          'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the permission.' })),
    havePermission: Type.Optional(
      Type.Boolean({
        description: 'Whether the permission is available to the user in the queried context.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the permission.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('GLOBAL'), Type.Literal('PROJECT')], {
        description: 'The type of the permission.',
      }),
    ),
  },
  { ref: 'UserPermission', description: 'Details of a permission and its availability to a user.' },
)

export type UserPermission = Static<typeof UserPermissionSchema>

export const PermissionsSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Record(Type.String(), UserPermissionSchema, {
        description: 'List of permissions.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Permissions', additionalProperties: false, description: 'Details about permissions.' },
)

export type Permissions = Static<typeof PermissionsSchema>

export const PermissionsKeysBeanSchema = Type.Object(
  { permissions: Type.Array(Type.String(), { description: 'A list of permission keys.' }) },
  { ref: 'PermissionsKeysBean', additionalProperties: false },
)

export type PermissionsKeysBean = Static<typeof PermissionsKeysBeanSchema>

export const ProjectIdentifierBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the project.', readOnly: true })),
    key: Type.Optional(Type.String({ description: 'The key of the project.', readOnly: true })),
  },
  {
    ref: 'ProjectIdentifierBean',
    additionalProperties: false,
    description: 'The identifiers for a project.',
  },
)

export type ProjectIdentifierBean = Static<typeof ProjectIdentifierBeanSchema>

export const PermittedProjectsSchema = Type.Object(
  {
    projects: Type.Optional(
      Type.Array(ProjectIdentifierBeanSchema, {
        description: 'A list of projects.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PermittedProjects',
    additionalProperties: false,
    description: 'A list of projects in which a user is granted permissions.',
  },
)

export type PermittedProjects = Static<typeof PermittedProjectsSchema>

export const PolicySummarySchema = Type.Object(
  {
    appliedProjectIds: Type.Optional(Type.Array(Type.Integer())),
    id: Type.Optional(Type.String()),
    isDefault: Type.Optional(Type.Boolean()),
    policyDescription: Type.Optional(Type.String()),
    policyName: Type.Optional(Type.String()),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'PolicySummary', additionalProperties: false },
)

export type PolicySummary = Static<typeof PolicySummarySchema>

export const PolicySummaryResponseSchema = Type.Object(
  {
    isLast: Type.Optional(Type.Boolean()),
    maxResults: Type.Optional(Type.Integer()),
    nextPageCursor: Type.Optional(Type.String()),
    startAt: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    values: Type.Optional(Type.Array(PolicySummarySchema)),
  },
  { ref: 'PolicySummaryResponse', additionalProperties: false },
)

export type PolicySummaryResponse = Static<typeof PolicySummaryResponseSchema>

export const PreviewRuleConfigurationSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.String({
          description:
            'A transient identifier for this element, unique within this response but not guaranteed to stable across requests.',
        }),
      ),
      parameters: Type.Optional(
        Type.Record(Type.String(), Type.String({ description: 'The parameters of the rule.' }), {
          description: 'The parameters of the rule.',
        }),
      ),
      ruleKey: Type.Optional(Type.String({ description: 'The rule key of the rule.' })),
    },
    {
      ref: 'PreviewRuleConfiguration',
      additionalProperties: false,
      description: 'Rule configuration for workflow transitions.',
    },
  ),
  Type.Null(),
])

export type PreviewRuleConfiguration = Static<typeof PreviewRuleConfigurationSchema>

export const PreviewConditionGroupConfigurationSchema = Type.Cyclic(
  {
    PreviewConditionGroupConfigurationSchema: Type.Union([
      Type.Object(
        {
          conditionGroups: Type.Optional(
            Type.Array(Type.Ref('PreviewConditionGroupConfigurationSchema'), {
              description: 'The nested conditions of the condition group.',
            }),
          ),
          conditions: Type.Optional(
            Type.Array(PreviewRuleConfigurationSchema, {
              description: 'The rules for this condition.',
            }),
          ),
          operation: Type.Optional(
            Type.Union([Type.Literal('ANY'), Type.Literal('ALL')], {
              description:
                'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Condition group configuration for workflow transitions.',
        },
      ),
      Type.Null(),
    ]),
  },
  'PreviewConditionGroupConfigurationSchema',
  { ref: 'PreviewConditionGroupConfiguration' },
)

export type PreviewConditionGroupConfiguration = Static<
  typeof PreviewConditionGroupConfigurationSchema
>

export const PreviewTriggerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the trigger.' })),
    ruleKey: Type.Optional(Type.String({ description: 'The key of the trigger rule.' })),
  },
  {
    ref: 'PreviewTrigger',
    additionalProperties: false,
    description: 'Trigger configuration for workflow transitions.',
  },
)

export type PreviewTrigger = Static<typeof PreviewTriggerSchema>

export const PriorityIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the issue priority.', readOnly: true }) },
  { ref: 'PriorityId', description: 'The ID of an issue priority.' },
)

export type PriorityId = Static<typeof PriorityIdSchema>

export const PrioritySchemeChangesWithoutMappingsSchema = Type.Object(
  {
    ids: Type.Array(Type.Integer({ writeOnly: true }), {
      description: 'Affected entity ids.',
      writeOnly: true,
    }),
  },
  { ref: 'PrioritySchemeChangesWithoutMappings', additionalProperties: false, writeOnly: true },
)

export type PrioritySchemeChangesWithoutMappings = Static<
  typeof PrioritySchemeChangesWithoutMappingsSchema
>

export const TaskProgressBeanJsonNodeSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the task.' })),
    elapsedRuntime: Type.Integer({
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: Type.String({ description: 'The ID of the task.' }),
    lastUpdate: Type.Integer({
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: Type.Optional(
      Type.String({ description: 'Information about the progress of the task.' }),
    ),
    progress: Type.Integer({ description: 'The progress of the task, as a percentage complete.' }),
    result: Type.Optional(JsonNodeSchema),
    self: Type.String({ format: 'uri', description: 'The URL of the task.' }),
    started: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: Type.Union(
      [
        Type.Literal('ENQUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('CANCEL_REQUESTED'),
        Type.Literal('CANCELLED'),
        Type.Literal('DEAD'),
      ],
      { description: 'The status of the task.' },
    ),
    submitted: Type.Integer({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: Type.Integer({ description: 'The ID of the user who submitted the task.' }),
  },
  {
    ref: 'TaskProgressBeanJsonNode',
    additionalProperties: false,
    description: 'Details about a task.',
  },
)

export type TaskProgressBeanJsonNode = Static<typeof TaskProgressBeanJsonNodeSchema>

export const PrioritySchemeIdSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the priority scheme.', readOnly: true }),
    ),
    task: Type.Optional(TaskProgressBeanJsonNodeSchema),
  },
  {
    ref: 'PrioritySchemeId',
    additionalProperties: false,
    description: 'The ID of a priority scheme.',
  },
)

export type PrioritySchemeId = Static<typeof PrioritySchemeIdSchema>

export const ProjectAndIssueTypePairSchema = Type.Object(
  {
    issueTypeId: Type.String({ description: 'The ID of the issue type.' }),
    projectId: Type.String({ description: 'The ID of the project.' }),
  },
  {
    ref: 'ProjectAndIssueTypePair',
    additionalProperties: false,
    description: 'A project and issueType ID pair that identifies a status mapping.',
  },
)

export type ProjectAndIssueTypePair = Static<typeof ProjectAndIssueTypePairSchema>

export const ProjectArchetypeSchema = Type.Object(
  {
    realType: Type.Optional(
      Type.Union([
        Type.Literal('BUSINESS'),
        Type.Literal('SOFTWARE'),
        Type.Literal('PRODUCT_DISCOVERY'),
        Type.Literal('SERVICE_DESK'),
        Type.Literal('CUSTOMER_SERVICE'),
        Type.Literal('OPS'),
      ]),
    ),
    style: Type.Optional(Type.Union([Type.Literal('classic'), Type.Literal('next-gen')])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('BUSINESS'),
        Type.Literal('SOFTWARE'),
        Type.Literal('PRODUCT_DISCOVERY'),
        Type.Literal('SERVICE_DESK'),
        Type.Literal('CUSTOMER_SERVICE'),
        Type.Literal('OPS'),
      ]),
    ),
  },
  { ref: 'ProjectArchetype', additionalProperties: false },
)

export type ProjectArchetype = Static<typeof ProjectArchetypeSchema>

export const ProjectAvatarsSchema = Type.Object(
  {
    custom: Type.Optional(
      Type.Array(AvatarSchema, {
        description: 'List of avatars added to Jira. These avatars may be deleted.',
        readOnly: true,
      }),
    ),
    system: Type.Optional(
      Type.Array(AvatarSchema, {
        description: 'List of avatars included with Jira. These avatars cannot be deleted.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProjectAvatars', additionalProperties: false, description: 'List of project avatars.' },
)

export type ProjectAvatars = Static<typeof ProjectAvatarsSchema>

export const ProjectCustomTemplateCreateRequestDTOSchema = Type.Object(
  {
    details: Type.Optional(CustomTemplatesProjectDetailsSchema),
    template: Type.Optional(CustomTemplateRequestDTOSchema),
  },
  {
    ref: 'ProjectCustomTemplateCreateRequestDTO',
    additionalProperties: false,
    description: 'Request to create a project using a custom template',
  },
)

export type ProjectCustomTemplateCreateRequestDTO = Static<
  typeof ProjectCustomTemplateCreateRequestDTOSchema
>

export const ProjectDataPolicySchema = Type.Object(
  {
    anyContentBlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the project contains any content inaccessible to the requesting application.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ProjectDataPolicy',
    additionalProperties: false,
    description: 'Details about data policy.',
  },
)

export type ProjectDataPolicy = Static<typeof ProjectDataPolicySchema>

export const ProjectWithDataPolicySchema = Type.Object(
  {
    dataPolicy: Type.Optional(ProjectDataPolicySchema),
    id: Type.Optional(Type.Integer({ description: 'The project ID.', readOnly: true })),
  },
  {
    ref: 'ProjectWithDataPolicy',
    additionalProperties: false,
    description: 'Details about data policies for a project.',
  },
)

export type ProjectWithDataPolicy = Static<typeof ProjectWithDataPolicySchema>

export const ProjectDataPoliciesSchema = Type.Object(
  {
    projectDataPolicies: Type.Optional(
      Type.Array(ProjectWithDataPolicySchema, {
        description: 'List of projects with data policies.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ProjectDataPolicies',
    additionalProperties: false,
    description: 'Details about data policies for a list of projects.',
  },
)

export type ProjectDataPolicies = Static<typeof ProjectDataPoliciesSchema>

export const ProjectEmailAddressSchema = Type.Object(
  {
    emailAddress: Type.Optional(Type.String({ description: 'The email address.' })),
    emailAddressStatus: Type.Optional(
      Type.Array(Type.String(), {
        description: 'When using a custom domain, the status of the email address.',
      }),
    ),
  },
  {
    ref: 'ProjectEmailAddress',
    additionalProperties: false,
    description: "A project's sender email address.",
  },
)

export type ProjectEmailAddress = Static<typeof ProjectEmailAddressSchema>

export const ProjectFeatureStateSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('COMING_SOON')], {
        description: 'The feature state.',
      }),
    ),
  },
  {
    ref: 'ProjectFeatureState',
    additionalProperties: false,
    description: 'Details of the feature state.',
  },
)

export type ProjectFeatureState = Static<typeof ProjectFeatureStateSchema>

export const ProjectIdAssociationContextSchema = Type.Intersect(
  [AssociationContextObjectSchema, Type.Object({ identifier: Type.Optional(Type.Integer()) })],
  { ref: 'ProjectIdAssociationContext' },
)

export type ProjectIdAssociationContext = Static<typeof ProjectIdAssociationContextSchema>

export const ProjectIdentifiersSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID of the created project.', readOnly: true }),
    key: Type.String({ description: 'The key of the created project.', readOnly: true }),
    self: Type.String({
      format: 'uri',
      description: 'The URL of the created project.',
      readOnly: true,
    }),
  },
  {
    ref: 'ProjectIdentifiers',
    additionalProperties: false,
    description: 'Identifiers for a project.',
  },
)

export type ProjectIdentifiers = Static<typeof ProjectIdentifiersSchema>

export const ProjectIdsSchema = Type.Object(
  {
    projectIds: Type.Array(Type.String({ writeOnly: true }), {
      description: 'The IDs of projects.',
      writeOnly: true,
    }),
  },
  { ref: 'ProjectIds', additionalProperties: false, description: 'A list of project IDs.' },
)

export type ProjectIds = Static<typeof ProjectIdsSchema>

export const ProjectIssueSecurityLevelsSchema = Type.Object(
  {
    levels: Type.Array(SecurityLevelSchema, {
      description: 'Issue level security items list.',
      readOnly: true,
    }),
  },
  {
    ref: 'ProjectIssueSecurityLevels',
    additionalProperties: false,
    description: 'List of issue level security items in a project.',
  },
)

export type ProjectIssueSecurityLevels = Static<typeof ProjectIssueSecurityLevelsSchema>

export const ProjectIssueTypesHierarchyLevelSchema = Type.Object(
  {
    entityId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        readOnly: true,
      }),
    ),
    issueTypes: Type.Optional(
      Type.Array(IssueTypeInfoSchema, {
        description: 'The list of issue types in the hierarchy level.',
        readOnly: true,
      }),
    ),
    level: Type.Optional(
      Type.Integer({ description: 'The level of the issue type hierarchy level.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue type hierarchy level.', readOnly: true }),
    ),
  },
  {
    ref: 'ProjectIssueTypesHierarchyLevel',
    additionalProperties: false,
    description: 'Details of an issue type hierarchy level.',
  },
)

export type ProjectIssueTypesHierarchyLevel = Static<typeof ProjectIssueTypesHierarchyLevelSchema>

export const ProjectIssueTypeHierarchySchema = Type.Object(
  {
    hierarchy: Type.Optional(
      Type.Array(ProjectIssueTypesHierarchyLevelSchema, {
        description: 'Details of an issue type hierarchy level.',
        readOnly: true,
      }),
    ),
    projectId: Type.Optional(
      Type.Integer({ description: 'The ID of the project.', readOnly: true }),
    ),
  },
  {
    ref: 'ProjectIssueTypeHierarchy',
    additionalProperties: false,
    description: 'The hierarchy of issue types within a project.',
  },
)

export type ProjectIssueTypeHierarchy = Static<typeof ProjectIssueTypeHierarchySchema>

export const ProjectIssueTypeMappingSchema = Type.Object(
  {
    issueTypeId: Type.String({ description: 'The ID of the issue type.', writeOnly: true }),
    projectId: Type.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    ref: 'ProjectIssueTypeMapping',
    additionalProperties: false,
    description: 'The project and issue type mapping.',
    writeOnly: true,
  },
)

export type ProjectIssueTypeMapping = Static<typeof ProjectIssueTypeMappingSchema>

export const ProjectIssueTypeMappingsSchema = Type.Object(
  {
    mappings: Type.Array(ProjectIssueTypeMappingSchema, {
      description: 'The project and issue type mappings.',
      writeOnly: true,
    }),
  },
  {
    ref: 'ProjectIssueTypeMappings',
    additionalProperties: false,
    description: 'The project and issue type mappings.',
  },
)

export type ProjectIssueTypeMappings = Static<typeof ProjectIssueTypeMappingsSchema>

export const ProjectIssueTypeQueryContextSchema = Type.Object(
  {
    issueTypes: Type.Optional(
      Type.Array(Type.String({ description: 'The set of issue type IDs.' }), {
        description: 'The set of issue type IDs.',
      }),
    ),
    project: Type.Optional(Type.String({ description: 'The ID of the project.' })),
  },
  {
    ref: 'ProjectIssueTypeQueryContext',
    additionalProperties: false,
    description: 'Project and issue type context for workflow queries made using issue types.',
  },
)

export type ProjectIssueTypeQueryContext = Static<typeof ProjectIssueTypeQueryContextSchema>

export const ProjectRoleActorsUpdateBeanSchema = Type.Object(
  {
    categorisedActors: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProjectRoleActorsUpdateBean', additionalProperties: false },
)

export type ProjectRoleActorsUpdateBean = Static<typeof ProjectRoleActorsUpdateBeanSchema>

export const ProjectTemplateKeySchema = Type.Object(
  { key: Type.Optional(Type.String()), uuid: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'ProjectTemplateKey', additionalProperties: false },
)

export type ProjectTemplateKey = Static<typeof ProjectTemplateKeySchema>

export const ProjectTemplateModelSchema = Type.Object(
  {
    archetype: Type.Optional(ProjectArchetypeSchema),
    defaultBoardView: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    liveTemplateProjectIdReference: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    projectTemplateKey: Type.Optional(ProjectTemplateKeySchema),
    snapshotTemplate: Type.Optional(Type.Record(Type.String(), Type.Any())),
    templateGenerationOptions: Type.Optional(CustomTemplateOptionsSchema),
    type: Type.Optional(Type.Union([Type.Literal('LIVE'), Type.Literal('SNAPSHOT')])),
  },
  { ref: 'ProjectTemplateModel', additionalProperties: false },
)

export type ProjectTemplateModel = Static<typeof ProjectTemplateModelSchema>

export const ProjectUsageSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The project ID.' })) },
  { ref: 'ProjectUsage', additionalProperties: false, description: 'The project.' },
)

export type ProjectUsage = Static<typeof ProjectUsageSchema>

export const ProjectUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token for the next page of project usages.' }),
    ),
    values: Type.Optional(Type.Array(ProjectUsageSchema, { description: 'The list of projects.' })),
  },
  { ref: 'ProjectUsagePage', additionalProperties: false, description: 'A page of projects.' },
)

export type ProjectUsagePage = Static<typeof ProjectUsagePageSchema>

export const PropertyKeySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the property.', readOnly: true })),
    self: Type.Optional(Type.String({ description: 'The URL of the property.', readOnly: true })),
  },
  { ref: 'PropertyKey', additionalProperties: false, description: 'Property key details.' },
)

export type PropertyKey = Static<typeof PropertyKeySchema>

export const PropertyKeysSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(PropertyKeySchema, { description: 'Property key details.', readOnly: true }),
    ),
  },
  { ref: 'PropertyKeys', additionalProperties: false, description: 'List of property keys.' },
)

export type PropertyKeys = Static<typeof PropertyKeysSchema>

export const StatusMappingSchema = Type.Object(
  {
    issueTypeId: Type.String({ description: 'The ID of the issue type.' }),
    newStatusId: Type.String({ description: 'The ID of the new status.' }),
    statusId: Type.String({ description: 'The ID of the status.' }),
  },
  {
    ref: 'StatusMapping',
    additionalProperties: false,
    description: 'Details about the mapping from a status to a new status for an issue type.',
  },
)

export type StatusMapping = Static<typeof StatusMappingSchema>

export const PublishDraftWorkflowSchemeSchema = Type.Object(
  {
    statusMappings: Type.Optional(
      Type.Array(StatusMappingSchema, {
        uniqueItems: true,
        description: 'Mappings of statuses to new statuses for issue types.',
      }),
    ),
  },
  {
    ref: 'PublishDraftWorkflowScheme',
    additionalProperties: false,
    description: 'Details about the status mappings for publishing a draft workflow scheme.',
  },
)

export type PublishDraftWorkflowScheme = Static<typeof PublishDraftWorkflowSchemeSchema>

export const RedactionJobStatusResponseSchema = Type.Object(
  {
    bulkRedactionResponse: Type.Optional(BulkRedactionResponseSchema),
    jobStatus: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')]),
    ),
  },
  { ref: 'RedactionJobStatusResponse', additionalProperties: false },
)

export type RedactionJobStatusResponse = Static<typeof RedactionJobStatusResponseSchema>

export const StatusSchema = Type.Object(
  {
    icon: Type.Optional(IconSchema),
    resolved: Type.Optional(
      Type.Boolean({
        description:
          'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
      }),
    ),
  },
  { ref: 'Status', description: 'The status of the item.' },
)

export type Status = Static<typeof StatusSchema>

export const RemoteObjectSchema = Type.Object(
  {
    icon: Type.Optional(IconSchema),
    status: Type.Optional(StatusSchema),
    summary: Type.Optional(Type.String({ description: 'The summary details of the item.' })),
    title: Type.String({ description: 'The title of the item.' }),
    url: Type.String({ description: 'The URL of the item.' }),
  },
  { ref: 'RemoteObject', description: 'The linked item.' },
)

export type RemoteObject = Static<typeof RemoteObjectSchema>

export const RemoteIssueLinkSchema = Type.Object(
  {
    application: Type.Optional(ApplicationSchema),
    globalId: Type.Optional(
      Type.String({
        description: 'The global ID of the link, such as the ID of the item on the remote system.',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the link.' })),
    object: Type.Optional(RemoteObjectSchema),
    relationship: Type.Optional(
      Type.String({
        description: 'Description of the relationship between the issue and the linked item.',
      }),
    ),
    self: Type.Optional(Type.String({ format: 'uri', description: 'The URL of the link.' })),
  },
  {
    ref: 'RemoteIssueLink',
    additionalProperties: false,
    description: 'Details of an issue remote link.',
  },
)

export type RemoteIssueLink = Static<typeof RemoteIssueLinkSchema>

export const RemoteIssueLinkIdentifiesSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the remote issue link, such as the ID of the item on the remote system.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the remote issue link.', readOnly: true }),
    ),
  },
  {
    ref: 'RemoteIssueLinkIdentifies',
    additionalProperties: false,
    description: 'Details of the identifiers for a created or updated remote issue link.',
  },
)

export type RemoteIssueLinkIdentifies = Static<typeof RemoteIssueLinkIdentifiesSchema>

export const RemoteIssueLinkRequestSchema = Type.Object(
  {
    application: Type.Optional(ApplicationSchema),
    globalId: Type.Optional(
      Type.String({
        description:
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
      }),
    ),
    object: RemoteObjectSchema,
    relationship: Type.Optional(
      Type.String({
        description:
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
      }),
    ),
  },
  { ref: 'RemoteIssueLinkRequest', description: 'Details of a remote issue link.' },
)

export type RemoteIssueLinkRequest = Static<typeof RemoteIssueLinkRequestSchema>

export const RemoveFieldAssociationsRequestItemSchema = Type.Object(
  {
    schemeIds: Type.Array(
      Type.Integer({ description: 'Set of scheme IDs from which to remove field associations' }),
      {
        uniqueItems: true,
        description: 'Set of scheme IDs from which to remove field associations',
      },
    ),
  },
  {
    ref: 'RemoveFieldAssociationsRequestItem',
    additionalProperties: false,
    description: 'Request item for removing field associations.',
    writeOnly: true,
  },
)

export type RemoveFieldAssociationsRequestItem = Static<
  typeof RemoveFieldAssociationsRequestItemSchema
>

export const RemoveFieldParametersResultErrorSchema = Type.Object(
  { code: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  {
    ref: 'RemoveFieldParametersResultError',
    additionalProperties: false,
    description: 'Error during remove field parameters operation.',
  },
)

export type RemoveFieldParametersResultError = Static<typeof RemoveFieldParametersResultErrorSchema>

export const SuccessOrErrorResultsSchema = Type.Object(
  {
    error: Type.Optional(RemoveFieldParametersResultErrorSchema),
    fieldId: Type.Optional(Type.String()),
    schemeId: Type.Optional(Type.Integer()),
    success: Type.Optional(Type.Boolean()),
    workTypeIds: Type.Optional(Type.Array(Type.Integer(), { uniqueItems: true })),
  },
  { ref: 'SuccessOrErrorResults', additionalProperties: false },
)

export type SuccessOrErrorResults = Static<typeof SuccessOrErrorResultsSchema>

export const RemoveFieldParametersResultSchema = Type.Object(
  { results: Type.Optional(Type.Array(SuccessOrErrorResultsSchema)) },
  {
    ref: 'RemoveFieldParametersResult',
    additionalProperties: false,
    description: 'Result of remove field parameters operation.',
  },
)

export type RemoveFieldParametersResult = Static<typeof RemoveFieldParametersResultSchema>

export const SimpleErrorCollectionSchema = Type.Object(
  {
    errorMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    httpStatusCode: Type.Optional(Type.Integer()),
  },
  { ref: 'SimpleErrorCollection', additionalProperties: false },
)

export type SimpleErrorCollection = Static<typeof SimpleErrorCollectionSchema>

export const RemoveOptionFromIssuesResultSchema = Type.Object(
  {
    errors: Type.Optional(SimpleErrorCollectionSchema),
    modifiedIssues: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The IDs of the modified issues.' }),
    ),
    unmodifiedIssues: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The IDs of the unchanged issues, those issues where errors prevent modification.',
      }),
    ),
  },
  { ref: 'RemoveOptionFromIssuesResult', additionalProperties: false },
)

export type RemoveOptionFromIssuesResult = Static<typeof RemoveOptionFromIssuesResultSchema>

export const ReorderIssuePrioritiesSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        description: "The ID of the priority. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: Type.Array(Type.String({ writeOnly: true }), {
      description: 'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: Type.Optional(
      Type.String({
        description:
          "The position for issue priorities to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'ReorderIssuePriorities',
    additionalProperties: false,
    description: 'Change the order of issue priorities.',
  },
)

export type ReorderIssuePriorities = Static<typeof ReorderIssuePrioritiesSchema>

export const ReorderIssueResolutionsRequestSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        description: "The ID of the resolution. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: Type.Array(Type.String({ writeOnly: true }), {
      description:
        'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: Type.Optional(
      Type.String({
        description:
          "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'ReorderIssueResolutionsRequest',
    additionalProperties: false,
    description: 'Change the order of issue resolutions.',
  },
)

export type ReorderIssueResolutionsRequest = Static<typeof ReorderIssueResolutionsRequestSchema>

export const RequiredMappingByIssueTypeSchema = Type.Object(
  {
    issueTypeId: Type.Optional(Type.String({ description: 'The ID of the issue type.' })),
    statusIds: Type.Optional(
      Type.Array(Type.String({ description: 'The status IDs requiring mapping.' }), {
        uniqueItems: true,
        description: 'The status IDs requiring mapping.',
      }),
    ),
  },
  {
    ref: 'RequiredMappingByIssueType',
    additionalProperties: false,
    description: 'The list of required status mappings by issue type.',
  },
)

export type RequiredMappingByIssueType = Static<typeof RequiredMappingByIssueTypeSchema>

export const RequiredMappingByWorkflowsSchema = Type.Object(
  {
    sourceWorkflowId: Type.Optional(Type.String({ description: 'The ID of the source workflow.' })),
    statusIds: Type.Optional(
      Type.Array(Type.String({ description: 'The status IDs requiring mapping.' }), {
        uniqueItems: true,
        description: 'The status IDs requiring mapping.',
      }),
    ),
    targetWorkflowId: Type.Optional(Type.String({ description: 'The ID of the target workflow.' })),
  },
  {
    ref: 'RequiredMappingByWorkflows',
    additionalProperties: false,
    description: 'The list of required status mappings by workflow.',
  },
)

export type RequiredMappingByWorkflows = Static<typeof RequiredMappingByWorkflowsSchema>

export const ResolutionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the issue resolution.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the issue resolution.' })),
    name: Type.Optional(Type.String({ description: 'The name of the issue resolution.' })),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the issue resolution.' }),
    ),
  },
  {
    ref: 'Resolution',
    additionalProperties: false,
    description: 'Details of an issue resolution.',
  },
)

export type Resolution = Static<typeof ResolutionSchema>

export const ResolutionIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the issue resolution.', readOnly: true }) },
  { ref: 'ResolutionId', description: 'The ID of an issue resolution.' },
)

export type ResolutionId = Static<typeof ResolutionIdSchema>

export const RichTextSchema = Type.Object(
  {
    empty: Type.Optional(Type.Boolean()),
    emptyAdf: Type.Optional(Type.Boolean()),
    finalised: Type.Optional(Type.Boolean()),
    valueSet: Type.Optional(Type.Boolean()),
  },
  { ref: 'RichText' },
)

export type RichText = Static<typeof RichTextSchema>

export const SanitizedJqlQuerySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'The account ID of the user for whom sanitization was performed.',
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(ErrorCollectionSchema),
    initialQuery: Type.Optional(Type.String({ description: 'The initial query.' })),
    sanitizedQuery: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sanitized query, if there were no errors.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SanitizedJqlQuery',
    additionalProperties: false,
    description: 'Details of the sanitized JQL query.',
  },
)

export type SanitizedJqlQuery = Static<typeof SanitizedJqlQuerySchema>

export const SanitizedJqlQueriesSchema = Type.Object(
  {
    queries: Type.Optional(
      Type.Array(SanitizedJqlQuerySchema, { description: 'The list of sanitized JQL queries.' }),
    ),
  },
  {
    ref: 'SanitizedJqlQueries',
    additionalProperties: false,
    description: 'The sanitized JQL queries for the given account IDs.',
  },
)

export type SanitizedJqlQueries = Static<typeof SanitizedJqlQueriesSchema>

export const SaveProjectTemplateRequestSchema = Type.Object(
  {
    projectId: Type.Optional(Type.Integer({ description: 'The ID of the target project' })),
    templateGenerationOptions: Type.Optional(CustomTemplateOptionsSchema),
    templateType: Type.Optional(
      Type.Union([Type.Literal('LIVE'), Type.Literal('SNAPSHOT')], {
        description: 'The type of the template: LIVE | SNAPSHOT',
      }),
    ),
  },
  {
    ref: 'SaveProjectTemplateRequest',
    additionalProperties: false,
    description: 'The request details to generate template from a project',
  },
)

export type SaveProjectTemplateRequest = Static<typeof SaveProjectTemplateRequestSchema>

export const SaveTemplateRequestSchema = Type.Object(
  {
    templateDescription: Type.Optional(
      Type.String({ maxLength: 150, description: 'The description of the template' }),
    ),
    templateFromProjectRequest: Type.Optional(SaveProjectTemplateRequestSchema),
    templateName: Type.Optional(
      Type.String({ maxLength: 50, description: 'The name of the template' }),
    ),
  },
  {
    ref: 'SaveTemplateRequest',
    additionalProperties: false,
    description: 'Request to save a custom template',
  },
)

export type SaveTemplateRequest = Static<typeof SaveTemplateRequestSchema>

export const SaveTemplateResponseSchema = Type.Object(
  { projectTemplateKey: Type.Optional(ProjectTemplateKeySchema) },
  { ref: 'SaveTemplateResponse', additionalProperties: false },
)

export type SaveTemplateResponse = Static<typeof SaveTemplateResponseSchema>

export const ScreenDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      description:
        'The name of the screen. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  { ref: 'ScreenDetails', additionalProperties: false, description: 'Details of a screen.' },
)

export type ScreenDetails = Static<typeof ScreenDetailsSchema>

export const ScreenSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      description:
        'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
    screens: ScreenTypesSchema,
  },
  {
    ref: 'ScreenSchemeDetails',
    additionalProperties: false,
    description: 'Details of a screen scheme.',
  },
)

export type ScreenSchemeDetails = Static<typeof ScreenSchemeDetailsSchema>

export const ScreenSchemeIdSchema = Type.Object(
  { id: Type.Integer({ description: 'The ID of the screen scheme.', readOnly: true }) },
  { ref: 'ScreenSchemeId', additionalProperties: false, description: 'The ID of a screen scheme.' },
)

export type ScreenSchemeId = Static<typeof ScreenSchemeIdSchema>

export const ScreenableFieldSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the screen tab field.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
      }),
    ),
  },
  { ref: 'ScreenableField', additionalProperties: false, description: 'A screen tab field.' },
)

export type ScreenableField = Static<typeof ScreenableFieldSchema>

export const SearchAndReconcileRequestBeanSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description:
          'Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a comma-delimited string of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field\'s value, with the highest numbered item representing the most recent version.\n\nExamples: `"names,changelog"` Returns the display name of each field as well as a list of recent updates to an issue.',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of fields to return for each issue. Use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  `id` Returns only issue IDs.\n *  Any issue field, prefixed with a dash to exclude.\n\nThe default is `id`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: By default, this resource returns IDs only. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      }),
    ),
    fieldsByKeys: Type.Optional(
      Type.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    includeArchivedProjects: Type.Optional(
      Type.Boolean({
        description:
          'Whether to also return issues that belong to archived projects. Archived projects are excluded by default. Requires *Browse projects* permission on the archived project. The default is `false`.',
      }),
    ),
    jql: Type.Optional(
      Type.String({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.\n\n *  Example of an unbounded query: `order by key desc`.\n *  Example of a bounded query: `assignee = currentUser() order by key`.\n\nAdditionally, `orderBy` clause can contain a maximum of 7 fields.',
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items to return per page. To manage page size, API may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only. It returns max 5000 issues.',
        default: 50,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      }),
    ),
    reconcileIssues: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Strong consistency issue ids to be reconciled with search results. Accepts max 50 ids. This list of ids should be consistent with each paginated request across different pages.',
      }),
    ),
  },
  { ref: 'SearchAndReconcileRequestBean', additionalProperties: false },
)

export type SearchAndReconcileRequestBean = Static<typeof SearchAndReconcileRequestBeanSchema>

export const SearchWarningLimitDetailsSchema = Type.Object(
  {
    actual: Type.Optional(
      Type.Integer({
        description: 'The actual number of arguments supplied that exceeded the limit.',
        readOnly: true,
      }),
    ),
    arguments: Type.Optional(
      Type.String({ description: 'The arguments passed to the JQL clause.', readOnly: true }),
    ),
    clause: Type.Optional(
      Type.String({
        description: 'The JQL clause that triggered the limit, e.g. issueHistory().',
        readOnly: true,
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'The maximum number of arguments allowed for the clause.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SearchWarningLimitDetails',
    additionalProperties: false,
    description:
      'Experimental. Structured details about a JQL clause exceeding its argument limit.',
  },
)

export type SearchWarningLimitDetails = Static<typeof SearchWarningLimitDetailsSchema>

export const SearchWarningSchema = Type.Object(
  {
    details: Type.Optional(SearchWarningLimitDetailsSchema),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable explanation of the warning suitable for surfacing to end users.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of warning, e.g. CLAUSE\\_LIMIT\\_EXCEEDED.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SearchWarning',
    additionalProperties: false,
    description: 'Experimental. A warning returned alongside successful search results.',
  },
)

export type SearchWarning = Static<typeof SearchWarningSchema>

export const SearchAndReconcileResultsSchema = Type.Object(
  {
    isLast: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(IssueBeanSchema, {
        description: 'The list of issues found by the search or reconsiliation.',
        readOnly: true,
      }),
    ),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description: 'The ID and name of each field in the search results.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page this token will be null. This token will expire in 7 days.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(
      Type.Record(Type.String(), JsonTypeBeanSchema, {
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(SearchWarningSchema, {
        description:
          'Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and may be absent, empty, or change shape without notice until generally available.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SearchAndReconcileResults',
    additionalProperties: false,
    description: 'The result of a JQL search with issues reconsilation.',
  },
)

export type SearchAndReconcileResults = Static<typeof SearchAndReconcileResultsSchema>

export const SearchAutoCompleteFilterSchema = Type.Object(
  {
    includeCollapsedFields: Type.Optional(
      Type.Boolean({
        description: 'Include collapsed fields for fields that have non-unique names.',
        default: false,
      }),
    ),
    projectIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of project IDs used to filter the visible field details returned.',
      }),
    ),
  },
  {
    ref: 'SearchAutoCompleteFilter',
    additionalProperties: false,
    description: 'Details of how to filter and list search auto complete information.',
  },
)

export type SearchAutoCompleteFilter = Static<typeof SearchAutoCompleteFilterSchema>

export const SearchRequestBeanSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      }),
    ),
    fieldsByKeys: Type.Optional(
      Type.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    jql: Type.Optional(
      Type.String({
        description: 'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.',
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({ description: 'The maximum number of items to return per page.', default: 50 }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description:
          'The index of the first item to return in the page of results (page offset). The base index is `0`.',
      }),
    ),
    validateQuery: Type.Optional(
      Type.Union(
        [
          Type.Literal('strict'),
          Type.Literal('warn'),
          Type.Literal('none'),
          Type.Literal('true'),
          Type.Literal('false'),
        ],
        {
          description:
            'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
        },
      ),
    ),
  },
  { ref: 'SearchRequestBean', additionalProperties: false },
)

export type SearchRequestBean = Static<typeof SearchRequestBeanSchema>

export const SearchResultsSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description:
          'Expand options that include additional search result details in the response.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(IssueBeanSchema, {
        description: 'The list of issues found by the search.',
        readOnly: true,
      }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description: 'The ID and name of each field in the search results.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(
      Type.Record(Type.String(), JsonTypeBeanSchema, {
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of results on the page.', readOnly: true }),
    ),
    warningMessages: Type.Optional(
      Type.Array(Type.String({ readOnly: true }), {
        description: 'Any warnings related to the JQL query.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SearchResults', additionalProperties: false, description: 'The result of a JQL search.' },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SecuritySchemeSchema = Type.Object(
  {
    defaultSecurityLevelId: Type.Optional(
      Type.Integer({ description: 'The ID of the default security level.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the issue security scheme.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the issue security scheme.', readOnly: true }),
    ),
    levels: Type.Optional(Type.Array(SecurityLevelSchema)),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue security scheme.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the issue security scheme.', readOnly: true }),
    ),
  },
  {
    ref: 'SecurityScheme',
    additionalProperties: false,
    description: 'Details about a security scheme.',
  },
)

export type SecurityScheme = Static<typeof SecuritySchemeSchema>

export const SecuritySchemeIdSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the issue security scheme.', readOnly: true }) },
  { ref: 'SecuritySchemeId', description: 'The ID of the issue security scheme.' },
)

export type SecuritySchemeId = Static<typeof SecuritySchemeIdSchema>

export const SecuritySchemeMembersRequestSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Array(SecuritySchemeLevelMemberBeanSchema, {
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    securitySchemeLevelMembers: Type.Unknown(),
  },
  {
    ref: 'SecuritySchemeMembersRequest',
    additionalProperties: false,
    description: 'Details of issue security scheme level new members.',
  },
)

export type SecuritySchemeMembersRequest = Static<typeof SecuritySchemeMembersRequestSchema>

export const SecuritySchemesSchema = Type.Object(
  {
    issueSecuritySchemes: Type.Optional(
      Type.Array(SecuritySchemeSchema, {
        description: 'List of security schemes.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SecuritySchemes', additionalProperties: false, description: 'List of security schemes.' },
)

export type SecuritySchemes = Static<typeof SecuritySchemesSchema>

export const ServerInformationSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String({ description: 'The base URL of the Jira instance.' })),
    buildDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the Jira version was built.',
      }),
    ),
    buildNumber: Type.Optional(
      Type.Integer({ description: 'The build number of the Jira version.' }),
    ),
    deploymentType: Type.Optional(
      Type.String({
        description: 'The type of server deployment. This is always returned as *Cloud*.',
      }),
    ),
    displayUrl: Type.Optional(
      Type.String({ description: 'The display URL of the Jira instance.' }),
    ),
    displayUrlConfluence: Type.Optional(
      Type.String({ description: 'The display URL of Confluence.' }),
    ),
    displayUrlServicedeskHelpCenter: Type.Optional(
      Type.String({ description: 'The display URL of the Servicedesk Help Center.' }),
    ),
    healthChecks: Type.Optional(
      Type.Array(HealthCheckResultSchema, {
        description: 'Jira instance health check results. Deprecated and no longer returned.',
      }),
    ),
    scmInfo: Type.Optional(
      Type.String({ description: 'The unique identifier of the Jira version.' }),
    ),
    serverTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time in Jira when this request was responded to.',
      }),
    ),
    serverTimeZone: Type.Optional(
      Type.String({
        description:
          'The default timezone of the Jira server. In a format known as Olson Time Zones, IANA Time Zones or TZ Database Time Zones.',
      }),
    ),
    serverTitle: Type.Optional(Type.String({ description: 'The name of the Jira instance.' })),
    version: Type.Optional(Type.String({ description: 'The version of Jira.' })),
    versionNumbers: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The major, minor, and revision version numbers of the Jira version.',
      }),
    ),
  },
  {
    ref: 'ServerInformation',
    additionalProperties: false,
    description: 'Details about the Jira instance.',
  },
)

export type ServerInformation = Static<typeof ServerInformationSchema>

export const ServiceManagementNavigationInfoSchema = Type.Object(
  {
    queueCategory: Type.Optional(Type.String()),
    queueId: Type.Optional(Type.Integer()),
    queueName: Type.Optional(Type.String()),
  },
  { ref: 'ServiceManagementNavigationInfo' },
)

export type ServiceManagementNavigationInfo = Static<typeof ServiceManagementNavigationInfoSchema>

export const ServiceRegistryTierSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'tier description' }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'tier ID' })),
    level: Type.Optional(Type.Integer({ description: 'tier level' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'tier name' }), Type.Null()])),
    nameKey: Type.Optional(
      Type.String({
        description: 'name key of the tier',
        examples: ['service-registry.tier1.name'],
      }),
    ),
  },
  { ref: 'ServiceRegistryTier' },
)

export type ServiceRegistryTier = Static<typeof ServiceRegistryTierSchema>

export const ServiceRegistrySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ description: 'service description' }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'service ID' })),
    name: Type.Optional(Type.String({ description: 'service name' })),
    organizationId: Type.Optional(Type.String({ description: 'organization ID' })),
    revision: Type.Optional(Type.String({ description: 'service revision' })),
    serviceTier: Type.Optional(ServiceRegistryTierSchema),
  },
  { ref: 'ServiceRegistry' },
)

export type ServiceRegistry = Static<typeof ServiceRegistrySchema>

export const SetDefaultLevelsRequestSchema = Type.Object(
  {
    defaultValues: Type.Array(DefaultLevelValueSchema, {
      description: 'List of objects with issue security scheme ID and new default level ID.',
      writeOnly: true,
    }),
  },
  { ref: 'SetDefaultLevelsRequest', description: 'Details of new default levels.' },
)

export type SetDefaultLevelsRequest = Static<typeof SetDefaultLevelsRequestSchema>

export const SetDefaultPriorityRequestSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
      writeOnly: true,
    }),
  },
  {
    ref: 'SetDefaultPriorityRequest',
    additionalProperties: false,
    description: 'The new default issue priority.',
  },
)

export type SetDefaultPriorityRequest = Static<typeof SetDefaultPriorityRequestSchema>

export const SetDefaultResolutionRequestSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
      writeOnly: true,
    }),
  },
  {
    ref: 'SetDefaultResolutionRequest',
    additionalProperties: false,
    description: 'The new default issue resolution.',
  },
)

export type SetDefaultResolutionRequest = Static<typeof SetDefaultResolutionRequestSchema>

export const SetProjectPoliciesRequestSchema = Type.Object(
  { policyIds: Type.Optional(Type.Array(Type.String())) },
  { ref: 'SetProjectPoliciesRequest', additionalProperties: false },
)

export type SetProjectPoliciesRequest = Static<typeof SetProjectPoliciesRequestSchema>

export const SharePermissionInputBeanSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      }),
    ),
    groupId: Type.Optional(
      Type.String({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
      }),
    ),
    groupname: Type.Optional(
      Type.String({
        description:
          'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'The ID of the project to share the filter with. Set `type` to `project`.',
      }),
    ),
    projectRoleId: Type.Optional(
      Type.String({
        description:
          'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
      }),
    ),
    rights: Type.Optional(Type.Integer({ description: 'The rights for the share permission.' })),
    type: Type.Union(
      [
        Type.Literal('user'),
        Type.Literal('project'),
        Type.Literal('group'),
        Type.Literal('projectRole'),
        Type.Literal('global'),
        Type.Literal('authenticated'),
      ],
      {
        description:
          'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
      },
    ),
  },
  { ref: 'SharePermissionInputBean', additionalProperties: false },
)

export type SharePermissionInputBean = Static<typeof SharePermissionInputBeanSchema>

export const SimpleApplicationPropertyBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the application property.' })),
    value: Type.Optional(Type.String({ description: 'The new value.' })),
  },
  { ref: 'SimpleApplicationPropertyBean', additionalProperties: false },
)

export type SimpleApplicationPropertyBean = Static<typeof SimpleApplicationPropertyBeanSchema>

export const SoftwareNavigationInfoSchema = Type.Object(
  {
    boardId: Type.Optional(Type.Integer()),
    boardName: Type.Optional(Type.String()),
    simpleBoard: Type.Optional(Type.Boolean()),
    totalBoardsInProject: Type.Optional(Type.Integer()),
  },
  { ref: 'SoftwareNavigationInfo' },
)

export type SoftwareNavigationInfo = Static<typeof SoftwareNavigationInfoSchema>

export const StatePolicyRuleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    domain: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Record(Type.String(), Type.Any())),
    ruleId: Type.Optional(Type.String()),
    ruleTypeId: Type.Optional(Type.String()),
  },
  { ref: 'StatePolicyRule', additionalProperties: false },
)

export type StatePolicyRule = Static<typeof StatePolicyRuleSchema>

export const StatePolicyDocumentSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    isDefault: Type.Optional(Type.Boolean()),
    policyDescription: Type.Optional(Type.String()),
    policyName: Type.Optional(Type.String()),
    rulesByDomain: Type.Optional(Type.Record(Type.String(), Type.Array(StatePolicyRuleSchema))),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'StatePolicyDocument', additionalProperties: false },
)

export type StatePolicyDocument = Static<typeof StatePolicyDocumentSchema>

export const StatusCreateSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    name: Type.String({ maxLength: 255, description: 'The name of the status.' }),
    statusCategory: Type.Union(
      [Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')],
      { description: 'The category of the status.' },
    ),
  },
  {
    ref: 'StatusCreate',
    additionalProperties: false,
    description: 'Details of the status being created.',
  },
)

export type StatusCreate = Static<typeof StatusCreateSchema>

export const StatusCreateRequestSchema = Type.Object(
  {
    scope: StatusScopeSchema,
    statuses: Type.Array(StatusCreateSchema, {
      description: 'Details of the statuses being created.',
    }),
  },
  {
    ref: 'StatusCreateRequest',
    additionalProperties: false,
    description: 'Details of the statuses being created and their scope.',
  },
)

export type StatusCreateRequest = Static<typeof StatusCreateRequestSchema>

export const StatusLayoutUpdateSchema = Type.Object(
  {
    approvalConfiguration: Type.Optional(ApprovalConfigurationSchema),
    layout: Type.Optional(WorkflowLayoutSchema),
    properties: Type.Record(
      Type.String(),
      Type.String({ description: 'The properties for this status layout.' }),
      { description: 'The properties for this status layout.' },
    ),
    statusReference: Type.String({
      description: 'A unique ID which the status will use to refer to this layout configuration.',
    }),
  },
  { ref: 'StatusLayoutUpdate', description: 'The statuses associated with this workflow.' },
)

export type StatusLayoutUpdate = Static<typeof StatusLayoutUpdateSchema>

export const StatusMigrationSchema = Type.Object(
  {
    newStatusReference: Type.String({ description: 'The new status ID.' }),
    oldStatusReference: Type.String({ description: 'The old status ID.' }),
  },
  { ref: 'StatusMigration', description: 'The mapping of old to new status ID.' },
)

export type StatusMigration = Static<typeof StatusMigrationSchema>

export const StatusMappingDTOSchema = Type.Object(
  {
    issueTypeId: Type.String({ description: 'The issue type for the status mapping.' }),
    projectId: Type.String({ description: 'The project for the status mapping.' }),
    statusMigrations: Type.Array(StatusMigrationSchema, {
      description:
        'The list of old and new status ID mappings for the specified project and issue type.',
    }),
  },
  {
    ref: 'StatusMappingDTO',
    description: 'The mapping of old to new status ID for a specific project and issue type.',
  },
)

export type StatusMappingDTO = Static<typeof StatusMappingDTOSchema>

export const StatusMetadataSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union([Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')], {
        description: 'The category of the status.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the status.' })),
    name: Type.Optional(Type.String({ description: 'The name of the status.' })),
  },
  {
    ref: 'StatusMetadata',
    additionalProperties: false,
    description: 'The details of the statuses in the associated workflows.',
  },
)

export type StatusMetadata = Static<typeof StatusMetadataSchema>

export const StatusProjectIssueTypeUsageSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The issue type ID.' })) },
  {
    ref: 'StatusProjectIssueTypeUsage',
    additionalProperties: false,
    description: 'The list of issue types.',
  },
)

export type StatusProjectIssueTypeUsage = Static<typeof StatusProjectIssueTypeUsageSchema>

export const StatusProjectIssueTypeUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: Type.Optional(
      Type.Array(StatusProjectIssueTypeUsageSchema, { description: 'The list of issue types.' }),
    ),
  },
  {
    ref: 'StatusProjectIssueTypeUsagePage',
    additionalProperties: false,
    description: 'A page of issue types.',
  },
)

export type StatusProjectIssueTypeUsagePage = Static<typeof StatusProjectIssueTypeUsagePageSchema>

export const StatusProjectIssueTypeUsageDTOSchema = Type.Object(
  {
    issueTypes: Type.Optional(StatusProjectIssueTypeUsagePageSchema),
    projectId: Type.Optional(Type.String({ description: 'The project ID.' })),
    statusId: Type.Optional(Type.String({ description: 'The status ID.' })),
  },
  {
    ref: 'StatusProjectIssueTypeUsageDTO',
    additionalProperties: false,
    description: 'The issue types using this status in a project.',
  },
)

export type StatusProjectIssueTypeUsageDTO = Static<typeof StatusProjectIssueTypeUsageDTOSchema>

export const StatusProjectUsageSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The project ID.' })) },
  { ref: 'StatusProjectUsage', additionalProperties: false, description: 'The project.' },
)

export type StatusProjectUsage = Static<typeof StatusProjectUsageSchema>

export const StatusProjectUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: Type.Optional(
      Type.Array(StatusProjectUsageSchema, { description: 'The list of projects.' }),
    ),
  },
  {
    ref: 'StatusProjectUsagePage',
    additionalProperties: false,
    description: 'A page of projects.',
  },
)

export type StatusProjectUsagePage = Static<typeof StatusProjectUsagePageSchema>

export const StatusProjectUsageDTOSchema = Type.Object(
  {
    projects: Type.Optional(StatusProjectUsagePageSchema),
    statusId: Type.Optional(Type.String({ description: 'The status ID.' })),
  },
  {
    ref: 'StatusProjectUsageDTO',
    additionalProperties: false,
    description: 'The projects using this status.',
  },
)

export type StatusProjectUsageDTO = Static<typeof StatusProjectUsageDTOSchema>

export const StatusUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    id: Type.String({ description: 'The ID of the status.' }),
    name: Type.String({ description: 'The name of the status.' }),
    statusCategory: Type.Union(
      [Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')],
      { description: 'The category of the status.' },
    ),
  },
  { ref: 'StatusUpdate', description: 'Details of the status being updated.' },
)

export type StatusUpdate = Static<typeof StatusUpdateSchema>

export const StatusUpdateRequestSchema = Type.Object(
  {
    statuses: Type.Array(StatusUpdateSchema, {
      description: 'The list of statuses that will be updated.',
    }),
  },
  {
    ref: 'StatusUpdateRequest',
    additionalProperties: false,
    description: 'The list of statuses that will be updated.',
  },
)

export type StatusUpdateRequest = Static<typeof StatusUpdateRequestSchema>

export const StatusWorkflowUsageWorkflowSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The workflow ID.' })) },
  { ref: 'StatusWorkflowUsageWorkflow', additionalProperties: false, description: 'The worflow.' },
)

export type StatusWorkflowUsageWorkflow = Static<typeof StatusWorkflowUsageWorkflowSchema>

export const StatusWorkflowUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: Type.Optional(
      Type.Array(StatusWorkflowUsageWorkflowSchema, { description: 'The list of statuses.' }),
    ),
  },
  {
    ref: 'StatusWorkflowUsagePage',
    additionalProperties: false,
    description: 'A page of workflows.',
  },
)

export type StatusWorkflowUsagePage = Static<typeof StatusWorkflowUsagePageSchema>

export const StatusWorkflowUsageDTOSchema = Type.Object(
  {
    statusId: Type.Optional(Type.String({ description: 'The status ID.' })),
    workflows: Type.Optional(StatusWorkflowUsagePageSchema),
  },
  {
    ref: 'StatusWorkflowUsageDTO',
    additionalProperties: false,
    description: 'Workflows using the status.',
  },
)

export type StatusWorkflowUsageDTO = Static<typeof StatusWorkflowUsageDTOSchema>

export const StatusesPerWorkflowSchema = Type.Object(
  {
    initialStatusId: Type.Optional(
      Type.String({ description: 'The ID of the initial status for the workflow.' }),
    ),
    statuses: Type.Optional(
      Type.Array(Type.String({ description: 'The status IDs associated with the workflow.' }), {
        uniqueItems: true,
        description: 'The status IDs associated with the workflow.',
      }),
    ),
    workflowId: Type.Optional(Type.String({ description: 'The ID of the workflow.' })),
  },
  {
    ref: 'StatusesPerWorkflow',
    additionalProperties: false,
    description: 'The statuses associated with each workflow.',
  },
)

export type StatusesPerWorkflow = Static<typeof StatusesPerWorkflowSchema>

export const StreamingResponseBodySchema = Type.Object(
  {},
  { ref: 'StreamingResponseBody', additionalProperties: false },
)

export type StreamingResponseBody = Static<typeof StreamingResponseBodySchema>

export const StringListSchema = Type.Object({}, { ref: 'StringList', additionalProperties: false })

export type StringList = Static<typeof StringListSchema>

export const SubmittedBulkOperationSchema = Type.Object(
  { taskId: Type.Optional(Type.String()) },
  { ref: 'SubmittedBulkOperation', additionalProperties: false },
)

export type SubmittedBulkOperation = Static<typeof SubmittedBulkOperationSchema>

export const SuggestedMappingsForPrioritiesRequestBeanSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.Integer({ writeOnly: true }), {
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      }),
    ),
    remove: Type.Optional(
      Type.Array(Type.Integer({ writeOnly: true }), {
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'SuggestedMappingsForPrioritiesRequestBean',
    additionalProperties: false,
    description:
      "Details of changes to a priority scheme's priorities that require suggested priority mappings.",
    writeOnly: true,
  },
)

export type SuggestedMappingsForPrioritiesRequestBean = Static<
  typeof SuggestedMappingsForPrioritiesRequestBeanSchema
>

export const SuggestedMappingsForProjectsRequestBeanSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.Integer({ writeOnly: true }), {
        description: 'The ids of projects being added to the scheme.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'SuggestedMappingsForProjectsRequestBean',
    additionalProperties: false,
    description:
      "Details of changes to a priority scheme's projects that require suggested priority mappings.",
    writeOnly: true,
  },
)

export type SuggestedMappingsForProjectsRequestBean = Static<
  typeof SuggestedMappingsForProjectsRequestBeanSchema
>

export const SuggestedMappingsRequestBeanSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        writeOnly: true,
      }),
    ),
    priorities: Type.Optional(SuggestedMappingsForPrioritiesRequestBeanSchema),
    projects: Type.Optional(SuggestedMappingsForProjectsRequestBeanSchema),
    schemeId: Type.Optional(
      Type.Integer({ description: 'The id of the priority scheme.', writeOnly: true }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'SuggestedMappingsRequestBean',
    additionalProperties: false,
    description:
      'Details of changes to a priority scheme that require suggested priority mappings.',
  },
)

export type SuggestedMappingsRequestBean = Static<typeof SuggestedMappingsRequestBeanSchema>

export const SystemAvatarsSchema = Type.Object(
  {
    system: Type.Optional(
      Type.Array(AvatarSchema, { description: 'A list of avatar details.', readOnly: true }),
    ),
  },
  { ref: 'SystemAvatars', additionalProperties: false, description: 'List of system avatars.' },
)

export type SystemAvatars = Static<typeof SystemAvatarsSchema>

export const TaskProgressSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the task.' })),
    elapsedRuntime: Type.Integer({
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp recording when the task was finished.',
      }),
    ),
    id: Type.String({ description: 'The ID of the task.' }),
    lastUpdate: Type.String({
      format: 'date-time',
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: Type.Optional(
      Type.String({ description: 'Information about the progress of the task.' }),
    ),
    progress: Type.Integer({ description: 'The progress of the task, as a percentage complete.' }),
    result: Type.Optional(Type.Any({ description: 'The result of the task execution.' })),
    self: Type.String({ format: 'uri', description: 'The URL of the task.' }),
    started: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp recording when the task was started.',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('ENQUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('CANCEL_REQUESTED'),
        Type.Literal('CANCELLED'),
        Type.Literal('DEAD'),
      ],
      { description: 'The status of the task.' },
    ),
    submitted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp recording when the task was submitted.',
      }),
    ),
    submittedBy: Type.Integer({ description: 'The ID of the user who submitted the task.' }),
  },
  { ref: 'TaskProgress', description: 'Details about a task.' },
)

export type TaskProgress = Static<typeof TaskProgressSchema>

export const TaskProgressBeanObjectSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the task.' })),
    elapsedRuntime: Type.Integer({
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: Type.String({ description: 'The ID of the task.' }),
    lastUpdate: Type.Integer({
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: Type.Optional(
      Type.String({ description: 'Information about the progress of the task.' }),
    ),
    progress: Type.Integer({ description: 'The progress of the task, as a percentage complete.' }),
    result: Type.Optional(Type.Any({ description: 'The result of the task execution.' })),
    self: Type.String({ format: 'uri', description: 'The URL of the task.' }),
    started: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: Type.Union(
      [
        Type.Literal('ENQUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('CANCEL_REQUESTED'),
        Type.Literal('CANCELLED'),
        Type.Literal('DEAD'),
      ],
      { description: 'The status of the task.' },
    ),
    submitted: Type.Integer({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: Type.Integer({ description: 'The ID of the user who submitted the task.' }),
  },
  {
    ref: 'TaskProgressBeanObject',
    additionalProperties: false,
    description: 'Details about a task.',
  },
)

export type TaskProgressBeanObject = Static<typeof TaskProgressBeanObjectSchema>

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the task.' })),
    elapsedRuntime: Type.Integer({
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: Type.String({ description: 'The ID of the task.' }),
    lastUpdate: Type.Integer({
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: Type.Optional(
      Type.String({ description: 'Information about the progress of the task.' }),
    ),
    progress: Type.Integer({ description: 'The progress of the task, as a percentage complete.' }),
    result: Type.Optional(RemoveOptionFromIssuesResultSchema),
    self: Type.String({ format: 'uri', description: 'The URL of the task.' }),
    started: Type.Optional(
      Type.Integer({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: Type.Union(
      [
        Type.Literal('ENQUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('CANCEL_REQUESTED'),
        Type.Literal('CANCELLED'),
        Type.Literal('DEAD'),
      ],
      { description: 'The status of the task.' },
    ),
    submitted: Type.Integer({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: Type.Integer({ description: 'The ID of the user who submitted the task.' }),
  },
  {
    ref: 'TaskProgressBeanRemoveOptionFromIssuesResult',
    additionalProperties: false,
    description: 'Details about a task.',
  },
)

export type TaskProgressBeanRemoveOptionFromIssuesResult = Static<
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema
>

export const TimeTrackingProviderSchema = Type.Object(
  {
    key: Type.String({
      description: 'The key for the time tracking provider. For example, *JIRA*.',
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimeTrackingProvider',
    additionalProperties: false,
    description: 'Details about the time tracking provider.',
  },
)

export type TimeTrackingProvider = Static<typeof TimeTrackingProviderSchema>

export const TransitionLinkSchema = Type.Object(
  {
    fromPort: Type.Optional(Type.Integer({ description: 'The from port number.' })),
    fromStatusReference: Type.Optional(Type.String({ description: 'The from status reference.' })),
    toPort: Type.Optional(Type.Integer({ description: 'The to port number.' })),
  },
  {
    ref: 'TransitionLink',
    additionalProperties: false,
    description: 'Link information for workflow transitions.',
  },
)

export type TransitionLink = Static<typeof TransitionLinkSchema>

export const TransitionPreviewSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(PreviewRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: Type.Optional(PreviewConditionGroupConfigurationSchema),
    customIssueEventId: Type.Optional(
      Type.String({ description: 'The custom issue event ID for the transition.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the transition.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the transition.' })),
    links: Type.Optional(
      Type.Array(TransitionLinkSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the transition.' })),
    toStatusReference: Type.Optional(
      Type.String({ description: 'The status the transition goes to.' }),
    ),
    transitionScreen: Type.Optional(PreviewRuleConfigurationSchema),
    triggers: Type.Optional(
      Type.Array(PreviewTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('INITIAL'), Type.Literal('GLOBAL'), Type.Literal('DIRECTED')], {
        description: 'The transition type.',
      }),
    ),
    validators: Type.Optional(
      Type.Array(PreviewRuleConfigurationSchema, {
        description: 'The validators of the transition.',
      }),
    ),
  },
  {
    ref: 'TransitionPreview',
    additionalProperties: false,
    description: 'Details about a workflow transition in preview context.',
  },
)

export type TransitionPreview = Static<typeof TransitionPreviewSchema>

export const TransitionUpdateDTOSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(WorkflowRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: Type.Optional(ConditionGroupUpdateSchema),
    customIssueEventId: Type.Optional(
      Type.String({ description: 'The custom event ID of the transition.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the transition.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the transition.' })),
    links: Type.Optional(
      Type.Array(WorkflowTransitionLinksSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the transition.' })),
    properties: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'The properties of the transition.' }),
        { description: 'The properties of the transition.' },
      ),
    ),
    toStatusReference: Type.Optional(
      Type.String({ description: 'The status the transition goes to.' }),
    ),
    transitionScreen: Type.Optional(WorkflowRuleConfigurationSchema),
    triggers: Type.Optional(
      Type.Array(WorkflowTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('INITIAL'), Type.Literal('GLOBAL'), Type.Literal('DIRECTED')], {
        description: 'The transition type.',
      }),
    ),
    validators: Type.Optional(
      Type.Array(WorkflowRuleConfigurationSchema, {
        description: 'The validators of the transition.',
      }),
    ),
  },
  { ref: 'TransitionUpdateDTO', description: 'The transition update data.' },
)

export type TransitionUpdateDTO = Static<typeof TransitionUpdateDTOSchema>

export const TransitionsSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional transitions details in the response.',
        readOnly: true,
      }),
    ),
    transitions: Type.Optional(
      Type.Array(IssueTransitionSchema, {
        description: 'List of issue transitions.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Transitions', additionalProperties: false, description: 'List of issue transitions.' },
)

export type Transitions = Static<typeof TransitionsSchema>

export const UiModificationIdentifiersSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the UI modification.', readOnly: true }),
    self: Type.String({ description: 'The URL of the UI modification.', readOnly: true }),
  },
  {
    ref: 'UiModificationIdentifiers',
    additionalProperties: false,
    description: 'Identifiers for a UI modification.',
  },
)

export type UiModificationIdentifiers = Static<typeof UiModificationIdentifiersSchema>

export const UnrestrictedUserEmailSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'The accountId of the user' })),
    email: Type.Optional(Type.String({ description: 'The email of the user' })),
  },
  { ref: 'UnrestrictedUserEmail' },
)

export type UnrestrictedUserEmail = Static<typeof UnrestrictedUserEmailSchema>

export const UpdateCustomFieldDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the custom field. The maximum length is 40000 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
      }),
    ),
    searcherKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:daterange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:datetimerange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:exactnumber'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:numberrange'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:textsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher'),
          Type.Literal('com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher'),
        ],
        {
          description:
            'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
        },
      ),
    ),
  },
  {
    ref: 'UpdateCustomFieldDetails',
    additionalProperties: false,
    description: 'Details of a custom field.',
    writeOnly: true,
  },
)

export type UpdateCustomFieldDetails = Static<typeof UpdateCustomFieldDetailsSchema>

export const UpdateDefaultProjectClassificationBeanSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the project classification.' }) },
  {
    ref: 'UpdateDefaultProjectClassificationBean',
    additionalProperties: false,
    description: 'The request for updating the default project classification level.',
  },
)

export type UpdateDefaultProjectClassificationBean = Static<
  typeof UpdateDefaultProjectClassificationBeanSchema
>

export const UpdateDefaultScreenSchemeSchema = Type.Object(
  { screenSchemeId: Type.String({ description: 'The ID of the screen scheme.', writeOnly: true }) },
  {
    ref: 'UpdateDefaultScreenScheme',
    additionalProperties: false,
    description: 'The ID of a screen scheme.',
  },
)

export type UpdateDefaultScreenScheme = Static<typeof UpdateDefaultScreenSchemeSchema>

export const UpdateFieldAssociationSchemeLinksBeanSchema = Type.Object(
  { associations: Type.Optional(Type.String()), projects: Type.Optional(Type.String()) },
  { ref: 'UpdateFieldAssociationSchemeLinksBean', additionalProperties: false },
)

export type UpdateFieldAssociationSchemeLinksBean = Static<
  typeof UpdateFieldAssociationSchemeLinksBeanSchema
>

export const UpdateFieldAssociationSchemeRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description value to update' })),
    name: Type.Optional(Type.String({ description: 'The name value to update' })),
  },
  {
    ref: 'UpdateFieldAssociationSchemeRequest',
    additionalProperties: false,
    description: 'Request object for updating an existing field association scheme.',
    writeOnly: true,
  },
)

export type UpdateFieldAssociationSchemeRequest = Static<
  typeof UpdateFieldAssociationSchemeRequestSchema
>

export const UpdateFieldAssociationSchemeResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(UpdateFieldAssociationSchemeLinksBeanSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'UpdateFieldAssociationSchemeResponse',
    additionalProperties: false,
    description:
      'Response object after successfully updating an existing field association scheme.',
  },
)

export type UpdateFieldAssociationSchemeResponse = Static<
  typeof UpdateFieldAssociationSchemeResponseSchema
>

export const UpdateFieldAssociationsRequestItemSchema = Type.Object(
  {
    restrictedToWorkTypes: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
        }),
        {
          uniqueItems: true,
          description:
            '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
        },
      ),
    ),
    schemeIds: Type.Array(Type.Integer({ description: 'Scheme IDs to associate field with' }), {
      uniqueItems: true,
      description: 'Scheme IDs to associate field with',
    }),
  },
  {
    ref: 'UpdateFieldAssociationsRequestItem',
    additionalProperties: false,
    description: 'Represents an association between a field and its operations.',
    writeOnly: true,
  },
)

export type UpdateFieldAssociationsRequestItem = Static<
  typeof UpdateFieldAssociationsRequestItemSchema
>

export const UpdateFieldConfigurationSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'The description of the field configuration scheme.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 255,
      description: 'The name of the field configuration scheme. The name must be unique.',
      writeOnly: true,
    }),
  },
  {
    ref: 'UpdateFieldConfigurationSchemeDetails',
    additionalProperties: false,
    description: 'The details of the field configuration scheme.',
  },
)

export type UpdateFieldConfigurationSchemeDetails = Static<
  typeof UpdateFieldConfigurationSchemeDetailsSchema
>

export const UpdateFieldSchemeParametersPartialFailureSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    fieldId: Type.String(),
    schemeId: Type.Integer(),
    success: Type.Boolean(),
    workTypeId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'UpdateFieldSchemeParametersPartialFailure',
    additionalProperties: false,
    description:
      'Result of updating field scheme parameters for a specific field, scheme, and optional work type.',
  },
)

export type UpdateFieldSchemeParametersPartialFailure = Static<
  typeof UpdateFieldSchemeParametersPartialFailureSchema
>

export const UpdateFieldSchemeParametersRequestSchema = Type.Object(
  {
    parameters: Type.Optional(FieldsSchemeItemParameterSchema),
    schemeIds: Type.Optional(
      Type.Array(Type.Integer({ description: 'The list of field scheme IDs to update' }), {
        description: 'The list of field scheme IDs to update',
      }),
    ),
    workTypeParameters: Type.Optional(
      Type.Array(FieldsSchemeItemWorkTypeParameterSchema, {
        description:
          'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
      }),
    ),
  },
  {
    ref: 'UpdateFieldSchemeParametersRequest',
    additionalProperties: false,
    description:
      'Request bean for updating field scheme parameters across multiple schemes and work types.',
    writeOnly: true,
  },
)

export type UpdateFieldSchemeParametersRequest = Static<
  typeof UpdateFieldSchemeParametersRequestSchema
>

export const UpdateFieldSchemeParametersResponseSchema = Type.Object(
  { results: Type.Array(UpdateFieldSchemeParametersPartialFailureSchema, { uniqueItems: true }) },
  {
    ref: 'UpdateFieldSchemeParametersResponse',
    additionalProperties: false,
    description: 'Response bean for field scheme parameter update operations.',
  },
)

export type UpdateFieldSchemeParametersResponse = Static<
  typeof UpdateFieldSchemeParametersResponseSchema
>

export const UpdateIssueSecurityLevelDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 60,
        description: 'The name of the issue security scheme level. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateIssueSecurityLevelDetails',
    description: 'Details of issue security scheme level.',
  },
)

export type UpdateIssueSecurityLevelDetails = Static<typeof UpdateIssueSecurityLevelDetailsSchema>

export const UpdateIssueSecuritySchemeRequestBeanSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the security scheme scheme.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 60,
        description: 'The name of the security scheme scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'UpdateIssueSecuritySchemeRequestBean', additionalProperties: false },
)

export type UpdateIssueSecuritySchemeRequestBean = Static<
  typeof UpdateIssueSecuritySchemeRequestBeanSchema
>

export const UpdateNotificationSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The description of the notification scheme.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The name of the notification scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'UpdateNotificationSchemeDetails', description: 'Details of a notification scheme.' },
)

export type UpdateNotificationSchemeDetails = Static<typeof UpdateNotificationSchemeDetailsSchema>

export const UpdatePrioritiesInSchemeRequestBeanSchema = Type.Object(
  {
    add: Type.Optional(PrioritySchemeChangesWithoutMappingsSchema),
    remove: Type.Optional(PrioritySchemeChangesWithoutMappingsSchema),
  },
  {
    ref: 'UpdatePrioritiesInSchemeRequestBean',
    description: 'Update priorities in a scheme',
    writeOnly: true,
  },
)

export type UpdatePrioritiesInSchemeRequestBean = Static<
  typeof UpdatePrioritiesInSchemeRequestBeanSchema
>

export const UpdatePriorityDetailsSchema = Type.Object(
  {
    avatarId: Type.Optional(
      Type.Integer({
        description:
          'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The description of the priority.',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    iconUrl: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('/images/icons/priorities/blocker.png'),
            Type.Literal('/images/icons/priorities/critical.png'),
            Type.Literal('/images/icons/priorities/high.png'),
            Type.Literal('/images/icons/priorities/highest.png'),
            Type.Literal('/images/icons/priorities/low.png'),
            Type.Literal('/images/icons/priorities/lowest.png'),
            Type.Literal('/images/icons/priorities/major.png'),
            Type.Literal('/images/icons/priorities/medium.png'),
            Type.Literal('/images/icons/priorities/minor.png'),
            Type.Literal('/images/icons/priorities/trivial.png'),
            Type.Literal('/images/icons/priorities/blocker_new.png'),
            Type.Literal('/images/icons/priorities/critical_new.png'),
            Type.Literal('/images/icons/priorities/high_new.png'),
            Type.Literal('/images/icons/priorities/highest_new.png'),
            Type.Literal('/images/icons/priorities/low_new.png'),
            Type.Literal('/images/icons/priorities/lowest_new.png'),
            Type.Literal('/images/icons/priorities/major_new.png'),
            Type.Literal('/images/icons/priorities/medium_new.png'),
            Type.Literal('/images/icons/priorities/minor_new.png'),
            Type.Literal('/images/icons/priorities/trivial_new.png'),
          ],
          {
            description:
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
            writeOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 60,
          description: 'The name of the priority. Must be unique.',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    statusColor: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdatePriorityDetails', description: 'Details of an issue priority.' },
)

export type UpdatePriorityDetails = Static<typeof UpdatePriorityDetailsSchema>

export const UpdateProjectsInSchemeRequestBeanSchema = Type.Object(
  {
    add: Type.Optional(PrioritySchemeChangesWithoutMappingsSchema),
    remove: Type.Optional(PrioritySchemeChangesWithoutMappingsSchema),
  },
  {
    ref: 'UpdateProjectsInSchemeRequestBean',
    description: 'Update projects in a scheme',
    writeOnly: true,
  },
)

export type UpdateProjectsInSchemeRequestBean = Static<
  typeof UpdateProjectsInSchemeRequestBeanSchema
>

export const UpdatePrioritySchemeRequestBeanSchema = Type.Object(
  {
    defaultPriorityId: Type.Optional(
      Type.Integer({ description: 'The default priority of the scheme.', writeOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The description of the priority scheme.',
        writeOnly: true,
      }),
    ),
    mappings: Type.Optional(PriorityMappingSchema),
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The name of the priority scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
    priorities: Type.Optional(UpdatePrioritiesInSchemeRequestBeanSchema),
    projects: Type.Optional(UpdateProjectsInSchemeRequestBeanSchema),
  },
  {
    ref: 'UpdatePrioritySchemeRequestBean',
    additionalProperties: false,
    description: 'Details of a priority scheme.',
  },
)

export type UpdatePrioritySchemeRequestBean = Static<typeof UpdatePrioritySchemeRequestBeanSchema>

export const UpdatePrioritySchemeResponseBeanSchema = Type.Object(
  {
    priorityScheme: Type.Optional(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema),
    task: Type.Optional(TaskProgressBeanJsonNodeSchema),
  },
  {
    ref: 'UpdatePrioritySchemeResponseBean',
    description: 'Details of the updated priority scheme.',
  },
)

export type UpdatePrioritySchemeResponseBean = Static<typeof UpdatePrioritySchemeResponseBeanSchema>

export const UpdateProjectDetailsSchema = Type.Object(
  {
    assigneeType: Type.Optional(
      Type.Union([Type.Literal('PROJECT_LEAD'), Type.Literal('UNASSIGNED')], {
        description: 'The default assignee when creating issues for this project.',
      }),
    ),
    avatarId: Type.Optional(
      Type.Integer({ description: "An integer value for the project's avatar." }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A brief description of the project.' })),
    issueSecurityScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      }),
    ),
    lead: Type.Optional(
      Type.String({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'The account ID of the project lead. Cannot be provided with `lead`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the project.' })),
    notificationScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      }),
    ),
    permissionScheme: Type.Optional(
      Type.Integer({
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      }),
    ),
    releasedProjectKeys: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
  },
  {
    ref: 'UpdateProjectDetails',
    additionalProperties: false,
    description: 'Details about the project.',
  },
)

export type UpdateProjectDetails = Static<typeof UpdateProjectDetailsSchema>

export const UpdateResolutionDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the resolution.',
        writeOnly: true,
      }),
    ),
    name: Type.String({
      maxLength: 60,
      description: 'The name of the resolution. Must be unique.',
      writeOnly: true,
    }),
  },
  { ref: 'UpdateResolutionDetails', description: 'Details of an issue resolution.' },
)

export type UpdateResolutionDetails = Static<typeof UpdateResolutionDetailsSchema>

export const UpdateScreenDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'UpdateScreenDetails', additionalProperties: false, description: 'Details of a screen.' },
)

export type UpdateScreenDetails = Static<typeof UpdateScreenDetailsSchema>

export const UpdateScreenTypesSchema = Type.Object(
  {
    create: Type.Optional(
      Type.String({
        description: 'The ID of the create screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    default: Type.Optional(
      Type.String({
        description:
          'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
        writeOnly: true,
      }),
    ),
    edit: Type.Optional(
      Type.String({
        description: 'The ID of the edit screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    view: Type.Optional(
      Type.String({
        description: 'The ID of the view screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateScreenTypes',
    additionalProperties: false,
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  },
)

export type UpdateScreenTypes = Static<typeof UpdateScreenTypesSchema>

export const UpdateScreenSchemeDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    screens: Type.Optional(UpdateScreenTypesSchema),
  },
  {
    ref: 'UpdateScreenSchemeDetails',
    additionalProperties: false,
    description: 'Details of a screen scheme.',
  },
)

export type UpdateScreenSchemeDetails = Static<typeof UpdateScreenSchemeDetailsSchema>

export const UpdateUiModificationDetailsSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
        writeOnly: true,
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateUiModificationDetails',
    additionalProperties: false,
    description: 'The details of a UI modification.',
  },
)

export type UpdateUiModificationDetails = Static<typeof UpdateUiModificationDetailsSchema>

export const UpdateUserToGroupBeanSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  },
  { ref: 'UpdateUserToGroupBean' },
)

export type UpdateUserToGroupBean = Static<typeof UpdateUserToGroupBeanSchema>

export const UserColumnRequestBodySchema = Type.Object(
  { columns: Type.Optional(Type.Array(Type.String())) },
  { ref: 'UserColumnRequestBody', additionalProperties: false },
)

export type UserColumnRequestBody = Static<typeof UserColumnRequestBodySchema>

export const ValidatePolicyRequestSchema = Type.Object(
  { policyIds: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ValidatePolicyRequest', additionalProperties: false },
)

export type ValidatePolicyRequest = Static<typeof ValidatePolicyRequestSchema>

export const ValidationOptionsForCreateSchema = Type.Object(
  {
    levels: Type.Optional(
      Type.Array(Type.Union([Type.Literal('WARNING'), Type.Literal('ERROR')]), { maxItems: 2 }),
    ),
  },
  {
    ref: 'ValidationOptionsForCreate',
    additionalProperties: false,
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  },
)

export type ValidationOptionsForCreate = Static<typeof ValidationOptionsForCreateSchema>

export const ValidationOptionsForUpdateSchema = Type.Object(
  {
    levels: Type.Optional(
      Type.Array(Type.Union([Type.Literal('WARNING'), Type.Literal('ERROR')]), { maxItems: 2 }),
    ),
  },
  {
    ref: 'ValidationOptionsForUpdate',
    additionalProperties: false,
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  },
)

export type ValidationOptionsForUpdate = Static<typeof ValidationOptionsForUpdateSchema>

export const VersionUsageInCustomFieldSchema = Type.Object(
  {
    customFieldId: Type.Optional(
      Type.Integer({ description: 'The ID of the custom field.', readOnly: true }),
    ),
    fieldName: Type.Optional(
      Type.String({ description: 'The name of the custom field.', readOnly: true }),
    ),
    issueCountWithVersionInCustomField: Type.Optional(
      Type.Integer({
        description: 'Count of the issues where the custom field contains the version.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VersionUsageInCustomField',
    additionalProperties: false,
    description: 'List of custom fields using the version.',
  },
)

export type VersionUsageInCustomField = Static<typeof VersionUsageInCustomFieldSchema>

export const VersionIssueCountsSchema = Type.Object(
  {
    customFieldUsage: Type.Optional(
      Type.Array(VersionUsageInCustomFieldSchema, {
        description: 'List of custom fields using the version.',
        readOnly: true,
      }),
    ),
    issueCountWithCustomFieldsShowingVersion: Type.Optional(
      Type.Integer({
        description: 'Count of issues where a version custom field is set to the version.',
        readOnly: true,
      }),
    ),
    issuesAffectedCount: Type.Optional(
      Type.Integer({
        description: 'Count of issues where the `affectedVersion` is set to the version.',
        readOnly: true,
      }),
    ),
    issuesFixedCount: Type.Optional(
      Type.Integer({
        description: 'Count of issues where the `fixVersion` is set to the version.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of these count details.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VersionIssueCounts',
    additionalProperties: false,
    description: 'Various counts of issues within a version.',
  },
)

export type VersionIssueCounts = Static<typeof VersionIssueCountsSchema>

export const VersionMoveBeanSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
      }),
    ),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('Earlier'),
          Type.Literal('Later'),
          Type.Literal('First'),
          Type.Literal('Last'),
        ],
        {
          description:
            'An absolute position in which to place the moved version. Cannot be used with `after`.',
        },
      ),
    ),
  },
  { ref: 'VersionMoveBean', additionalProperties: false },
)

export type VersionMoveBean = Static<typeof VersionMoveBeanSchema>

export const VersionRelatedWorkSchema = Type.Object(
  {
    category: Type.String({ description: 'The category of the related work' }),
    issueId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
        readOnly: true,
      }),
    ),
    relatedWorkId: Type.Optional(
      Type.String({
        description:
          'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the related work' })),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
      }),
    ),
  },
  {
    ref: 'VersionRelatedWork',
    additionalProperties: false,
    description: 'Associated related work to a version',
  },
)

export type VersionRelatedWork = Static<typeof VersionRelatedWorkSchema>

export const VersionUnresolvedIssuesCountSchema = Type.Object(
  {
    issuesCount: Type.Optional(Type.Integer({ description: 'Count of issues.', readOnly: true })),
    issuesUnresolvedCount: Type.Optional(
      Type.Integer({ description: 'Count of unresolved issues.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of these count details.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VersionUnresolvedIssuesCount',
    additionalProperties: false,
    description: "Count of a version's unresolved issues.",
  },
)

export type VersionUnresolvedIssuesCount = Static<typeof VersionUnresolvedIssuesCountSchema>

export const VotesSchema = Type.Object(
  {
    hasVoted: Type.Optional(
      Type.Boolean({
        description: 'Whether the user making this request has voted on the issue.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of these issue vote details.',
        readOnly: true,
      }),
    ),
    voters: Type.Optional(
      Type.Array(UserSchema, {
        description:
          "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
        readOnly: true,
      }),
    ),
    votes: Type.Optional(
      Type.Integer({ description: 'The number of votes on the issue.', readOnly: true }),
    ),
  },
  { ref: 'Votes', additionalProperties: false, description: 'The details of votes on an issue.' },
)

export type Votes = Static<typeof VotesSchema>

export const WatchersSchema = Type.Object(
  {
    isWatching: Type.Optional(
      Type.Boolean({
        description: 'Whether the calling user is watching this issue.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of these issue watcher details.', readOnly: true }),
    ),
    watchCount: Type.Optional(
      Type.Integer({ description: 'The number of users watching this issue.', readOnly: true }),
    ),
    watchers: Type.Optional(
      Type.Array(UserDetailsSchema, {
        description: 'Details of the users watching this issue.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Watchers',
    additionalProperties: false,
    description: 'The details of watchers on an issue.',
  },
)

export type Watchers = Static<typeof WatchersSchema>

export const WebhookDetailsSchema = Type.Object(
  {
    events: Type.Array(
      Type.Union([
        Type.Literal('jira:issue_created'),
        Type.Literal('jira:issue_updated'),
        Type.Literal('jira:issue_deleted'),
        Type.Literal('comment_created'),
        Type.Literal('comment_updated'),
        Type.Literal('comment_deleted'),
        Type.Literal('issue_property_set'),
        Type.Literal('issue_property_deleted'),
        Type.Literal('sprint_created'),
        Type.Literal('sprint_updated'),
        Type.Literal('sprint_closed'),
        Type.Literal('sprint_deleted'),
        Type.Literal('sprint_started'),
        Type.Literal('jira:version_released'),
        Type.Literal('jira:version_unreleased'),
        Type.Literal('jira:version_created'),
        Type.Literal('jira:version_moved'),
        Type.Literal('jira:version_updated'),
        Type.Literal('jira:version_merged'),
        Type.Literal('jira:version_deleted'),
      ]),
      { description: 'The Jira events that trigger the webhook.' },
    ),
    fieldIdsFilter: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
        {
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        },
      ),
    ),
    issuePropertyKeysFilter: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
        {
          description:
            'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        },
      ),
    ),
    jqlFilter: Type.String({
      description:
        'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
    }),
  },
  { ref: 'WebhookDetails', additionalProperties: false, description: 'A list of webhooks.' },
)

export type WebhookDetails = Static<typeof WebhookDetailsSchema>

export const WebhookRegistrationDetailsSchema = Type.Object(
  {
    url: Type.String({
      description:
        'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
    }),
    webhooks: Type.Array(WebhookDetailsSchema, { description: 'A list of webhooks.' }),
  },
  {
    ref: 'WebhookRegistrationDetails',
    additionalProperties: false,
    description: 'Details of webhooks to register.',
  },
)

export type WebhookRegistrationDetails = Static<typeof WebhookRegistrationDetailsSchema>

export const WebhooksExpirationDateSchema = Type.Object(
  {
    expirationDate: Type.Integer({
      description: 'The expiration date of all the refreshed webhooks.',
      readOnly: true,
    }),
  },
  {
    ref: 'WebhooksExpirationDate',
    additionalProperties: false,
    description: 'The date the refreshed webhooks expire.',
  },
)

export type WebhooksExpirationDate = Static<typeof WebhooksExpirationDateSchema>

export const WorkManagementNavigationInfoSchema = Type.Object(
  { boardName: Type.Optional(Type.String()) },
  { ref: 'WorkManagementNavigationInfo' },
)

export type WorkManagementNavigationInfo = Static<typeof WorkManagementNavigationInfoSchema>

export const WorkflowCapabilitiesSchema = Type.Object(
  {
    connectRules: Type.Optional(
      Type.Array(AvailableWorkflowConnectRuleSchema, {
        description: 'The Connect provided ecosystem rules available.',
      }),
    ),
    editorScope: Type.Optional(
      Type.Union([Type.Literal('PROJECT'), Type.Literal('GLOBAL')], {
        description:
          'The scope of the workflow capabilities. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      }),
    ),
    forgeRules: Type.Optional(
      Type.Array(AvailableWorkflowForgeRuleSchema, {
        description: 'The Forge provided ecosystem rules available.',
      }),
    ),
    projectTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('product_discovery'),
          Type.Literal('business'),
          Type.Literal('unknown'),
        ]),
        { description: 'The types of projects that this capability set is available for.' },
      ),
    ),
    systemRules: Type.Optional(
      Type.Array(AvailableWorkflowSystemRuleSchema, {
        description: 'The Atlassian provided system rules available.',
      }),
    ),
    triggerRules: Type.Optional(
      Type.Array(AvailableWorkflowTriggersSchema, { description: 'The trigger rules available.' }),
    ),
  },
  { ref: 'WorkflowCapabilities', additionalProperties: false },
)

export type WorkflowCapabilities = Static<typeof WorkflowCapabilitiesSchema>

export const WorkflowCopyRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'The description of the new workflow to create. Defaults to an empty description.',
      }),
    ),
    workflowId: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the workflow to copy.',
    }),
    workflowName: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the new workflow to create.',
    }),
  },
  {
    ref: 'WorkflowCopyRequest',
    additionalProperties: false,
    description: 'The copy workflow payload.',
  },
)

export type WorkflowCopyRequest = Static<typeof WorkflowCopyRequestSchema>

export const WorkflowCreateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the workflow to create.' }),
    ),
    loopedTransitionContainerLayout: Type.Optional(WorkflowLayoutSchema),
    name: Type.String({ description: 'The name of the workflow to create.' }),
    startPointLayout: Type.Optional(WorkflowLayoutSchema),
    statuses: Type.Array(StatusLayoutUpdateSchema, {
      description: 'The statuses associated with this workflow.',
    }),
    transitions: Type.Array(TransitionUpdateDTOSchema, {
      description: 'The transitions of this workflow.',
    }),
  },
  {
    ref: 'WorkflowCreate',
    additionalProperties: false,
    description: 'The details of the workflows to create.',
  },
)

export type WorkflowCreate = Static<typeof WorkflowCreateSchema>

export const WorkflowStatusUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the status.' })),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the status. When reusing an existing status, this field should be provided.',
      }),
    ),
    name: Type.String({ description: 'The name of the status.' }),
    statusCategory: Type.Union(
      [Type.Literal('TODO'), Type.Literal('IN_PROGRESS'), Type.Literal('DONE')],
      { description: 'The category of the status.' },
    ),
    statusReference: Type.String({
      description:
        'The reference of the status. If adding a new status to a team-managed workflow, this must be a UUID (for company-managed a UUID is not needed).',
    }),
  },
  { ref: 'WorkflowStatusUpdate', description: 'Details of the status being updated.' },
)

export type WorkflowStatusUpdate = Static<typeof WorkflowStatusUpdateSchema>

export const WorkflowCreateRequestSchema = Type.Object(
  {
    scope: Type.Optional(WorkflowScopeSchema),
    statuses: Type.Optional(
      Type.Array(WorkflowStatusUpdateSchema, {
        description: 'The statuses to associate with the workflows.',
      }),
    ),
    workflows: Type.Optional(
      Type.Array(WorkflowCreateSchema, { description: 'The details of the workflows to create.' }),
    ),
  },
  {
    ref: 'WorkflowCreateRequest',
    additionalProperties: false,
    description: 'The create workflows payload.',
  },
)

export type WorkflowCreateRequest = Static<typeof WorkflowCreateRequestSchema>

export const WorkflowCreateResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(JiraWorkflowStatusSchema, {
        uniqueItems: true,
        description: 'List of created statuses.',
      }),
    ),
    workflows: Type.Optional(
      Type.Array(JiraWorkflowSchema, {
        uniqueItems: true,
        description: 'List of created workflows.',
      }),
    ),
  },
  {
    ref: 'WorkflowCreateResponse',
    additionalProperties: false,
    description: 'Details of the created workflows and statuses.',
  },
)

export type WorkflowCreateResponse = Static<typeof WorkflowCreateResponseSchema>

export const WorkflowCreateValidateRequestSchema = Type.Object(
  {
    payload: WorkflowCreateRequestSchema,
    validationOptions: Type.Optional(ValidationOptionsForCreateSchema),
  },
  { ref: 'WorkflowCreateValidateRequest', additionalProperties: false },
)

export type WorkflowCreateValidateRequest = Static<typeof WorkflowCreateValidateRequestSchema>

export const WorkflowDocumentDTOSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastUpdateAuthorAAID: Type.Optional(Type.String()),
    loopedTransitionContainerLayout: Type.Optional(WorkflowLayoutSchema),
    name: Type.Optional(Type.String()),
    scope: Type.Optional(WorkflowScopeSchema),
    startPointLayout: Type.Optional(WorkflowLayoutSchema),
    statuses: Type.Optional(Type.Array(WorkflowReferenceStatusSchema, { uniqueItems: true })),
    transitions: Type.Optional(Type.Array(WorkflowTransitionsSchema, { uniqueItems: true })),
    updated: Type.Optional(Type.String()),
    version: Type.Optional(DocumentVersionSchema),
  },
  {
    ref: 'WorkflowDocumentDTO',
    additionalProperties: false,
    description: 'The workflow stored for the specified version.',
  },
)

export type WorkflowDocumentDTO = Static<typeof WorkflowDocumentDTOSchema>

export const WorkflowDocumentStatusDTOSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    scope: Type.Optional(WorkflowScopeSchema),
    statusCategory: Type.Optional(Type.String()),
    statusReference: Type.Optional(Type.String()),
  },
  {
    ref: 'WorkflowDocumentStatusDTO',
    additionalProperties: false,
    description: 'The statuses stored for the specified version.',
  },
)

export type WorkflowDocumentStatusDTO = Static<typeof WorkflowDocumentStatusDTOSchema>

export const WorkflowDocumentVersionBeanSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The version UUID.' })),
    versionNumber: Type.Optional(Type.Integer({ description: 'The version number.' })),
  },
  {
    ref: 'WorkflowDocumentVersionBean',
    additionalProperties: false,
    description: 'The version details of the workflow.',
  },
)

export type WorkflowDocumentVersionBean = Static<typeof WorkflowDocumentVersionBeanSchema>

export const WorkflowElementReferenceSchema = Type.Object(
  {
    propertyKey: Type.Optional(Type.String({ description: 'A property key.' })),
    ruleId: Type.Optional(Type.String({ description: 'A rule ID.' })),
    statusMappingReference: Type.Optional(ProjectAndIssueTypePairSchema),
    statusReference: Type.Optional(Type.String({ description: 'A status reference.' })),
    transitionId: Type.Optional(Type.String({ description: 'A transition ID.' })),
  },
  {
    ref: 'WorkflowElementReference',
    additionalProperties: false,
    description:
      'A reference to the location of the error. This will be null if the error does not refer to a specific element.',
  },
)

export type WorkflowElementReference = Static<typeof WorkflowElementReferenceSchema>

export const WorkflowHistoryItemDTOSchema = Type.Object(
  {
    isIntermediate: Type.Optional(
      Type.Boolean({
        description:
          'Whether the version is an intermediate workflow state, sometimes created during workflow updates.',
      }),
    ),
    workflowId: Type.Optional(Type.String()),
    workflowVersion: Type.Optional(Type.Integer()),
    writtenAt: Type.Optional(
      Type.String({ description: 'The timestamp when this workflow version was created.' }),
    ),
  },
  {
    ref: 'WorkflowHistoryItemDTO',
    additionalProperties: false,
    description: 'A single entry in the WorkflowHistoryPage.',
  },
)

export type WorkflowHistoryItemDTO = Static<typeof WorkflowHistoryItemDTOSchema>

export const WorkflowHistoryListRequestSchema = Type.Object(
  {
    workflowId: Type.Optional(
      Type.String({ description: 'The id of the workflow to read the history for.' }),
    ),
  },
  {
    ref: 'WorkflowHistoryListRequest',
    additionalProperties: false,
    description: 'A request to read all the workflow history entries for a specific workflow.',
  },
)

export type WorkflowHistoryListRequest = Static<typeof WorkflowHistoryListRequestSchema>

export const WorkflowHistoryListResponseDTOSchema = Type.Object(
  { entries: Type.Optional(Type.Array(WorkflowHistoryItemDTOSchema)) },
  {
    ref: 'WorkflowHistoryListResponseDTO',
    additionalProperties: false,
    description: 'A list of workflow history entries.',
  },
)

export type WorkflowHistoryListResponseDTO = Static<typeof WorkflowHistoryListResponseDTOSchema>

export const WorkflowHistoryReadRequestSchema = Type.Object(
  { version: Type.Optional(Type.Integer()), workflowId: Type.Optional(Type.String()) },
  {
    ref: 'WorkflowHistoryReadRequest',
    additionalProperties: false,
    description: 'A request to read a specific workflow version from history.',
  },
)

export type WorkflowHistoryReadRequest = Static<typeof WorkflowHistoryReadRequestSchema>

export const WorkflowHistoryReadResponseDTOSchema = Type.Object(
  {
    statuses: Type.Optional(Type.Array(WorkflowDocumentStatusDTOSchema, { uniqueItems: true })),
    workflows: Type.Optional(Type.Array(WorkflowDocumentDTOSchema, { uniqueItems: true })),
  },
  {
    ref: 'WorkflowHistoryReadResponseDTO',
    additionalProperties: false,
    description: 'The specified workflow version read from history.',
  },
)

export type WorkflowHistoryReadResponseDTO = Static<typeof WorkflowHistoryReadResponseDTOSchema>

export const WorkflowMetadataRestModelSchema = Type.Object(
  {
    description: Type.String({ description: 'The description of the workflow.' }),
    id: Type.String({ description: 'The ID of the workflow.' }),
    name: Type.String({ description: 'The name of the workflow.' }),
    version: DocumentVersionSchema,
  },
  {
    ref: 'WorkflowMetadataRestModel',
    additionalProperties: false,
    description: 'Workflow metadata and usage detail.',
  },
)

export type WorkflowMetadataRestModel = Static<typeof WorkflowMetadataRestModelSchema>

export const WorkflowMetadataAndIssueTypeRestModelSchema = Type.Object(
  {
    issueTypeIds: Type.Array(
      Type.String({ description: 'The list of issue type IDs for the mapping.' }),
      { description: 'The list of issue type IDs for the mapping.' },
    ),
    workflow: WorkflowMetadataRestModelSchema,
  },
  {
    ref: 'WorkflowMetadataAndIssueTypeRestModel',
    additionalProperties: false,
    description: 'The workflow metadata and issue type IDs which use this workflow.',
  },
)

export type WorkflowMetadataAndIssueTypeRestModel = Static<
  typeof WorkflowMetadataAndIssueTypeRestModelSchema
>

export const WorkflowPreviewLayoutSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'The X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'The Y coordinate.' })),
  },
  {
    ref: 'WorkflowPreviewLayout',
    additionalProperties: false,
    description: 'Layout coordinates for workflow elements.',
  },
)

export type WorkflowPreviewLayout = Static<typeof WorkflowPreviewLayoutSchema>

export const WorkflowPreviewStatusSchema = Type.Object(
  {
    approvalConfiguration: Type.Optional(ApprovalConfigurationPreviewSchema),
    deprecated: Type.Optional(Type.Boolean({ description: 'Whether the status is deprecated.' })),
    layout: Type.Optional(WorkflowPreviewLayoutSchema),
    statusReference: Type.Optional(Type.String({ description: 'The reference of the status.' })),
  },
  {
    ref: 'WorkflowPreviewStatus',
    additionalProperties: false,
    description: 'Details about a workflow status in preview context.',
  },
)

export type WorkflowPreviewStatus = Static<typeof WorkflowPreviewStatusSchema>

export const WorkflowPreviewSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the workflow.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the workflow.' })),
    loopedTransitionContainerLayout: Type.Optional(WorkflowPreviewLayoutSchema),
    name: Type.Optional(Type.String({ description: 'The name of the workflow.' })),
    queryContext: Type.Optional(
      Type.Array(ProjectIssueTypeQueryContextSchema, {
        description: 'The project and issue type context for this workflow query.',
      }),
    ),
    scope: Type.Optional(WorkflowPreviewScopeSchema),
    startPointLayout: Type.Optional(WorkflowPreviewLayoutSchema),
    statuses: Type.Optional(
      Type.Array(WorkflowPreviewStatusSchema, {
        description: 'The statuses referenced in this workflow.',
      }),
    ),
    transitions: Type.Optional(
      Type.Array(TransitionPreviewSchema, { description: 'The transitions of the workflow.' }),
    ),
    version: Type.Optional(WorkflowDocumentVersionBeanSchema),
  },
  { ref: 'WorkflowPreview', additionalProperties: false, description: 'Details of a workflow.' },
)

export type WorkflowPreview = Static<typeof WorkflowPreviewSchema>

export const WorkflowPreviewRequestSchema = Type.Object(
  {
    issueTypeIds: Type.Optional(
      Type.Array(
        Type.String({
          description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
        }),
        {
          minItems: 0,
          maxItems: 25,
          description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
        },
      ),
    ),
    projectId: Type.String({
      description:
        'The projectId parameter is required and will be used for permission checks. In addition, you must supply at least one of the following lookup terms: *workflowNames*, *workflowIds*, or *issueTypeIds*. The specified workflows must be associated with the given project.',
    }),
    workflowIds: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.',
        }),
        {
          minItems: 0,
          maxItems: 25,
          description:
            'The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.',
        },
      ),
    ),
    workflowNames: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'The list of workflow names to be returned. At most 25 workflow names can be specified.',
        }),
        {
          minItems: 0,
          maxItems: 25,
          description:
            'The list of workflow names to be returned. At most 25 workflow names can be specified.',
        },
      ),
    ),
  },
  {
    ref: 'WorkflowPreviewRequest',
    additionalProperties: false,
    description: 'The details of the preview workflow request.',
  },
)

export type WorkflowPreviewRequest = Static<typeof WorkflowPreviewRequestSchema>

export const WorkflowPreviewResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(JiraWorkflowPreviewStatusSchema, {
        description: 'The list of statuses referenced by the workflows.',
      }),
    ),
    workflows: Type.Optional(
      Type.Array(WorkflowPreviewSchema, {
        description:
          'The list of workflows. The workflows are returned in the same order as specified in the request.',
      }),
    ),
  },
  {
    ref: 'WorkflowPreviewResponse',
    additionalProperties: false,
    description: 'The preview workflow response containing workflows and statuses.',
  },
)

export type WorkflowPreviewResponse = Static<typeof WorkflowPreviewResponseSchema>

export const WorkflowProjectIssueTypeUsageSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The ID of the issue type.' })) },
  {
    ref: 'WorkflowProjectIssueTypeUsage',
    additionalProperties: false,
    description: 'The issue type.',
  },
)

export type WorkflowProjectIssueTypeUsage = Static<typeof WorkflowProjectIssueTypeUsageSchema>

export const WorkflowProjectIssueTypeUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token for the next page of issue type usages.' }),
    ),
    values: Type.Optional(
      Type.Array(WorkflowProjectIssueTypeUsageSchema, { description: 'The list of issue types.' }),
    ),
  },
  {
    ref: 'WorkflowProjectIssueTypeUsagePage',
    additionalProperties: false,
    description: 'A page of issue types.',
  },
)

export type WorkflowProjectIssueTypeUsagePage = Static<
  typeof WorkflowProjectIssueTypeUsagePageSchema
>

export const WorkflowProjectIssueTypeUsageDTOSchema = Type.Object(
  {
    issueTypes: Type.Optional(WorkflowProjectIssueTypeUsagePageSchema),
    projectId: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    workflowId: Type.Optional(Type.String({ description: 'The ID of the workflow.' })),
  },
  {
    ref: 'WorkflowProjectIssueTypeUsageDTO',
    additionalProperties: false,
    description: 'Issue types associated with the workflow for a project.',
  },
)

export type WorkflowProjectIssueTypeUsageDTO = Static<typeof WorkflowProjectIssueTypeUsageDTOSchema>

export const WorkflowProjectUsageDTOSchema = Type.Object(
  {
    projects: Type.Optional(ProjectUsagePageSchema),
    workflowId: Type.Optional(Type.String({ description: 'The workflow ID.' })),
  },
  {
    ref: 'WorkflowProjectUsageDTO',
    additionalProperties: false,
    description: 'Projects using the workflow.',
  },
)

export type WorkflowProjectUsageDTO = Static<typeof WorkflowProjectUsageDTOSchema>

export const WorkflowReadRequestSchema = Type.Object(
  {
    projectAndIssueTypes: Type.Optional(
      Type.Array(ProjectAndIssueTypePairSchema, {
        description: 'The list of projects and issue types to query.',
      }),
    ),
    workflowIds: Type.Optional(
      Type.Array(Type.String({ description: 'The list of workflow IDs to query.' }), {
        description: 'The list of workflow IDs to query.',
      }),
    ),
    workflowNames: Type.Optional(
      Type.Array(Type.String({ description: 'The list of workflow names to query.' }), {
        description: 'The list of workflow names to query.',
      }),
    ),
  },
  { ref: 'WorkflowReadRequest', additionalProperties: false },
)

export type WorkflowReadRequest = Static<typeof WorkflowReadRequestSchema>

export const WorkflowReadResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(JiraWorkflowStatusSchema, { uniqueItems: true, description: 'List of statuses.' }),
    ),
    workflows: Type.Optional(
      Type.Array(JiraWorkflowSchema, { uniqueItems: true, description: 'List of workflows.' }),
    ),
  },
  {
    ref: 'WorkflowReadResponse',
    additionalProperties: false,
    description: 'Details of workflows and related statuses.',
  },
)

export type WorkflowReadResponse = Static<typeof WorkflowReadResponseSchema>

export const WorkflowRulesSearchSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description:
          'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
        examples: ['transition'],
      }),
    ),
    ruleIds: Type.Array(
      Type.String({
        format: 'uuid',
        description: 'Workflow rule ID.',
        examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
      }),
      { minItems: 1, maxItems: 10, description: 'The list of workflow rule IDs.' },
    ),
    workflowEntityId: Type.String({
      format: 'uuid',
      description: 'The workflow ID.',
      examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'],
    }),
  },
  { ref: 'WorkflowRulesSearch', description: 'Details of the workflow and its transition rules.' },
)

export type WorkflowRulesSearch = Static<typeof WorkflowRulesSearchSchema>

export const WorkflowRulesSearchDetailsSchema = Type.Object(
  {
    invalidRules: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uuid',
          description: 'Workflow rule ID.',
          examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
        }),
        {
          description:
            'List of workflow rule IDs that do not belong to the workflow or can not be found.',
        },
      ),
    ),
    validRules: Type.Optional(
      Type.Array(WorkflowTransitionRulesSchema, {
        description: 'List of valid workflow transition rules.',
      }),
    ),
    workflowEntityId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The workflow ID.',
        examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'],
      }),
    ),
  },
  { ref: 'WorkflowRulesSearchDetails', description: 'Details of workflow transition rules.' },
)

export type WorkflowRulesSearchDetails = Static<typeof WorkflowRulesSearchDetailsSchema>

export const WorkflowSchemeAssociationSchema = Type.Object(
  {
    issueTypeIds: Type.Array(
      Type.String({ description: 'The issue types assigned to the workflow.' }),
      { uniqueItems: true, description: 'The issue types assigned to the workflow.' },
    ),
    workflowId: Type.String({ description: 'The ID of the workflow.' }),
  },
  {
    ref: 'WorkflowSchemeAssociation',
    additionalProperties: false,
    description:
      'The explicit association between issue types and a workflow in a workflow scheme.',
  },
)

export type WorkflowSchemeAssociation = Static<typeof WorkflowSchemeAssociationSchema>

export const WorkflowSchemeProjectAssociationSchema = Type.Object(
  {
    projectId: Type.String({ description: 'The ID of the project.' }),
    workflowSchemeId: Type.Optional(
      Type.String({
        description:
          'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
      }),
    ),
  },
  {
    ref: 'WorkflowSchemeProjectAssociation',
    additionalProperties: false,
    description: 'An associated workflow scheme and project.',
  },
)

export type WorkflowSchemeProjectAssociation = Static<typeof WorkflowSchemeProjectAssociationSchema>

export const WorkflowSchemeProjectSwitchBeanSchema = Type.Object(
  {
    mappingsByIssueTypeOverride: Type.Optional(
      Type.Array(MappingsByIssueTypeOverrideSchema, {
        description:
          "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'The ID of the project to switch the workflow scheme for',
        examples: ['10001'],
      }),
    ),
    targetSchemeId: Type.Optional(
      Type.String({
        description: 'The ID of the target workflow scheme to switch to',
        examples: ['10002'],
      }),
    ),
  },
  {
    ref: 'WorkflowSchemeProjectSwitchBean',
    description: "Request to switch a project's workflow scheme",
  },
)

export type WorkflowSchemeProjectSwitchBean = Static<typeof WorkflowSchemeProjectSwitchBeanSchema>

export const WorkflowSchemeProjectUsageDTOSchema = Type.Object(
  {
    projects: Type.Optional(ProjectUsagePageSchema),
    workflowSchemeId: Type.Optional(Type.String({ description: 'The workflow scheme ID.' })),
  },
  {
    ref: 'WorkflowSchemeProjectUsageDTO',
    additionalProperties: false,
    description: 'Projects using the workflow scheme.',
  },
)

export type WorkflowSchemeProjectUsageDTO = Static<typeof WorkflowSchemeProjectUsageDTOSchema>

export const WorkflowSchemeReadRequestSchema = Type.Object(
  {
    projectIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.String({ description: 'The list of project IDs to query.' }),
            Type.Null(),
          ]),
          { description: 'The list of project IDs to query.' },
        ),
        Type.Null(),
      ]),
    ),
    workflowSchemeIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.String({ description: 'The list of workflow scheme IDs to query.' }),
            Type.Null(),
          ]),
          { description: 'The list of workflow scheme IDs to query.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WorkflowSchemeReadRequest',
    additionalProperties: false,
    description: 'The workflow scheme read request body.',
  },
)

export type WorkflowSchemeReadRequest = Static<typeof WorkflowSchemeReadRequestSchema>

export const WorkflowSchemeReadResponseSchema = Type.Object(
  {
    defaultWorkflow: Type.Optional(WorkflowMetadataRestModelSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the workflow scheme.' }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The ID of the workflow scheme.' }),
    name: Type.String({ description: 'The name of the workflow scheme.' }),
    scope: WorkflowScopeSchema,
    taskId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Indicates if there's an [asynchronous task](#async-operations) for this workflow scheme.",
        }),
        Type.Null(),
      ]),
    ),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: Type.Array(WorkflowMetadataAndIssueTypeRestModelSchema, {
      description: 'Mappings from workflows to issue types.',
    }),
  },
  { ref: 'WorkflowSchemeReadResponse', additionalProperties: false },
)

export type WorkflowSchemeReadResponse = Static<typeof WorkflowSchemeReadResponseSchema>

export const WorkflowSchemeUpdateRequestSchema = Type.Object(
  {
    defaultWorkflowId: Type.Optional(
      Type.String({
        description:
          "The ID of the workflow for issue types without having a mapping defined in this workflow scheme. Only used in global-scoped workflow schemes. If the `defaultWorkflowId` isn't specified, this is set to *Jira Workflow (jira)*.",
      }),
    ),
    description: Type.String({ description: 'The new description for this workflow scheme.' }),
    id: Type.String({ description: 'The ID of this workflow scheme.' }),
    name: Type.String({ description: 'The new name for this workflow scheme.' }),
    statusMappingsByIssueTypeOverride: Type.Optional(
      Type.Array(MappingsByIssueTypeOverrideSchema, {
        description:
          "Overrides, for the selected issue types, any status mappings provided in `statusMappingsByWorkflows`. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      }),
    ),
    statusMappingsByWorkflows: Type.Optional(
      Type.Array(MappingsByWorkflowSchema, {
        description:
          "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      }),
    ),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: Type.Optional(
      Type.Array(WorkflowSchemeAssociationSchema, {
        description: 'Mappings from workflows to issue types.',
      }),
    ),
  },
  { ref: 'WorkflowSchemeUpdateRequest', description: 'The update workflow scheme payload.' },
)

export type WorkflowSchemeUpdateRequest = Static<typeof WorkflowSchemeUpdateRequestSchema>

export const WorkflowSchemeUpdateRequiredMappingsRequestSchema = Type.Object(
  {
    defaultWorkflowId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The ID of the new default workflow for this workflow scheme. Only used in global-scoped workflow schemes. If it isn't specified, is set to *Jira Workflow (jira)*.",
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The ID of the workflow scheme.' }),
    workflowsForIssueTypes: Type.Array(WorkflowSchemeAssociationSchema, {
      description: 'The new workflow to issue type mappings for this workflow scheme.',
    }),
  },
  {
    ref: 'WorkflowSchemeUpdateRequiredMappingsRequest',
    additionalProperties: false,
    description: 'The request payload to get the required mappings for updating a workflow scheme.',
  },
)

export type WorkflowSchemeUpdateRequiredMappingsRequest = Static<
  typeof WorkflowSchemeUpdateRequiredMappingsRequestSchema
>

export const WorkflowSchemeUpdateRequiredMappingsResponseSchema = Type.Object(
  {
    statusMappingsByIssueTypes: Type.Optional(
      Type.Array(RequiredMappingByIssueTypeSchema, {
        uniqueItems: true,
        description: 'The list of required status mappings by issue type.',
      }),
    ),
    statusMappingsByWorkflows: Type.Optional(
      Type.Array(RequiredMappingByWorkflowsSchema, {
        uniqueItems: true,
        description: 'The list of required status mappings by workflow.',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(StatusMetadataSchema, {
        uniqueItems: true,
        description: 'The details of the statuses in the associated workflows.',
      }),
    ),
    statusesPerWorkflow: Type.Optional(
      Type.Array(StatusesPerWorkflowSchema, {
        uniqueItems: true,
        description: 'The statuses associated with each workflow.',
      }),
    ),
  },
  { ref: 'WorkflowSchemeUpdateRequiredMappingsResponse', additionalProperties: false },
)

export type WorkflowSchemeUpdateRequiredMappingsResponse = Static<
  typeof WorkflowSchemeUpdateRequiredMappingsResponseSchema
>

export const WorkflowSchemeUsageSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The workflow scheme ID.' })) },
  { ref: 'WorkflowSchemeUsage', additionalProperties: false, description: 'The worflow scheme.' },
)

export type WorkflowSchemeUsage = Static<typeof WorkflowSchemeUsageSchema>

export const WorkflowSchemeUsagePageSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token for the next page of issue type usages.' }),
    ),
    values: Type.Optional(
      Type.Array(WorkflowSchemeUsageSchema, { description: 'The list of workflow schemes.' }),
    ),
  },
  {
    ref: 'WorkflowSchemeUsagePage',
    additionalProperties: false,
    description: 'A page of workflow schemes.',
  },
)

export type WorkflowSchemeUsagePage = Static<typeof WorkflowSchemeUsagePageSchema>

export const WorkflowSchemeUsageDTOSchema = Type.Object(
  {
    workflowId: Type.Optional(Type.String({ description: 'The workflow ID.' })),
    workflowSchemes: Type.Optional(WorkflowSchemeUsagePageSchema),
  },
  {
    ref: 'WorkflowSchemeUsageDTO',
    additionalProperties: false,
    description: 'Workflow schemes using the workflow.',
  },
)

export type WorkflowSchemeUsageDTO = Static<typeof WorkflowSchemeUsageDTOSchema>

export const WorkflowSearchResponseSchema = Type.Object(
  {
    isLast: Type.Optional(Type.Boolean({ description: 'Whether this is the last page.' })),
    maxResults: Type.Optional(
      Type.Integer({ description: 'The maximum number of items that could be returned.' }),
    ),
    nextPage: Type.Optional(
      Type.String({
        description: 'If there is another page of results, the URL of the next page.',
      }),
    ),
    self: Type.Optional(Type.String({ description: 'The URL of the page.' })),
    startAt: Type.Optional(Type.Integer({ description: 'The index of the first item returned.' })),
    statuses: Type.Optional(
      Type.Array(JiraWorkflowStatusSchema, { description: 'List of statuses.' }),
    ),
    total: Type.Optional(Type.Integer({ description: 'The number of items returned.' })),
    values: Type.Optional(Type.Array(JiraWorkflowSchema, { description: 'List of workflows.' })),
  },
  {
    ref: 'WorkflowSearchResponse',
    additionalProperties: false,
    description: 'Page of items, including workflows and related statuses.',
  },
)

export type WorkflowSearchResponse = Static<typeof WorkflowSearchResponseSchema>

export const WorkflowTransitionRulesDetailsSchema = Type.Object(
  {
    workflowId: WorkflowIdSchema,
    workflowRuleIds: Type.Array(
      Type.String({ description: 'The list of connect workflow rule IDs.' }),
      { uniqueItems: true, description: 'The list of connect workflow rule IDs.' },
    ),
  },
  {
    ref: 'WorkflowTransitionRulesDetails',
    additionalProperties: false,
    description: 'Details about a workflow configuration update request.',
  },
)

export type WorkflowTransitionRulesDetails = Static<typeof WorkflowTransitionRulesDetailsSchema>

export const WorkflowTransitionRulesUpdateSchema = Type.Object(
  {
    workflows: Type.Array(WorkflowTransitionRulesSchema, {
      description: 'The list of workflows with transition rules to update.',
    }),
  },
  {
    ref: 'WorkflowTransitionRulesUpdate',
    additionalProperties: false,
    description: 'Details about a workflow configuration update request.',
  },
)

export type WorkflowTransitionRulesUpdate = Static<typeof WorkflowTransitionRulesUpdateSchema>

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = Type.Object(
  {
    ruleUpdateErrors: Type.Record(
      Type.String(),
      Type.Array(
        Type.String({
          description:
            "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
        }),
        {
          uniqueItems: true,
          description:
            "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
        },
      ),
      {
        description:
          "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      },
    ),
    updateErrors: Type.Array(
      Type.String({ description: 'An error specifying why the workflow update failed.' }),
      {
        uniqueItems: true,
        description:
          'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
      },
    ),
    workflowId: WorkflowIdSchema,
  },
  {
    ref: 'WorkflowTransitionRulesUpdateErrorDetails',
    additionalProperties: false,
    description:
      'Details of any errors encountered while updating workflow transition rules for a workflow.',
  },
)

export type WorkflowTransitionRulesUpdateErrorDetails = Static<
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema
>

export const WorkflowTransitionRulesUpdateErrorsSchema = Type.Object(
  {
    updateResults: Type.Array(WorkflowTransitionRulesUpdateErrorDetailsSchema, {
      description: 'A list of workflows.',
    }),
  },
  {
    ref: 'WorkflowTransitionRulesUpdateErrors',
    additionalProperties: false,
    description: 'Details of any errors encountered while updating workflow transition rules.',
  },
)

export type WorkflowTransitionRulesUpdateErrors = Static<
  typeof WorkflowTransitionRulesUpdateErrorsSchema
>

export const WorkflowUpdateSchema = Type.Object(
  {
    defaultStatusMappings: Type.Optional(
      Type.Array(StatusMigrationSchema, { description: 'The mapping of old to new status ID.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The new description for this workflow.' }),
    ),
    id: Type.String({ description: 'The ID of this workflow.' }),
    loopedTransitionContainerLayout: Type.Optional(WorkflowLayoutSchema),
    startPointLayout: Type.Optional(WorkflowLayoutSchema),
    statusMappings: Type.Optional(
      Type.Array(StatusMappingDTOSchema, {
        description: 'The mapping of old to new status ID for a specific project and issue type.',
      }),
    ),
    statuses: Type.Array(StatusLayoutUpdateSchema, {
      description: 'The statuses associated with this workflow.',
    }),
    transitions: Type.Array(TransitionUpdateDTOSchema, {
      description: 'The transitions of this workflow.',
    }),
    version: DocumentVersionSchema,
  },
  { ref: 'WorkflowUpdate', description: 'The details of the workflows to update.' },
)

export type WorkflowUpdate = Static<typeof WorkflowUpdateSchema>

export const WorkflowUpdateRequestSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(WorkflowStatusUpdateSchema, {
        description: 'The statuses to associate with the workflows.',
      }),
    ),
    workflows: Type.Optional(
      Type.Array(WorkflowUpdateSchema, { description: 'The details of the workflows to update.' }),
    ),
  },
  {
    ref: 'WorkflowUpdateRequest',
    additionalProperties: false,
    description: 'The update workflows payload.',
  },
)

export type WorkflowUpdateRequest = Static<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(JiraWorkflowStatusSchema, {
        uniqueItems: true,
        description: 'List of updated statuses.',
      }),
    ),
    taskId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If there is a [asynchronous task](#async-operations) operation, as a result of this update.',
        }),
        Type.Null(),
      ]),
    ),
    workflows: Type.Optional(
      Type.Array(JiraWorkflowSchema, {
        uniqueItems: true,
        description: 'List of updated workflows.',
      }),
    ),
  },
  { ref: 'WorkflowUpdateResponse', additionalProperties: false },
)

export type WorkflowUpdateResponse = Static<typeof WorkflowUpdateResponseSchema>

export const WorkflowUpdateValidateRequestBeanSchema = Type.Object(
  {
    payload: WorkflowUpdateRequestSchema,
    validationOptions: Type.Optional(ValidationOptionsForUpdateSchema),
  },
  { ref: 'WorkflowUpdateValidateRequestBean', additionalProperties: false },
)

export type WorkflowUpdateValidateRequestBean = Static<
  typeof WorkflowUpdateValidateRequestBeanSchema
>

export const WorkflowValidationErrorSchema = Type.Object(
  {
    additionalDetails: Type.Optional(
      Type.String({ description: 'Additional details about the validation error.' }),
    ),
    code: Type.Optional(Type.String({ description: 'An error code.' })),
    elementReference: Type.Optional(WorkflowElementReferenceSchema),
    level: Type.Optional(
      Type.Union([Type.Literal('WARNING'), Type.Literal('ERROR')], {
        description: 'The validation error level.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'An error message.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RULE'),
          Type.Literal('STATUS'),
          Type.Literal('STATUS_LAYOUT'),
          Type.Literal('STATUS_PROPERTY'),
          Type.Literal('WORKFLOW'),
          Type.Literal('TRANSITION'),
          Type.Literal('TRANSITION_PROPERTY'),
          Type.Literal('SCOPE'),
          Type.Literal('STATUS_MAPPING'),
          Type.Literal('TRIGGER'),
        ],
        { description: 'The type of element the error or warning references.' },
      ),
    ),
  },
  {
    ref: 'WorkflowValidationError',
    additionalProperties: false,
    description: 'The details about a workflow validation error.',
  },
)

export type WorkflowValidationError = Static<typeof WorkflowValidationErrorSchema>

export const WorkflowValidationErrorListSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(WorkflowValidationErrorSchema, { description: 'The list of validation errors.' }),
    ),
  },
  { ref: 'WorkflowValidationErrorList', additionalProperties: false },
)

export type WorkflowValidationErrorList = Static<typeof WorkflowValidationErrorListSchema>

export const WorkflowsWithTransitionRulesDetailsSchema = Type.Object(
  {
    workflows: Type.Array(WorkflowTransitionRulesDetailsSchema, {
      description: 'The list of workflows with transition rules to delete.',
    }),
  },
  {
    ref: 'WorkflowsWithTransitionRulesDetails',
    additionalProperties: false,
    description: 'Details of workflows and their transition rules to delete.',
  },
)

export type WorkflowsWithTransitionRulesDetails = Static<
  typeof WorkflowsWithTransitionRulesDetailsSchema
>

export const WorklogIdsRequestBeanSchema = Type.Object(
  { ids: Type.Array(Type.Integer(), { uniqueItems: true, description: 'A list of worklog IDs.' }) },
  { ref: 'WorklogIdsRequestBean', additionalProperties: false },
)

export type WorklogIdsRequestBean = Static<typeof WorklogIdsRequestBeanSchema>

export const WorklogsMoveRequestBeanSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(Type.Integer(), { uniqueItems: true, description: 'A list of worklog IDs.' }),
    ),
    issueIdOrKey: Type.Optional(
      Type.String({ description: 'The issue id or key of the destination issue' }),
    ),
  },
  { ref: 'WorklogsMoveRequestBean', additionalProperties: false },
)

export type WorklogsMoveRequestBean = Static<typeof WorklogsMoveRequestBeanSchema>

export const WorkspaceDataPolicySchema = Type.Object(
  {
    anyContentBlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the workspace contains any content inaccessible to the requesting application.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WorkspaceDataPolicy',
    additionalProperties: false,
    description: 'Details about data policy.',
  },
)

export type WorkspaceDataPolicy = Static<typeof WorkspaceDataPolicySchema>

export const OAuth2SecurityScheme = {
  description: 'OAuth2 scopes for Jira',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.atlassian.com/authorize',
      scopes: {
        'delete:async-task:jira': 'Delete asynchronous task.',
        'delete:attachment:jira': 'Delete issue attachments.',
        'delete:avatar:jira': 'Delete system and custom avatars.',
        'delete:comment.property:jira': 'Delete issue comment properties.',
        'delete:comment:jira': 'Delete issue comments.',
        'delete:dashboard.property:jira': 'Delete dashboard properties.',
        'delete:dashboard:jira': 'Delete dashboards.',
        'delete:field-configuration-scheme:jira': 'Delete field configuration schemes.',
        'delete:field-configuration:jira': 'Delete field configurations.',
        'delete:field.option:jira': 'Delete field options.',
        'delete:field:jira': 'Delete fields.',
        'delete:filter.column:jira': 'Delete filter columns.',
        'delete:filter:jira': 'Delete filters.',
        'delete:group:jira': 'Delete user groups.',
        'delete:issue-link-type:jira': 'Delete issue link types.',
        'delete:issue-link:jira': 'Delete issue links.',
        'delete:issue-type-scheme:jira': 'Delete issue type schemes.',
        'delete:issue-type-screen-scheme:jira': 'Delete issue type screen schemes.',
        'delete:issue-type.property:jira': 'Delete issue type properties.',
        'delete:issue-type:jira': 'Delete issue types.',
        'delete:issue-worklog.property:jira': 'Delete issue worklog properties.',
        'delete:issue-worklog:jira': 'Delete issue worklogs.',
        'delete:issue.property:jira': 'Delete issue properties.',
        'delete:issue.remote-link:jira': 'Delete issue remote links.',
        'delete:issue:jira': 'Delete issues.',
        'delete:permission-scheme:jira': 'Delete permission schemes.',
        'delete:permission:jira': 'Delete permissions.',
        'delete:project-category:jira': 'Delete project categories.',
        'delete:project-role:jira': 'Delete project roles.',
        'delete:project-version:jira': 'Delete project versions.',
        'delete:project.avatar:jira': 'Delete project avatars.',
        'delete:project.component:jira': 'Delete project components.',
        'delete:project.property:jira': 'Delete project properties.',
        'delete:project:jira':
          'Delete projects and their details, such as issue types, project lead, and avatars.',
        'delete:screen-scheme:jira': 'Delete screen schemes.',
        'delete:screen-tab:jira': 'Delete screen tabs.',
        'delete:screen:jira': 'Delete screens.',
        'delete:screenable-field:jira': 'Delete screenable fields.',
        'delete:user-configuration:jira': 'Delete user configurations.',
        'delete:user.property:jira': 'Delete user properties.',
        'delete:webhook:jira': 'Delete webhooks.',
        'delete:workflow-scheme:jira': 'Delete workflow schemes.',
        'delete:workflow.property:jira': 'Delete workflow properties.',
        'delete:workflow:jira': 'Delete workflows.',
        'manage:jira-configuration':
          'Configure Jira settings that require the Jira administrators permission, for example, create projects and custom fields, view workflows, manage issue link types.',
        'manage:jira-project':
          'Create and edit project settings and create new project-level objects, for example, versions, components.',
        'manage:jira-webhook':
          'Manage Jira webhooks. Enables an OAuth app to register and unregister dynamic webhooks in Jira. It also provides for fetching of registered webhooks.',
        'read:app-data:jira': 'Read app data.',
        'read:application-role:jira': 'View application roles.',
        'read:attachment:jira': 'View issue attachments.',
        'read:audit-log:jira': 'View audit logs.',
        'read:avatar:jira': 'View system and custom avatars.',
        'read:bulk-job:jira': 'View bulk jobs and their results.',
        'read:comment.property:jira': 'View issue comment properties.',
        'read:comment:jira': 'View issue comments.',
        'read:custom-field-contextual-configuration:jira':
          'Read custom field contextual configurations.',
        'read:dashboard.property:jira': 'View dashboard properties.',
        'read:dashboard:jira': 'View dashboards.',
        'read:email-address:jira':
          "View email addresses of all users regardless of the user's profile visibility settings.",
        'read:field-configuration-scheme:jira': 'View field configuration schemes.',
        'read:field-configuration:jira': 'Read field configurations.',
        'read:field.default-value:jira': 'View field default values.',
        'read:field.option:jira': 'View field options.',
        'read:field.options:jira': 'Read field options.',
        'read:field:jira': 'View fields.',
        'read:filter.column:jira': 'View filter columns.',
        'read:filter.default-share-scope:jira': 'View filter default share scopes.',
        'read:filter:jira': 'View filters.',
        'read:group:jira': 'View user groups.',
        'read:instance-configuration:jira': 'View instance configurations.',
        'read:issue-details:jira': 'View issue details.',
        'read:issue-event:jira': 'Read issue events.',
        'read:issue-field-values:jira': 'View issue field valueses.',
        'read:issue-link-type:jira': 'View issue link types.',
        'read:issue-link:jira': 'View issue links.',
        'read:issue-meta:jira': 'View issue meta.',
        'read:issue-security-level:jira': 'View issue security levels.',
        'read:issue-security-scheme:jira': 'View issue security schemes.',
        'read:issue-status:jira': 'View issue statuses.',
        'read:issue-type-hierarchy:jira': 'Read issue type hierarchies.',
        'read:issue-type-scheme:jira': 'View issue type schemes.',
        'read:issue-type-screen-scheme:jira': 'View issue type screen schemes.',
        'read:issue-type.property:jira': 'View issue type properties.',
        'read:issue-type:jira': 'View issue types.',
        'read:issue-worklog.property:jira': 'View issue worklog properties.',
        'read:issue-worklog:jira': 'View issue worklogs.',
        'read:issue.changelog:jira': 'View issue changelogs.',
        'read:issue.property:jira': 'View issue properties.',
        'read:issue.remote-link:jira': 'View issue remote links.',
        'read:issue.time-tracking:jira': 'View issue time trackings.',
        'read:issue.transition:jira': 'View issue transitions.',
        'read:issue.vote:jira': 'View issue votes.',
        'read:issue.votes:jira': 'View issue voteses.',
        'read:issue.watcher:jira': 'View issue watchers.',
        'read:issue:jira': 'View issues.',
        'read:jira-expressions:jira': 'View jira expressions.',
        'read:jira-user':
          'View user information in Jira that you have access to, including usernames, email addresses, and avatars.',
        'read:jira-work':
          'Read project and issue data. Search for issues and objects associated with issues (such as attachments and worklogs).',
        'read:jql:jira': 'View JQL.',
        'read:label:jira': 'View labels.',
        'read:license:jira': 'View licenses.',
        'read:notification-scheme:jira': 'View notification schemes.',
        'read:permission-scheme:jira': 'View permission schemes.',
        'read:permission:jira': 'View permissions.',
        'read:priority:jira': 'View priorities.',
        'read:project-category:jira': 'View project categories.',
        'read:project-role:jira': 'View project roles.',
        'read:project-type:jira': 'View project types.',
        'read:project-version:jira': 'View project versions.',
        'read:project.avatar:jira': 'Read project avatars.',
        'read:project.component:jira': 'View project components.',
        'read:project.email:jira': 'View project emails.',
        'read:project.feature:jira': 'Read project features.',
        'read:project.property:jira': 'View project properties.',
        'read:project:jira': 'View projects.',
        'read:resolution:jira': 'View resolutions.',
        'read:role:jira': 'View roles.',
        'read:screen-field:jira': 'View screen fields.',
        'read:screen-scheme:jira': 'View screen schemes.',
        'read:screen-tab:jira': 'View screen tabs.',
        'read:screen:jira': 'View screens.',
        'read:screenable-field:jira': 'View screenable fields.',
        'read:status:jira': 'View statuses.',
        'read:user-configuration:jira': 'View user configurations.',
        'read:user.columns:jira': 'View user columnses.',
        'read:user.property:jira': 'View user properties.',
        'read:user:jira': 'View users.',
        'read:webhook:jira': 'View webhooks.',
        'read:workflow-scheme:jira': 'View workflow schemes.',
        'read:workflow.property:jira': 'View workflow properties.',
        'read:workflow:jira': 'View workflows.',
        'send:notification:jira': 'Send notifications.',
        'validate:jql:jira': 'Validate JQL.',
        'write:app-data:jira': 'Write app data.',
        'write:attachment:jira': 'Create and update issue attachments.',
        'write:avatar:jira': 'Create and update system and custom avatars.',
        'write:bulk-job:jira':
          'Create and manage bulk jobs, including uploads, retries, and cancellation.',
        'write:comment.property:jira': 'Create and update issue comment properties.',
        'write:comment:jira': 'Create and update issue comments.',
        'write:custom-field-contextual-configuration:jira':
          'Save custom field contextual configurations.',
        'write:dashboard.property:jira': 'Create and update dashboard properties.',
        'write:dashboard:jira': 'Create and update dashboards.',
        'write:field-configuration-scheme:jira': 'Create and update field configuration schemes.',
        'write:field-configuration:jira': 'Save field configurations.',
        'write:field.default-value:jira': 'Create and update field default values.',
        'write:field.option:jira': 'Create and update field options.',
        'write:field:jira': 'Create and update fields.',
        'write:filter.column:jira': 'Create and update filter columns.',
        'write:filter.default-share-scope:jira': 'Create and update filter default share scopes.',
        'write:filter:jira': 'Create and update filters.',
        'write:group:jira': 'Create and update user groups.',
        'write:instance-configuration:jira': 'Create and update instance configurations.',
        'write:issue-link-type:jira': 'Create and update issue link types.',
        'write:issue-link:jira': 'Create and update issue links.',
        'write:issue-type-scheme:jira': 'Create and update issue type schemes.',
        'write:issue-type-screen-scheme:jira': 'Create and update issue type screen schemes.',
        'write:issue-type.property:jira': 'Create and update issue type properties.',
        'write:issue-type:jira': 'Create and update issue types.',
        'write:issue-worklog.property:jira': 'Create and update issue worklog properties.',
        'write:issue-worklog:jira': 'Create and update issue worklogs.',
        'write:issue.property:jira': 'Create and update issue properties.',
        'write:issue.remote-link:jira': 'Create and update issue remote links.',
        'write:issue.time-tracking:jira': 'Create and update issue time trackings.',
        'write:issue.vote:jira': 'Create and update issue votes.',
        'write:issue.watcher:jira': 'Create and update issue watchers.',
        'write:issue:jira': 'Create and update issues.',
        'write:jira-work':
          'Create and edit issues in Jira, post comments, create worklogs, and delete issues.',
        'write:permission-scheme:jira': 'Create and update permission schemes.',
        'write:permission:jira': 'Create and update permissions.',
        'write:project-category:jira': 'Create and update project categories.',
        'write:project-role:jira': 'Create and update project roles.',
        'write:project-version:jira': 'Create and update project versions.',
        'write:project.avatar:jira': 'Create and update project avatars.',
        'write:project.component:jira': 'Create and update project components.',
        'write:project.email:jira': 'Create and update project emails.',
        'write:project.feature:jira': 'Save project features.',
        'write:project.property:jira': 'Create and update project properties.',
        'write:project:jira': 'Create and update projects.',
        'write:screen-scheme:jira': 'Create and update screen schemes.',
        'write:screen-tab:jira': 'Create and update screen tabs.',
        'write:screen:jira': 'Create and update screens.',
        'write:screenable-field:jira': 'Create and update screenable fields.',
        'write:user-configuration:jira': 'Create and update user configurations.',
        'write:user.property:jira': 'Create and update user properties.',
        'write:webhook:jira': 'Create and update webhooks.',
        'write:workflow-scheme:jira': 'Create and update workflow schemes.',
        'write:workflow.property:jira': 'Create and update workflow properties.',
        'write:workflow:jira': 'Create and update workflows.',
      },
      tokenUrl: 'https://auth.atlassian.com/oauth/token',
    },
  },
  type: 'oauth2',
}
export const BasicAuthSecurityScheme = {
  description: 'You can access this resource via basic auth.',
  scheme: 'basic',
  type: 'http',
}
