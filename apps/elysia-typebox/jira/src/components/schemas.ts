import { t } from 'elysia'

export const ActorInputBeanSchema = t.Object(
  {
    group: t.Optional(
      t.Array(t.String(), {
        description:
          'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
      }),
    ),
    groupId: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
      }),
    ),
    user: t.Optional(
      t.Array(t.String(), {
        description:
          'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ActorsMapSchema = t.Object(
  {
    group: t.Optional(
      t.Array(t.String(), {
        description:
          "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
      }),
    ),
    groupId: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
      }),
    ),
    user: t.Optional(
      t.Array(t.String(), { description: 'The user account ID of the user to add.' }),
    ),
  },
  { additionalProperties: false },
)

export const AddAtlassianTeamRequestSchema = t.Object(
  {
    capacity: t.Optional(
      t.Number({ format: 'double', description: 'The capacity for the Atlassian team.' }),
    ),
    id: t.String({ description: 'The Atlassian team ID.' }),
    issueSourceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue source for the Atlassian team.',
      }),
    ),
    planningStyle: t.UnionEnum(['Scrum', 'Kanban'], {
      description: 'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
      default: undefined,
    }),
    sprintLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sprint length for the Atlassian team.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddFieldBeanSchema = t.Object(
  { fieldId: t.String({ description: 'The ID of the field to add.' }) },
  { additionalProperties: false },
)

export const AddGroupBeanSchema = t.Object({
  name: t.String({ description: 'The name of the group.' }),
})

export const AddIssueTypesToContextSchema = t.Object(
  {
    isAnyIssueType: t.Optional(
      t.Boolean({
        description:
          'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
      }),
    ),
    issueTypeIds: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.String({
              description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
            }),
            t.Null(),
          ]),
          { description: 'The issue type IDs to add. Optional when isAnyIssueType is true.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const NotificationSchemeEventTypeIdSchema = t.Object(
  { id: t.String({ description: 'The ID of the notification scheme event.', writeOnly: true }) },
  { description: 'The ID of an event that is being mapped to notifications.', writeOnly: true },
)

export const NotificationSchemeNotificationDetailsSchema = t.Object(
  {
    notificationType: t.String({
      description: 'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
      writeOnly: true,
    }),
    parameter: t.Optional(
      t.String({
        description: 'The value corresponding to the specified notification type.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Details of a notification within a notification scheme.', writeOnly: true },
)

export const NotificationSchemeEventDetailsSchema = t.Object(
  {
    event: NotificationSchemeEventTypeIdSchema,
    notifications: t.Array(NotificationSchemeNotificationDetailsSchema, {
      description: 'The list of notifications mapped to a specified event.',
      writeOnly: true,
    }),
  },
  { description: 'Details of a notification scheme event.', writeOnly: true },
)

export const AddNotificationsDetailsSchema = t.Object(
  {
    notificationSchemeEvents: t.Array(NotificationSchemeEventDetailsSchema, {
      description: 'The list of notifications which should be added to the notification scheme.',
      writeOnly: true,
    }),
  },
  { description: 'Details of notifications which should be added to the notification scheme.' },
)

export const SecuritySchemeLevelMemberBeanSchema = t.Object(
  {
    parameter: t.Optional(
      t.String({
        description: 'The value corresponding to the specified member type.',
        writeOnly: true,
      }),
    ),
    type: t.String({
      description:
        'The issue security level member type, e.g `reporter`, `group`, `user`, `projectrole`, `applicationRole`.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, writeOnly: true },
)

export const SecuritySchemeLevelBeanSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The description of the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    isDefault: t.Optional(
      t.Boolean({
        description: 'Specifies whether the level is the default level. False by default.',
        writeOnly: true,
      }),
    ),
    members: t.Optional(
      t.Array(SecuritySchemeLevelMemberBeanSchema, {
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 255,
      description: 'The name of the issue security scheme level. Must be unique.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, writeOnly: true },
)

export const AddSecuritySchemeLevelsRequestBeanSchema = t.Object(
  {
    levels: t.Optional(
      t.Array(SecuritySchemeLevelBeanSchema, {
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AnnouncementBannerConfigurationSchema = t.Object(
  {
    hashId: t.ReadonlyOptional(
      t.String({
        description: 'Hash of the banner data. The client detects updates by comparing hash IDs.',
        readOnly: true,
      }),
    ),
    isDismissible: t.ReadonlyOptional(
      t.Boolean({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
        readOnly: true,
      }),
    ),
    isEnabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Flag indicating if the announcement banner is enabled or not.',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({ description: 'The text on the announcement banner.', readOnly: true }),
    ),
    visibility: t.ReadonlyOptional(
      t.UnionEnum(['public', 'private'], {
        description: 'Visibility of the announcement banner.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Announcement banner configuration.' },
)

export const AnnouncementBannerConfigurationUpdateSchema = t.Object(
  {
    isDismissible: t.Optional(
      t.Boolean({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
      }),
    ),
    isEnabled: t.Optional(
      t.Boolean({ description: 'Flag indicating if the announcement banner is enabled or not.' }),
    ),
    message: t.Optional(t.String({ description: 'The text on the announcement banner.' })),
    visibility: t.Optional(
      t.String({ description: 'Visibility of the announcement banner. Can be public or private.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Configuration of the announcement banner.',
    writeOnly: true,
  },
)

export const RuleConfigurationSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether the rule is disabled.', default: false }),
    ),
    tag: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      }),
    ),
    value: t.String({
      description:
        'Configuration of the rule, as it is stored by the Connect or the Forge app on the rule configuration page.',
    }),
  },
  { additionalProperties: false, description: 'A rule configuration.' },
)

export const WorkflowTransitionSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The transition ID.',
    }),
    name: t.String({ description: 'The transition name.' }),
  },
  { additionalProperties: false, description: 'A workflow transition.' },
)

export const AppWorkflowTransitionRuleSchema = t.Object(
  {
    configuration: RuleConfigurationSchema,
    id: t.String({ description: 'The ID of the transition rule.' }),
    key: t.Readonly(
      t.String({
        description: 'The key of the rule, as defined in the Connect or the Forge app descriptor.',
        readOnly: true,
      }),
    ),
    transition: t.ReadonlyOptional(WorkflowTransitionSchema),
  },
  { additionalProperties: false, description: 'A workflow transition rule.' },
)

export const ApplicationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
      }),
    ),
    type: t.Optional(
      t.String({
        description: 'The name-spaced type of the application, used by registered rendering apps.',
      }),
    ),
  },
  { description: 'The application the linked item is in.' },
)

export const ApplicationPropertySchema = t.Object(
  {
    allowedValues: t.Optional(
      t.Array(t.String(), { description: 'The allowed values, if applicable.' }),
    ),
    defaultValue: t.Optional(
      t.String({ description: 'The default value of the application property.' }),
    ),
    desc: t.Optional(t.String({ description: 'The description of the application property.' })),
    example: t.Optional(t.String()),
    id: t.Optional(
      t.String({ description: 'The ID of the application property. The ID and key are the same.' }),
    ),
    key: t.Optional(
      t.String({
        description: 'The key of the application property. The ID and key are the same.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the application property.' })),
    type: t.Optional(t.String({ description: 'The data type of the application property.' })),
    value: t.Optional(t.String({ description: 'The new value.' })),
  },
  { additionalProperties: false, description: 'Details of an application property.' },
)

export const GroupNameSchema = t.Object(
  {
    groupId: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'The name of group.' })),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL for these group details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a group.' },
)

export const ApplicationRoleSchema = t.Object(
  {
    defaultGroups: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
      }),
    ),
    defaultGroupsDetails: t.Optional(
      t.Array(GroupNameSchema, {
        description: 'The groups that are granted default access for this application role.',
      }),
    ),
    defined: t.Optional(t.Boolean({ description: 'Deprecated.' })),
    groupDetails: t.Optional(
      t.Array(GroupNameSchema, { description: 'The groups associated with the application role.' }),
    ),
    groups: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
      }),
    ),
    hasUnlimitedSeats: t.Optional(t.Boolean()),
    key: t.Optional(t.String({ description: 'The key of the application role.' })),
    name: t.Optional(t.String({ description: 'The display name of the application role.' })),
    numberOfSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum count of users on your license.',
      }),
    ),
    platform: t.Optional(
      t.Boolean({
        description: 'Indicates if the application role belongs to Jira platform (`jira-core`).',
      }),
    ),
    remainingSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count of users remaining on your license.',
      }),
    ),
    selectedByDefault: t.Optional(
      t.Boolean({
        description:
          'Determines whether this application role should be selected by default on user creation.',
      }),
    ),
    userCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of users counting against your license.',
      }),
    ),
    userCountDescription: t.Optional(
      t.String({
        description:
          'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of an application role.' },
)

export const ApprovalConfigurationSchema = t.Union([
  t.Object(
    {
      active: t.UnionEnum(['true', 'false'], {
        description: 'Whether the approval configuration is active.',
        default: undefined,
      }),
      conditionType: t.UnionEnum(['number', 'percent', 'numberPerPrincipal'], {
        description:
          'How the required approval count is calculated. It may be configured to require a specific number of approvals, or approval by a percentage of approvers. If the approvers source field is Approver groups, you can configure how many approvals per group are required for the request to be approved. The number will be the same across all groups.',
        default: undefined,
      }),
      conditionValue: t.String({
        description:
          'The number or percentage of approvals required for a request to be approved. If `conditionType` is `number`, the value must be 20 or less. If `conditionType` is `percent`, the value must be 100 or less.',
      }),
      exclude: t.Optional(
        t.Union([
          t.Array(
            t.Union([
              t.UnionEnum(['assignee', 'reporter'], {
                description: 'A list of roles that should be excluded as possible approvers.',
                default: undefined,
              }),
              t.Null(),
            ]),
            { description: 'A list of roles that should be excluded as possible approvers.' },
          ),
          t.Null(),
        ]),
      ),
      fieldId: t.String({
        description: 'The custom field ID of the "Approvers" or "Approver Groups" field.',
      }),
      prePopulatedFieldId: t.Optional(
        t.Union([
          t.String({
            description:
              'The custom field ID of the field used to pre-populate the Approver field. Only supports the "Affected Services" field.',
          }),
          t.Null(),
        ]),
      ),
      transitionApproved: t.String({
        description: 'The numeric ID of the transition to be executed if the request is approved.',
      }),
      transitionRejected: t.String({
        description: 'The numeric ID of the transition to be executed if the request is declined.',
      }),
    },
    {
      additionalProperties: false,
      description:
        'The approval configuration of a status within a workflow. Applies only to Jira Service Management approvals.',
    },
  ),
  t.Null(),
])

export const ApprovalConfigurationPreviewSchema = t.Object(
  {
    active: t.Optional(t.String({ description: 'The active approval configuration.' })),
    transitionApproved: t.Optional(
      t.String({ description: 'The transition ID for approved state.' }),
    ),
    transitionRejected: t.Optional(
      t.String({ description: 'The transition ID for rejected state.' }),
    ),
  },
  { additionalProperties: false, description: 'Approval configuration.' },
)

export const ArchiveIssueAsyncRequestSchema = t.Object(
  { jql: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const DateRangeFilterRequestSchema = t.Object(
  {
    dateAfter: t.String({
      description: 'List issues archived after a specified date, passed in the YYYY-MM-DD format.',
    }),
    dateBefore: t.String({
      description:
        'List issues archived before a specified date provided in the YYYY-MM-DD format.',
    }),
  },
  {
    additionalProperties: false,
    description: 'List issues archived within a specified date range.',
  },
)

export const ArchivedIssuesFilterRequestSchema = t.Object(
  {
    archivedBy: t.Optional(
      t.Array(t.String(), {
        description: 'List archived issues archived by a specified account ID.',
      }),
    ),
    archivedDateRange: t.Optional(DateRangeFilterRequestSchema),
    issueTypes: t.Optional(
      t.Array(t.String(), { description: 'List archived issues with a specified issue type ID.' }),
    ),
    projects: t.Optional(
      t.Array(t.String(), { description: 'List archived issues with a specified project key.' }),
    ),
    reporters: t.Optional(
      t.Array(t.String(), {
        description: 'List archived issues where the reporter is a specified account ID.',
      }),
    ),
  },
  { description: 'Details of a filter for exporting archived issues.' },
)

export const FieldConfigurationToIssueTypeMappingSchema = t.Object(
  {
    fieldConfigurationId: t.String({
      description: 'The ID of the field configuration.',
      writeOnly: true,
    }),
    issueTypeId: t.String({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
      writeOnly: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'The field configuration to issue type mapping.',
    writeOnly: true,
  },
)

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = t.Object(
  {
    mappings: t.Array(FieldConfigurationToIssueTypeMappingSchema, {
      uniqueItems: true,
      description: 'Field configuration to issue type mappings.',
      writeOnly: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of a field configuration to issue type mappings.',
  },
)

export const OldToNewSecurityLevelMappingsBeanSchema = t.Object(
  {
    newLevelId: t.String({
      description:
        'The new issue security level ID. Providing null will clear the assigned old level from issues.',
      writeOnly: true,
    }),
    oldLevelId: t.String({
      description:
        'The old issue security level ID. Providing null will remap all issues without any assigned levels.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, writeOnly: true },
)

export const AssociateSecuritySchemeWithProjectDetailsSchema = t.Object(
  {
    oldToNewSecurityLevelMappings: t.Optional(
      t.Array(OldToNewSecurityLevelMappingsBeanSchema, {
        description:
          'The list of scheme levels which should be remapped to new levels of the issue security scheme.',
        writeOnly: true,
      }),
    ),
    projectId: t.String({ description: 'The ID of the project.', writeOnly: true }),
    schemeId: t.String({
      description:
        'The ID of the issue security scheme. Providing null will clear the association with the issue security scheme.',
      writeOnly: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'Issue security scheme, project, and remapping details.',
  },
)

export const AssociatedItemBeanSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the associated record.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the associated record.', readOnly: true }),
    ),
    parentId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the associated parent record.', readOnly: true }),
    ),
    parentName: t.ReadonlyOptional(
      t.String({ description: 'The name of the associated parent record.', readOnly: true }),
    ),
    typeName: t.ReadonlyOptional(
      t.String({ description: 'The type of the associated record.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of an item associated with the changed record.',
  },
)

export const AssociationContextObjectSchema = t.Object(
  { identifier: t.Optional(t.Object({})), type: t.String() },
  {
    additionalProperties: false,
    description: 'Field association for example PROJECT\\_ID.',
    writeOnly: true,
  },
)

export const AvatarUrlsBeanSchema = t.Object(
  {
    '16x16': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 16x16 pixel avatar." }),
    ),
    '24x24': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 24x24 pixel avatar." }),
    ),
    '32x32': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 32x32 pixel avatar." }),
    ),
    '48x48': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 48x48 pixel avatar." }),
    ),
  },
  { additionalProperties: false },
)

export const UserDetailsSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.String({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: t.ReadonlyOptional(
      t.String({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the user.', readOnly: true })),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export const AttachmentSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserDetailsSchema),
    content: t.ReadonlyOptional(
      t.String({ description: 'The content of the attachment.', readOnly: true }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The datetime the attachment was created.', readOnly: true }),
    ),
    filename: t.ReadonlyOptional(
      t.String({ description: 'The file name of the attachment.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the attachment.', readOnly: true })),
    mimeType: t.ReadonlyOptional(
      t.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the attachment details response.', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the attachment.',
        readOnly: true,
      }),
    ),
    thumbnail: t.ReadonlyOptional(
      t.String({
        description: 'The URL of a thumbnail representing the attachment.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details about an attachment.' },
)

export const AttachmentArchiveEntrySchema = t.Object(
  {
    abbreviatedName: t.Optional(t.String()),
    entryIndex: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    mediaType: t.Optional(t.String()),
    name: t.Optional(t.String()),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const AttachmentArchiveSchema = t.Object(
  {
    entries: t.Optional(t.Array(AttachmentArchiveEntrySchema)),
    moreAvailable: t.Optional(t.Boolean()),
    totalEntryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalNumberOfEntriesAvailable: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AttachmentArchiveImplSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(AttachmentArchiveEntrySchema, {
        description: 'The list of the items included in the archive.',
      }),
    ),
    totalEntryCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items in the archive.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AttachmentArchiveItemReadableSchema = t.Object(
  {
    index: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The position of the item within the archive.',
        readOnly: true,
      }),
    ),
    label: t.ReadonlyOptional(
      t.String({ description: 'The label for the archive item.', readOnly: true }),
    ),
    mediaType: t.ReadonlyOptional(
      t.String({ description: 'The MIME type of the archive item.', readOnly: true }),
    ),
    path: t.ReadonlyOptional(
      t.String({ description: 'The path of the archive item.', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.String({ description: 'The size of the archive item.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Metadata for an item in an attachment archive.' },
)

export const AttachmentArchiveMetadataReadableSchema = t.Object(
  {
    entries: t.ReadonlyOptional(
      t.Array(AttachmentArchiveItemReadableSchema, {
        description: 'The list of the items included in the archive.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the attachment.',
        readOnly: true,
      }),
    ),
    mediaType: t.ReadonlyOptional(
      t.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the archive file.', readOnly: true }),
    ),
    totalEntryCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items included in the archive.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Metadata for an archive (for example a zip) and its contents.',
  },
)

export const ListWrapperCallbackApplicationRoleSchema = t.Object(
  {},
  { additionalProperties: false },
)

export const SimpleListWrapperApplicationRoleSchema = t.Object(
  {
    callback: t.Optional(ListWrapperCallbackApplicationRoleSchema),
    items: t.Optional(t.Array(ApplicationRoleSchema)),
    'max-results': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagingCallback: t.Optional(ListWrapperCallbackApplicationRoleSchema),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ListWrapperCallbackGroupNameSchema = t.Object({}, { additionalProperties: false })

export const SimpleListWrapperGroupNameSchema = t.Object(
  {
    callback: t.Optional(ListWrapperCallbackGroupNameSchema),
    items: t.Optional(t.Array(GroupNameSchema)),
    'max-results': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagingCallback: t.Optional(ListWrapperCallbackGroupNameSchema),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const UserSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.UnionEnum(['atlassian', 'app', 'customer', 'unknown'], {
        description:
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        readOnly: true,
        default: undefined,
      }),
    ),
    active: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    appType: t.ReadonlyOptional(
      t.String({
        description:
          "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
        readOnly: true,
      }),
    ),
    applicationRoles: t.ReadonlyOptional(SimpleListWrapperApplicationRoleSchema),
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: t.ReadonlyOptional(
      t.String({
        description:
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional user details in the response.',
        readOnly: true,
      }),
    ),
    groups: t.ReadonlyOptional(SimpleListWrapperGroupNameSchema),
    guest: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the user is a guest.', readOnly: true }),
    ),
    key: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    locale: t.ReadonlyOptional(
      t.String({
        description:
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the user.', readOnly: true }),
    ),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export const AttachmentMetadataSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserSchema),
    content: t.ReadonlyOptional(
      t.String({ description: 'The URL of the attachment.', readOnly: true }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The datetime the attachment was created.', readOnly: true }),
    ),
    filename: t.ReadonlyOptional(
      t.String({ description: 'The name of the attachment file.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the attachment.',
        readOnly: true,
      }),
    ),
    mimeType: t.ReadonlyOptional(
      t.String({ description: 'The MIME type of the attachment.', readOnly: true }),
    ),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional properties of the attachment.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of the attachment metadata details.',
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the attachment.',
        readOnly: true,
      }),
    ),
    thumbnail: t.ReadonlyOptional(
      t.String({
        description: 'The URL of a thumbnail representing the attachment.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Metadata for an issue attachment.' },
)

export const AttachmentSettingsSchema = t.Object(
  {
    enabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the ability to add attachments is enabled.',
        readOnly: true,
      }),
    ),
    uploadLimit: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum size of attachments permitted, in bytes.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: "Details of the instance's attachment settings." },
)

export const AuditUserAvatarUrlsSchema = t.Object(
  {
    '16x16': t.Optional(t.String({ format: 'uri' })),
    '24x24': t.Optional(t.String({ format: 'uri' })),
    '32x32': t.Optional(t.String({ format: 'uri' })),
    '48x48': t.Optional(t.String({ format: 'uri' })),
  },
  { additionalProperties: false },
)

export const AuditUserSchema = t.Object(
  {
    accountId: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    avatarUrls: t.Optional(AuditUserAvatarUrlsSchema),
    displayName: t.Optional(t.String()),
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
    self: t.Optional(t.String({ format: 'uri' })),
  },
  { additionalProperties: false },
)

export const AuditEntrySchema = t.Object(
  {
    caller: t.Optional(t.String()),
    createdAt: t.Optional(t.String()),
    filterId: t.Optional(t.String()),
    jql: t.Optional(t.String()),
    requestUrl: t.Optional(t.String()),
    user: t.Optional(AuditUserSchema),
    userAgent: t.Optional(t.String()),
    validationMessage: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const AuditPageSchema = t.Object(
  {
    entries: t.Optional(t.Array(AuditEntrySchema)),
    isLast: t.Optional(t.Boolean()),
    nextPageToken: t.Optional(t.String()),
    nextPageURL: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ChangedValueBeanSchema = t.Object(
  {
    changedFrom: t.ReadonlyOptional(
      t.String({ description: 'The value of the field before the change.', readOnly: true }),
    ),
    changedTo: t.ReadonlyOptional(
      t.String({ description: 'The value of the field after the change.', readOnly: true }),
    ),
    fieldName: t.ReadonlyOptional(
      t.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of names changed in the record event.' },
)

export const AuditRecordBeanSchema = t.Object(
  {
    associatedItems: t.ReadonlyOptional(
      t.Array(AssociatedItemBeanSchema, {
        description: 'The list of items associated with the changed record.',
        readOnly: true,
      }),
    ),
    authorKey: t.ReadonlyOptional(
      t.String({
        description:
          'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
        readOnly: true,
      }),
    ),
    category: t.ReadonlyOptional(
      t.String({
        description:
          'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
        readOnly: true,
      }),
    ),
    changedValues: t.ReadonlyOptional(
      t.Array(ChangedValueBeanSchema, {
        description: 'The list of values changed in the record event.',
        readOnly: true,
      }),
    ),
    created: t.ReadonlyOptional(
      t.Date({
        description: 'The date and time on which the audit record was created.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the audit record.', readOnly: true }),
    ),
    eventSource: t.ReadonlyOptional(
      t.String({ description: 'The event the audit record originated from.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the audit record.',
        readOnly: true,
      }),
    ),
    objectItem: t.Optional(AssociatedItemBeanSchema),
    remoteAddress: t.ReadonlyOptional(
      t.String({
        description:
          'The URL of the computer where the creation of the audit record was initiated.',
        readOnly: true,
      }),
    ),
    summary: t.ReadonlyOptional(
      t.String({ description: 'The summary of the audit record.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'An audit record.' },
)

export const AuditRecordsSchema = t.Object(
  {
    limit: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The requested or default limit on the number of audit items to be returned.',
        readOnly: true,
      }),
    ),
    offset: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of audit items skipped before the first item in this list.',
        readOnly: true,
      }),
    ),
    records: t.ReadonlyOptional(
      t.Array(AuditRecordBeanSchema, { description: 'The list of audit items.', readOnly: true }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of audit items returned.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Container for a list of audit records.' },
)

export const AutoCompleteSuggestionSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of a suggested item.' })),
  },
  { additionalProperties: false, description: 'A field auto-complete suggestion.' },
)

export const AutoCompleteSuggestionsSchema = t.Object(
  {
    results: t.Optional(
      t.Array(AutoCompleteSuggestionSchema, { description: 'The list of suggested item.' }),
    ),
  },
  { additionalProperties: false, description: 'The results from a JQL query.' },
)

export const AvailableDashboardGadgetSchema = t.Object(
  {
    moduleKey: t.ReadonlyOptional(
      t.String({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    title: t.Readonly(t.String({ description: 'The title of the gadget.', readOnly: true })),
    uri: t.ReadonlyOptional(
      t.String({ description: 'The URI of the gadget type.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The details of the available dashboard gadget.' },
)

export const AvailableDashboardGadgetsResponseSchema = t.Object(
  {
    gadgets: t.Readonly(
      t.Array(AvailableDashboardGadgetSchema, {
        description: 'The list of available gadgets.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The list of available gadgets.' },
)

export const AvailableWorkflowConnectRuleSchema = t.Object(
  {
    addonKey: t.Optional(t.String({ description: 'The add-on providing the rule.' })),
    createUrl: t.Optional(
      t.String({ description: 'The URL creation path segment defined in the Connect module.' }),
    ),
    description: t.Optional(t.String({ description: 'The rule description.' })),
    editUrl: t.Optional(
      t.String({ description: 'The URL edit path segment defined in the Connect module.' }),
    ),
    moduleKey: t.Optional(t.String({ description: 'The module providing the rule.' })),
    name: t.Optional(t.String({ description: 'The rule name.' })),
    ruleKey: t.Optional(t.String({ description: 'The rule key.' })),
    ruleType: t.Optional(
      t.UnionEnum(['Condition', 'Validator', 'Function', 'Screen'], {
        description: 'The rule type.',
        default: undefined,
      }),
    ),
    viewUrl: t.Optional(
      t.String({ description: 'The URL view path segment defined in the Connect module.' }),
    ),
  },
  { additionalProperties: false, description: 'The Connect provided ecosystem rules available.' },
)

export const AvailableWorkflowForgeRuleSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The rule description.' })),
    id: t.Optional(t.String({ description: 'The unique ARI of the forge rule type.' })),
    name: t.Optional(t.String({ description: 'The rule name.' })),
    ruleKey: t.Optional(t.String({ description: 'The rule key.' })),
    ruleType: t.Optional(
      t.UnionEnum(['Condition', 'Validator', 'Function', 'Screen'], {
        description: 'The rule type.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'The Forge provided ecosystem rules available.' },
)

export const AvailableWorkflowSystemRuleSchema = t.Object(
  {
    description: t.String({ description: 'The rule description.' }),
    incompatibleRuleKeys: t.Array(
      t.String({ description: 'List of rules that conflict with this one.' }),
      { description: 'List of rules that conflict with this one.' },
    ),
    isAvailableForInitialTransition: t.Boolean({
      description: 'Whether the rule can be added added to an initial transition.',
    }),
    isVisible: t.Boolean({ description: 'Whether the rule is visible.' }),
    name: t.String({ description: 'The rule name.' }),
    ruleKey: t.String({ description: 'The rule key.' }),
    ruleType: t.UnionEnum(['Condition', 'Validator', 'Function', 'Screen'], {
      description: 'The rule type.',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'The Atlassian provided system rules available.' },
)

export const AvailableWorkflowTriggerTypesSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the trigger rule.' })),
    name: t.Optional(t.String({ description: 'The name of the trigger rule.' })),
    type: t.Optional(t.String({ description: 'The type identifier of trigger rule.' })),
  },
  { additionalProperties: false, description: 'The list of available trigger types.' },
)

export const AvailableWorkflowTriggersSchema = t.Object(
  {
    availableTypes: t.Array(AvailableWorkflowTriggerTypesSchema, {
      description: 'The list of available trigger types.',
    }),
    ruleKey: t.String({ description: 'The rule key of the rule.' }),
  },
  { additionalProperties: false, description: 'The trigger rules available.' },
)

export const AvatarSchema = t.Object(
  {
    fileName: t.ReadonlyOptional(
      t.String({
        description: 'The file name of the avatar icon. Returned for system avatars.',
        readOnly: true,
      }),
    ),
    id: t.String({ description: 'The ID of the avatar.' }),
    isDeletable: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the avatar can be deleted.', readOnly: true }),
    ),
    isSelected: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
        readOnly: true,
      }),
    ),
    isSystemAvatar: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the avatar is a system avatar.', readOnly: true }),
    ),
    owner: t.ReadonlyOptional(
      t.String({
        description:
          'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
        readOnly: true,
      }),
    ),
    urls: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ format: 'uri', readOnly: true }), {
        description: 'The list of avatar icon URLs.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details of an avatar.' },
)

export const AvatarsSchema = t.Object(
  {
    custom: t.ReadonlyOptional(
      t.Array(AvatarSchema, { description: 'Custom avatars list.', readOnly: true }),
    ),
    system: t.ReadonlyOptional(
      t.Array(AvatarSchema, { description: 'System avatars list.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about system and custom avatars.' },
)

export const ProjectCreateResourceIdentifierSchema = t.Object(
  {
    anID: t.Optional(t.Boolean()),
    areference: t.Optional(t.Boolean()),
    entityId: t.Optional(t.String()),
    entityType: t.Optional(t.String()),
    id: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['id', 'ref'], { default: undefined })),
  },
  {
    additionalProperties: false,
    example: 'pcri:permissionScheme:id:10001',
    description:
      'Every project-created entity has an ID that must be unique within the scope of the project creation. PCRI (Project Create Resource Identifier) is a standard format for creating IDs and references to other project entities. PCRI format is defined as follows: pcri:\\[entityType\\]:\\[type\\]:\\[entityId\\] entityType - the type of an entity, e.g. status, role, workflow type - PCRI type, either `id` - The ID of an entity that already exists in the target site, or `ref` - A unique reference to an entity that is being created entityId - entity identifier, if type is `id` - must be an existing entity ID that exists in the Jira site, if `ref` - must be unique across all entities in the scope of this project template creation',
  },
)

export const BoardColumnPayloadSchema = t.Object(
  {
    maximumIssueConstraint: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum issue constraint for the column',
      }),
    ),
    minimumIssueConstraint: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The minimum issue constraint for the column',
      }),
    ),
    name: t.Optional(t.String({ example: 'TODO', description: 'The name of the column' })),
    statusIds: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, {
        example: 'pcri:status:ref:done',
        description: 'The status IDs for the column',
      }),
    ),
  },
  { additionalProperties: false, description: 'The payload for creating a board column' },
)

export const BoardFeaturePayloadSchema = t.Object(
  {
    featureKey: t.Optional(
      t.UnionEnum(['ESTIMATION', 'SPRINTS'], {
        description: 'The key of the feature',
        default: undefined,
      }),
    ),
    state: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'Whether the feature should be turned on or off',
      }),
    ),
  },
  { additionalProperties: false, description: 'The payload for setting a board feature' },
)

export const BoardFeaturesPayloadSchema = t.Union([
  t.Object(
    {
      boardFeatures: t.Optional(
        t.Record(
          t.String(),
          t.Array(BoardFeaturePayloadSchema, {
            description: 'A map of board PCRIs to the list of features to enable on each board.',
          }),
          { description: 'A map of board PCRIs to the list of features to enable on each board.' },
        ),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Configuration of features for one or more boards. Replaces the deprecated features field on BoardPayload',
    },
  ),
  t.Null(),
])

export const CardLayoutSchema = t.Object(
  {
    showDaysInColumn: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'Whether to show days in column',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, description: 'Card layout configuration.' },
)

export const CardLayoutFieldSchema = t.Object(
  {
    fieldId: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    mode: t.Optional(t.UnionEnum(['PLAN', 'WORK'], { default: undefined })),
    position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false, description: 'Card layout settings of the board' },
)

export const QuickFilterPayloadSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the quick filter' })),
    jqlQuery: t.Optional(t.String({ description: 'The jql query for the quick filter' })),
    name: t.Optional(t.String({ description: 'The name of the quick filter' })),
  },
  { additionalProperties: false, description: 'The payload for defining quick filters' },
)

export const SwimlanePayloadSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the quick filter' })),
    jqlQuery: t.Optional(t.String({ description: 'The jql query for the quick filter' })),
    name: t.Optional(t.String({ description: 'The name of the quick filter' })),
  },
  { additionalProperties: false, description: 'The payload for custom swimlanes' },
)

export const SwimlanesPayloadSchema = t.Object(
  {
    customSwimlanes: t.Optional(
      t.Array(SwimlanePayloadSchema, { description: 'The custom swimlane definitions.' }),
    ),
    defaultCustomSwimlaneName: t.Optional(
      t.String({
        description:
          "The name of the custom swimlane to use for work items that don't match any other swimlanes.",
      }),
    ),
    swimlaneStrategy: t.Optional(
      t.UnionEnum(
        [
          'none',
          'custom',
          'parentChild',
          'assignee',
          'assigneeUnassignedFirst',
          'epic',
          'project',
          'issueparent',
          'issuechildren',
          'request_type',
        ],
        { description: 'The swimlane strategy for the board.', default: undefined },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'The payload for customising a swimlanes on a board',
  },
)

export const NonWorkingDaySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    iso8601Date: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const WorkingDaysConfigSchema = t.Object(
  {
    friday: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    monday: t.Optional(t.Boolean()),
    nonWorkingDays: t.Optional(t.Array(NonWorkingDaySchema, { uniqueItems: true })),
    saturday: t.Optional(t.Boolean()),
    sunday: t.Optional(t.Boolean()),
    thursday: t.Optional(t.Boolean()),
    timezoneId: t.Optional(t.String()),
    tuesday: t.Optional(t.Boolean()),
    wednesday: t.Optional(t.Boolean()),
  },
  { additionalProperties: false, description: 'Working days configuration' },
)

export const BoardPayloadSchema = t.Object(
  {
    boardFilterJQL: t.Optional(
      t.String({
        example: "project = 'My Project'",
        description:
          "Takes in a JQL string to create a new filter. If no value is provided, it'll default to a JQL filter for the project creating",
      }),
    ),
    cardColorStrategy: t.Optional(
      t.UnionEnum(['ISSUE_TYPE', 'REQUEST_TYPE', 'ASSIGNEE', 'PRIORITY', 'NONE', 'CUSTOM'], {
        description: 'Card color settings of the board',
        default: undefined,
      }),
    ),
    cardLayout: t.Optional(CardLayoutSchema),
    cardLayouts: t.Optional(
      t.Array(CardLayoutFieldSchema, { description: 'Card layout settings of the board' }),
    ),
    columns: t.Optional(
      t.Array(BoardColumnPayloadSchema, { description: 'The columns of the board' }),
    ),
    enableCardCover: t.Optional(
      t.Boolean({ description: 'Whether to enable the card cover option on this board' }),
    ),
    features: t.Optional(
      t.Array(BoardFeaturePayloadSchema, {
        description:
          'Feature settings for the board. Deprecated: use boardFeatures capability instead.',
        deprecated: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the board' })),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    quickFilters: t.Optional(
      t.Array(QuickFilterPayloadSchema, { description: 'The quick filters for the board.' }),
    ),
    supportsSprint: t.Optional(
      t.Boolean({ description: 'Whether sprints are supported on the board', default: true }),
    ),
    swimlanes: t.Optional(SwimlanesPayloadSchema),
    workingDaysConfig: t.Optional(WorkingDaysConfigSchema),
  },
  { additionalProperties: false, description: 'The payload for creating a board' },
)

export const BoardsPayloadSchema = t.Union([
  t.Object(
    {
      boards: t.Optional(
        t.Array(BoardPayloadSchema, {
          description: 'The boards to be associated with the project.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  t.Null(),
])

export const BulkAgentSessionInvocationSchema = t.Object(
  {
    agentId: t.String({
      example: '0010fa86-cd74-46eb-a2ee-229a98250b9c',
      description: 'Rovo agent ID.',
    }),
    issueId: t.String({ example: '10001', description: 'Numeric issue ID as a string.' }),
    requestId: t.String({ format: 'uuid', description: 'Unique per-item UUID.' }),
    userPrompt: t.Optional(
      t.Union([t.String({ description: 'Optional prompt for this invocation.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'One agent-session invocation for an issue.' },
)

export const BulkAgentSessionItemErrorSchema = t.Union([
  t.Object(
    {
      message: t.Optional(t.String({ description: 'Error message.' })),
      statusCode: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'HTTP status code.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
            'AGENT_NOT_ASSIGNABLE',
            'AGENT_NOT_FOUND',
            'INVALID_REQUEST_ID',
            'ISSUE_NOT_FOUND',
            'IDEMPOTENCY_CONFLICT',
            'ISSUE_VERSION_MISSING',
            'ISSUE_ACCESS_DENIED',
            'RATE_LIMITED',
            'CONCURRENCY_SATURATED',
            'AGENT_TRIGGER_FAILED',
            'IDEMPOTENCY_ERROR',
            'PRIOR_ATTEMPT_FAILED',
            'SESSION_NOT_STARTED',
            'IN_DOUBT',
            'UNEXPECTED_ERROR',
          ],
          { description: 'Error type.', default: undefined },
        ),
      ),
    },
    {
      additionalProperties: false,
      description: 'An item-level error inside an HTTP 200 response.',
    },
  ),
  t.Null(),
])

export const BulkAgentSessionOutcomeSchema = t.Object(
  {
    agentId: t.Optional(t.String({ description: "The caller's Rovo agent ID." })),
    conversationId: t.Optional(
      t.Union([
        t.String({ description: 'Conversation ID for STARTED or ALREADY\\_STARTED only.' }),
        t.Null(),
      ]),
    ),
    error: t.Optional(BulkAgentSessionItemErrorSchema),
    issueId: t.Optional(t.String({ example: '10001', description: 'Numeric issue ID.' })),
    requestId: t.Optional(
      t.String({
        description: 'The per-item requestId for batch; the shared clientMutationId for uniform.',
      }),
    ),
    result: t.Optional(
      t.UnionEnum(['STARTED', 'ALREADY_STARTED', 'FAILED', 'RATE_LIMITED', 'IN_DOUBT'], {
        description:
          'STARTED: session started; ALREADY\\_STARTED: recorded successful retry; FAILED: invocation failed; RATE\\_LIMITED: admission denied; IN\\_DOUBT: start could not be confirmed.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'The start outcome for one invocation.' },
)

export const BulkAgentSessionsResponseSchema = t.Object(
  {
    alreadyStartedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of ALREADY\\_STARTED items.',
      }),
    ),
    failedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of FAILED and IN\\_DOUBT items.',
      }),
    ),
    rateLimitedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of RATE\\_LIMITED items.',
      }),
    ),
    results: t.Optional(
      t.Array(BulkAgentSessionOutcomeSchema, { description: 'One outcome per requested item.' }),
    ),
    startedCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of STARTED items.',
      }),
    ),
    success: t.Optional(
      t.Boolean({
        description:
          'True when startedCount or alreadyStartedCount is greater than zero. Does not indicate that every item succeeded.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: "Session-start outcomes, not completion of the agent's work.",
  },
)

export const BulkChangeOwnerDetailsSchema = t.Object(
  {
    autofixName: t.Boolean({
      description:
        "Whether the name is fixed automatically if it's duplicated after changing owner.",
    }),
    newOwner: t.String({ description: 'The account id of the new owner.' }),
  },
  { additionalProperties: false, description: 'Details for changing owners of shareable entities' },
)

export const BulkChangelogRequestBeanSchema = t.Object(
  {
    fieldIds: t.Optional(
      t.Array(t.String({ description: 'List of field IDs to filter changelogs' }), {
        minItems: 0,
        maxItems: 10,
        uniqueItems: true,
        description: 'List of field IDs to filter changelogs',
      }),
    ),
    issueIdsOrKeys: t.Array(
      t.String({ description: 'List of issue IDs/keys to fetch changelogs for' }),
      {
        minItems: 1,
        maxItems: 1000,
        description: 'List of issue IDs/keys to fetch changelogs for',
      },
    ),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 10000,
        description: 'The maximum number of items to return per page',
        default: 1000,
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The cursor for pagination' })),
  },
  { additionalProperties: false, description: 'Request bean for bulk changelog retrieval' },
)

export const HistoryMetadataParticipantSchema = t.Object(
  {
    avatarUrl: t.Optional(
      t.String({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'The display name of the user or system associated with a history record.',
      }),
    ),
    displayNameKey: t.Optional(
      t.String({
        description:
          'The key of the display name of the user or system associated with a history record.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'The ID of the user or system associated with a history record.' }),
    ),
    type: t.Optional(
      t.String({ description: 'The type of the user or system associated with a history record.' }),
    ),
    url: t.Optional(
      t.String({ description: 'The URL of the user or system associated with a history record.' }),
    ),
  },
  { description: 'Details of user or system associated with a issue history metadata item.' },
)

export const HistoryMetadataSchema = t.Object(
  {
    activityDescription: t.Optional(
      t.String({ description: 'The activity described in the history record.' }),
    ),
    activityDescriptionKey: t.Optional(
      t.String({ description: 'The key of the activity described in the history record.' }),
    ),
    actor: t.Optional(HistoryMetadataParticipantSchema),
    cause: t.Optional(HistoryMetadataParticipantSchema),
    description: t.Optional(t.String({ description: 'The description of the history record.' })),
    descriptionKey: t.Optional(
      t.String({ description: 'The description key of the history record.' }),
    ),
    emailDescription: t.Optional(
      t.String({
        description: 'The description of the email address associated the history record.',
      }),
    ),
    emailDescriptionKey: t.Optional(
      t.String({
        description: 'The description key of the email address associated the history record.',
      }),
    ),
    extraData: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional arbitrary information about the history record.',
      }),
    ),
    generator: t.Optional(HistoryMetadataParticipantSchema),
    type: t.Optional(t.String({ description: 'The type of the history record.' })),
  },
  { description: 'Details of issue history metadata.' },
)

export const ChangeDetailsSchema = t.Object(
  {
    field: t.ReadonlyOptional(
      t.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: t.ReadonlyOptional(
      t.String({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: t.ReadonlyOptional(
      t.String({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: t.ReadonlyOptional(
      t.String({ description: 'The details of the original value as a string.', readOnly: true }),
    ),
    to: t.ReadonlyOptional(
      t.String({ description: 'The details of the new value.', readOnly: true }),
    ),
    toString: t.ReadonlyOptional(
      t.String({ description: 'The details of the new value as a string.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A change item.' },
)

export const ChangelogSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserDetailsSchema),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The date on which the change took place.', readOnly: true }),
    ),
    historyMetadata: t.ReadonlyOptional(HistoryMetadataSchema),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the changelog.', readOnly: true })),
    items: t.ReadonlyOptional(
      t.Array(ChangeDetailsSchema, { description: 'The list of items changed.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  },
)

export const IssueChangeLogSchema = t.Object(
  {
    changeHistories: t.ReadonlyOptional(
      t.Array(ChangelogSchema, {
        description: 'List of changelogs that belongs to given issueId.',
        readOnly: true,
      }),
    ),
    issueId: t.ReadonlyOptional(t.String({ description: 'The ID of the issue.', readOnly: true })),
  },
  { additionalProperties: false, description: 'List of changelogs that belong to single issue' },
)

export const BulkChangelogResponseBeanSchema = t.Object(
  {
    issueChangeLogs: t.ReadonlyOptional(
      t.Array(IssueChangeLogSchema, {
        description: 'The list of issues changelogs.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page, this token will be null.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A page of changelogs which is designed to handle multiple issues',
  },
)

export const BulkContextualConfigurationSchema = t.Object(
  {
    configuration: t.Optional(t.Unknown()),
    customFieldId: t.String({ description: 'The ID of the custom field.' }),
    fieldContextId: t.Readonly(
      t.String({
        description: 'The ID of the field context the configuration is associated with.',
        readOnly: true,
      }),
    ),
    id: t.String({ description: 'The ID of the configuration.' }),
    schema: t.Optional(t.Unknown()),
  },
  {
    additionalProperties: false,
    description: 'Details of the contextual configuration for a custom field.',
  },
)

export const CustomFieldOptionCreateSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'Whether the option is disabled.' })),
    optionId: t.Optional(
      t.String({ description: 'For cascading options, the ID of a parent option.' }),
    ),
    value: t.String({ description: 'The value of the custom field option.' }),
  },
  { additionalProperties: false, description: 'Details of a custom field option to create.' },
)

export const BulkCustomFieldOptionCreateRequestSchema = t.Object(
  {
    options: t.Optional(
      t.Array(CustomFieldOptionCreateSchema, { description: 'Details of options to create.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of the options to create for a custom field.',
    writeOnly: true,
  },
)

export const CustomFieldOptionUpdateSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'Whether the option is disabled.' })),
    id: t.String({ description: 'The ID of the custom field option.' }),
    value: t.Optional(t.String({ description: 'The value of the custom field option.' })),
  },
  { additionalProperties: false, description: 'Details of a custom field option for a context.' },
)

export const BulkCustomFieldOptionUpdateRequestSchema = t.Object(
  {
    options: t.Optional(
      t.Array(CustomFieldOptionUpdateSchema, { description: 'Details of the options to update.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of the options to update for a custom field.',
    writeOnly: true,
  },
)

export const BulkEditActionErrorSchema = t.Object(
  {
    errorMessages: t.Array(t.String(), { description: 'The error messages.' }),
    errors: t.Record(t.String(), t.String(), { description: 'The errors.' }),
  },
  { additionalProperties: false, description: 'Errors of bulk edit action.' },
)

export const IssueBulkOperationsFieldOptionSchema = t.Object({}, { additionalProperties: false })

export const IssueBulkEditFieldSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the field.' })),
    fieldOptions: t.Optional(
      t.Array(IssueBulkOperationsFieldOptionSchema, {
        description:
          'A list of options related to the field, applicable in contexts where multiple selections are allowed.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID of the field.' })),
    isRequired: t.Optional(
      t.Boolean({ description: 'Indicates whether the field is mandatory for the operation.' }),
    ),
    multiSelectFieldOptions: t.Optional(
      t.Array(t.UnionEnum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL'], { default: undefined }), {
        description:
          'Specifies supported actions (like add, replace, remove) on multi-select fields via an enum.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The display name of the field.' })),
    searchUrl: t.Optional(
      t.String({ description: 'A URL to fetch additional data for the field' }),
    ),
    type: t.Optional(t.String({ description: 'The type of the field.' })),
    unavailableMessage: t.Optional(
      t.String({ description: 'A message indicating why the field is unavailable for editing.' }),
    ),
  },
  { additionalProperties: false },
)

export const BulkEditGetFieldsSchema = t.Object(
  {
    endingBefore: t.ReadonlyOptional(
      t.String({ description: 'The end cursor for use in pagination.', readOnly: true }),
    ),
    fields: t.ReadonlyOptional(
      t.Array(IssueBulkEditFieldSchema, { description: 'List of all the fields', readOnly: true }),
    ),
    startingAfter: t.ReadonlyOptional(
      t.String({ description: 'The start cursor for use in pagination.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Bulk Edit Get Fields Response.' },
)

export const ProjectComponentSchema = t.Object(
  {
    ari: t.ReadonlyOptional(
      t.String({
        description:
          "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      }),
    ),
    assignee: t.ReadonlyOptional(UserSchema),
    assigneeType: t.Optional(
      t.UnionEnum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'], {
        description:
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description for the component. Optional when creating or updating a component.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier for the component.', readOnly: true }),
    ),
    isAssigneeTypeValid: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    lead: t.ReadonlyOptional(UserSchema),
    leadAccountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
        writeOnly: true,
      }),
    ),
    leadUserName: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    metadata: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description:
          "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project the component is assigned to.',
        readOnly: true,
      }),
    ),
    realAssignee: t.ReadonlyOptional(UserSchema),
    realAssigneeType: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'], {
        description:
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        readOnly: true,
        default: undefined,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the component.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project component.' },
)

export const ProjectInsightSchema = t.Object(
  {
    lastIssueUpdateTime: t.ReadonlyOptional(
      t.Date({ description: 'The last issue update time.', readOnly: true }),
    ),
    totalIssueCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Total issue count.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Additional details about a project.' },
)

export const SimplifiedHierarchyLevelSchema = t.Object(
  {
    aboveLevelId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    belowLevelId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    externalUuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    hierarchyLevelNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    issueTypeIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The issue types available in this hierarchy level.',
      }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The level of this item in the hierarchy.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of this hierarchy level.' })),
    projectConfigurationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const HierarchySchema = t.Object(
  {
    baseLevelId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      }),
    ),
    levels: t.ReadonlyOptional(
      t.Array(SimplifiedHierarchyLevelSchema, {
        description: 'Details about the hierarchy level.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The project issue type hierarchy.' },
)

export const UpdatedProjectCategorySchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The description of the project category.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the project category.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A project category.' },
)

export const ProjectDetailsSchema = t.Object(
  {
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    id: t.Optional(t.String({ description: 'The ID of the project.' })),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the project.', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the project.', readOnly: true })),
    projectCategory: t.ReadonlyOptional(UpdatedProjectCategorySchema),
    projectTypeKey: t.ReadonlyOptional(
      t.UnionEnum(['software', 'service_desk', 'business', 'product_discovery'], {
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether or not the project is simplified.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project.' },
)

export const ScopeSchema = t.Object(
  {
    project: t.ReadonlyOptional(ProjectDetailsSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT', 'TEMPLATE'], {
        description: 'The type of scope.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  },
)

export const IssueTypeDetailsSchema = t.Object(
  {
    avatarId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The ID of the issue type's avatar.",
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Unique ID for next-gen projects.', readOnly: true }),
    ),
    hierarchyLevel: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Hierarchy level of the issue type.',
        readOnly: true,
      }),
    ),
    iconUrl: t.ReadonlyOptional(
      t.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue type.', readOnly: true })),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of these issue type details.', readOnly: true }),
    ),
    subtask: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about an issue type.' },
)

export const ProjectLandingPageInfoSchema = t.Object(
  {
    attributes: t.Optional(t.Record(t.String(), t.String())),
    boardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    boardName: t.Optional(t.String()),
    projectKey: t.Optional(t.String()),
    projectType: t.Optional(t.String()),
    queueCategory: t.Optional(t.String()),
    queueId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    queueName: t.Optional(t.String()),
    simpleBoard: t.Optional(t.Boolean()),
    simplified: t.Optional(t.Boolean()),
    url: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ProjectPermissionsSchema = t.Object(
  {
    canEdit: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the logged user can edit the project.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Permissions which a user has on a project.' },
)

export const ProjectCategorySchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the project category.' })),
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the project category. Required on create, optional on update.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the project category.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A project category.' },
)

export const VersionApproverSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.String({ description: 'The Atlassian account ID of the approver.', readOnly: true }),
    ),
    declineReason: t.ReadonlyOptional(
      t.String({
        description: 'A description of why the user is declining the approval.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description: 'A description of what the user is approving within the specified version.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.String({
        description:
          'The status of the approval, which can be *PENDING*, *APPROVED*, or *DECLINED*',
        readOnly: true,
      }),
    ),
  },
  { description: 'Contains details about a version approver.' },
)

export const VersionIssuesStatusSchema = t.Object(
  {
    done: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues with status *done*.',
        readOnly: true,
      }),
    ),
    inProgress: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues with status *in progress*.',
        readOnly: true,
      }),
    ),
    toDo: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues with status *to do*.',
        readOnly: true,
      }),
    ),
    unmapped: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues with a status other than *to do*, *in progress*, and *done*.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Counts of the number of issues in various statuses.' },
)

export const SimpleLinkSchema = t.Object(
  {
    href: t.Optional(t.String()),
    iconClass: t.Optional(t.String()),
    id: t.Optional(t.String()),
    label: t.Optional(t.String()),
    styleClass: t.Optional(t.String()),
    title: t.Optional(t.String()),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    additionalProperties: false,
    description: 'Details about the operations available in this version.',
  },
)

export const VersionSchema = t.Object(
  {
    approvers: t.ReadonlyOptional(
      t.Array(VersionApproverSchema, {
        description:
          'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
        readOnly: true,
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        description:
          'Indicates that the version is archived. Optional when creating or updating a version.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
      }),
    ),
    driver: t.Optional(
      t.String({
        description:
          'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the version.', readOnly: true })),
    issuesStatusForFixVersion: t.ReadonlyOptional(VersionIssuesStatusSchema),
    moveUnfixedIssuesTo: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
      }),
    ),
    operations: t.ReadonlyOptional(
      t.Array(SimpleLinkSchema, {
        description:
          'If the expand option `operations` is used, returns the list of operations available for this version.',
        readOnly: true,
      }),
    ),
    overdue: t.ReadonlyOptional(
      t.Boolean({ description: 'Indicates that the version is overdue.', readOnly: true }),
    ),
    project: t.Optional(t.String({ description: 'Deprecated. Use `projectId`.' })),
    projectId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
      }),
    ),
    releaseDate: t.Optional(
      t.Date({
        description:
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    released: t.Optional(
      t.Boolean({
        description:
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the version.', readOnly: true }),
    ),
    startDate: t.Optional(
      t.Date({
        description:
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      }),
    ),
    userReleaseDate: t.ReadonlyOptional(
      t.String({
        description:
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
    userStartDate: t.ReadonlyOptional(
      t.String({
        description:
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project version.' },
)

export const ProjectSchema = t.Object(
  {
    archived: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the project is archived.', readOnly: true }),
    ),
    archivedBy: t.ReadonlyOptional(UserSchema),
    archivedDate: t.ReadonlyOptional(
      t.Date({ description: 'The date when the project was archived.', readOnly: true }),
    ),
    assigneeType: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT_LEAD', 'UNASSIGNED'], {
        description: 'The default assignee when creating issues for this project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    components: t.ReadonlyOptional(
      t.Array(ProjectComponentSchema, {
        description: 'List of the components contained in the project.',
        readOnly: true,
      }),
    ),
    deleted: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the project is marked as deleted.', readOnly: true }),
    ),
    deletedBy: t.ReadonlyOptional(UserSchema),
    deletedDate: t.ReadonlyOptional(
      t.Date({ description: 'The date when the project was marked as deleted.', readOnly: true }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'A brief description of the project.', readOnly: true }),
    ),
    email: t.Optional(t.String({ description: 'An email address associated with the project.' })),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    favourite: t.Optional(
      t.Boolean({ description: 'Whether the project is selected as a favorite.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the project.' })),
    insight: t.ReadonlyOptional(ProjectInsightSchema),
    isPrivate: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Whether the project is private from the user's perspective. This means the user can't see the project or any associated issues.",
        readOnly: true,
      }),
    ),
    issueTypeHierarchy: t.ReadonlyOptional(HierarchySchema),
    issueTypes: t.ReadonlyOptional(
      t.Array(IssueTypeDetailsSchema, {
        description: 'List of the issue types available in the project.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the project.', readOnly: true })),
    landingPageInfo: t.ReadonlyOptional(ProjectLandingPageInfoSchema),
    lead: t.ReadonlyOptional(UserSchema),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the project.', readOnly: true })),
    permissions: t.ReadonlyOptional(ProjectPermissionsSchema),
    projectCategory: t.ReadonlyOptional(ProjectCategorySchema),
    projectTypeKey: t.ReadonlyOptional(
      t.UnionEnum(['software', 'service_desk', 'business', 'product_discovery'], {
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Map of project properties. Only the properties named in the request's properties query parameter are returned, so this is an empty object when that parameter is omitted.",
        readOnly: true,
      }),
    ),
    retentionTillDate: t.ReadonlyOptional(
      t.Date({ description: 'The date when the project is deleted permanently.', readOnly: true }),
    ),
    roles: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ format: 'uri', readOnly: true }), {
        description:
          'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the project is simplified.', readOnly: true }),
    ),
    style: t.ReadonlyOptional(
      t.UnionEnum(['classic', 'next-gen'], {
        description: 'The type of the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    url: t.ReadonlyOptional(
      t.String({
        description: 'A link to information about this project, such as project documentation.',
        readOnly: true,
      }),
    ),
    uuid: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Unique ID for next-gen projects.', readOnly: true }),
    ),
    versions: t.ReadonlyOptional(
      t.Array(VersionSchema, {
        description:
          'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project.' },
)

export const ProjectRoleGroupSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the group.' })),
    groupId: t.Optional(t.String({ description: 'The ID of the group.' })),
    name: t.Optional(
      t.String({
        description:
          "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of the group associated with the role.' },
)

export const ProjectRoleUserSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of the user associated with the role.' },
)

export const RoleActorSchema = t.Object(
  {
    actorGroup: t.ReadonlyOptional(ProjectRoleGroupSchema),
    actorUser: t.ReadonlyOptional(ProjectRoleUserSchema),
    avatarUrl: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The avatar of the role actor.', readOnly: true }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the role actor.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['atlassian-group-role-actor', 'atlassian-user-role-actor'], {
        description: 'The type of role actor.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a user assigned to a project role.' },
)

export const ProjectRoleSchema = t.Object(
  {
    actors: t.ReadonlyOptional(
      t.Array(RoleActorSchema, {
        description: 'The list of users who act in this role.',
        readOnly: true,
      }),
    ),
    admin: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    currentUserRole: t.Optional(
      t.Boolean({ description: 'Whether the calling user is part of this role.' }),
    ),
    default: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this role is the default role for the project',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the project role.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project role.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the project role.' })),
    roleConfigurable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL the project role details.', readOnly: true }),
    ),
    translatedName: t.Optional(
      t.String({ description: 'The translated name of the project role.' }),
    ),
  },
  { additionalProperties: false, description: 'Details about the roles in a project.' },
)

export const UserBeanAvatarUrlsSchema = t.Object(
  {
    '16x16': t.Optional(
      t.String({ format: 'uri', description: "The URL of the user's 16x16 pixel avatar." }),
    ),
    '24x24': t.Optional(
      t.String({ format: 'uri', description: "The URL of the user's 24x24 pixel avatar." }),
    ),
    '32x32': t.Optional(
      t.String({ format: 'uri', description: "The URL of the user's 32x32 pixel avatar." }),
    ),
    '48x48': t.Optional(
      t.String({ format: 'uri', description: "The URL of the user's 48x48 pixel avatar." }),
    ),
  },
  { additionalProperties: false },
)

export const UserBeanSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Whether the user is active.' })),
    avatarUrls: t.Optional(UserBeanAvatarUrlsSchema),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
      }),
    ),
    self: t.Optional(t.String({ format: 'uri', description: 'The URL of the user.' })),
  },
  { additionalProperties: false },
)

export const SharePermissionSchema = t.Object(
  {
    group: t.Optional(GroupNameSchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the share permission.',
        readOnly: true,
      }),
    ),
    project: t.Optional(ProjectSchema),
    role: t.Optional(ProjectRoleSchema),
    type: t.UnionEnum(
      [
        'user',
        'group',
        'project',
        'projectRole',
        'global',
        'loggedin',
        'authenticated',
        'project-unknown',
      ],
      {
        description:
          'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
        default: undefined,
      },
    ),
    user: t.Optional(UserBeanSchema),
  },
  { additionalProperties: false, description: 'Details of a share permission for the filter.' },
)

export const PermissionDetailsSchema = t.Object(
  {
    editPermissions: t.Array(SharePermissionSchema, {
      description: 'The edit permissions for the shareable entities.',
    }),
    sharePermissions: t.Array(SharePermissionSchema, {
      description: 'The share permissions for the shareable entities.',
    }),
  },
  { additionalProperties: false, description: 'Details for permissions of shareable entities' },
)

export const BulkEditShareableEntityRequestSchema = t.Object(
  {
    action: t.UnionEnum(['changeOwner', 'changePermission', 'addPermission', 'removePermission'], {
      description: 'Allowed action for bulk edit shareable entity',
      default: undefined,
    }),
    changeOwnerDetails: t.Optional(BulkChangeOwnerDetailsSchema),
    entityIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'The id list of shareable entities to be changed.',
    }),
    extendAdminPermissions: t.Optional(
      t.Boolean({
        description:
          'Whether the actions are executed by users with Administer Jira global permission.',
      }),
    ),
    permissionDetails: t.Optional(PermissionDetailsSchema),
  },
  {
    additionalProperties: false,
    description: 'Details of a request to bulk edit shareable entity.',
  },
)

export const BulkEditShareableEntityResponseSchema = t.Object(
  {
    action: t.UnionEnum(['changeOwner', 'changePermission', 'addPermission', 'removePermission'], {
      description: 'Allowed action for bulk edit shareable entity',
      default: undefined,
    }),
    entityErrors: t.Optional(
      t.Record(t.String(), BulkEditActionErrorSchema, {
        description: 'The mapping dashboard id to errors if any.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of a request to bulk edit shareable entity.',
  },
)

export const BulkFetchIssueRequestBeanSchema = t.Object(
  {
    expand: t.Optional(
      t.Array(t.String(), {
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent. This returns a maximum of 40 changelogs. If you require more, please refer to [Bulk fetch changelogs](#api-rest-api-3-changelog-bulkfetch-post).\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.\n\nTo request up to 1000 issues in a single call, do not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations` in `expand`. Requests that include any of these can include at most 100 issues; larger requests are rejected with a 400 error.",
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.\n\nTo request up to 1000 issues in a single call, explicitly list the fields you need: at least one field must be a positive include (a request containing only exclusions is not eligible), the `*all` and `*navigable` wildcards and the default navigable field set are not eligible for the higher limit, no more than 100 fields may be listed, and none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`). Requests that do not meet these conditions can include at most 100 issues; larger requests are rejected with a 400 error.',
      }),
    ),
    fieldsByKeys: t.Optional(
      t.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    issueIdsOrKeys: t.Array(t.String(), {
      description:
        'An array of issue IDs or issue keys to fetch. You can mix issue IDs and keys in the same query. You can request up to 100 issues per call. Requests can include up to 1000 issues per call when they meet all of the conditions described for the `fields` and `expand` parameters. Requests that exceed the applicable limit are rejected with a 400 error.',
    }),
    properties: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of issue property keys of issue properties to be included in the results. A maximum of 5 issue property keys can be specified.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BulkIssueIsWatchingSchema = t.Object(
  {
    issuesIsWatching: t.ReadonlyOptional(
      t.Record(t.String(), t.Boolean({ readOnly: true }), {
        description: 'The map of issue ID to boolean watch status.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A container for the watch status of a list of issues.',
  },
)

export const IssueFilterForBulkPropertySetSchema = t.Object(
  {
    currentValue: t.Optional(t.Unknown()),
    entityIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'List of issues to perform the bulk operation on.',
      }),
    ),
    hasProperty: t.Optional(
      t.Boolean({
        description:
          'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Bulk operation filter details.' },
)

export const BulkIssuePropertyUpdateRequestSchema = t.Object(
  {
    expression: t.Optional(
      t.String({
        description:
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
      }),
    ),
    filter: t.Optional(IssueFilterForBulkPropertySetSchema),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false, description: 'Bulk issue property update request details.' },
)

export const IssueErrorSchema = t.Object(
  {
    errorMessage: t.ReadonlyOptional(
      t.String({
        description: 'The error that occurred when fetching this issue.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue.', readOnly: true })),
  },
  {
    additionalProperties: false,
    description: 'Describes the error that occurred when retrieving data for a particular issue.',
  },
)

export const PageOfChangelogsSchema = t.Object(
  {
    histories: t.ReadonlyOptional(
      t.Array(ChangelogSchema, { description: 'The list of changelogs.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of changelogs.' },
)

export const JsonTypeBeanSchema = t.Object(
  {
    configuration: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: t.ReadonlyOptional(
      t.String({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      }),
    ),
    items: t.ReadonlyOptional(
      t.String({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: t.ReadonlyOptional(
      t.String({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(t.String({ description: 'The data type of the field.', readOnly: true })),
  },
  { additionalProperties: false, description: 'The schema of a field.' },
)

export const FieldMetadataSchema = t.Object(
  {
    allowedValues: t.ReadonlyOptional(
      t.Array(t.Unknown(), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: t.ReadonlyOptional(
      t.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: t.ReadonlyOptional(t.Unknown()),
    hasDefaultValue: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: t.Readonly(t.String({ description: 'The key of the field.', readOnly: true })),
    name: t.Readonly(t.String({ description: 'The name of the field.', readOnly: true })),
    operations: t.Readonly(
      t.Array(t.String({ readOnly: true }), {
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    ),
    required: t.Readonly(
      t.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    ),
    schema: t.Readonly(JsonTypeBeanSchema),
  },
  { additionalProperties: false, description: 'The metadata describing an issue field.' },
)

export const IssueUpdateMetadataSchema = t.Object(
  { fields: t.ReadonlyOptional(t.Record(t.String(), FieldMetadataSchema, { readOnly: true })) },
  { description: 'A list of editable field details.' },
)

export const IncludedFieldsSchema = t.Object(
  {
    actuallyIncluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    excluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    included: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  },
  { additionalProperties: false },
)

export const LinkGroupSchema = t.Recursive((Self) =>
  t.Object(
    {
      groups: t.Optional(t.Array(Self)),
      header: t.Optional(SimpleLinkSchema),
      id: t.Optional(t.String()),
      links: t.Optional(t.Array(SimpleLinkSchema)),
      styleClass: t.Optional(t.String()),
      weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    },
    {
      additionalProperties: false,
      description: 'Details a link group, which defines issue operations.',
    },
  ),
)

export const OperationsSchema = t.Object(
  {
    linkGroups: t.ReadonlyOptional(
      t.Array(LinkGroupSchema, {
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details of the operations that can be performed on the issue.' },
)

export const StatusCategorySchema = t.Object(
  {
    colorName: t.ReadonlyOptional(
      t.String({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the status category.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(
      t.String({ description: 'The key of the status category.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the status category.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the status category.', readOnly: true }),
    ),
  },
  { description: 'A status category.' },
)

export const StatusDetailsSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the status.', readOnly: true }),
    ),
    iconUrl: t.ReadonlyOptional(
      t.String({
        description: 'The URL of the icon used to represent the status.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the status.', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the status.', readOnly: true })),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the status.', readOnly: true })),
    statusCategory: t.ReadonlyOptional(StatusCategorySchema),
  },
  { description: 'A status.' },
)

export const IssueTransitionSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      }),
    ),
    fields: t.ReadonlyOptional(
      t.Record(t.String(), FieldMetadataSchema, {
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      }),
    ),
    hasScreen: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      }),
    ),
    isAvailable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the transition is available to be performed.',
        readOnly: true,
      }),
    ),
    isConditional: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      }),
    ),
    isGlobal: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      }),
    ),
    isInitial: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      }),
    ),
    looped: t.Optional(t.Boolean()),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue transition.', readOnly: true }),
    ),
    to: t.ReadonlyOptional(StatusDetailsSchema),
  },
  { description: 'Details of an issue transition.' },
)

export const IssueBeanSchema = t.Object(
  {
    changelog: t.ReadonlyOptional(PageOfChangelogsSchema),
    editmeta: t.ReadonlyOptional(IssueUpdateMetadataSchema),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: t.Optional(t.Record(t.String(), t.Unknown())),
    fieldsToInclude: t.Optional(IncludedFieldsSchema),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue.', readOnly: true })),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the issue.', readOnly: true })),
    names: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: t.ReadonlyOptional(OperationsSchema),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: t.ReadonlyOptional(
      t.Record(t.String(), JsonTypeBeanSchema, {
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the issue details.', readOnly: true }),
    ),
    transitions: t.ReadonlyOptional(
      t.Array(IssueTransitionSchema, {
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: t.ReadonlyOptional(
      t.Record(t.String(), t.Record(t.String(), t.Unknown(), { readOnly: true }), {
        description: 'The versions of each field on the issue.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about an issue.' },
)

export const BulkIssueResultsSchema = t.Object(
  {
    issueErrors: t.ReadonlyOptional(
      t.Array(IssueErrorSchema, {
        description:
          "When Jira can't return an issue enumerated in a request due to a retriable error or payload constraint, we'll return the respective issue ID with a corresponding error message. This list is empty when there are no errors Issues which aren't found or that the user doesn't have permission to view won't be returned in this list.",
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(IssueBeanSchema, { description: 'The list of issues.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The list of requested issues & fields.' },
)

export const ErrorMessageSchema = t.Object(
  { message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const BulkOperationErrorResponseSchema = t.Object(
  { errors: t.Optional(t.Array(ErrorMessageSchema)) },
  { additionalProperties: false },
)

export const ErrorCollectionSchema = t.Object(
  {
    errorMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false, description: 'Error messages from an operation.' },
)

export const BulkOperationErrorResultSchema = t.Object(
  {
    elementErrors: t.Optional(ErrorCollectionSchema),
    failedElementNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const BulkOperationProgressSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'A timestamp of when the task was submitted.' })),
    failedAccessibleIssues: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description:
          'Map of issue IDs for which the operation failed and that the user has permission to view, to their one or more reasons for failure. These reasons are open-ended text descriptions of the error and are not selected from a predefined list of standard reasons.',
      }),
    ),
    invalidOrInaccessibleIssueCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number of issues that are either invalid or issues that the user doesn't have permission to view, regardless of the success or failure of the operation.",
      }),
    ),
    processedAccessibleIssues: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'List of issue IDs for which the operation was successful and that the user has permission to view.',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Progress of the task as a percentage.',
      }),
    ),
    started: t.Optional(t.Date({ description: 'A timestamp of when the task was started.' })),
    status: t.Optional(
      t.UnionEnum(
        ['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'],
        { description: 'The status of the task.', default: undefined },
      ),
    ),
    submittedBy: t.Optional(UserSchema),
    taskId: t.ReadonlyOptional(t.String({ description: 'The ID of the task.', readOnly: true })),
    totalIssueCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of issues that the bulk operation was attempted on.',
      }),
    ),
    updated: t.Optional(
      t.Date({ description: 'A timestamp of when the task progress was last updated.' }),
    ),
  },
  { additionalProperties: false },
)

export const BulkProjectPermissionGrantsSchema = t.Object(
  {
    issues: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'IDs of the issues the user has the permission for.',
    }),
    permission: t.String({ description: 'A project permission,' }),
    projects: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'IDs of the projects the user has the permission for.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'List of project permissions and the projects and issues those permissions grant access to.',
  },
)

export const BulkPermissionGrantsSchema = t.Object(
  {
    globalPermissions: t.Array(t.String(), {
      uniqueItems: true,
      description: 'List of permissions granted to the user.',
    }),
    projectPermissions: t.Array(BulkProjectPermissionGrantsSchema, {
      uniqueItems: true,
      description:
        'List of project permissions and the projects and issues those permissions provide access to.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of global and project permissions granted to the user.',
  },
)

export const BulkProjectPermissionsSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'List of issue IDs.',
      }),
    ),
    permissions: t.Array(t.String(), {
      uniqueItems: true,
      description: 'List of project permissions.',
    }),
    projects: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'List of project IDs.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of project permissions and associated issues and projects to look up.',
  },
)

export const BulkPermissionsRequestBeanSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'The account ID of a user.' })),
    globalPermissions: t.Optional(
      t.Array(t.String(), { uniqueItems: true, description: 'Global permissions to look up.' }),
    ),
    projectPermissions: t.Optional(
      t.Array(BulkProjectPermissionsSchema, {
        uniqueItems: true,
        description: 'Project permissions with associated projects and issues to look up.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
  },
)

export const PolicyApplicationViolationSchema = t.Object(
  {
    entityId: t.Optional(t.String()),
    entityName: t.Optional(t.String()),
    entityType: t.Optional(t.String()),
    remediationHint: t.Optional(t.String()),
    ruleTypeId: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ProjectResultSchema = t.Object(
  {
    errors: t.Optional(t.Array(PolicyApplicationViolationSchema)),
    message: t.Optional(t.String()),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const BulkPolicyOperationResponseSchema = t.Object(
  {
    failed: t.Optional(t.Array(ProjectResultSchema)),
    successful: t.Optional(t.Array(ProjectResultSchema)),
  },
  { additionalProperties: false },
)

export const BulkProjectPolicyRequestSchema = t.Object(
  { projectIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))) },
  { additionalProperties: false },
)

export const ContentItemSchema = t.Object(
  {
    entityId: t.String({
      example: 'summary',
      description:
        'The ID of the content entity.\n\n *  For redacting an issue field, this will be the field ID (e.g., summary, customfield\\_10000).\n *  For redacting a comment, this will be the comment ID.\n *  For redacting a worklog, this will be the worklog ID.',
    }),
    entityType: t.UnionEnum(['issuefieldvalue', 'issue-comment', 'issue-worklog'], {
      description:
        'The type of the entity to redact; It will be one of the following:\n\n *  **issuefieldvalue** \\- To redact in issue fields\n *  **issue-comment** \\- To redact in issue comments.\n *  **issue-worklog** \\- To redact in issue worklogs',
      default: undefined,
    }),
    id: t.String({ example: '10000', description: 'This would be the issue ID' }),
  },
  { additionalProperties: false, description: 'Represents the content to redact' },
)

export const RedactionPositionSchema = t.Object(
  {
    adfPointer: t.Optional(
      t.String({
        example: '/content/0/content/0/text',
        description:
          'The ADF pointer indicating the position of the text to be redacted. This is only required when redacting from rich text(ADF) fields. For plain text fields, this field can be omitted.',
      }),
    ),
    expectedText: t.String({
      example:
        'ODFiNjM3ZDhmY2QyYzZkYTYzNTllNjk2MzExM2ExMTcwZGU3OTVlNGI3MjViODRkMWUwYjRjZmQ5ZWM1OGNlOQ==',
      description: 'The text which will be redacted, encoded using SHA256 hash and Base64 digest',
    }),
    from: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 14,
      description: 'The start index(inclusive) for the redaction in specified content',
    }),
    to: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
      description: 'The ending index(exclusive) for the redaction in specified content',
    }),
  },
  { additionalProperties: false, description: 'Represents the position of the redaction' },
)

export const SingleRedactionRequestSchema = t.Object(
  {
    contentItem: ContentItemSchema,
    externalId: t.String({
      format: 'uuid',
      example: '51101de6-d001-429d-a095-b2b96dd57fcb',
      description: 'Unique id for the redaction request; ID format should be of UUID',
    }),
    reason: t.String({
      example: 'PII data',
      description: 'The reason why the content is being redacted',
    }),
    redactionPosition: RedactionPositionSchema,
  },
  { additionalProperties: false },
)

export const BulkRedactionRequestSchema = t.Object(
  { redactions: t.Optional(t.Array(SingleRedactionRequestSchema, { uniqueItems: true })) },
  { additionalProperties: false },
)

export const SingleRedactionResponseSchema = t.Object(
  {
    externalId: t.String({ format: 'uuid', description: 'An unique id for the redaction request' }),
    successful: t.Boolean({ description: 'Indicates if redaction was success/failure' }),
  },
  { additionalProperties: false, description: 'Result for requested redactions' },
)

export const BulkRedactionResponseSchema = t.Object(
  {
    results: t.Array(SingleRedactionResponseSchema, {
      uniqueItems: true,
      description: 'Result for requested redactions',
    }),
  },
  { additionalProperties: false },
)

export const BulkStartAgentSessionsBatchRequestSchema = t.Object(
  {
    clientMutationId: t.String({ format: 'uuid', description: 'Caller-supplied UUID' }),
    invocations: t.Array(BulkAgentSessionInvocationSchema, {
      description: 'Between 1 and 50 invocations. Request IDs must be unique within the request.',
    }),
  },
  { additionalProperties: false, description: 'A batch of agent-session invocations.' },
)

export const BulkStartUniformAgentSessionsRequestSchema = t.Object(
  {
    agentId: t.String({
      example: '0010fa86-cd74-46eb-a2ee-229a98250b9c',
      description: 'Rovo agent ID.',
    }),
    clientMutationId: t.String({ format: 'uuid', description: 'Caller-supplied UUID.' }),
    issueIds: t.Array(
      t.String({ description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.' }),
      { description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.' },
    ),
    userPrompt: t.Optional(
      t.Union([t.String({ description: 'Optional prompt applied to every issue.' }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Start one agent across multiple issues with a shared optional prompt.',
  },
)

export const IssueTransitionStatusSchema = t.Object(
  {
    statusId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The unique ID of the status.',
        readOnly: true,
      }),
    ),
    statusName: t.ReadonlyOptional(
      t.String({ description: 'The name of the status.', readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const SimplifiedIssueTransitionSchema = t.Object(
  {
    to: t.ReadonlyOptional(IssueTransitionStatusSchema),
    transitionId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The unique ID of the transition.',
        readOnly: true,
      }),
    ),
    transitionName: t.ReadonlyOptional(
      t.String({ description: 'The name of the transition.', readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const IssueBulkTransitionForWorkflowSchema = t.Object(
  {
    isTransitionsFiltered: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether all the transitions of this workflow are available in the transitions list or not.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        description: 'List of issue keys from the request which are associated with this workflow.',
        readOnly: true,
      }),
    ),
    transitions: t.ReadonlyOptional(
      t.Array(SimplifiedIssueTransitionSchema, {
        description:
          'List of transitions available for issues from the request which are associated with this workflow.\n\n **This list includes only those transitions that are common across the issues in this workflow and do not involve any additional field updates.** ',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const BulkTransitionGetAvailableTransitionsSchema = t.Object(
  {
    availableTransitions: t.ReadonlyOptional(
      t.Array(IssueBulkTransitionForWorkflowSchema, {
        description:
          'List of available transitions for bulk transition operation for requested issues grouped by workflow',
        readOnly: true,
      }),
    ),
    endingBefore: t.ReadonlyOptional(
      t.String({ description: 'The end cursor for use in pagination.', readOnly: true }),
    ),
    startingAfter: t.ReadonlyOptional(
      t.String({ description: 'The start cursor for use in pagination.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Bulk Transition Get Available Transitions Response.',
  },
)

export const BulkTransitionSubmitInputSchema = t.Object(
  {
    selectedIssueIdsOrKeys: t.Array(t.String({ writeOnly: true }), {
      description: 'List of all the issue IDs or keys that are to be bulk transitioned.',
      writeOnly: true,
    }),
    transitionId: t.String({
      description: 'The ID of the transition that is to be performed on the issues.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, writeOnly: true },
)

export const WorklogCompositeKeySchema = t.Object(
  {
    issueId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The issue ID.' }),
    ),
    worklogId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The worklog ID.' }),
    ),
  },
  { additionalProperties: false },
)

export const BulkWorklogKeyRequestBeanSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(WorklogCompositeKeySchema, { description: 'A list of issue and worklog ID pairs.' }),
    ),
  },
  { additionalProperties: false },
)

export const WorklogKeyResultSchema = t.Object(
  {
    issueId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The issue ID.' }),
    ),
    worklogId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The worklog ID.' }),
    ),
  },
  { additionalProperties: false },
)

export const BulkWorklogKeyResponseBeanSchema = t.Object(
  {
    worklogs: t.Optional(
      t.Array(WorklogKeyResultSchema, {
        description: 'A list of successfully retrieved worklogs with their issue and worklog IDs.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ChangeFilterOwnerSchema = t.Object(
  { accountId: t.String({ description: 'The account ID of the new owner.' }) },
  { additionalProperties: false, description: 'The account ID of the new owner.', writeOnly: true },
)

export const EntityPropertySchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'The key of the property. Required on create and update.' }),
    ),
    value: t.Optional(t.Unknown()),
  },
  {
    additionalProperties: false,
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  },
)

export const ChangedWorklogSchema = t.Object(
  {
    properties: t.ReadonlyOptional(
      t.Array(EntityPropertySchema, {
        description: 'Details of properties associated with the change.',
        readOnly: true,
      }),
    ),
    updatedTime: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The datetime of the change.',
        readOnly: true,
      }),
    ),
    worklogId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the worklog.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a changed worklog.' },
)

export const ChangedWorklogsSchema = t.Object(
  {
    lastPage: t.Optional(t.Boolean()),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of the next list of changed worklogs.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of this changed worklogs list.',
        readOnly: true,
      }),
    ),
    since: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The datetime of the first worklog item in the list.',
        readOnly: true,
      }),
    ),
    until: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The datetime of the last worklog item in the list.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ChangedWorklogSchema, { description: 'Changed worklog list.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of changed worklogs.' },
)

export const ColumnItemSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The issue navigator column label.' })),
    value: t.Optional(t.String({ description: 'The issue navigator column value.' })),
  },
  { additionalProperties: false, description: 'Details of an issue navigator column item.' },
)

export const ColumnRequestBodySchema = t.Object(
  { columns: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const VisibilitySchema = t.Object(
  {
    identifier: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the group or the name of the role that visibility of this item is restricted to.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['group', 'role'], {
        description: 'Whether visibility of this item is restricted to a group or role.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
      }),
    ),
  },
  { description: 'The group or role to which this item is visible.' },
)

export const CommentSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserDetailsSchema),
    body: t.Optional(t.Unknown()),
    created: t.ReadonlyOptional(
      t.Date({
        description: 'The date and time at which the comment was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the comment.', readOnly: true })),
    jsdAuthorCanSeeRequest: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        readOnly: true,
      }),
    ),
    jsdPublic: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        readOnly: true,
      }),
    ),
    properties: t.Optional(
      t.Array(EntityPropertySchema, {
        description: 'A list of comment properties. Optional on create and update.',
      }),
    ),
    renderedBody: t.ReadonlyOptional(
      t.String({ description: 'The rendered version of the comment.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the comment.', readOnly: true })),
    updateAuthor: t.ReadonlyOptional(UserDetailsSchema),
    updated: t.ReadonlyOptional(
      t.Date({
        description: 'The date and time at which the comment was updated last.',
        readOnly: true,
      }),
    ),
    visibility: t.Optional(VisibilitySchema),
  },
  { description: 'A comment.' },
)

export const ComponentIssuesCountSchema = t.Object(
  {
    issueCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of issues assigned to a component.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL for this count of issues for a component.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Count of issues assigned to a component.' },
)

export const ComponentJsonBeanSchema = t.Object({
  ari: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  metadata: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  self: t.Optional(t.String()),
})

export const ComponentWithIssueCountSchema = t.Object(
  {
    assignee: t.Optional(UserSchema),
    assigneeType: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'], {
        description:
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
        readOnly: true,
        default: undefined,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description for the component.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier for the component.', readOnly: true }),
    ),
    isAssigneeTypeValid: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      }),
    ),
    issueCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues for the component.',
        readOnly: true,
      }),
    ),
    lead: t.Optional(UserSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name for the component.', readOnly: true }),
    ),
    project: t.ReadonlyOptional(
      t.String({
        description: 'The key of the project to which the component is assigned.',
        readOnly: true,
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Not used.',
        readOnly: true,
      }),
    ),
    realAssignee: t.Optional(UserSchema),
    realAssigneeType: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'], {
        description:
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        readOnly: true,
        default: undefined,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL for this count of the issues contained in the component.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about a component with a count of the issues it contains.',
  },
)

export const JqlQueryFieldEntityPropertySchema = t.Object(
  {
    entity: t.String({ example: 'issue', description: 'The object on which the property is set.' }),
    key: t.String({ example: 'stats', description: 'The key of the property.' }),
    path: t.String({
      example: 'comments.count',
      description: 'The path in the property value to query.',
    }),
    type: t.Optional(
      t.UnionEnum(['number', 'string', 'text', 'date', 'user'], {
        example: 'number',
        description:
          'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details of an entity property.' },
)

export const JqlQueryFieldSchema = t.Object(
  {
    encodedName: t.Optional(
      t.String({
        description: 'The encoded name of the field, which can be used directly in a JQL query.',
      }),
    ),
    name: t.String({ description: 'The name of the field.' }),
    property: t.Optional(
      t.Array(JqlQueryFieldEntityPropertySchema, {
        description:
          'When the field refers to a value in an entity property, details of the entity property value.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
  },
)

export const ValueOperandSchema = t.Object(
  {
    encodedValue: t.Optional(
      t.String({ description: 'Encoded value, which can be used directly in a JQL query.' }),
    ),
    value: t.String({ description: 'The operand value.' }),
  },
  { description: 'An operand that is a user-provided value.' },
)

export const FunctionOperandSchema = t.Object(
  {
    arguments: t.Array(t.String(), { description: 'The list of function arguments.' }),
    encodedOperand: t.Optional(
      t.String({ description: 'Encoded operand, which can be used directly in a JQL query.' }),
    ),
    function: t.String({ description: 'The name of the function.' }),
  },
  {
    description:
      'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
  },
)

export const KeywordOperandSchema = t.Object(
  { keyword: t.Literal('empty', { description: 'The keyword that is the operand value.' }) },
  {
    description:
      'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  },
)

export const JqlQueryUnitaryOperandSchema = t.Union(
  [ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema],
  { description: 'An operand that can be part of a list operand.' },
)

export const ListOperandSchema = t.Object(
  {
    encodedOperand: t.Optional(
      t.String({ description: 'Encoded operand, which can be used directly in a JQL query.' }),
    ),
    values: t.Array(JqlQueryUnitaryOperandSchema, { description: 'The list of operand values.' }),
  },
  { description: 'An operand that is a list of values.' },
)

export const JqlQueryClauseOperandSchema = t.Union(
  [ListOperandSchema, ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema],
  { description: 'Details of an operand in a JQL clause.' },
)

export const FieldValueClauseSchema = t.Object(
  {
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: t.UnionEnum(
      ['=', '!=', '>', '<', '>=', '<=', 'in', 'not in', '~', '~=', 'is', 'is not'],
      { description: 'The operator between the field and operand.', default: undefined },
    ),
  },
  {
    description:
      'A clause that asserts the current value of a field. For example, `summary ~ test`.',
  },
)

export const JqlQueryClauseTimePredicateSchema = t.Object(
  {
    operand: JqlQueryClauseOperandSchema,
    operator: t.UnionEnum(['before', 'after', 'from', 'to', 'on', 'during', 'by'], {
      description: 'The operator between the field and the operand.',
      default: undefined,
    }),
  },
  { description: 'A time predicate for a temporal JQL clause.' },
)

export const FieldWasClauseSchema = t.Object(
  {
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: t.UnionEnum(['was', 'was in', 'was not in', 'was not'], {
      description: 'The operator between the field and operand.',
      default: undefined,
    }),
    predicates: t.Array(JqlQueryClauseTimePredicateSchema, {
      description: 'The list of time predicates.',
    }),
  },
  {
    description:
      'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
  },
)

export const FieldChangedClauseSchema = t.Object(
  {
    field: JqlQueryFieldSchema,
    operator: t.Literal('changed', { description: 'The operator applied to the field.' }),
    predicates: t.Array(JqlQueryClauseTimePredicateSchema, {
      description: 'The list of time predicates.',
    }),
  },
  {
    description:
      'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
  },
)

export const CompoundClauseSchema = t.Recursive((Self) =>
  t.Object(
    {
      clauses: t.Array(
        t.Union([Self, FieldValueClauseSchema, FieldWasClauseSchema, FieldChangedClauseSchema], {
          description: 'A JQL query clause.',
        }),
        { description: 'The list of nested clauses.' },
      ),
      operator: t.UnionEnum(['and', 'or', 'not'], {
        description: 'The operator between the clauses.',
        default: undefined,
      }),
    },
    {
      description:
        'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
    },
  ),
)

export const JqlQueryClauseSchema = t.Union(
  [CompoundClauseSchema, FieldValueClauseSchema, FieldWasClauseSchema, FieldChangedClauseSchema],
  { description: 'A JQL query clause.' },
)

export const WorkflowRuleConfigurationSchema = t.Union([
  t.Object(
    {
      id: t.Optional(t.Union([t.String({ description: 'The ID of the rule.' }), t.Null()])),
      parameters: t.Optional(
        t.Record(t.String(), t.String({ description: 'The parameters related to the rule.' }), {
          description: 'The parameters related to the rule.',
        }),
      ),
      ruleKey: t.String({ description: 'The rule key of the rule.' }),
    },
    { additionalProperties: false, description: 'The configuration of the rule.' },
  ),
  t.Null(),
])

export const ConditionGroupConfigurationSchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      {
        conditionGroups: t.Optional(
          t.Array(Self, { description: 'The nested conditions of the condition group.' }),
        ),
        conditions: t.Optional(
          t.Array(WorkflowRuleConfigurationSchema, {
            description: 'The rules for this condition.',
          }),
        ),
        operation: t.Optional(
          t.UnionEnum(['ANY', 'ALL'], {
            description:
              'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
            default: undefined,
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'The conditions group associated with the transition.',
      },
    ),
    t.Null(),
  ]),
)

export const RulePayloadSchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.String({ description: 'The parameters of the rule' }), {
        description: 'The parameters of the rule',
      }),
    ),
    ruleKey: t.Optional(
      t.String({
        example: 'system:update-field',
        description:
          'The key of the rule. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-capabilities-get',
      }),
    ),
  },
  { additionalProperties: false, description: 'The payload for creating rules in a workflow' },
)

export const ConditionGroupPayloadSchema = t.Recursive((Self) =>
  t.Object(
    {
      conditionGroup: t.Optional(
        t.Array(Self, { description: 'The nested conditions of the condition group.' }),
      ),
      conditions: t.Optional(
        t.Array(RulePayloadSchema, { description: 'The rules for this condition.' }),
      ),
      operation: t.Optional(
        t.UnionEnum(['ANY', 'ALL'], {
          description:
            'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      description: 'The payload for creating a condition group in a workflow',
    },
  ),
)

export const ConditionGroupUpdateSchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      {
        conditionGroups: t.Optional(
          t.Array(Self, { description: 'The nested conditions of the condition group.' }),
        ),
        conditions: t.Optional(
          t.Array(WorkflowRuleConfigurationSchema, {
            description: 'The rules for this condition.',
          }),
        ),
        operation: t.UnionEnum(['ANY', 'ALL'], {
          description:
            'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
          default: undefined,
        }),
      },
      {
        additionalProperties: false,
        description: 'The conditions group associated with the transition.',
      },
    ),
    t.Null(),
  ]),
)

export const TimeTrackingConfigurationSchema = t.Object(
  {
    defaultUnit: t.UnionEnum(['minute', 'hour', 'day', 'week'], {
      description: 'The default unit of time applied to logged time.',
      default: undefined,
    }),
    timeFormat: t.UnionEnum(['pretty', 'days', 'hours'], {
      description: "The format that will appear on an issue's *Time Spent* field.",
      default: undefined,
    }),
    workingDaysPerWeek: t.Number({
      format: 'double',
      description: 'The number of days in a working week.',
    }),
    workingHoursPerDay: t.Number({
      format: 'double',
      description: 'The number of hours in a working day.',
    }),
  },
  { additionalProperties: false, description: 'Details of the time tracking configuration.' },
)

export const ConfigurationSchema = t.Object(
  {
    attachmentsEnabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the ability to add attachments to issues is enabled.',
        readOnly: true,
      }),
    ),
    issueLinkingEnabled: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the ability to link issues is enabled.', readOnly: true }),
    ),
    subTasksEnabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the ability to create subtasks for issues is enabled.',
        readOnly: true,
      }),
    ),
    timeTrackingConfiguration: t.ReadonlyOptional(TimeTrackingConfigurationSchema),
    timeTrackingEnabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the ability to track time is enabled. This property is deprecated.',
        readOnly: true,
      }),
    ),
    unassignedIssuesAllowed: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    votingEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
    watchingEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about the configuration of Jira.' },
)

export const ConfigurationsListParametersSchema = t.Object(
  {
    fieldIdsOrKeys: t.Array(t.String(), {
      minItems: 1,
      description:
        'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
    }),
  },
  {
    additionalProperties: false,
    description: 'List of custom fields identifiers which will be used to filter configurations',
    writeOnly: true,
  },
)

export const ConnectCustomFieldValueSchema = t.Object(
  {
    _type: t.UnionEnum(
      [
        'StringIssueField',
        'NumberIssueField',
        'RichTextIssueField',
        'SingleSelectIssueField',
        'MultiSelectIssueField',
        'TextIssueField',
      ],
      { description: 'The type of custom field.', writeOnly: true, default: undefined },
    ),
    fieldID: t.Integer({
      maximum: 9007199254740991,
      description: 'The custom field ID.',
      writeOnly: true,
    }),
    issueID: t.Integer({
      maximum: 9007199254740991,
      description: 'The issue ID.',
      writeOnly: true,
    }),
    number: t.Optional(
      t.Number({
        description: 'The value of number type custom field when `_type` is `NumberIssueField`.',
      }),
    ),
    optionID: t.Optional(
      t.String({
        description:
          'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
      }),
    ),
    richText: t.Optional(
      t.String({
        description:
          'The value of richText type custom field when `_type` is `RichTextIssueField`.',
      }),
    ),
    string: t.Optional(
      t.String({
        description: 'The value of string type custom field when `_type` is `StringIssueField`.',
      }),
    ),
    text: t.Optional(
      t.String({
        description: 'The value of of text custom field type when `_type` is `TextIssueField`.',
      }),
    ),
  },
  { description: 'A list of custom field details.', writeOnly: true },
)

export const ConnectCustomFieldValuesSchema = t.Object(
  {
    updateValueList: t.Optional(
      t.Array(ConnectCustomFieldValueSchema, {
        description: 'The list of custom field update details.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of updates for a custom field.',
    writeOnly: true,
  },
)

export const ConnectModuleSchema = t.Object(
  {},
  {
    example: {
      description: { value: 'field with team' },
      type: 'single_select',
      extractions: [{ path: 'category', type: 'text', name: 'categoryName' }],
      name: { value: 'Team' },
      key: 'team-field',
    },
    description:
      'A [Connect module](https://developer.atlassian.com/cloud/jira/platform/about-jira-modules/) in the same format as in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
  },
)

export const ConnectModulesSchema = t.Object(
  {
    modules: t.Array(ConnectModuleSchema, {
      description:
        'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
    }),
  },
  {
    example: {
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
  },
)

export const ConnectWorkflowTransitionRuleSchema = t.Object(
  {
    configuration: RuleConfigurationSchema,
    id: t.String({ example: '123', description: 'The ID of the transition rule.' }),
    key: t.String({
      example: 'WorkflowKey',
      description: 'The key of the rule, as defined in the Connect app descriptor.',
    }),
    transition: t.Optional(WorkflowTransitionSchema),
  },
  { description: 'A workflow transition rule.' },
)

export const ProjectFeatureSchema = t.Object(
  {
    feature: t.Optional(t.String({ description: 'The key of the feature.' })),
    imageUri: t.Optional(t.String({ description: 'URI for the image representing the feature.' })),
    localisedDescription: t.Optional(
      t.String({ description: 'Localized display description for the feature.' }),
    ),
    localisedName: t.Optional(t.String({ description: 'Localized display name for the feature.' })),
    prerequisites: t.Optional(
      t.Array(t.String(), {
        description: 'List of keys of the features required to enable the feature.',
      }),
    ),
    projectId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'COMING_SOON'], {
        description:
          'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
        default: undefined,
      }),
    ),
    toggleLocked: t.Optional(
      t.Boolean({ description: 'Whether the state of the feature can be updated.' }),
    ),
  },
  { additionalProperties: false, description: 'Details of a project feature.' },
)

export const ContainerForProjectFeaturesSchema = t.Object(
  { features: t.Optional(t.Array(ProjectFeatureSchema, { description: 'The project features.' })) },
  { additionalProperties: false, description: 'The list of features on a project.' },
)

export const RegisteredWebhookSchema = t.Object(
  {
    createdWebhookId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the webhook. Returned if the webhook is created.',
      }),
    ),
    errors: t.Optional(
      t.Array(
        t.String({ description: 'Error messages specifying why the webhook creation failed.' }),
        { description: 'Error messages specifying why the webhook creation failed.' },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
  },
)

export const ContainerForRegisteredWebhooksSchema = t.Object(
  {
    webhookRegistrationResult: t.Optional(
      t.Array(RegisteredWebhookSchema, { description: 'A list of registered webhooks.' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
  },
)

export const ContainerForWebhookIDsSchema = t.Object(
  {
    webhookIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A list of webhook IDs.',
      }),
      { description: 'A list of webhook IDs.' },
    ),
  },
  { additionalProperties: false, description: 'Container for a list of webhook IDs.' },
)

export const WorkflowSchemeSchema = t.Object(
  {
    defaultWorkflow: t.Optional(
      t.String({
        description:
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the workflow scheme.' })),
    draft: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the workflow scheme is a draft or not.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the workflow scheme.',
        readOnly: true,
      }),
    ),
    issueTypeMappings: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
      }),
    ),
    issueTypes: t.ReadonlyOptional(
      t.Record(t.String(), IssueTypeDetailsSchema, {
        description: 'The issue types available in Jira.',
        readOnly: true,
      }),
    ),
    lastModified: t.ReadonlyOptional(
      t.String({
        description:
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        readOnly: true,
      }),
    ),
    lastModifiedUser: t.ReadonlyOptional(UserSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
      }),
    ),
    originalDefaultWorkflow: t.ReadonlyOptional(
      t.String({
        description:
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        readOnly: true,
      }),
    ),
    originalIssueTypeMappings: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description:
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
    updateDraftIfNeeded: t.Optional(
      t.Boolean({
        description:
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a workflow scheme.' },
)

export const WorkflowSchemeAssociationsSchema = t.Object(
  {
    projectIds: t.Array(t.String(), {
      description: 'The list of projects that use the workflow scheme.',
    }),
    workflowScheme: WorkflowSchemeSchema,
  },
  {
    additionalProperties: false,
    description: 'A workflow scheme along with a list of projects that use it.',
  },
)

export const ContainerOfWorkflowSchemeAssociationsSchema = t.Object(
  {
    values: t.Array(WorkflowSchemeAssociationsSchema, {
      description: 'A list of workflow schemes together with projects they are associated with.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A container for a list of workflow schemes together with the projects they are associated with.',
  },
)

export const ContextSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the context.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the context.', readOnly: true })),
    scope: t.Optional(ScopeSchema),
  },
  { additionalProperties: false, description: 'A context.' },
)

export const CustomFieldContextDefaultValueCascadingOptionSchema = t.Object(
  {
    cascadingOptionId: t.Optional(
      t.String({ description: 'The ID of the default cascading option.' }),
    ),
    contextId: t.String({ description: 'The ID of the context.' }),
    optionId: t.String({ description: 'The ID of the default option.' }),
    type: t.String(),
  },
  { description: 'The default value for a cascading select custom field.' },
)

export const CustomFieldContextDefaultValueMultipleOptionSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    optionIds: t.Array(t.String({ description: 'The list of IDs of the default options.' }), {
      description: 'The list of IDs of the default options.',
    }),
    type: t.String(),
  },
  { description: 'The default value for a multi-select custom field.' },
)

export const CustomFieldContextDefaultValueSingleOptionSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    optionId: t.String({ description: 'The ID of the default option.' }),
    type: t.String(),
  },
  { description: 'The default value for a single select custom field.' },
)

export const UserFilterSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether the filter is enabled.' }),
    groups: t.Optional(
      t.Array(
        t.String({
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
    roleIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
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
  { description: 'Filter for a User Picker (single) custom field.' },
)

export const CustomFieldContextSingleUserPickerDefaultsSchema = t.Object(
  {
    accountId: t.String({ description: 'The ID of the default user.' }),
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    userFilter: UserFilterSchema,
  },
  { description: 'Defaults for a User Picker (single) custom field.' },
)

export const CustomFieldContextDefaultValueMultiUserPickerSchema = t.Object(
  {
    accountIds: t.Array(t.String({ description: 'The IDs of the default users.' }), {
      description: 'The IDs of the default users.',
    }),
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
  },
  { description: 'The default value for a User Picker (multiple) custom field.' },
)

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    groupId: t.String({ description: 'The ID of the the default group.' }),
    type: t.String(),
  },
  { description: 'The default value for a group picker custom field.' },
)

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    groupIds: t.Array(t.String({ description: 'The IDs of the default groups.' }), {
      uniqueItems: true,
      description: 'The IDs of the default groups.',
    }),
    type: t.String(),
  },
  { description: 'The default value for a multiple group picker custom field.' },
)

export const CustomFieldContextDefaultValueDateSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    date: t.Optional(
      t.String({ description: 'The default date in ISO format. Ignored if `useCurrent` is true.' }),
    ),
    type: t.String(),
    useCurrent: t.Optional(
      t.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  { description: 'The default value for a Date custom field.' },
)

export const CustomFieldContextDefaultValueDateTimeSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    dateTime: t.Optional(
      t.String({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      }),
    ),
    type: t.String(),
    useCurrent: t.Optional(
      t.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  { description: 'The default value for a date time custom field.' },
)

export const CustomFieldContextDefaultValueURLSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    url: t.String({ description: 'The default URL.' }),
  },
  { description: 'The default value for a URL custom field.' },
)

export const CustomFieldContextDefaultValueProjectSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    projectId: t.String({ description: 'The ID of the default project.' }),
    type: t.String(),
  },
  { description: 'The default value for a project custom field.' },
)

export const CustomFieldContextDefaultValueFloatSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    number: t.Number({ format: 'double', description: 'The default floating-point number.' }),
    type: t.String(),
  },
  { description: 'Default value for a float (number) custom field.' },
)

export const CustomFieldContextDefaultValueLabelsSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    labels: t.Array(t.String({ description: 'The default labels value.' }), {
      description: 'The default labels value.',
    }),
    type: t.String(),
  },
  { description: 'Default value for a labels custom field.' },
)

export const CustomFieldContextDefaultValueTextFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 254 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a text custom field.' },
)

export const CustomFieldContextDefaultValueTextAreaSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    text: t.Optional(
      t.String({
        description:
          "The default text. The maximum length is the instance's text field character limit.",
      }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a text area custom field.' },
)

export const CustomFieldContextDefaultValueLongTextSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    text: t.Optional(
      t.String({
        description:
          "The default text. Line breaks are preserved. The maximum length is the instance's text field character limit.",
      }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a plain text paragraph custom field.' },
)

export const CustomFieldContextDefaultValueReadOnlySchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 255 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a read only custom field.' },
)

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    versionId: t.String({ description: 'The ID of the default version.' }),
    versionOrder: t.Optional(
      t.String({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      }),
    ),
  },
  { description: 'The default value for a version picker custom field.' },
)

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    versionIds: t.Array(t.String({ description: 'The IDs of the default versions.' }), {
      uniqueItems: true,
      description: 'The IDs of the default versions.',
    }),
    versionOrder: t.Optional(
      t.String({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      }),
    ),
  },
  { description: 'The default value for a multiple version picker custom field.' },
)

export const CustomFieldContextDefaultValueForgeStringFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 254 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a Forge string custom field.' },
)

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    values: t.Optional(
      t.Array(
        t.String({
          description: 'List of string values. The maximum length for a value is 254 characters.',
        }),
        { description: 'List of string values. The maximum length for a value is 254 characters.' },
      ),
    ),
  },
  { description: 'The default text for a Forge collection of strings custom field.' },
)

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    object: t.Optional(t.Object({}, { description: 'The default JSON object.' })),
    type: t.String(),
  },
  { description: 'The default value for a Forge object custom field.' },
)

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    dateTime: t.Optional(
      t.String({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      }),
    ),
    type: t.String(),
    useCurrent: t.Optional(
      t.Boolean({ description: 'Whether to use the current date.', default: false }),
    ),
  },
  { description: 'The default value for a Forge date time custom field.' },
)

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    groupId: t.String({ description: 'The ID of the the default group.' }),
    type: t.String(),
  },
  { description: 'The default value for a Forge group custom field.' },
)

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    groupIds: t.Array(t.String({ description: 'The IDs of the default groups.' }), {
      uniqueItems: true,
      description: 'The IDs of the default groups.',
    }),
    type: t.String(),
  },
  { description: 'The default value for a Forge collection of groups custom field.' },
)

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    number: t.Number({ format: 'double', description: 'The default floating-point number.' }),
    type: t.String(),
  },
  { description: 'Default value for a Forge number custom field.' },
)

export const CustomFieldContextDefaultValueForgeUserFieldSchema = t.Object(
  {
    accountId: t.String({ description: 'The ID of the default user.' }),
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
    userFilter: UserFilterSchema,
  },
  { description: 'Defaults for a Forge user custom field.' },
)

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = t.Object(
  {
    accountIds: t.Array(t.String({ description: 'The IDs of the default users.' }), {
      description: 'The IDs of the default users.',
    }),
    contextId: t.String({ description: 'The ID of the context.' }),
    type: t.String(),
  },
  { description: 'Defaults for a Forge collection of users custom field.' },
)

export const CustomFieldContextDefaultValueSchema = t.Union([
  CustomFieldContextDefaultValueCascadingOptionSchema,
  CustomFieldContextDefaultValueMultipleOptionSchema,
  CustomFieldContextDefaultValueSingleOptionSchema,
  CustomFieldContextSingleUserPickerDefaultsSchema,
  CustomFieldContextDefaultValueMultiUserPickerSchema,
  CustomFieldContextDefaultValueSingleGroupPickerSchema,
  CustomFieldContextDefaultValueMultipleGroupPickerSchema,
  CustomFieldContextDefaultValueDateSchema,
  CustomFieldContextDefaultValueDateTimeSchema,
  CustomFieldContextDefaultValueURLSchema,
  CustomFieldContextDefaultValueProjectSchema,
  CustomFieldContextDefaultValueFloatSchema,
  CustomFieldContextDefaultValueLabelsSchema,
  CustomFieldContextDefaultValueTextFieldSchema,
  CustomFieldContextDefaultValueTextAreaSchema,
  CustomFieldContextDefaultValueLongTextSchema,
  CustomFieldContextDefaultValueReadOnlySchema,
  CustomFieldContextDefaultValueSingleVersionPickerSchema,
  CustomFieldContextDefaultValueMultipleVersionPickerSchema,
  CustomFieldContextDefaultValueForgeStringFieldSchema,
  CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
  CustomFieldContextDefaultValueForgeObjectFieldSchema,
  CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
  CustomFieldContextDefaultValueForgeGroupFieldSchema,
  CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
  CustomFieldContextDefaultValueForgeNumberFieldSchema,
  CustomFieldContextDefaultValueForgeUserFieldSchema,
  CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
])

export const IssueTypeDefaultValueUpdateSchema = t.Object(
  {
    isAnyIssueType: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'True when targeting the base default, independently of context applicability.',
        }),
        t.Null(),
      ]),
    ),
    issueTypeId: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the issue type this default value applies to.' }),
        t.Null(),
      ]),
    ),
    operation: t.Optional(
      t.Union([
        t.UnionEnum(['set', 'removeOverride'], {
          description: 'The write operation. Defaults to set when omitted or null.',
          default: 'set',
        }),
        t.Null(),
      ]),
    ),
    value: t.Optional(CustomFieldContextDefaultValueSchema),
  },
  {
    additionalProperties: false,
    description: 'A default value update for one issue-type scope in a context.',
  },
)

export const ContextDefaultValueUpdateSchema = t.Object(
  {
    contextId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the context.',
    }),
    defaultValues: t.Array(IssueTypeDefaultValueUpdateSchema, {
      description: 'The default values to update.',
    }),
    mode: t.Optional(
      t.UnionEnum(['merge', 'replace'], {
        description: 'How to handle omitted defaults.',
        default: 'merge',
      }),
    ),
  },
  { additionalProperties: false, description: 'Updates for one custom field context.' },
)

export const IssueTypeDefaultValueSchema = t.Object(
  {
    isAnyIssueType: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'True when this entry is the base default scope, independently of context applicability. Only present when true; omitted otherwise.',
        }),
        t.Null(),
      ]),
    ),
    issueTypeId: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the issue type this default value applies to. Null when isAnyIssueType is true.',
        }),
        t.Null(),
      ]),
    ),
    value: t.Optional(CustomFieldContextDefaultValueSchema),
  },
  {
    additionalProperties: false,
    description: 'A default value associated with an issue type within a context.',
  },
)

export const ContextDefaultValuesSchema = t.Object(
  {
    contextId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the context.',
    }),
    defaultValues: t.Optional(
      t.Array(IssueTypeDefaultValueSchema, {
        description:
          'The base default and explicitly stored issue-type overrides for this context. Inherited defaults are not duplicated.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Default values grouped by custom field context.' },
)

export const ContextForProjectAndIssueTypeSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the custom field context.' }),
    issueTypeId: t.String({ description: 'The ID of the issue type.' }),
    projectId: t.String({ description: 'The ID of the project.' }),
  },
  {
    additionalProperties: false,
    description: 'The project and issue type mapping with a matching custom field context.',
  },
)

export const ContextualConfigurationSchema = t.Object(
  {
    configuration: t.Optional(t.Unknown()),
    fieldContextId: t.Readonly(
      t.String({
        description: 'The ID of the field context the configuration is associated with.',
        readOnly: true,
      }),
    ),
    id: t.String({ description: 'The ID of the configuration.' }),
    schema: t.Optional(t.Unknown()),
  },
  {
    additionalProperties: false,
    description: 'Details of the contextual configuration for a custom field.',
  },
)

export const JQLQueryWithUnknownUsersSchema = t.Object(
  {
    convertedQuery: t.Optional(
      t.String({
        description:
          "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
      }),
    ),
    originalQuery: t.Optional(t.String({ description: 'The original query, for reference' })),
  },
  {
    additionalProperties: false,
    description: 'JQL queries that contained users that could not be found',
  },
)

export const ConvertedJQLQueriesSchema = t.Object(
  {
    queriesWithUnknownUsers: t.Optional(
      t.Array(JQLQueryWithUnknownUsersSchema, {
        description:
          'List of queries containing user information that could not be mapped to an existing user',
      }),
    ),
    queryStrings: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of converted query strings with account IDs in place of user identifiers.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The converted JQL queries.' },
)

export const CreateCrossProjectReleaseRequestSchema = t.Object(
  {
    name: t.String({ description: 'The cross-project release name.' }),
    releaseIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the releases to include in the cross-project release.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateCustomFieldContextSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the context.' })),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the context.', readOnly: true })),
    issueTypeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
      }),
    ),
    name: t.String({ description: 'The name of the context.' }),
    projectIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The details of a created custom field context.' },
)

export const CreateCustomFieldRequestSchema = t.Object(
  {
    customFieldId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The custom field ID.',
    }),
    filter: t.Optional(
      t.Boolean({
        description: 'Allows filtering issues based on their values for the custom field.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateDateFieldRequestSchema = t.Object(
  {
    dateCustomFieldId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A date custom field ID. This is required if the type is "DateCustomField".',
      }),
    ),
    type: t.UnionEnum(['DueDate', 'TargetStartDate', 'TargetEndDate', 'DateCustomField'], {
      description:
        'The date field type. This must be "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const CreateExclusionRulesRequestSchema = t.Object(
  {
    issueIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the issues to exclude from the plan.',
      }),
    ),
    issueTypeIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the issue types to exclude from the plan.',
      }),
    ),
    numberOfDaysToShowCompletedIssues: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Issues completed this number of days ago will be excluded from the plan.',
      }),
    ),
    releaseIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the releases to exclude from the plan.',
      }),
    ),
    workStatusCategoryIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the work status categories to exclude from the plan.',
      }),
    ),
    workStatusIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the work statuses to exclude from the plan.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateFieldAssociationSchemeLinksBeanSchema = t.Object(
  { associations: t.Optional(t.String()), projects: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const CreateFieldAssociationSchemeRequestSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the scheme to be created' })),
    name: t.String({ description: 'The name of the scheme to be created' }),
  },
  {
    additionalProperties: false,
    description: 'Request object for creating a new field association scheme.',
    writeOnly: true,
  },
)

export const CreateFieldAssociationSchemeResponseSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    links: t.Optional(CreateFieldAssociationSchemeLinksBeanSchema),
    name: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'Response object after successfully creating a new field association scheme.',
  },
)

export const CreateIssueSecuritySchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the issue security scheme.',
        writeOnly: true,
      }),
    ),
    levels: t.Optional(
      t.Array(SecuritySchemeLevelBeanSchema, {
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 60,
      description: 'The name of the issue security scheme. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
  },
  { description: "Issue security scheme and it's details" },
)

export const CreateIssueSourceRequestSchema = t.Object(
  {
    type: t.UnionEnum(['Board', 'Project', 'Filter'], {
      description: 'The issue source type. This must be "Board", "Project" or "Filter".',
      default: undefined,
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The issue source value. This must be a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    }),
  },
  { additionalProperties: false },
)

export const CreateNotificationSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The description of the notification scheme.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 255,
      description: 'The name of the notification scheme. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
    notificationSchemeEvents: t.Optional(
      t.Array(NotificationSchemeEventDetailsSchema, {
        description: 'The list of notifications which should be added to the notification scheme.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Details of an notification scheme.' },
)

export const CreatePermissionHolderRequestSchema = t.Object(
  {
    type: t.UnionEnum(['Group', 'AccountId'], {
      description: 'The permission holder type. This must be "Group" or "AccountId".',
      default: undefined,
    }),
    value: t.String({
      description:
        'The permission holder value. This must be a group name if the type is "Group" or an account ID if the type is "AccountId".',
    }),
  },
  { additionalProperties: false },
)

export const CreatePermissionRequestSchema = t.Object(
  {
    holder: CreatePermissionHolderRequestSchema,
    type: t.UnionEnum(['View', 'Edit'], {
      description: 'The permission type. This must be "View" or "Edit".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const CreatePlanOnlyTeamRequestSchema = t.Object(
  {
    capacity: t.Optional(
      t.Number({ format: 'double', description: 'The capacity for the plan-only team.' }),
    ),
    issueSourceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue source for the plan-only team.',
      }),
    ),
    memberAccountIds: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description: 'The account IDs of the plan-only team members.',
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 255, description: 'The plan-only team name.' }),
    planningStyle: t.UnionEnum(['Scrum', 'Kanban'], {
      description: 'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
      default: undefined,
    }),
    sprintLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sprint length for the plan-only team.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateSchedulingRequestSchema = t.Object(
  {
    dependencies: t.Optional(
      t.UnionEnum(['Sequential', 'Concurrent'], {
        description: 'The dependencies for the plan. This must be "Sequential" or "Concurrent".',
        default: undefined,
      }),
    ),
    endDate: t.Optional(CreateDateFieldRequestSchema),
    estimation: t.UnionEnum(['StoryPoints', 'Days', 'Hours'], {
      description:
        'The estimation unit for the plan. This must be "StoryPoints", "Days" or "Hours".',
      default: undefined,
    }),
    inferredDates: t.Optional(
      t.UnionEnum(['None', 'SprintDates', 'ReleaseDates', 'AnySprintDates'], {
        description:
          'The inferred dates for the plan. This must be "None", "SprintDates" or "ReleaseDates".',
        default: undefined,
      }),
    ),
    startDate: t.Optional(CreateDateFieldRequestSchema),
  },
  { additionalProperties: false },
)

export const CreatePlanRequestSchema = t.Object(
  {
    crossProjectReleases: t.Optional(
      t.Array(CreateCrossProjectReleaseRequestSchema, {
        uniqueItems: true,
        description: 'The cross-project releases to include in the plan.',
      }),
    ),
    customFields: t.Optional(
      t.Array(CreateCustomFieldRequestSchema, {
        uniqueItems: true,
        description: 'The custom fields for the plan.',
      }),
    ),
    exclusionRules: t.Optional(CreateExclusionRulesRequestSchema),
    issueSources: t.Array(CreateIssueSourceRequestSchema, {
      uniqueItems: true,
      description: 'The issue sources to include in the plan.',
    }),
    leadAccountId: t.Optional(t.String({ description: 'The account ID of the plan lead.' })),
    name: t.String({ minLength: 1, maxLength: 255, description: 'The plan name.' }),
    permissions: t.Optional(
      t.Array(CreatePermissionRequestSchema, {
        uniqueItems: true,
        description: 'The permissions for the plan.',
      }),
    ),
    scheduling: CreateSchedulingRequestSchema,
  },
  { additionalProperties: false },
)

export const CreatePriorityDetailsSchema = t.Object(
  {
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID for the avatar for the priority. Either the iconUrl or avatarId must be defined, but not both. This parameter is nullable and will become mandatory once the iconUrl parameter is deprecated.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The description of the priority.',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    iconUrl: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            '/images/icons/priorities/blocker.png',
            '/images/icons/priorities/critical.png',
            '/images/icons/priorities/high.png',
            '/images/icons/priorities/highest.png',
            '/images/icons/priorities/low.png',
            '/images/icons/priorities/lowest.png',
            '/images/icons/priorities/major.png',
            '/images/icons/priorities/medium.png',
            '/images/icons/priorities/minor.png',
            '/images/icons/priorities/trivial.png',
            '/images/icons/priorities/blocker_new.png',
            '/images/icons/priorities/critical_new.png',
            '/images/icons/priorities/high_new.png',
            '/images/icons/priorities/highest_new.png',
            '/images/icons/priorities/low_new.png',
            '/images/icons/priorities/lowest_new.png',
            '/images/icons/priorities/major_new.png',
            '/images/icons/priorities/medium_new.png',
            '/images/icons/priorities/minor_new.png',
            '/images/icons/priorities/trivial_new.png',
          ],
          {
            description:
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Either the iconUrl or avatarId must be defined, but not both.',
            writeOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    name: t.String({
      maxLength: 60,
      description: 'The name of the priority. Must be unique.',
      writeOnly: true,
    }),
    statusColor: t.String({
      description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
      writeOnly: true,
    }),
  },
  { description: 'Details of an issue priority.' },
)

export const PriorityMappingSchema = t.Object(
  {
    in: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }),
        {
          description:
            'The mapping of priorities for issues being migrated **into** this priority scheme. Key is the old priority ID, value is the new priority ID (must exist in this priority scheme).\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10000` are being migrated into this priority scheme will need mapping to new priorities. The `in` mapping would be `{"10000": 10001}`.',
          writeOnly: true,
        },
      ),
    ),
    out: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }),
        {
          description:
            'The mapping of priorities for issues being migrated **out of** this priority scheme. Key is the old priority ID (must exist in this priority scheme), value is the new priority ID (must exist in the default priority scheme). Required for updating an existing priority scheme. Not used when creating a new priority scheme.\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10001` are being migrated out of this priority scheme will need mapping to new priorities. The `out` mapping would be `{"10001": 10000}`.',
          writeOnly: true,
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'Mapping of issue priorities for changes in priority schemes.',
    writeOnly: true,
  },
)

export const CreatePrioritySchemeDetailsSchema = t.Object(
  {
    defaultPriorityId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the default priority for the priority scheme.',
      writeOnly: true,
    }),
    description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The description of the priority scheme.',
        writeOnly: true,
      }),
    ),
    mappings: t.Optional(PriorityMappingSchema),
    name: t.String({
      maxLength: 255,
      description: 'The name of the priority scheme. Must be unique.',
      writeOnly: true,
    }),
    priorityIds: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }),
      { description: 'The IDs of priorities in the scheme.', writeOnly: true },
    ),
    projectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
        uniqueItems: true,
        description: 'The IDs of projects that will use the priority scheme.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a new priority scheme' },
)

export const CreateProjectDetailsSchema = t.Object(
  {
    assigneeType: t.Optional(
      t.UnionEnum(['PROJECT_LEAD', 'UNASSIGNED'], {
        description: 'The default assignee when creating issues for this project.',
        default: undefined,
      }),
    ),
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "An integer value for the project's avatar.",
      }),
    ),
    categoryId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      }),
    ),
    description: t.Optional(t.String({ description: 'A brief description of the project.' })),
    fieldConfigurationScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Deprecated use [fieldScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead. The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
        deprecated: true,
      }),
    ),
    fieldScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the field scheme for the project. Use the [Get field schemes](#api-rest-api-3-config-fieldschemes-get) operation to get a list of field scheme IDs. If you specify the field scheme you cannot specify the project template key.',
      }),
    ),
    issueSecurityScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      }),
    ),
    issueTypeScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
      }),
    ),
    issueTypeScreenScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
      }),
    ),
    key: t.String({
      description:
        'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
    }),
    lead: t.Optional(
      t.String({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
      }),
    ),
    name: t.String({ description: 'The name of the project.' }),
    notificationScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      }),
    ),
    permissionScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      }),
    ),
    projectTemplateKey: t.Optional(
      t.UnionEnum(
        [
          'com.pyxis.greenhopper.jira:gh-simplified-agility-kanban',
          'com.pyxis.greenhopper.jira:gh-simplified-agility-scrum',
          'com.pyxis.greenhopper.jira:gh-simplified-basic',
          'com.pyxis.greenhopper.jira:gh-simplified-kanban-classic',
          'com.pyxis.greenhopper.jira:gh-simplified-scrum-classic',
          'com.pyxis.greenhopper.jira:gh-cross-team-template',
          'com.pyxis.greenhopper.jira:gh-cross-team-planning-template',
          'com.atlassian.servicedesk:simplified-it-service-management',
          'com.atlassian.servicedesk:simplified-it-service-management-basic',
          'com.atlassian.servicedesk:simplified-it-service-management-operations',
          'com.atlassian.servicedesk:simplified-internal-service-desk',
          'com.atlassian.servicedesk:simplified-external-service-desk',
          'com.atlassian.servicedesk:simplified-hr-service-desk',
          'com.atlassian.servicedesk:simplified-facilities-service-desk',
          'com.atlassian.servicedesk:simplified-legal-service-desk',
          'com.atlassian.servicedesk:simplified-marketing-service-desk',
          'com.atlassian.servicedesk:simplified-finance-service-desk',
          'com.atlassian.servicedesk:simplified-analytics-service-desk',
          'com.atlassian.servicedesk:simplified-design-service-desk',
          'com.atlassian.servicedesk:simplified-sales-service-desk',
          'com.atlassian.servicedesk:simplified-halp-service-desk',
          'com.atlassian.servicedesk:next-gen-it-service-desk',
          'com.atlassian.servicedesk:next-gen-hr-service-desk',
          'com.atlassian.servicedesk:next-gen-legal-service-desk',
          'com.atlassian.servicedesk:next-gen-marketing-service-desk',
          'com.atlassian.servicedesk:next-gen-facilities-service-desk',
          'com.atlassian.servicedesk:next-gen-analytics-service-desk',
          'com.atlassian.servicedesk:next-gen-finance-service-desk',
          'com.atlassian.servicedesk:next-gen-design-service-desk',
          'com.atlassian.servicedesk:next-gen-sales-service-desk',
          'com.atlassian.servicedesk:company-managed-blank-service-project',
          'com.atlassian.servicedesk:company-managed-general-service-project',
          'com.atlassian.servicedesk:team-managed-general-service-project',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-content-management',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-process-control',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-procurement',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-project-management',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-task-',
          'com.atlassian.jcs:customer-service-management',
        ],
        {
          description:
            'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
          default: undefined,
        },
      ),
    ),
    projectTypeKey: t.Optional(
      t.UnionEnum(['software', 'service_desk', 'business', 'customer_service'], {
        description:
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
    workflowScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about the project.' },
)

export const CreateResolutionDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the resolution.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 60,
      description: 'The name of the resolution. Must be unique (case-insensitive).',
      writeOnly: true,
    }),
  },
  { description: 'Details of an issue resolution.' },
)

export const UiModificationContextDetailsSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the UI modification context.', readOnly: true }),
    ),
    isAvailable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
        readOnly: true,
      }),
    ),
    issueTypeId: t.Optional(
      t.String({
        description:
          'The issue type ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all issue types. Each UI modification context can have a maximum of one wildcard.',
      }),
    ),
    portalId: t.Optional(
      t.String({
        description:
          'The portal ID of the context. Only required for Jira Service Management request create portal view (`JSMRequestCreate`).',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'The project ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all projects. Each UI modification context can have a maximum of one wildcard.',
      }),
    ),
    requestTypeId: t.Optional(
      t.String({
        description:
          'The request type ID of the context. Required for Jira Service Management request create portal view (`JSMRequestCreate`). Optional for Agent view types (`GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`): when set on an agent view context, the UI modification applies only to issues with that request type. Omitting `requestTypeId` does not create a wildcard — it means the context is not scoped to any specific request type.',
      }),
    ),
    viewType: t.Optional(
      t.UnionEnum(
        [
          'GIC',
          'IssueView',
          'IssueTransition',
          'JSMRequestCreate',
          'GICAgentView',
          'IssueViewAgentView',
          'IssueTransitionAgentView',
        ],
        {
          description:
            'The view type of the context.  \nSupported values:\n\n *  `GIC` \\- Jira global issue create\n *  `IssueView` \\- Jira issue view\n *  `IssueTransition` \\- Jira issue transition\n *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  `GICAgentView` \\- Agent view variant of Jira global issue create\n *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\nFor Jira and Agent view types (`GIC`, `IssueView`, `IssueTransition`, `GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`), null is treated as a wildcard, meaning the UI modification will be applied to all view types. Each Jira or Agent context can have a maximum of one wildcard.  \n  \nAgent view contexts use `projectId` and `issueTypeId` like Jira contexts, and may optionally also set `requestTypeId`. Agent view contexts must not set `portalId`.  \n  \nWildcards are not applicable for JSM contexts.',
          default: undefined,
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      "The details of a UI modification's context, which define where to activate the UI modification.",
    writeOnly: true,
  },
)

export const CreateUiModificationDetailsSchema = t.Object(
  {
    contexts: t.Optional(
      t.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        writeOnly: true,
      }),
    ),
    data: t.Optional(
      t.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      description: 'The name of the UI modification. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The details of a UI modification.' },
)

export const CreateUpdateRoleRequestBeanSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WarningCollectionSchema = t.Object(
  { warnings: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const NestedResponseSchema = t.Object(
  {
    errorCollection: t.Optional(ErrorCollectionSchema),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    warningCollection: t.Optional(WarningCollectionSchema),
  },
  { additionalProperties: false },
)

export const CreatedIssueSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the created issue or subtask.', readOnly: true }),
    ),
    key: t.ReadonlyOptional(
      t.String({ description: 'The key of the created issue or subtask.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the created issue or subtask.', readOnly: true }),
    ),
    transition: t.ReadonlyOptional(NestedResponseSchema),
    watchers: t.ReadonlyOptional(NestedResponseSchema),
  },
  { additionalProperties: false, description: 'Details about a created issue or subtask.' },
)

export const CreatedIssuesSchema = t.Object(
  {
    errors: t.ReadonlyOptional(
      t.Array(BulkOperationErrorResultSchema, {
        description: 'Error details for failed issue creation requests.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(CreatedIssueSchema, {
        description: 'Details of the issues created.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about the issues created and the errors for requests that failed.',
  },
)

export const UserContextVariableSchema = t.Object(
  {
    accountId: t.String({ description: 'The account ID of the user.' }),
    type: t.String({ description: 'Type of custom context variable.' }),
  },
  {
    description:
      'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
  },
)

export const IssueContextVariableSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The issue ID.' }),
    ),
    key: t.Optional(t.String({ description: 'The issue key.' })),
    type: t.String({ description: 'Type of custom context variable.' }),
  },
  {
    description:
      'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
  },
)

export const JsonContextVariableSchema = t.Object(
  {
    type: t.String({ description: 'Type of custom context variable.' }),
    value: t.Optional(t.Object({}, { description: 'A JSON object containing custom content.' })),
  },
  { description: 'A JSON object with custom content.' },
)

export const CustomContextVariableSchema = t.Union([
  UserContextVariableSchema,
  IssueContextVariableSchema,
  JsonContextVariableSchema,
])

export const CustomFieldConfigurationsSchema = t.Object(
  {
    configurations: t.Array(ContextualConfigurationSchema, {
      minItems: 1,
      maxItems: 1000,
      uniqueItems: true,
      description: 'The list of custom field configuration details.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of configurations for a custom field.',
    writeOnly: true,
  },
)

export const CustomFieldContextSchema = t.Object(
  {
    description: t.String({ description: 'The description of the context.' }),
    id: t.String({ description: 'The ID of the context.' }),
    isAnyIssueType: t.Boolean({ description: 'Whether the context apply to all issue types.' }),
    isGlobalContext: t.Boolean({ description: 'Whether the context is global.' }),
    name: t.String({ description: 'The name of the context.' }),
  },
  { additionalProperties: false, description: 'The details of a custom field context.' },
)

export const CustomFieldContextDefaultValueUpdateSchema = t.Object(
  { defaultValues: t.Optional(t.Array(CustomFieldContextDefaultValueSchema)) },
  { additionalProperties: false, description: 'Default values to update.' },
)

export const CustomFieldContextDefaultValuesUpdateSchema = t.Object(
  {
    contexts: t.Array(ContextDefaultValueUpdateSchema, { description: 'The contexts to update.' }),
  },
  {
    additionalProperties: false,
    description: 'Default value updates grouped by context and issue type.',
  },
)

export const CustomFieldContextOptionSchema = t.Object(
  {
    disabled: t.Boolean({ description: 'Whether the option is disabled.' }),
    id: t.String({ description: 'The ID of the custom field option.' }),
    optionId: t.Optional(
      t.String({
        description:
          'For cascading options, the ID of the custom field option containing the cascading option.',
      }),
    ),
    value: t.String({ description: 'The value of the custom field option.' }),
  },
  {
    additionalProperties: false,
    description: 'Details of the custom field options for a context.',
  },
)

export const CustomFieldContextProjectMappingSchema = t.Object(
  {
    contextId: t.Readonly(t.String({ description: 'The ID of the context.', readOnly: true })),
    isGlobalContext: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether context is global.', readOnly: true }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the project.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of a context to project association.' },
)

export const CustomFieldContextUpdateDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the custom field context. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a custom field context.' },
)

export const CustomFieldCreatedContextOptionsListSchema = t.Object(
  {
    options: t.Optional(
      t.Array(CustomFieldContextOptionSchema, { description: 'The created custom field options.' }),
    ),
  },
  { additionalProperties: false, description: 'A list of custom field options for a context.' },
)

export const CustomFieldDefinitionJsonBeanSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the custom field, which is displayed in Jira.' }),
    ),
    name: t.String({
      description:
        'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
    }),
    searcherKey: t.Optional(
      t.UnionEnum(
        [
          'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:daterange',
          'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange',
          'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber',
          'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:numberrange',
          'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher',
        ],
        {
          description:
            "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
          default: undefined,
        },
      ),
    ),
    type: t.String({
      description:
        'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
    }),
  },
  { additionalProperties: false },
)

export const CustomFieldOptionSchema = t.Object(
  {
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of these custom field option details.',
        readOnly: true,
      }),
    ),
    value: t.ReadonlyOptional(
      t.String({ description: 'The value of the custom field option.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of a custom option for a field.' },
)

export const CustomFieldPayloadSchema = t.Union([
  t.Object(
    {
      cfType: t.Optional(
        t.String({
          example:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `type` for values',
          description: 'The type of the custom field',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'This is a custom field',
          description: 'The description of the custom field',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My Custom Field', description: 'The name of the custom field' }),
      ),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description:
            'The strategy to use when there is a conflict with an existing custom field. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
          default: undefined,
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
      scope: t.Optional(
        t.UnionEnum(['GLOBAL', 'TEMPLATE', 'PROJECT'], {
          description:
            "Allows an overwrite to declare the new Custom Field to be created as a GLOBAL-scoped field. Leave this as empty or null to use the project's default scope.",
          default: undefined,
        }),
      ),
      searcherKey: t.Optional(
        t.String({
          example:
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `searcherKey` for values',
          description: 'The searcher key of the custom field',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
    },
  ),
  t.Null(),
])

export const CustomFieldReplacementSchema = t.Object(
  {
    customFieldId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the custom field in which to replace the version number.',
      }),
    ),
    moveTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The version number to use as a replacement for the deleted version.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about the replacement for a deleted version.',
  },
)

export const CustomFieldUpdatedContextOptionsListSchema = t.Object(
  {
    options: t.Optional(
      t.Array(CustomFieldOptionUpdateSchema, { description: 'The updated custom field options.' }),
    ),
  },
  { additionalProperties: false, description: 'A list of custom field options for a context.' },
)

export const CustomFieldValueUpdateSchema = t.Object(
  {
    issueIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
      description: 'The list of issue IDs.',
      writeOnly: true,
    }),
    value: t.Unknown(),
  },
  {
    additionalProperties: false,
    description: 'A list of issue IDs and the value to update a custom field to.',
    writeOnly: true,
  },
)

export const CustomFieldValueUpdateDetailsSchema = t.Object(
  {
    updates: t.Optional(
      t.Array(CustomFieldValueUpdateSchema, {
        description: 'The list of custom field update details.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of updates for a custom field.',
    writeOnly: true,
  },
)

export const CustomTemplateOptionsSchema = t.Object(
  {
    enableScreenDelegatedAdminSupport: t.Optional(
      t.Boolean({
        description:
          'Enable screen delegated admin support for the template. This means screen and associated schemes will be copied rather than referenced.',
      }),
    ),
    enableWorkflowDelegatedAdminSupport: t.Optional(
      t.Boolean({
        description:
          'Enable workflow delegated admin support for the template. This means workflows and workflow schemes will be copied rather than referenced.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FieldLayoutSchemePayloadSchema = t.Union([
  t.Object(
    {
      defaultFieldLayout: t.Optional(ProjectCreateResourceIdentifierSchema),
      description: t.Optional(
        t.String({
          example: 'This is a field layout scheme',
          description: 'The description of the field layout scheme',
        }),
      ),
      explicitMappings: t.Optional(
        t.Record(t.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            'There is a default configuration "fieldlayout" that is applied to all issue types using this scheme that don\'t have an explicit mapping users can create (or re-use existing) configurations for other issue types and map them to this scheme',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'My Field Layout Scheme',
          description: 'The name of the field layout scheme',
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description:
        'Deprecated use [fieldAssociationScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead Defines the payload for the field layout schemes. See [ Field configuration scheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/#api-rest-api-3-fieldconfigurationscheme-post).\n\n[ How to configure a field configuration scheme](https://support.atlassian.com/jira-cloud-administration/docs/configure-a-field-configuration-scheme/).',
      deprecated: true,
    },
  ),
  t.Null(),
])

export const FieldLayoutConfigurationSchema = t.Object(
  {
    field: t.Optional(t.Boolean({ description: 'Whether to show the field' })),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    required: t.Optional(t.Boolean({ description: 'Whether the field is required' })),
  },
  {
    additionalProperties: false,
    description:
      'Defines the payload for the field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
  },
)

export const FieldLayoutPayloadSchema = t.Union([
  t.Object(
    {
      configuration: t.Optional(
        t.Array(FieldLayoutConfigurationSchema, {
          description:
            'The field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'This is a field layout',
          description: 'The description of the field layout',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My Field Layout', description: 'The name of the field layout' }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the field layouts. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-group-issue-field-configurations" + fieldlayout is what users would see as "Field Configuration" in Jira\'s UI - https://support.atlassian.com/jira-cloud-administration/docs/manage-issue-field-configurations/',
      deprecated: true,
    },
  ),
  t.Null(),
])

export const FieldAssociationItemPayloadSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'The description of the field association item',
        description: 'The description of the field association item',
      }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    qualifierId: t.Optional(ProjectCreateResourceIdentifierSchema),
    qualifierType: t.Optional(ProjectCreateResourceIdentifierSchema),
    rendererType: t.Optional(
      t.String({ example: 'jira-text-renderer', description: 'The renderer type of the field' }),
    ),
    required: t.Optional(t.Boolean({ description: 'Whether the field is required' })),
  },
  {
    additionalProperties: false,
    description: 'Defines the payload for the field association scheme.',
  },
)

export const FieldSchemePayloadSchema = t.Union([
  t.Object(
    {
      description: t.Optional(
        t.String({
          example: 'This is a field scheme',
          description: 'The description of the field scheme',
        }),
      ),
      items: t.Optional(
        t.Array(FieldAssociationItemPayloadSchema, {
          description: 'The field association items for this field scheme.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My Field Scheme', description: 'The name of the field scheme' }),
      ),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description:
            'The strategy to use when there is a conflict with an existing field scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
          default: undefined,
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload to configure the field scheme for a project. See [Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes).',
    },
  ),
  t.Null(),
])

export const IssueLayoutItemPayloadSchema = t.Object(
  {
    itemKey: t.Optional(ProjectCreateResourceIdentifierSchema),
    properties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Additional properties for this item. This field is only used when the type is FIELD.',
      }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(['content', 'primaryContext', 'secondaryContext'], {
        description: 'The item section type',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('FIELD', { description: 'The item type. Currently only support FIELD' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines the payload to configure the issue layout item for a project.',
  },
)

export const IssueLayoutPayloadSchema = t.Union([
  t.Object(
    {
      containerId: t.Optional(ProjectCreateResourceIdentifierSchema),
      issueLayoutType: t.Optional(
        t.UnionEnum(['ISSUE_VIEW', 'ISSUE_CREATE', 'REQUEST_FORM'], {
          description: 'The issue layout type',
          default: undefined,
        }),
      ),
      items: t.Optional(
        t.Array(IssueLayoutItemPayloadSchema, {
          description: 'The configuration of items in the issue layout',
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description: 'Defines the payload to configure the issue layouts for a project.',
    },
  ),
  t.Null(),
])

export const IssueTypeScreenSchemePayloadSchema = t.Union([
  t.Object(
    {
      defaultScreenScheme: t.Optional(ProjectCreateResourceIdentifierSchema),
      description: t.Optional(
        t.String({
          example: 'This is an issue type screen scheme',
          description: 'The description of the issue type screen scheme',
        }),
      ),
      explicitMappings: t.Optional(
        t.Record(t.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            'The IDs of the screen schemes for the issue type IDs and default. A default entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'My Issue Type Screen Scheme',
          description: 'The name of the issue type screen scheme',
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the issue type screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-screen-schemes/\\#api-rest-api-3-issuetypescreenscheme-post',
    },
  ),
  t.Null(),
])

export const ScreenSchemePayloadSchema = t.Union([
  t.Object(
    {
      defaultScreen: t.Optional(ProjectCreateResourceIdentifierSchema),
      description: t.Optional(
        t.String({
          example: 'This is a screen scheme',
          description: 'The description of the screen scheme',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My Screen Scheme', description: 'The name of the screen scheme' }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
      screens: t.Optional(
        t.Record(t.String(), ProjectCreateResourceIdentifierSchema, {
          description:
            "Similar to the field layout scheme those mappings allow users to set different screens for different operations: default - always there, applied to all operations that don't have an explicit mapping `create`, `view`, `edit` - specific operations that are available and users can assign a different screen for each one of them https://support.atlassian.com/jira-cloud-administration/docs/manage-screen-schemes/\\#Associating-a-screen-with-an-issue-operation",
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
    },
  ),
  t.Null(),
])

export const TabPayloadSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, {
        description:
          'The list of resource identifier of the field associated to the tab. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the tab' })),
  },
  {
    additionalProperties: false,
    description:
      'Defines the payload for the tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
  },
)

export const ScreenPayloadSchema = t.Union([
  t.Object(
    {
      description: t.Optional(
        t.String({ example: 'This is a screen', description: 'The description of the screen' }),
      ),
      name: t.Optional(t.String({ example: 'My Screen', description: 'The name of the screen' })),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
      tabs: t.Optional(
        t.Array(TabPayloadSchema, {
          description:
            'The tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the field screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
    },
  ),
  t.Null(),
])

export const FieldCapabilityPayloadSchema = t.Union([
  t.Object(
    {
      customFieldDefinitions: t.Optional(
        t.Union([
          t.Array(CustomFieldPayloadSchema, {
            description:
              'The custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
          }),
          t.Null(),
        ]),
      ),
      fieldLayoutScheme: t.Optional(FieldLayoutSchemePayloadSchema),
      fieldLayouts: t.Optional(
        t.Union([
          t.Array(FieldLayoutPayloadSchema, {
            description: 'The field layouts configuration.',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      fieldScheme: t.Optional(FieldSchemePayloadSchema),
      issueLayouts: t.Optional(
        t.Union([
          t.Array(IssueLayoutPayloadSchema, { description: 'The issue layouts configuration' }),
          t.Null(),
        ]),
      ),
      issueTypeScreenScheme: t.Optional(IssueTypeScreenSchemePayloadSchema),
      screenScheme: t.Optional(
        t.Union([
          t.Array(ScreenSchemePayloadSchema, {
            description:
              'The screen schemes See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
          }),
          t.Null(),
        ]),
      ),
      screens: t.Optional(
        t.Union([
          t.Array(ScreenPayloadSchema, {
            description:
              'The screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Defines the payload for the fields, screens, screen schemes, issue type screen schemes, field layouts, and field layout schemes',
    },
  ),
  t.Null(),
])

export const IssueTypeHierarchyPayloadSchema = t.Union([
  t.Object(
    {
      hierarchyLevel: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the issue type' })),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description:
            'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
          default: undefined,
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      description: 'The payload for creating an issue type hierarchy',
    },
  ),
  t.Null(),
])

export const IssueTypeSchemePayloadSchema = t.Object(
  {
    defaultIssueTypeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the issue type scheme' }), t.Null()]),
    ),
    issueTypeIds: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, {
        example: 'pcri:issueType:id:10001',
        description: 'The issue type IDs for the issue type scheme',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the issue type scheme' })),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
  },
  { additionalProperties: false, description: 'The payload for creating issue type schemes' },
)

export const IssueTypePayloadSchema = t.Union([
  t.Object(
    {
      avatarId: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The avatar ID of the issue type. Go to https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/\\#api-rest-api-3-avatar-type-system-get to choose an avatarId existing in Jira',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'The description of the issue type' }), t.Null()]),
      ),
      hierarchyLevel: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the issue type' })),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description:
            'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
          default: undefined,
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    { additionalProperties: false, description: 'The payload for creating an issue type' },
  ),
  t.Null(),
])

export const IssueTypeProjectCreatePayloadSchema = t.Union([
  t.Object(
    {
      issueTypeHierarchy: t.Optional(
        t.Union([
          t.Array(IssueTypeHierarchyPayloadSchema, {
            description:
              "Defines the issue type hierarhy to be created and used during this project creation. This will only add new levels if there isn't an existing level",
          }),
          t.Null(),
        ]),
      ),
      issueTypeScheme: t.Optional(IssueTypeSchemePayloadSchema),
      issueTypes: t.Optional(
        t.Union([
          t.Array(IssueTypePayloadSchema, {
            description:
              'Only needed if you want to create issue types, you can otherwise use the ids of issue types in the scheme configuration',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description: 'The payload for creating issue types in a project',
    },
  ),
  t.Null(),
])

export const NotificationSchemeEventIDPayloadSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '1', description: 'The event ID to use for reference in the payload' }),
    ),
  },
  { additionalProperties: false, description: 'The event ID to use for reference in the payload' },
)

export const NotificationSchemeNotificationDetailsPayloadSchema = t.Object(
  {
    notificationType: t.Optional(t.String({ description: 'The type of notification.' })),
    parameter: t.Optional(
      t.String({
        description:
          'The parameter of the notification, should be eiither null if not required, or PCRI.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The configuration for notification recipents' },
)

export const NotificationSchemeEventPayloadSchema = t.Object(
  {
    event: t.Optional(NotificationSchemeEventIDPayloadSchema),
    notifications: t.Optional(
      t.Array(NotificationSchemeNotificationDetailsPayloadSchema, {
        description: 'The configuration for notification recipents',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating a notification scheme event. Defines which notifications should be sent for a specific event',
  },
)

export const NotificationSchemePayloadSchema = t.Union([
  t.Object(
    {
      description: t.Optional(
        t.String({ description: 'The description of the notification scheme' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the notification scheme' })),
      notificationSchemeEvents: t.Optional(
        t.Array(NotificationSchemeEventPayloadSchema, {
          description: 'The events and notifications for the notification scheme',
        }),
      ),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description: 'The strategy to use when there is a conflict with an existing entity',
          default: undefined,
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    {
      additionalProperties: false,
      example:
        'CMP:  "project": {\n                 "pcri": "pcri:project:ref:new-project1",\n                 "notificationSchemeId": "pcri:notificationScheme:id:10000",\n                 ...\n              }\nTMP: "notification": {\n       "pcri": "pcri:notificationScheme:ref:notification1",\n       "name": "Simplified Notification Scheme",\n       "notificationSchemeEvents": [\n         {\n           "event": {\n             "id": "1"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },\n         {\n           "event": {\n             "id": "2"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },...\n       ]\n     }\n',
      description:
        "The payload for creating a notification scheme. The user has to supply the ID for the default notification scheme. For CMP this is provided in the project payload and should be left empty, for TMP it's provided using this payload",
    },
  ),
  t.Null(),
])

export const PermissionGrantDTOSchema = t.Object(
  {
    applicationAccess: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    groupCustomFields: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true }),
    ),
    groups: t.Optional(t.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true })),
    permissionKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    projectRoles: t.Optional(t.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true })),
    specialGrants: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    userCustomFields: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true }),
    ),
    users: t.Optional(t.Array(ProjectCreateResourceIdentifierSchema, { uniqueItems: true })),
  },
  { additionalProperties: false, description: 'List of permission grants' },
)

export const PermissionPayloadDTOSchema = t.Union([
  t.Object(
    {
      addAddonRole: t.Optional(
        t.Boolean({
          description:
            'Configuration to generate addon role. Default is false if null. Only applies to GLOBAL-scoped permission scheme',
        }),
      ),
      description: t.Optional(
        t.String({ description: 'The description of the permission scheme' }),
      ),
      grants: t.Optional(
        t.Array(PermissionGrantDTOSchema, {
          uniqueItems: true,
          description: 'List of permission grants',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the permission scheme' })),
      onConflict: t.Optional(
        t.UnionEnum(['FAIL', 'USE', 'NEW'], {
          description:
            'The strategy to use when there is a conflict with an existing permission scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - If the entity exist, try and create a new one with a different name',
          default: 'FAIL',
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    },
    { additionalProperties: false, description: 'The payload to create a permission scheme' },
  ),
  t.Null(),
])

export const ProjectPayloadSchema = t.Object(
  {
    fieldLayoutSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    issueSecuritySchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    issueTypeSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    issueTypeScreenSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    notificationSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    permissionSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
    projectTypeKey: t.Optional(
      t.UnionEnum(['software', 'business', 'service_desk', 'product_discovery'], {
        example: 'software',
        description:
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
        default: undefined,
      }),
    ),
    workflowSchemeId: t.Optional(ProjectCreateResourceIdentifierSchema),
  },
  { additionalProperties: false, description: 'The payload for creating a project' },
)

export const RolePayloadSchema = t.Object(
  {
    defaultActors: t.Optional(
      t.Array(ProjectCreateResourceIdentifierSchema, {
        example: '[pcri:user:id:1234]',
        description:
          'The default actors for the role. By adding default actors, the role will be added to any future projects created',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the role' })),
    name: t.Optional(t.String({ description: 'The name of the role' })),
    onConflict: t.Optional(
      t.UnionEnum(['FAIL', 'USE', 'NEW'], {
        description:
          'The strategy to use when there is a conflict with an existing project role. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
        default: 'USE',
      }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    type: t.Optional(
      t.UnionEnum(['HIDDEN', 'VIEWABLE', 'AI_AGENT', 'EDITABLE', 'GUEST'], {
        example: 'EDITABLE',
        description: 'The type of the role. Only used by project-scoped project',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload used to create a project role. It is optional for CMP projects, as a default role actor will be provided. TMP will add new role actors to the table.',
  },
)

export const RolesCapabilityPayloadSchema = t.Union([
  t.Object(
    {
      roleToProjectActors: t.Optional(
        t.Record(
          t.String(),
          t.Array(ProjectCreateResourceIdentifierSchema, {
            description:
              'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
          }),
          {
            description:
              'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
          },
        ),
      ),
      roles: t.Optional(
        t.Array(RolePayloadSchema, { description: 'The list of roles to create.' }),
      ),
    },
    { additionalProperties: false },
  ),
  t.Null(),
])

export const ScopePayloadSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['GLOBAL', 'PROJECT'], {
          description:
            'The type of the scope. Use `GLOBAL` or empty for company-managed project, and `PROJECT` for team-managed project',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'The payload for creating a scope. Defines if a project is team-managed project or company-managed project',
    },
  ),
  t.Null(),
])

export const SecurityLevelMemberPayloadSchema = t.Object(
  {
    parameter: t.Optional(
      t.String({
        description:
          'Defines the value associated with the type. For reporter this would be \\{"null"\\}; for users this would be the names of specific users); for group this would be group names like \\{"administrators", "jira-administrators", "jira-users"\\}',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['group', 'reporter', 'users'], {
        description: 'The type of the security level member',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating a security level member. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  },
)

export const SecurityLevelPayloadSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Newly created issue security level',
        description: 'The description of the security level',
      }),
    ),
    isDefault: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'Whether the security level is default for the security scheme',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'New Security Level', description: 'The name of the security level' }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    securityLevelMembers: t.Optional(
      t.Array(SecurityLevelMemberPayloadSchema, {
        description: 'The members of the security level',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating a security level. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  },
)

export const SecuritySchemePayloadSchema = t.Union([
  t.Object(
    {
      description: t.Optional(
        t.String({
          example: 'Newly created issue security scheme',
          description: 'The description of the security scheme',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'New Security Scheme',
          description: 'The name of the security scheme',
        }),
      ),
      pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
      securityLevels: t.Optional(
        t.Array(SecurityLevelPayloadSchema, {
          description: 'The security levels for the security scheme',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'The payload for creating a security scheme. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
    },
  ),
  t.Null(),
])

export const StatusPayloadSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status' })),
    name: t.Optional(t.String({ description: 'The name of the status' })),
    onConflict: t.Optional(
      t.UnionEnum(['FAIL', 'USE', 'NEW'], {
        description:
          'The conflict strategy for the status already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - Create a new entity',
        default: undefined,
      }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    scope: t.Optional(
      t.Literal('GLOBAL', {
        description:
          'The scope of the status. Set to GLOBAL to make the status shared across projects. Leave null for the default (project-scoped) behaviour.',
      }),
    ),
    statusCategory: t.Optional(
      t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
        description: 'The status category of the status. The value is case-sensitive.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'The payload for creating a status' },
)

export const WorkflowSchemePayloadSchema = t.Object(
  {
    defaultWorkflow: t.Optional(ProjectCreateResourceIdentifierSchema),
    description: t.Optional(t.String({ description: 'The description of the workflow scheme' })),
    explicitMappings: t.Optional(
      t.Record(t.String(), ProjectCreateResourceIdentifierSchema, {
        description: 'Association between issuetypes and workflows',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the workflow scheme' })),
    onConflict: t.Optional(
      t.UnionEnum(['FAIL', 'USE', 'NEW'], {
        description: 'The strategy to use if there is a conflict with another workflow scheme',
        default: undefined,
      }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating a workflow scheme. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow-scheme',
  },
)

export const WorkflowStatusLayoutPayloadSchema = t.Object(
  {
    x: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'The x coordinate of the status.' }),
    ),
    y: t.Optional(
      t.Number({ format: 'double', example: 2, description: 'The y coordinate of the status.' }),
    ),
  },
  { additionalProperties: false, description: 'The layout of the workflow status.' },
)

export const WorkflowStatusPayloadSchema = t.Object(
  {
    layout: t.Optional(WorkflowStatusLayoutPayloadSchema),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    properties: t.Optional(
      t.Record(t.String(), t.String({ description: 'The properties of the workflow status.' }), {
        description: 'The properties of the workflow status.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The statuses to be used in the workflow' },
)

export const FromLayoutPayloadSchema = t.Object(
  {
    fromPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port that the transition can be made from',
      }),
    ),
    status: t.Optional(ProjectCreateResourceIdentifierSchema),
    toPortOverride: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port that the transition goes to',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The payload for the layout details for the start end of a transition',
  },
)

export const ToLayoutPayloadSchema = t.Object(
  {
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Defines where the transition line will be connected to a status. Port 0 to 7 are acceptable values.',
      }),
    ),
    status: t.Optional(ProjectCreateResourceIdentifierSchema),
  },
  {
    additionalProperties: false,
    description: 'The payload for the layout details for the destination end of a transition',
  },
)

export const TransitionPayloadSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(RulePayloadSchema, {
        description: 'The actions that are performed when the transition is made',
      }),
    ),
    conditions: t.Optional(ConditionGroupPayloadSchema),
    customIssueEventId: t.Optional(
      t.String({
        description:
          "Mechanism in Jira for triggering certain actions, like notifications, automations, etc. Unless a custom notification scheme is configure, it's better not to provide any value here",
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the transition' })),
    from: t.Optional(
      t.Array(FromLayoutPayloadSchema, {
        description: 'The statuses that the transition can be made from',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the transition',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the transition' })),
    properties: t.Optional(
      t.Record(t.String(), t.String({ description: 'The properties of the transition' }), {
        description: 'The properties of the transition',
      }),
    ),
    to: t.Optional(ToLayoutPayloadSchema),
    transitionScreen: t.Optional(RulePayloadSchema),
    triggers: t.Optional(
      t.Array(RulePayloadSchema, {
        description: 'The triggers that are performed when the transition is made',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['global', 'initial', 'directed'], {
        description: 'The type of the transition',
        default: undefined,
      }),
    ),
    validators: t.Optional(
      t.Array(RulePayloadSchema, {
        description: 'The validators that are performed when the transition is made',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating a transition in a workflow. Can be DIRECTED, GLOBAL, SELF-LOOPED, GLOBAL LOOPED',
  },
)

export const WorkflowPayloadSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: 'a software workflow', description: 'The description of the workflow' }),
    ),
    loopedTransitionContainerLayout: t.Optional(WorkflowStatusLayoutPayloadSchema),
    name: t.Optional(
      t.String({
        example: 'Software Simplified Workflow',
        description: 'The name of the workflow',
      }),
    ),
    onConflict: t.Optional(
      t.UnionEnum(['FAIL', 'USE', 'NEW'], {
        description: 'The strategy to use if there is a conflict with another workflow',
        default: 'NEW',
      }),
    ),
    pcri: t.Optional(ProjectCreateResourceIdentifierSchema),
    startPointLayout: t.Optional(WorkflowStatusLayoutPayloadSchema),
    statuses: t.Optional(
      t.Array(WorkflowStatusPayloadSchema, {
        description: 'The statuses to be used in the workflow',
      }),
    ),
    transitions: t.Optional(
      t.Array(TransitionPayloadSchema, { description: 'The transitions for the workflow' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload for creating workflow, see https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-create-post',
  },
)

export const WorkflowCapabilityPayloadSchema = t.Union([
  t.Object(
    {
      statuses: t.Optional(
        t.Array(StatusPayloadSchema, { description: 'The statuses for the workflow' }),
      ),
      workflowScheme: t.Optional(WorkflowSchemePayloadSchema),
      workflows: t.Optional(
        t.Array(WorkflowPayloadSchema, { description: 'The transitions for the workflow' }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'The payload for creating a workflows. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow',
    },
  ),
  t.Null(),
])

export const CustomTemplateRequestDTOSchema = t.Object(
  {
    boardFeatures: t.Optional(BoardFeaturesPayloadSchema),
    boards: t.Optional(BoardsPayloadSchema),
    field: t.Optional(FieldCapabilityPayloadSchema),
    issueType: t.Optional(IssueTypeProjectCreatePayloadSchema),
    notification: t.Optional(NotificationSchemePayloadSchema),
    permissionScheme: t.Optional(PermissionPayloadDTOSchema),
    project: t.Optional(ProjectPayloadSchema),
    role: t.Optional(RolesCapabilityPayloadSchema),
    scope: t.Optional(ScopePayloadSchema),
    security: t.Optional(SecuritySchemePayloadSchema),
    workflow: t.Optional(WorkflowCapabilityPayloadSchema),
  },
  {
    additionalProperties: false,
    description: 'The specific request object for creating a project with template.',
  },
)

export const CustomTemplatesProjectDetailsSchema = t.Object(
  {
    accessLevel: t.Optional(
      t.UnionEnum(['open', 'limited', 'private', 'free'], {
        example: 'private',
        description: 'The access level of the project. Only used by team-managed project',
        default: undefined,
      }),
    ),
    additionalProperties: t.Optional(
      t.Record(t.String(), t.String({ description: 'Additional properties of the project' }), {
        description: 'Additional properties of the project',
      }),
    ),
    assigneeType: t.Optional(
      t.UnionEnum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'], {
        example: 'PROJECT_LEAD',
        description: 'The default assignee when creating issues in the project',
        default: undefined,
      }),
    ),
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10200,
        description:
          "The ID of the project's avatar. Use the \\[Get project avatars\\](\\#api-rest-api-3-project-projectIdOrKey-avatar-get) operation to list the available avatars in a project.",
      }),
    ),
    categoryId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'This is a project for Foo Bar',
        description: 'Brief description of the project',
      }),
    ),
    enableComponents: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether components are enabled for the project. Only used by company-managed project',
        default: false,
      }),
    ),
    key: t.Optional(
      t.String({
        example: 'PRJ',
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      }),
    ),
    language: t.Optional(
      t.String({ example: 'en', description: 'The default language for the project' }),
    ),
    leadAccountId: t.Optional(
      t.String({
        example: '1234567890',
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Project Foo Bar', description: 'Name of the project' })),
    url: t.Optional(
      t.String({
        example: 'https://www.example.com',
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
  },
  { additionalProperties: false, description: 'Project Details' },
)

export const DashboardSchema = t.Object(
  {
    automaticRefreshMs: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The automatic refresh interval for the dashboard in milliseconds.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String()),
    editPermissions: t.ReadonlyOptional(
      t.Array(SharePermissionSchema, {
        description: 'The details of any edit share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the dashboard.', readOnly: true })),
    isFavourite: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the dashboard is selected as a favorite by the user.',
        readOnly: true,
      }),
    ),
    isWritable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the current user has permission to edit the dashboard.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the dashboard.', readOnly: true }),
    ),
    owner: t.ReadonlyOptional(UserBeanSchema),
    popularity: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of users who have this dashboard as a favorite.',
        readOnly: true,
      }),
    ),
    rank: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The rank of this dashboard.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of these dashboard details.',
        readOnly: true,
      }),
    ),
    sharePermissions: t.ReadonlyOptional(
      t.Array(SharePermissionSchema, {
        description: 'The details of any view share permissions for the dashboard.',
        readOnly: true,
      }),
    ),
    systemDashboard: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the current dashboard is system dashboard.',
        readOnly: true,
      }),
    ),
    view: t.ReadonlyOptional(
      t.String({ description: 'The URL of the dashboard.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of a dashboard.' },
)

export const DashboardDetailsSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the dashboard.' })),
    editPermissions: t.Array(SharePermissionSchema, {
      description: 'The edit permissions for the dashboard.',
    }),
    name: t.String({ description: 'The name of the dashboard.' }),
    sharePermissions: t.Array(SharePermissionSchema, {
      description: 'The share permissions for the dashboard.',
    }),
  },
  { additionalProperties: false, description: 'Details of a dashboard.' },
)

export const DashboardGadgetPositionSchema = t.Object(
  {
    'The column position of the gadget.': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    'The row position of the gadget.': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  },
  { additionalProperties: false, description: 'Details of a gadget position.', writeOnly: true },
)

export const DashboardGadgetSchema = t.Object(
  {
    color: t.Readonly(
      t.UnionEnum(['blue', 'red', 'yellow', 'green', 'cyan', 'purple', 'gray', 'white'], {
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    id: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the gadget instance.',
        readOnly: true,
      }),
    ),
    moduleKey: t.ReadonlyOptional(
      t.String({ description: 'The module key of the gadget type.', readOnly: true }),
    ),
    position: t.Readonly(DashboardGadgetPositionSchema),
    title: t.Readonly(t.String({ description: 'The title of the gadget.', readOnly: true })),
    uri: t.ReadonlyOptional(
      t.String({ description: 'The URI of the gadget type.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of a gadget.' },
)

export const DashboardGadgetResponseSchema = t.Object(
  {
    gadgets: t.Readonly(
      t.Array(DashboardGadgetSchema, { description: 'The list of gadgets.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The list of gadgets on the dashboard.' },
)

export const DashboardGadgetSettingsSchema = t.Object(
  {
    color: t.Optional(
      t.String({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    ignoreUriAndModuleKeyValidation: t.Optional(
      t.Boolean({
        description:
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        writeOnly: true,
      }),
    ),
    moduleKey: t.Optional(
      t.String({
        description: "The module key of the gadget type. Can't be provided with `uri`.",
        writeOnly: true,
      }),
    ),
    position: t.Optional(DashboardGadgetPositionSchema),
    title: t.Optional(t.String({ description: 'The title of the gadget.', writeOnly: true })),
    uri: t.Optional(
      t.String({
        description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of the settings for a dashboard gadget.' },
)

export const DashboardGadgetUpdateRequestSchema = t.Object(
  {
    color: t.Optional(
      t.String({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      }),
    ),
    position: t.Optional(DashboardGadgetPositionSchema),
    title: t.Optional(t.String({ description: 'The title of the gadget.', writeOnly: true })),
  },
  { additionalProperties: false, description: 'The details of the gadget to update.' },
)

export const DataClassificationTagBeanSchema = t.Object(
  {
    color: t.Optional(t.String({ description: 'The color of the data classification object.' })),
    description: t.Optional(
      t.String({ description: 'The description of the data classification object.' }),
    ),
    guideline: t.Optional(
      t.String({ description: 'The guideline of the data classification object.' }),
    ),
    guidelineADF: t.Optional(
      t.String({
        description: 'The guideline in ADF (Atlassian Document Format) for rich text rendering.',
      }),
    ),
    id: t.String({ description: 'The ID of the data classification object.' }),
    name: t.Optional(t.String({ description: 'The name of the data classification object.' })),
    rank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The rank of the data classification object.',
      }),
    ),
    status: t.String({ description: 'The status of the data classification object.' }),
  },
  { additionalProperties: false, description: 'The data classification.' },
)

export const DataClassificationLevelsBeanSchema = t.Object(
  {
    classifications: t.Optional(
      t.Array(DataClassificationTagBeanSchema, { description: 'The data classifications.' }),
    ),
  },
  { additionalProperties: false, description: 'The data classification.' },
)

export const DefaultLevelValueSchema = t.Object(
  {
    defaultLevelId: t.String({
      description:
        'The ID of the issue security level to set as default for the specified scheme. Providing null will reset the default level.',
      writeOnly: true,
    }),
    issueSecuritySchemeId: t.String({
      description: 'The ID of the issue security scheme to set default level for.',
      writeOnly: true,
    }),
  },
  { description: 'Details of scheme and new default level.', writeOnly: true },
)

export const DefaultShareScopeSchema = t.Object(
  {
    scope: t.UnionEnum(['GLOBAL', 'AUTHENTICATED', 'PRIVATE'], {
      description:
        'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of the scope of the default sharing for new filters and dashboards.',
  },
)

export const DefaultWorkflowSchema = t.Object(
  {
    updateDraftIfNeeded: t.Optional(
      t.Boolean({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
      }),
    ),
    workflow: t.String({ description: 'The name of the workflow to set as the default workflow.' }),
  },
  { additionalProperties: false, description: 'Details about the default workflow.' },
)

export const DefaultWorkflowEditorResponseSchema = t.Object(
  { value: t.Optional(t.UnionEnum(['NEW', 'LEGACY'], { default: undefined })) },
  { additionalProperties: false },
)

export const DeleteAndReplaceVersionBeanSchema = t.Object(
  {
    customFieldReplacementList: t.Optional(
      t.Array(CustomFieldReplacementSchema, {
        description:
          'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
      }),
    ),
    moveAffectedIssuesTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
      }),
    ),
    moveFixIssuesTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteFieldAssociationSchemeResponseSchema = t.Object(
  { deleted: t.Optional(t.Boolean()), id: t.Optional(t.String()) },
  {
    additionalProperties: false,
    description: 'Response object after successfully deleting a field association scheme.',
  },
)

export const DetailedErrorCollectionSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Map of objects representing additional details for an error',
      }),
    ),
    errorMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DocumentVersionSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The version UUID.' })),
    versionNumber: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The version number.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The current version details of this workflow scheme.',
  },
)

export const DuplicatePlanRequestSchema = t.Object(
  { name: t.String({ description: 'The plan name.' }) },
  { additionalProperties: false },
)

export const EditTemplateRequestSchema = t.Object(
  {
    templateDescription: t.Optional(
      t.String({ maxLength: 150, description: 'The description of the template' }),
    ),
    templateGenerationOptions: t.Optional(CustomTemplateOptionsSchema),
    templateKey: t.Optional(t.String({ description: 'The unique identifier of the template' })),
    templateName: t.Optional(t.String({ maxLength: 50, description: 'The name of the template' })),
  },
  { additionalProperties: false, description: 'Request to edit a custom template' },
)

export const EntityPropertyDetailsSchema = t.Object({
  entityId: t.Number({ example: 123, description: 'The entity property ID.' }),
  key: t.String({ example: 'mykey', description: 'The entity property key.' }),
  value: t.String({ example: 'newValue', description: 'The new value of the entity property.' }),
})

export const ErrorSchema = t.Object(
  {
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    issueIdsOrKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    message: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ErrorCollectionsSchema = t.Object({}, { additionalProperties: false })

export const ErrorResponseSchema = t.Object(
  {
    errorMessages: t.Optional(t.Array(t.String())),
    errors: t.Optional(t.Record(t.String(), t.String())),
  },
  { additionalProperties: false },
)

export const ErrorsSchema = t.Object(
  {
    issueIsSubtask: t.Optional(ErrorSchema),
    issuesInArchivedProjects: t.Optional(ErrorSchema),
    issuesInUnlicensedProjects: t.Optional(ErrorSchema),
    issuesNotFound: t.Optional(ErrorSchema),
    userDoesNotHavePermission: t.Optional(ErrorSchema),
  },
  { additionalProperties: false },
)

export const FieldDetailsSchema = t.Object(
  {
    clauseNames: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
      }),
    ),
    custom: t.Optional(t.Boolean({ description: 'Whether the field is a custom field.' })),
    id: t.Optional(t.String({ description: 'The ID of the field.' })),
    key: t.Optional(t.String({ description: 'The key of the field.' })),
    name: t.Optional(t.String({ description: 'The name of the field.' })),
    navigable: t.Optional(
      t.Boolean({
        description: 'Whether the field can be used as a column on the issue navigator.',
      }),
    ),
    orderable: t.Optional(
      t.Boolean({ description: 'Whether the content of the field can be used to order lists.' }),
    ),
    schema: t.Optional(JsonTypeBeanSchema),
    scope: t.Optional(ScopeSchema),
    searchable: t.Optional(
      t.Boolean({ description: 'Whether the content of the field can be searched.' }),
    ),
  },
  { additionalProperties: false, description: 'Details about a field.' },
)

export const EventNotificationSchema = t.Object(
  {
    emailAddress: t.Optional(t.String({ description: 'The email address.' })),
    expand: t.Optional(
      t.String({
        description:
          'Expand options that include additional event notification details in the response.',
      }),
    ),
    field: t.Optional(FieldDetailsSchema),
    group: t.Optional(GroupNameSchema),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the notification.',
      }),
    ),
    notificationType: t.Optional(
      t.UnionEnum(
        [
          'CurrentAssignee',
          'Reporter',
          'CurrentUser',
          'ProjectLead',
          'ComponentLead',
          'User',
          'Group',
          'ProjectRole',
          'EmailAddress',
          'AllWatchers',
          'UserCustomField',
          'GroupCustomField',
        ],
        { description: 'Identifies the recipients of the notification.', default: undefined },
      ),
    ),
    parameter: t.Optional(
      t.String({
        description:
          "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
      }),
    ),
    projectRole: t.Optional(ProjectRoleSchema),
    recipient: t.Optional(
      t.String({
        description:
          "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
      }),
    ),
    user: t.Optional(UserDetailsSchema),
  },
  {
    additionalProperties: false,
    description: 'Details about a notification associated with an event.',
  },
)

export const ExpandPrioritySchemeBeanSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the priority scheme.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the priority scheme.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the priority scheme.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A priority scheme with less fields to be used in for an API expand response.',
  },
)

export const ExpandPrioritySchemePageSchema = t.Object({
  maxResults: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ExportArchivedIssuesTaskProgressResponseSchema = t.Object(
  {
    fileUrl: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    progress: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
    submittedTime: t.Optional(t.Date()),
    taskId: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'The response for status request for a running/completed export task.',
  },
)

export const FailedWebhookSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The webhook body.' })),
    failureTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
    }),
    id: t.String({
      description:
        'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
    }),
    url: t.String({ description: 'The original webhook destination.' }),
  },
  { additionalProperties: false, description: 'Details about a failed webhook.' },
)

export const FailedWebhooksSchema = t.Object(
  {
    maxResults: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
    }),
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
      }),
    ),
    values: t.Array(FailedWebhookSchema, { description: 'The list of webhooks.' }),
  },
  { additionalProperties: false, description: 'A page of failed webhooks.' },
)

export const FieldLastUsedSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TRACKED', 'NOT_TRACKED', 'NO_INFORMATION'], {
        description:
          'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Date({ description: 'The date when the value of the field last changed.' }),
    ),
  },
  { additionalProperties: false, description: 'Information about the most recent use of a field.' },
)

export const FieldSchema = t.Object(
  {
    contextsCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of contexts where the field is used.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the field.' })),
    id: t.String({ description: 'The ID of the field.' }),
    isLocked: t.Optional(t.Boolean({ description: 'Whether the field is locked.' })),
    isUnscreenable: t.Optional(
      t.Boolean({ description: 'Whether the field is shown on screen or not.' }),
    ),
    key: t.Optional(t.String({ description: 'The key of the field.' })),
    lastUsed: t.Optional(FieldLastUsedSchema),
    name: t.String({ description: 'The name of the field.' }),
    projectsCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of projects where the field is used.',
      }),
    ),
    schema: JsonTypeBeanSchema,
    screensCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of screens where the field is used.',
      }),
    ),
    searcherKey: t.Optional(
      t.String({ description: 'The searcher key of the field. Returned for custom fields.' }),
    ),
    stableId: t.Optional(t.String({ description: 'The stable ID of the field.' })),
    translatedDescription: t.Optional(
      t.String({
        description:
          'The translated (i18n) description of the field for the current locale. Returned for custom fields.',
      }),
    ),
    translatedName: t.Optional(
      t.String({
        description:
          'The translated (i18n) name of the field for the current locale. Returned for custom fields.',
      }),
    ),
    typeDisplayName: t.Optional(t.String({ description: 'The display name of the field type' })),
  },
  { additionalProperties: false, description: 'Details of a field.' },
)

export const FieldAssociationParametersSchema = t.Object(
  {
    description: t.Optional(t.String()),
    isRequired: t.Boolean(),
    rendererType: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const SearchResultFieldParametersSchema = t.Object(
  {
    description: t.Optional(t.String()),
    isRequired: t.Optional(t.Boolean()),
    rendererType: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const SearchResultWorkTypeParametersSchema = t.Object(
  {
    description: t.Optional(t.String()),
    isRequired: t.Optional(t.Boolean()),
    rendererType: t.Optional(t.String()),
    workTypeId: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const FieldAssociationSchemeFieldSearchResultSchema = t.Object(
  {
    allowedOperations: t.Optional(t.Array(t.String())),
    fieldId: t.Optional(t.String()),
    parameters: t.Optional(SearchResultFieldParametersSchema),
    restrictedToWorkTypes: t.Optional(t.Array(t.String())),
    workTypeParameters: t.Optional(t.Array(SearchResultWorkTypeParametersSchema)),
  },
  { additionalProperties: false, description: 'Field association scheme field search results.' },
)

export const FieldAssociationSchemeLinksSchema = t.Object(
  { associations: t.Optional(t.String()), projects: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const FieldAssociationSchemeLinksBeanSchema = t.Object(
  { associations: t.Optional(t.String()), projects: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const FieldAssociationSchemeMatchedFiltersSchema = t.Object(
  {
    projectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    query: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'Matched filters for field association scheme search.',
  },
)

export const FieldAssociationSchemeProjectSearchResultSchema = t.Object(
  {
    avatarUrls: t.Optional(t.Record(t.String(), t.String())),
    deleted: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'Project search results for field association scheme.',
  },
)

export const FieldIdentifierObjectSchema = t.Object(
  { identifier: t.Optional(t.Object({})), type: t.String() },
  {
    additionalProperties: false,
    description: 'Identifier for a field for example FIELD\\_ID.',
    writeOnly: true,
  },
)

export const FieldAssociationsRequestSchema = t.Object(
  {
    associationContexts: t.Array(AssociationContextObjectSchema, {
      description: 'Contexts to associate/unassociate the fields with.',
      writeOnly: true,
    }),
    fields: t.Array(FieldIdentifierObjectSchema, {
      description: 'Fields to associate/unassociate with projects.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'Details of field associations with projects.' },
)

export const FieldConfigurationSchema = t.Object(
  {
    description: t.String({ description: 'The description of the field configuration.' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the field configuration.',
    }),
    isDefault: t.Optional(
      t.Boolean({ description: 'Whether the field configuration is the default.' }),
    ),
    name: t.String({ description: 'The name of the field configuration.' }),
  },
  { additionalProperties: false, description: 'Details of a field configuration.' },
)

export const FieldConfigurationDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the field configuration.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 255,
      description: 'The name of the field configuration. Must be unique.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'Details of a field configuration.' },
)

export const FieldConfigurationIssueTypeItemSchema = t.Object(
  {
    fieldConfigurationId: t.String({ description: 'The ID of the field configuration.' }),
    fieldConfigurationSchemeId: t.String({
      description: 'The ID of the field configuration scheme.',
    }),
    issueTypeId: t.String({
      description:
        'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
    }),
  },
  { additionalProperties: false, description: 'The field configuration for an issue type.' },
)

export const FieldConfigurationItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the field within the field configuration.' }),
    ),
    id: t.String({ description: 'The ID of the field within the field configuration.' }),
    isHidden: t.Optional(
      t.Boolean({ description: 'Whether the field is hidden in the field configuration.' }),
    ),
    isRequired: t.Optional(
      t.Boolean({ description: 'Whether the field is required in the field configuration.' }),
    ),
    renderer: t.Optional(
      t.String({ description: 'The renderer type for the field within the field configuration.' }),
    ),
  },
  { additionalProperties: false, description: 'A field within a field configuration.' },
)

export const FieldConfigurationItemsDetailsSchema = t.Object(
  {
    fieldConfigurationItems: t.Array(FieldConfigurationItemSchema, {
      description: 'Details of fields in a field configuration.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'Details of field configuration items.' },
)

export const FieldConfigurationSchemeSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the field configuration scheme.' }),
    ),
    id: t.String({ description: 'The ID of the field configuration scheme.' }),
    name: t.String({ description: 'The name of the field configuration scheme.' }),
  },
  { additionalProperties: false, description: 'Details of a field configuration scheme.' },
)

export const FieldConfigurationSchemeProjectAssociationSchema = t.Object(
  {
    fieldConfigurationSchemeId: t.Optional(
      t.String({
        description:
          'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
        writeOnly: true,
      }),
    ),
    projectId: t.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    additionalProperties: false,
    description: 'Associated field configuration scheme and project.',
  },
)

export const FieldConfigurationSchemeProjectsSchema = t.Object(
  {
    fieldConfigurationScheme: t.Optional(FieldConfigurationSchemeSchema),
    projectIds: t.Array(
      t.String({ description: 'The IDs of projects using the field configuration scheme.' }),
      { description: 'The IDs of projects using the field configuration scheme.' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Project list with assigned field configuration schema.',
  },
)

export const FieldCreateMetadataSchema = t.Object(
  {
    allowedValues: t.ReadonlyOptional(
      t.Array(t.Unknown(), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: t.ReadonlyOptional(
      t.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: t.ReadonlyOptional(t.Unknown()),
    fieldId: t.Readonly(t.String({ description: 'The field id.', readOnly: true })),
    hasDefaultValue: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: t.Readonly(t.String({ description: 'The key of the field.', readOnly: true })),
    name: t.Readonly(t.String({ description: 'The name of the field.', readOnly: true })),
    operations: t.Readonly(
      t.Array(t.String({ readOnly: true }), {
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    ),
    required: t.Readonly(
      t.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    ),
    schema: t.Readonly(JsonTypeBeanSchema),
  },
  {
    additionalProperties: false,
    description: 'The metadata describing an issue field for createmeta.',
  },
)

export const FieldIdIdentifierSchema = t.Intersect([
  FieldIdentifierObjectSchema,
  t.Object({ identifier: t.Optional(t.String()) }),
])

export const FieldProjectAssociationSchema = t.Object(
  { projectId: t.Optional(t.String()) },
  { additionalProperties: false, description: 'List of project associations.' },
)

export const FieldReferenceDataSchema = t.Object(
  {
    auto: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether the field provide auto-complete suggestions.',
        default: undefined,
      }),
    ),
    cfid: t.Optional(
      t.String({ description: 'If the item is a custom field, the ID of the custom field.' }),
    ),
    deprecated: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether this field has been deprecated.',
        default: undefined,
      }),
    ),
    deprecatedSearcherKey: t.Optional(
      t.String({
        description: 'The searcher key of the field, only passed when the field is deprecated.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
      }),
    ),
    operators: t.Optional(
      t.Array(t.String(), { description: 'The valid search operators for the field.' }),
    ),
    orderable: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: "Whether the field can be used in a query's `ORDER BY` clause.",
        default: undefined,
      }),
    ),
    searchable: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether the content of this field can be searched.',
        default: undefined,
      }),
    ),
    types: t.Optional(
      t.Array(t.String(), { description: 'The data types of items in the field.' }),
    ),
    value: t.Optional(t.String({ description: 'The field identifier.' })),
  },
  {
    additionalProperties: false,
    description: 'Details of a field that can be used in advanced searches.',
  },
)

export const FieldSchemeToFieldsPartialFailureSchema = t.Object(
  {
    error: t.Optional(t.String()),
    fieldId: t.String(),
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    success: t.Boolean(),
    workTypeIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'Partial failure result when updating field scheme to fields associations.',
  },
)

export const FieldSchemeToFieldsResponseSchema = t.Object(
  { results: t.Array(FieldSchemeToFieldsPartialFailureSchema, { uniqueItems: true }) },
  { additionalProperties: false, description: 'Response for updating field associations.' },
)

export const FieldSchemeToProjectsPartialFailureSchema = t.Object(
  {
    error: t.Optional(t.String()),
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    success: t.Boolean(),
  },
  {
    additionalProperties: false,
    description: 'Partial failure result when updating field scheme to projects associations.',
  },
)

export const FieldSchemeToProjectsRequestSchema = t.Object(
  {
    projectIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'List of project IDs to associate with field schemes',
      }),
      { description: 'List of project IDs to associate with field schemes' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Request for associating field schemes to projects.',
    writeOnly: true,
  },
)

export const FieldSchemeToProjectsResponseSchema = t.Object(
  { results: t.Array(FieldSchemeToProjectsPartialFailureSchema, { uniqueItems: true }) },
  {
    additionalProperties: false,
    description: 'Response for updating field scheme to projects associations.',
  },
)

export const FieldUpdateOperationSchema = t.Object(
  {
    add: t.Optional(t.Unknown()),
    copy: t.Optional(t.Unknown()),
    edit: t.Optional(t.Unknown()),
    remove: t.Optional(t.Unknown()),
    set: t.Optional(t.Unknown()),
  },
  { additionalProperties: false, description: 'Details of an operation to perform on a field.' },
)

export const PrioritySchema = t.Object(
  {
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The avatarId of the avatar for the issue priority. This parameter is nullable and when set, this avatar references the universal avatar APIs.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the issue priority.' })),
    iconUrl: t.Optional(t.String({ description: 'The URL of the icon for the issue priority.' })),
    id: t.Optional(t.String({ description: 'The ID of the issue priority.' })),
    isDefault: t.Optional(t.Boolean({ description: 'Whether this priority is the default.' })),
    name: t.Optional(t.String({ description: 'The name of the issue priority.' })),
    schemes: t.Optional(ExpandPrioritySchemePageSchema),
    self: t.Optional(t.String({ description: 'The URL of the issue priority.' })),
    statusColor: t.Optional(
      t.String({ description: 'The color used to indicate the issue priority.' }),
    ),
  },
  { description: 'An issue priority.' },
)

export const TimeTrackingDetailsSchema = t.Object(
  {
    originalEstimate: t.ReadonlyOptional(
      t.String({
        description: 'The original estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    originalEstimateSeconds: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The original estimate of time needed for this issue in seconds.',
        readOnly: true,
      }),
    ),
    remainingEstimate: t.ReadonlyOptional(
      t.String({
        description: 'The remaining estimate of time needed for this issue in readable format.',
        readOnly: true,
      }),
    ),
    remainingEstimateSeconds: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The remaining estimate of time needed for this issue in seconds.',
        readOnly: true,
      }),
    ),
    timeSpent: t.ReadonlyOptional(
      t.String({ description: 'Time worked on this issue in readable format.', readOnly: true }),
    ),
    timeSpentSeconds: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Time worked on this issue in seconds.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Time tracking details.' },
)

export const FieldsSchema = t.Object(
  {
    assignee: t.ReadonlyOptional(UserDetailsSchema),
    issueType: t.ReadonlyOptional(IssueTypeDetailsSchema),
    issuetype: t.Optional(IssueTypeDetailsSchema),
    priority: t.ReadonlyOptional(PrioritySchema),
    status: t.ReadonlyOptional(StatusDetailsSchema),
    summary: t.ReadonlyOptional(
      t.String({ description: 'The summary description of the linked issue.', readOnly: true }),
    ),
    timetracking: t.ReadonlyOptional(TimeTrackingDetailsSchema),
  },
  { additionalProperties: false, description: 'Key fields from the linked issue.' },
)

export const FieldsSchemeItemParameterSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The custom description for the field, null to preserve current description',
      }),
    ),
    isRequired: t.Optional(
      t.Boolean({
        description: 'Whether the field is required, null to preserve current requirement setting',
      }),
    ),
    rendererType: t.Optional(
      t.UnionEnum(['jira-text-renderer', 'atlassian-wiki-renderer'], {
        description: 'The renderer type for the field, null to preserve current renderer type',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The default parameters to apply to the field across all work types in the specified schemes, may be null if only work type-specific updates are needed',
  },
)

export const FieldsSchemeItemWorkTypeParameterSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The custom description for the field for this work type, null to use default or preserve current',
      }),
    ),
    isRequired: t.Optional(
      t.Boolean({
        description:
          'Whether the field is required for this work type, null to use default or preserve current',
      }),
    ),
    rendererType: t.Optional(
      t.UnionEnum(['jira-text-renderer', 'atlassian-wiki-renderer'], {
        description:
          'The renderer type for the field for this work type, null to use default or preserve current',
        default: undefined,
      }),
    ),
    workTypeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the work type (issue type) for which these parameters apply',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
  },
)

export const UserListSchema = t.Object(
  {
    'end-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: t.ReadonlyOptional(
      t.Array(UserSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  },
)

export const FilterSubscriptionSchema = t.Object(
  {
    group: t.ReadonlyOptional(GroupNameSchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the filter subscription.',
        readOnly: true,
      }),
    ),
    user: t.ReadonlyOptional(UserSchema),
  },
  {
    additionalProperties: false,
    description: 'Details of a user or group subscribing to a filter.',
  },
)

export const FilterSubscriptionsListSchema = t.Object(
  {
    'end-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: t.ReadonlyOptional(
      t.Array(FilterSubscriptionSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A paginated list of subscriptions to a filter.' },
)

export const FilterSchema = t.Object(
  {
    approximateLastUsed: t.ReadonlyOptional(
      t.Date({
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the filter.' })),
    editPermissions: t.Optional(
      t.Array(SharePermissionSchema, {
        description: 'The groups and projects that can edit the filter.',
      }),
    ),
    favourite: t.Optional(
      t.Boolean({ description: 'Whether the filter is selected as a favorite.' }),
    ),
    favouritedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier for the filter.', readOnly: true }),
    ),
    jql: t.Optional(
      t.String({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
      }),
    ),
    name: t.String({ description: 'The name of the filter. Must be unique.' }),
    owner: t.ReadonlyOptional(UserSchema),
    searchUrl: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the filter.', readOnly: true }),
    ),
    sharePermissions: t.Optional(
      t.Array(SharePermissionSchema, {
        description: 'The groups and projects that the filter is shared with.',
      }),
    ),
    sharedUsers: t.ReadonlyOptional(UserListSchema),
    subscriptions: t.ReadonlyOptional(FilterSubscriptionsListSchema),
    viewUrl: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a filter.' },
)

export const FilterDetailsSchema = t.Object(
  {
    approximateLastUsed: t.ReadonlyOptional(
      t.Date({
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the filter.' })),
    editPermissions: t.Optional(
      t.Array(SharePermissionSchema, {
        description:
          'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional filter details in the response.',
        readOnly: true,
      }),
    ),
    favourite: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the filter is selected as a favorite by any users, not including the filter owner.',
        readOnly: true,
      }),
    ),
    favouritedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier for the filter.', readOnly: true }),
    ),
    jql: t.ReadonlyOptional(
      t.String({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        readOnly: true,
      }),
    ),
    name: t.String({ description: 'The name of the filter.' }),
    owner: t.ReadonlyOptional(UserSchema),
    searchUrl: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the filter.', readOnly: true }),
    ),
    sharePermissions: t.Optional(
      t.Array(SharePermissionSchema, {
        description:
          'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
      }),
    ),
    subscriptions: t.ReadonlyOptional(
      t.Array(FilterSubscriptionSchema, {
        description: 'The users that are subscribed to the filter.',
        readOnly: true,
      }),
    ),
    viewUrl: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a filter.' },
)

export const ForgePanelProjectPinAsyncResponseSchema = t.Object(
  { taskId: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const ProjectPinActionSchema = t.Object(
  {
    action: t.UnionEnum(['PIN', 'UNPIN'], {
      description: 'The action to perform: PIN or UNPIN.',
      default: undefined,
    }),
    projectIdOrKey: t.String({ description: 'The project ID or key.' }),
  },
  {
    additionalProperties: false,
    description: 'The list of projects to pin or unpin the issue panel to or from.',
  },
)

export const ForgePanelProjectPinRequestSchema = t.Object(
  {
    moduleId: t.String({
      description:
        'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
    }),
    projectList: t.Array(ProjectPinActionSchema, {
      minItems: 0,
      maxItems: 1000,
      description: 'The list of projects to pin or unpin the issue panel to or from.',
    }),
  },
  { additionalProperties: false },
)

export const ForgePanelProjectPinStatusSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        description:
          'The reason the pin status could not be read for the project. Null if the pin status was read successfully.',
      }),
    ),
    pinned: t.Optional(
      t.Boolean({ description: 'Whether the issue panel is currently pinned to the project.' }),
    ),
    pinnedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The time the issue panel was pinned to the project, in epoch milliseconds.',
      }),
    ),
    projectIdOrKey: t.Optional(
      t.String({ description: 'The project ID or key supplied in the request.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The pin status of an issue panel (added by a Forge app) for a single project.',
  },
)

export const ForgePanelProjectPinStatusRequestSchema = t.Object(
  {
    moduleId: t.String({
      description:
        'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
    }),
    projectList: t.Array(
      t.String({
        description: 'The IDs or keys of the projects to check the issue panel pin status for.',
      }),
      {
        minItems: 0,
        maxItems: 1000,
        description: 'The IDs or keys of the projects to check the issue panel pin status for.',
      },
    ),
  },
  { additionalProperties: false },
)

export const ForgePanelProjectPinStatusResponseSchema = t.Object(
  {
    moduleId: t.Optional(
      t.String({ description: 'The moduleId of the Forge panel that was requested.' }),
    ),
    statuses: t.Optional(
      t.Array(ForgePanelProjectPinStatusSchema, {
        description: 'The pin status of the issue panel, with one entry per requested project.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GroupLabelSchema = t.Object(
  {
    text: t.Optional(t.String({ description: 'The group label name.' })),
    title: t.Optional(t.String({ description: 'The title of the group label.' })),
    type: t.Optional(
      t.UnionEnum(['ADMIN', 'SINGLE', 'MULTIPLE'], {
        description: 'The type of the group label.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'A group label.' },
)

export const FoundGroupSchema = t.Object(
  {
    avatarUrl: t.Optional(t.String({ description: 'Avatar url for the group/team if present.' })),
    groupId: t.Optional(
      t.String({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      }),
    ),
    html: t.Optional(
      t.String({
        description:
          'The group name with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    labels: t.Optional(t.Array(GroupLabelSchema)),
    managedBy: t.Optional(
      t.UnionEnum(['EXTERNAL', 'ADMINS', 'TEAM_MEMBERS', 'OPEN'], {
        description:
          'Describes who/how the team is managed. The possible values are  \n\\* external - when team is synced from an external directory like SCIM or HRIS, and team members cannot be modified.  \n\\* admins - when a team is managed by an admin (team members can only be modified by admins).  \n\\* team-members - managed by existing team members, new members need to be invited to join.  \n\\* open - anyone can join or modify this team.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
      }),
    ),
    usageType: t.Optional(
      t.UnionEnum(['USERBASE_GROUP', 'TEAM_COLLABORATION', 'ADMIN_OVERSIGHT'], {
        description:
          'Describes the type of group. The possible values are  \n\\* team-collaboration - A platform team managed in people directory.  \n\\* userbase-group - a group of users created in adminhub.  \n\\* admin-oversight - currently unused.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'A group found in a search.' },
)

export const FoundGroupsSchema = t.Object(
  {
    groups: t.Optional(t.Array(FoundGroupSchema)),
    header: t.Optional(
      t.String({
        description:
          'Header text indicating the number of groups in the response and the total number of groups found in the search.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of groups found in the search.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
  },
)

export const UserPickerUserSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['atlassian', 'app', 'customer', 'unknown'], {
        description:
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        default: undefined,
      }),
    ),
    avatarUrl: t.Optional(t.String({ format: 'uri', description: 'The avatar URL of the user.' })),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
      }),
    ),
    html: t.Optional(
      t.String({
        description:
          'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  },
  { additionalProperties: false, description: 'A user found in a search.' },
)

export const FoundUsersSchema = t.Object(
  {
    header: t.Optional(
      t.String({
        description:
          'Header text indicating the number of users in the response and the total number of users found in the search.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of users found in the search.',
      }),
    ),
    users: t.Optional(t.Array(UserPickerUserSchema)),
  },
  {
    additionalProperties: false,
    description:
      'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
  },
)

export const FoundUsersAndGroupsSchema = t.Object(
  { groups: t.Optional(FoundGroupsSchema), users: t.Optional(FoundUsersSchema) },
  { additionalProperties: false, description: 'List of users and groups found in a search.' },
)

export const FunctionReferenceDataSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the function.' })),
    isList: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether the function can take a list of arguments.',
        default: undefined,
      }),
    ),
    supportsListAndSingleValueOperators: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether the function supports both single and list value operators.',
        default: undefined,
      }),
    ),
    types: t.Optional(
      t.Array(t.String(), { description: 'The data types returned by the function.' }),
    ),
    value: t.Optional(t.String({ description: 'The function identifier.' })),
  },
  {
    additionalProperties: false,
    description: 'Details of functions that can be used in advanced searches.',
  },
)

export const GetAtlassianTeamResponseSchema = t.Object(
  {
    capacity: t.Optional(
      t.Number({ format: 'double', description: 'The capacity for the Atlassian team.' }),
    ),
    id: t.String({ description: 'The Atlassian team ID.' }),
    issueSourceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue source for the Atlassian team.',
      }),
    ),
    planningStyle: t.UnionEnum(['Scrum', 'Kanban'], {
      description: 'The planning style for the Atlassian team. This is "Scrum" or "Kanban".',
      default: undefined,
    }),
    sprintLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sprint length for the Atlassian team.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetCrossProjectReleaseResponseSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The cross-project release name.' })),
    releaseIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the releases included in the cross-project release.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetCustomFieldResponseSchema = t.Object(
  {
    customFieldId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The custom field ID.',
    }),
    filter: t.Optional(
      t.Boolean({
        description: 'Allows filtering issues based on their values for the custom field.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetDateFieldResponseSchema = t.Object(
  {
    dateCustomFieldId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A date custom field ID. This is returned if the type is "DateCustomField".',
      }),
    ),
    type: t.UnionEnum(['DueDate', 'TargetStartDate', 'TargetEndDate', 'DateCustomField'], {
      description:
        'The date field type. This is "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const GetExclusionRulesResponseSchema = t.Object(
  {
    issueIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the issues excluded from the plan.',
      }),
    ),
    issueTypeIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the issue types excluded from the plan.',
      }),
    ),
    numberOfDaysToShowCompletedIssues: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Issues completed this number of days ago are excluded from the plan.',
    }),
    releaseIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the releases excluded from the plan.',
      }),
    ),
    workStatusCategoryIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the work status categories excluded from the plan.',
      }),
    ),
    workStatusIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'The IDs of the work statuses excluded from the plan.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WorkTypeParametersSchema = t.Object(
  {
    description: t.Optional(t.String()),
    isRequired: t.Boolean(),
    rendererType: t.Optional(t.String()),
    workTypeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false },
)

export const GetFieldAssociationParametersResponseSchema = t.Object(
  {
    fieldId: t.String(),
    parameters: t.Optional(FieldAssociationParametersSchema),
    workTypeParameters: t.Optional(t.Array(WorkTypeParametersSchema)),
  },
  {
    additionalProperties: false,
    description: 'Response object for getting field association parameters.',
  },
)

export const GetFieldAssociationSchemeByIdResponseSchema = t.Object(
  {
    description: t.Optional(t.String()),
    fieldsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    id: t.Optional(t.String()),
    isDefault: t.Optional(t.Boolean()),
    links: t.Optional(FieldAssociationSchemeLinksSchema),
    name: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'Response object for getting a field association scheme by ID.',
  },
)

export const GetFieldAssociationSchemeResponseSchema = t.Object(
  {
    description: t.Optional(t.String()),
    fieldsCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isDefault: t.Optional(t.Boolean()),
    links: t.Optional(FieldAssociationSchemeLinksBeanSchema),
    matchedFilters: t.Optional(FieldAssociationSchemeMatchedFiltersSchema),
    name: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'Response object for getting a field association scheme.',
  },
)

export const GetIssueSourceResponseSchema = t.Object(
  {
    type: t.UnionEnum(['Board', 'Project', 'Filter', 'Custom'], {
      description: 'The issue source type. This is "Board", "Project" or "Filter".',
      default: undefined,
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The issue source value. This is a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
    }),
  },
  { additionalProperties: false },
)

export const GetPermissionHolderResponseSchema = t.Object(
  {
    type: t.UnionEnum(['Group', 'AccountId'], {
      description: 'The permission holder type. This is "Group" or "AccountId".',
      default: undefined,
    }),
    value: t.String({
      description:
        'The permission holder value. This is a group name if the type is "Group" or an account ID if the type is "AccountId".',
    }),
  },
  { additionalProperties: false },
)

export const GetPermissionResponseSchema = t.Object(
  {
    holder: GetPermissionHolderResponseSchema,
    type: t.UnionEnum(['View', 'Edit'], {
      description: 'The permission type. This is "View" or "Edit".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const GetPlanOnlyTeamResponseSchema = t.Object(
  {
    capacity: t.Optional(
      t.Number({ format: 'double', description: 'The capacity for the plan-only team.' }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The plan-only team ID.',
    }),
    issueSourceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue source for the plan-only team.',
      }),
    ),
    memberAccountIds: t.Optional(
      t.Array(t.String(), { description: 'The account IDs of the plan-only team members.' }),
    ),
    name: t.String({ description: 'The plan-only team name.' }),
    planningStyle: t.UnionEnum(['Scrum', 'Kanban'], {
      description: 'The planning style for the plan-only team. This is "Scrum" or "Kanban".',
      default: undefined,
    }),
    sprintLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sprint length for the plan-only team.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetSchedulingResponseSchema = t.Object(
  {
    dependencies: t.UnionEnum(['Sequential', 'Concurrent'], {
      description: 'The dependencies for the plan. This is "Sequential" or "Concurrent".',
      default: undefined,
    }),
    endDate: GetDateFieldResponseSchema,
    estimation: t.UnionEnum(['StoryPoints', 'Days', 'Hours'], {
      description: 'The estimation unit for the plan. This is "StoryPoints", "Days" or "Hours".',
      default: undefined,
    }),
    inferredDates: t.UnionEnum(['None', 'SprintDates', 'ReleaseDates', 'AnySprintDates'], {
      description:
        'The inferred dates for the plan. This is "None", "SprintDates" or "ReleaseDates".',
      default: undefined,
    }),
    startDate: GetDateFieldResponseSchema,
  },
  { additionalProperties: false },
)

export const GetPlanResponseSchema = t.Object(
  {
    crossProjectReleases: t.Optional(
      t.Array(GetCrossProjectReleaseResponseSchema, {
        description: 'The cross-project releases included in the plan.',
      }),
    ),
    customFields: t.Optional(
      t.Array(GetCustomFieldResponseSchema, { description: 'The custom fields for the plan.' }),
    ),
    exclusionRules: t.Optional(GetExclusionRulesResponseSchema),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The plan ID.' }),
    issueSources: t.Optional(
      t.Array(GetIssueSourceResponseSchema, {
        description: 'The issue sources included in the plan.',
      }),
    ),
    lastSaved: t.Optional(
      t.String({ description: 'The date when the plan was last saved in UTC.' }),
    ),
    leadAccountId: t.Optional(t.String({ description: 'The account ID of the plan lead.' })),
    name: t.Optional(t.String({ description: 'The plan name.' })),
    permissions: t.Optional(
      t.Array(GetPermissionResponseSchema, { description: 'The permissions for the plan.' }),
    ),
    scheduling: GetSchedulingResponseSchema,
    status: t.UnionEnum(['Active', 'Trashed', 'Archived'], {
      description: 'The plan status. This is "Active", "Trashed" or "Archived".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const GetPlanResponseForPageSchema = t.Object(
  {
    id: t.String({ description: 'The plan ID.' }),
    issueSources: t.Optional(
      t.Array(GetIssueSourceResponseSchema, {
        uniqueItems: true,
        description: 'The issue sources included in the plan.',
      }),
    ),
    name: t.String({ description: 'The plan name.' }),
    scenarioId: t.String({ description: 'Default scenario ID.' }),
    status: t.UnionEnum(['Active', 'Trashed', 'Archived'], {
      description: 'The plan status. This is "Active", "Trashed" or "Archived".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const GetProjectsWithFieldSchemesResponseSchema = t.Object(
  {
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    schemeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    additionalProperties: false,
    description: 'Response item returned from get projects with field schemes.',
  },
)

export const GetTeamResponseForPageSchema = t.Object(
  {
    id: t.String({ description: 'The team ID.' }),
    name: t.Optional(
      t.String({ description: 'The team name. This is returned if the type is "PlanOnly".' }),
    ),
    type: t.UnionEnum(['PlanOnly', 'Atlassian'], {
      description: 'The team type. This is "PlanOnly" or "Atlassian".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const GlobalScopeBeanSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.UnionEnum(['notSelectable', 'defaultValue'], { default: undefined }), {
        uniqueItems: true,
        description:
          "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedListUserDetailsApplicationUserSchema = t.Object(
  {
    'end-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the last item returned on the page.',
        readOnly: true,
      }),
    ),
    items: t.ReadonlyOptional(
      t.Array(UserDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
    'max-results': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items on the page.',
        readOnly: true,
      }),
    ),
    'start-index': t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
  },
)

export const GroupSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional group details in the response.',
        readOnly: true,
      }),
    ),
    groupId: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'The name of group.' })),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL for these group details.', readOnly: true }),
    ),
    users: t.ReadonlyOptional(PagedListUserDetailsApplicationUserSchema),
  },
  { additionalProperties: false },
)

export const GroupDetailsSchema = t.Object(
  {
    groupId: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ description: 'The name of the group.' })),
  },
  { additionalProperties: false, description: 'Details about a group.' },
)

export const HealthCheckResultSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the Jira health check item.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the Jira health check item.' })),
    passed: t.Optional(
      t.Boolean({ description: 'Whether the Jira health check item passed or failed.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Jira instance health check results. Deprecated and no longer returned.',
  },
)

export const IconSchema = t.Object(
  {
    link: t.Optional(
      t.String({
        description:
          'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
      }),
    ),
    url16x16: t.Optional(
      t.String({ description: 'The URL of an icon that displays at 16x16 pixel in Jira.' }),
    ),
  },
  {
    description:
      'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
  },
)

export const IconBeanSchema = t.Object(
  {
    link: t.Optional(
      t.String({ description: 'The URL of the tooltip, used only for a status icon.' }),
    ),
    title: t.Optional(
      t.String({ description: 'The title of the icon, for use as a tooltip on the icon.' }),
    ),
    url16x16: t.Optional(t.String({ description: 'The URL of a 16x16 pixel icon.' })),
  },
  { additionalProperties: false, description: 'An icon.' },
)

export const IdBeanSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
    }),
  },
  { additionalProperties: false },
)

export const IdOrKeyBeanSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the referenced item.',
      }),
    ),
    key: t.Optional(t.String({ description: 'The key of the referenced item.' })),
  },
  { additionalProperties: false },
)

export const InputStreamSourceSchema = t.Object(
  { inputStream: t.Optional(t.Object({})) },
  { additionalProperties: false },
)

export const IssueArchivalSyncRequestSchema = t.Object(
  { issueIdsOrKeys: t.Optional(t.Array(t.String())) },
  {
    additionalProperties: false,
    description: 'List of Issue Ids Or Keys that are to be archived or unarchived',
  },
)

export const IssueArchivalSyncResponseSchema = t.Object(
  {
    errors: t.Optional(ErrorsSchema),
    numberOfIssuesUpdated: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    additionalProperties: false,
    description:
      'Number of archived/unarchived issues and list of errors that occurred during the action, if any.',
  },
)

export const IssueBulkDeletePayloadSchema = t.Object(
  {
    selectedIssueIdsOrKeys: t.Array(t.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk deleted. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
    sendBulkNotification: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being deleted.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Issue Bulk Delete Payload' },
)

export const JiraSelectedOptionFieldSchema = t.Object(
  { optionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) },
  { additionalProperties: false },
)

export const JiraCascadingSelectFieldSchema = t.Object(
  {
    childOptionValue: t.Optional(JiraSelectedOptionFieldSchema),
    fieldId: t.String(),
    parentOptionValue: JiraSelectedOptionFieldSchema,
  },
  { additionalProperties: false },
)

export const JiraNumberFieldSchema = t.Object(
  { fieldId: t.String(), value: t.Optional(t.Number({ format: 'double' })) },
  { additionalProperties: false },
)

export const JiraColorInputSchema = t.Object({ name: t.String() }, { additionalProperties: false })

export const JiraColorFieldSchema = t.Object(
  { color: JiraColorInputSchema, fieldId: t.String() },
  { additionalProperties: false },
)

export const JiraDateInputSchema = t.Object(
  { formattedDate: t.String() },
  { additionalProperties: false },
)

export const JiraDateFieldSchema = t.Object(
  { date: t.Optional(JiraDateInputSchema), fieldId: t.String() },
  { additionalProperties: false },
)

export const JiraDateTimeInputSchema = t.Object(
  { formattedDateTime: t.String() },
  { additionalProperties: false },
)

export const JiraDateTimeFieldSchema = t.Object(
  { dateTime: JiraDateTimeInputSchema, fieldId: t.String() },
  { additionalProperties: false },
)

export const JiraIssueTypeFieldSchema = t.Object(
  { issueTypeId: t.String() },
  { additionalProperties: false },
)

export const JiraLabelPropertiesInputJackson1Schema = t.Object(
  {
    color: t.Optional(
      t.UnionEnum(
        [
          'GREY_LIGHTEST',
          'GREY_LIGHTER',
          'GREY',
          'GREY_DARKER',
          'GREY_DARKEST',
          'PURPLE_LIGHTEST',
          'PURPLE_LIGHTER',
          'PURPLE',
          'PURPLE_DARKER',
          'PURPLE_DARKEST',
          'BLUE_LIGHTEST',
          'BLUE_LIGHTER',
          'BLUE',
          'BLUE_DARKER',
          'BLUE_DARKEST',
          'TEAL_LIGHTEST',
          'TEAL_LIGHTER',
          'TEAL',
          'TEAL_DARKER',
          'TEAL_DARKEST',
          'GREEN_LIGHTEST',
          'GREEN_LIGHTER',
          'GREEN',
          'GREEN_DARKER',
          'GREEN_DARKEST',
          'LIME_LIGHTEST',
          'LIME_LIGHTER',
          'LIME',
          'LIME_DARKER',
          'LIME_DARKEST',
          'YELLOW_LIGHTEST',
          'YELLOW_LIGHTER',
          'YELLOW',
          'YELLOW_DARKER',
          'YELLOW_DARKEST',
          'ORANGE_LIGHTEST',
          'ORANGE_LIGHTER',
          'ORANGE',
          'ORANGE_DARKER',
          'ORANGE_DARKEST',
          'RED_LIGHTEST',
          'RED_LIGHTER',
          'RED',
          'RED_DARKER',
          'RED_DARKEST',
          'MAGENTA_LIGHTEST',
          'MAGENTA_LIGHTER',
          'MAGENTA',
          'MAGENTA_DARKER',
          'MAGENTA_DARKEST',
        ],
        { default: undefined },
      ),
    ),
    name: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const JiraLabelsInputSchema = t.Object({ name: t.String() }, { additionalProperties: false })

export const JiraLabelsFieldSchema = t.Object(
  {
    bulkEditMultiSelectFieldOption: t.UnionEnum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL'], {
      default: undefined,
    }),
    fieldId: t.String(),
    labelProperties: t.Optional(t.Array(JiraLabelPropertiesInputJackson1Schema)),
    labels: t.Array(JiraLabelsInputSchema),
  },
  { additionalProperties: false },
)

export const JiraGroupInputSchema = t.Object(
  { groupName: t.String() },
  { additionalProperties: false },
)

export const JiraMultipleGroupPickerFieldSchema = t.Object(
  { fieldId: t.String(), groups: t.Array(JiraGroupInputSchema) },
  { additionalProperties: false },
)

export const JiraUserFieldSchema = t.Object(
  { accountId: t.String() },
  { additionalProperties: false },
)

export const JiraMultipleSelectUserPickerFieldSchema = t.Object(
  { fieldId: t.String(), users: t.Optional(t.Array(JiraUserFieldSchema)) },
  { additionalProperties: false },
)

export const JiraMultipleSelectFieldSchema = t.Object(
  { fieldId: t.String(), options: t.Array(JiraSelectedOptionFieldSchema) },
  { additionalProperties: false },
)

export const JiraVersionFieldSchema = t.Object(
  { versionId: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const JiraMultipleVersionPickerFieldSchema = t.Object(
  {
    bulkEditMultiSelectFieldOption: t.UnionEnum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL'], {
      default: undefined,
    }),
    fieldId: t.String(),
    versions: t.Array(JiraVersionFieldSchema),
  },
  { additionalProperties: false },
)

export const JiraComponentFieldSchema = t.Object(
  { componentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
  { additionalProperties: false },
)

export const JiraMultiSelectComponentFieldSchema = t.Object(
  {
    bulkEditMultiSelectFieldOption: t.UnionEnum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL'], {
      default: undefined,
    }),
    components: t.Array(JiraComponentFieldSchema),
    fieldId: t.String(),
  },
  { additionalProperties: false },
)

export const JiraDurationFieldSchema = t.Object(
  { originalEstimateField: t.String() },
  { additionalProperties: false },
)

export const JiraPriorityFieldSchema = t.Object(
  { priorityId: t.String() },
  { additionalProperties: false },
)

export const JiraRichTextInputSchema = t.Object(
  { adfValue: t.Optional(t.Record(t.String(), t.Unknown())) },
  { additionalProperties: false },
)

export const JiraRichTextFieldSchema = t.Object(
  { fieldId: t.String(), richText: JiraRichTextInputSchema },
  { additionalProperties: false },
)

export const JiraSingleGroupPickerFieldSchema = t.Object(
  { fieldId: t.String(), group: JiraGroupInputSchema },
  { additionalProperties: false },
)

export const JiraSingleLineTextFieldSchema = t.Object(
  { fieldId: t.String(), text: t.String() },
  { additionalProperties: false },
)

export const JiraSingleSelectUserPickerFieldSchema = t.Object(
  { fieldId: t.String(), user: t.Optional(JiraUserFieldSchema) },
  { additionalProperties: false },
)

export const JiraSingleSelectFieldSchema = t.Object(
  { fieldId: t.String(), option: JiraSelectedOptionFieldSchema },
  {
    additionalProperties: false,
    description:
      'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
  },
)

export const JiraSingleVersionPickerFieldSchema = t.Object(
  { fieldId: t.String(), version: JiraVersionFieldSchema },
  { additionalProperties: false },
)

export const JiraStatusInputSchema = t.Object(
  { statusId: t.String() },
  { additionalProperties: false },
)

export const JiraTimeTrackingFieldSchema = t.Object(
  { timeRemaining: t.String() },
  { additionalProperties: false },
)

export const JiraUrlFieldSchema = t.Object(
  { fieldId: t.String(), url: t.String() },
  { additionalProperties: false },
)

export const JiraIssueFieldsSchema = t.Object(
  {
    cascadingSelectFields: t.Optional(
      t.Array(JiraCascadingSelectFieldSchema, {
        description:
          "Add or clear a cascading select field:\n\n *  To add, specify `optionId` for both parent and child.\n *  To clear the child, set its `optionId` to null.\n *  To clear both, set the parent's `optionId` to null.",
      }),
    ),
    clearableNumberFields: t.Optional(
      t.Array(JiraNumberFieldSchema, {
        description:
          'Add or clear a number field:\n\n *  To add, specify a numeric `value`.\n *  To clear, set `value` to `null`.',
      }),
    ),
    colorFields: t.Optional(
      t.Array(JiraColorFieldSchema, {
        description:
          'Add or clear a color field:\n\n *  To add, specify the color `name`. Available colors are: `purple`, `blue`, `green`, `teal`, `yellow`, `orange`, `grey`, `dark purple`, `dark blue`, `dark green`, `dark teal`, `dark yellow`, `dark orange`, `dark grey`.\n *  To clear, set the color `name` to an empty string.',
      }),
    ),
    datePickerFields: t.Optional(
      t.Array(JiraDateFieldSchema, {
        description:
          'Add or clear a date picker field:\n\n *  To add, specify the date in `d/mmm/yy` format or ISO format `dd-mm-yyyy`.\n *  To clear, set `formattedDate` to an empty string.',
      }),
    ),
    dateTimePickerFields: t.Optional(
      t.Array(JiraDateTimeFieldSchema, {
        description:
          'Add or clear the planned start date and time:\n\n *  To add, specify the date and time in ISO format for `formattedDateTime`.\n *  To clear, provide an empty string for `formattedDateTime`.',
      }),
    ),
    issueType: t.Optional(JiraIssueTypeFieldSchema),
    labelsFields: t.Optional(
      t.Array(JiraLabelsFieldSchema, {
        description:
          'Edit a labels field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear labels, use the `REMOVE_ALL` option with an empty `labels` array.',
      }),
    ),
    multipleGroupPickerFields: t.Optional(
      t.Array(JiraMultipleGroupPickerFieldSchema, {
        description:
          'Add or clear a multi-group picker field:\n\n *  To add groups, provide an array of groups with `groupName`s.\n *  To clear all groups, use an empty `groups` array.',
      }),
    ),
    multipleSelectClearableUserPickerFields: t.Optional(
      t.Array(JiraMultipleSelectUserPickerFieldSchema, {
        description:
          'Assign or unassign multiple users to/from a field:\n\n *  To assign, provide an array of user `accountId`s.\n *  To clear, set `users` to `null`.',
      }),
    ),
    multipleSelectFields: t.Optional(
      t.Array(JiraMultipleSelectFieldSchema, {
        description:
          'Add or clear a multi-select field:\n\n *  To add, provide an array of options with `optionId`s.\n *  To clear, use an empty `options` array.',
      }),
    ),
    multipleVersionPickerFields: t.Optional(
      t.Array(JiraMultipleVersionPickerFieldSchema, {
        description:
          'Edit a multi-version picker field like Fix Versions/Affects Versions:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear the field, use the `REMOVE_ALL` option with an empty `versions` array.',
      }),
    ),
    multiselectComponents: t.Optional(JiraMultiSelectComponentFieldSchema),
    originalEstimateField: t.Optional(JiraDurationFieldSchema),
    priority: t.Optional(JiraPriorityFieldSchema),
    richTextFields: t.Optional(
      t.Array(JiraRichTextFieldSchema, {
        description:
          'Add or clear a rich text field:\n\n *  To add, provide `adfValue`. Note that rich text fields only support ADF values.\n *  To clear, use an empty `richText` object.\n\nFor ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure).',
      }),
    ),
    singleGroupPickerFields: t.Optional(
      t.Array(JiraSingleGroupPickerFieldSchema, {
        description:
          'Add or clear a single group picker field:\n\n *  To add, specify the group with `groupName`.\n *  To clear, set `groupName` to an empty string.',
      }),
    ),
    singleLineTextFields: t.Optional(
      t.Array(JiraSingleLineTextFieldSchema, {
        description:
          'Add or clear a single line text field:\n\n *  To add, provide the `text` value.\n *  To clear, set `text` to an empty string.',
      }),
    ),
    singleSelectClearableUserPickerFields: t.Optional(
      t.Array(JiraSingleSelectUserPickerFieldSchema, {
        description:
          "Edit assignment for single select user picker fields like Assignee/Reporter:\n\n *  To assign an issue, specify the user's `accountId`.\n *  To unassign an issue, set `user` to `null`.\n *  For automatic assignment, set `accountId` to `-1`.",
      }),
    ),
    singleSelectFields: t.Optional(
      t.Array(JiraSingleSelectFieldSchema, {
        description:
          'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
      }),
    ),
    singleVersionPickerFields: t.Optional(
      t.Array(JiraSingleVersionPickerFieldSchema, {
        description:
          'Add or clear a single version picker field:\n\n *  To add, specify the version with a `versionId`.\n *  To clear, set `versionId` to `-1`.',
      }),
    ),
    status: t.Optional(JiraStatusInputSchema),
    timeTrackingField: t.Optional(JiraTimeTrackingFieldSchema),
    urlFields: t.Optional(
      t.Array(JiraUrlFieldSchema, {
        description:
          'Add or clear a URL field:\n\n *  To add, provide the `url` with the desired URL value.\n *  To clear, set `url` to an empty string.',
      }),
    ),
  },
  { additionalProperties: false, writeOnly: true },
)

export const IssueBulkEditPayloadSchema = t.Object(
  {
    editedFieldsInput: JiraIssueFieldsSchema,
    selectedActions: t.Array(t.String({ writeOnly: true }), {
      description:
        'List of all the field IDs that are to be bulk edited. Each field ID in this list corresponds to a specific attribute of an issue that is set to be modified in the bulk edit operation. The relevant field ID can be obtained by calling the Bulk Edit Get Fields REST API (documentation available on this page itself).',
      writeOnly: true,
    }),
    selectedIssueIdsOrKeys: t.Array(t.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk edited. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
    sendBulkNotification: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being edited.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Issue Bulk Edit Payload' },
)

export const TargetClassificationSchema = t.Union([
  t.Object(
    {
      classifications: t.Record(
        t.String(),
        t.Array(t.String({ writeOnly: true }), { writeOnly: true }),
        {
          description:
            'An object with the key as the ID of the target classification and value with the list of the IDs of the current source classifications.',
          writeOnly: true,
        },
      ),
      issueType: t.Optional(
        t.String({
          description:
            'ID of the source issueType to which issues present in `issueIdOrKeys` belongs.',
          writeOnly: true,
        }),
      ),
      projectKeyOrId: t.Optional(
        t.String({
          description:
            'ID or key of the source project to which issues present in `issueIdOrKeys` belongs.',
          writeOnly: true,
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Classification mapping for classifications in source issues to respective target classification.',
      writeOnly: true,
    },
  ),
  t.Null(),
])

export const MandatoryFieldValueSchema = t.Object(
  {
    retain: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If `true`, will try to retain original non-null issue field values on move.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['adf', 'raw'], {
          description: 'Will treat as `MandatoryFieldValue` if type is `raw` or `empty`',
          default: 'raw',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    value: t.Array(
      t.String({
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
  { description: 'List of string of inputs' },
)

export const MandatoryFieldValueForADFSchema = t.Object(
  {
    retain: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If `true`, will try to retain original non-null issue field values on move.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['adf', 'raw'], {
      description: 'Will treat as `MandatoryFieldValueForADF` if type is `adf`',
      default: 'raw',
      writeOnly: true,
    }),
    value: t.Object(
      {},
      {
        description:
          'Value for each field. Accepts Atlassian Document Format (ADF) for rich text fields like `description`, `environments`. For ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure)',
        writeOnly: true,
      },
    ),
  },
  { description: 'An object notation input' },
)

export const Fields2Schema = t.Union([MandatoryFieldValueSchema, MandatoryFieldValueForADFSchema], {
  description: 'Can contain multiple field values of following types depending on `type` key',
  writeOnly: true,
})

export const TargetMandatoryFieldsSchema = t.Union([
  t.Object(
    {
      fields: t.Record(t.String(), Fields2Schema, {
        description: 'Contains the value of mandatory fields',
        writeOnly: true,
      }),
    },
    {
      additionalProperties: false,
      description: 'Field mapping for mandatory fields in target',
      writeOnly: true,
    },
  ),
  t.Null(),
])

export const TargetStatusSchema = t.Union([
  t.Object(
    {
      statuses: t.Record(t.String(), t.Array(t.String({ writeOnly: true }), { writeOnly: true }), {
        description:
          'An object with the key as the ID of the target status and value with the list of the IDs of the current source statuses.',
        writeOnly: true,
      }),
    },
    {
      additionalProperties: false,
      description:
        'Status mapping for statuses in source workflow to respective target status in target workflow.',
      writeOnly: true,
    },
  ),
  t.Null(),
])

export const TargetToSourcesMappingSchema = t.Object(
  {
    inferClassificationDefaults: t.Boolean({
      description:
        "If `true`, when issues are moved into this target group, they will adopt the target project's default classification, if they don't have a classification already. If they do have a classification, it will be kept the same even after the move. Leave `targetClassification` empty when using this.\n\nIf `false`, you must provide a `targetClassification` mapping for each classification associated with the selected issues.\n\n[Benefit from data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/)",
      writeOnly: true,
    }),
    inferFieldDefaults: t.Boolean({
      description:
        "If `true`, values from the source issues will be retained for the mandatory fields in the field configuration of the destination project. The `targetMandatoryFields` property shouldn't be defined.\n\nIf `false`, the user is required to set values for mandatory fields present in the field configuration of the destination project. Provide input by defining the `targetMandatoryFields` property",
      writeOnly: true,
    }),
    inferStatusDefaults: t.Boolean({
      description:
        'If `true`, the statuses of issues being moved in this target group that are not present in the target workflow will be changed to the default status of the target workflow (see below). Leave `targetStatus` empty when using this.\n\nIf `false`, you must provide a `targetStatus` for each status not present in the target workflow.\n\nThe default status in a workflow is referred to as the "initial status". Each workflow has its own unique initial status. When an issue is created, it is automatically assigned to this initial status. Read more about configuring initial statuses: [Configure the initial status | Atlassian Support.](https://support.atlassian.com/jira-cloud-administration/docs/configure-the-initial-status/)',
      writeOnly: true,
    }),
    inferSubtaskTypeDefault: t.Boolean({
      description:
        'When an issue is moved, its subtasks (if there are any) need to be moved with it. `inferSubtaskTypeDefault` helps with moving the subtasks by picking a random subtask type in the target project.\n\nIf `true`, subtasks will automatically move to the same project as their parent.\n\nWhen they move:\n\n *  Their `issueType` will be set to the default for subtasks in the target project.\n *  Values for mandatory fields will be retained from the source issues\n *  Specifying separate mapping for implicit subtasks won’t be allowed.\n\nIf `false`, you must manually move the subtasks. They will retain the parent which they had in the current project after being moved.',
      writeOnly: true,
    }),
    issueIdsOrKeys: t.Optional(
      t.Array(t.String({ writeOnly: true }), {
        description: 'List of issue IDs or keys to be moved.',
        writeOnly: true,
      }),
    ),
    targetClassification: t.Optional(
      t.Union([
        t.Array(TargetClassificationSchema, {
          description:
            'List of the objects containing classifications in the source issues and their new values which need to be set during the bulk move operation.\n\nIt is mandatory to provide source classification to target classification mapping when the source classification is invalid for the target project and issue type.\n\n *  **You should only define this property when `inferClassificationDefaults` is `false`.**\n *  **In order to provide mapping for issues which don\'t have a classification, use `"-1"`.**',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    targetMandatoryFields: t.Optional(
      t.Union([
        t.Array(TargetMandatoryFieldsSchema, {
          description:
            'List of objects containing mandatory fields in the target field configuration and new values that need to be set during the bulk move operation.\n\nThe new values will only be applied if the field is mandatory in the target project and at least one issue from the source has that field empty, or if the field context is different in the target project (e.g. project-scoped version fields).\n\n**You should only define this property when `inferFieldDefaults` is `false`.**',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    targetStatus: t.Optional(
      t.Union([
        t.Array(TargetStatusSchema, {
          description:
            'List of the objects containing statuses in the source workflow and their new values which need to be set during the bulk move operation.\n\nThe new values will only be applied if the source status is invalid for the target project and issue type.\n\nIt is mandatory to provide source status to target status mapping when the source status is invalid for the target project and issue type.\n\n**You should only define this property when `inferStatusDefaults` is `false`.**',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.',
  },
)

export const IssueBulkMovePayloadSchema = t.Object(
  {
    sendBulkNotification: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being moved.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    targetToSourcesMapping: t.Optional(
      t.Record(t.String(), TargetToSourcesMappingSchema, {
        description:
          "An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.\n\nThe key is a string that is created by concatenating the following three entities in order, separated by commas. The format is `<project ID or key>,<issueType ID>,<parent ID or key>`. It should be unique across mappings provided in the payload. If you provide multiple mappings for the same key, only one will be processed. However, the operation won't fail, so the error may be hard to track down.\n\n *  ***Destination project*** (Required): ID or key of the project to which the issues are being moved.\n *  ***Destination issueType*** (Required): ID of the issueType to which the issues are being moved.\n *  ***Destination parent ID or key*** (Optional): ID or key of the issue which will become the parent of the issues being moved. Only required when the destination issueType is a subtask.",
      }),
    ),
  },
  { additionalProperties: false, description: 'Issue Bulk Move Payload' },
)

export const IssueBulkTransitionPayloadSchema = t.Object(
  {
    bulkTransitionInputs: t.Array(BulkTransitionSubmitInputSchema, {
      description:
        'List of objects and each object has two properties:\n\n *  Issues that will be bulk transitioned.\n *  TransitionId that corresponds to a specific transition of issues that share the same workflow.',
      writeOnly: true,
    }),
    sendBulkNotification: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'A boolean value that indicates whether to send a bulk change notification when the issues are being transitioned.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
          default: true,
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Issue Bulk Transition Payload' },
)

export const IssueBulkWatchOrUnwatchPayloadSchema = t.Object(
  {
    selectedIssueIdsOrKeys: t.Array(t.String({ writeOnly: true }), {
      description:
        'List of issue IDs or keys which are to be bulk watched or unwatched. These IDs or keys can be from different projects and issue types.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'Issue Bulk Watch Or Unwatch Payload' },
)

export const IssueChangelogIdsSchema = t.Object(
  {
    changelogIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'The list of changelog IDs.',
    }),
  },
  { additionalProperties: false, description: 'A list of changelog IDs.' },
)

export const IssueCommentListRequestBeanSchema = t.Object(
  {
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.',
    }),
  },
  { additionalProperties: false },
)

export const IssueTypeIssueCreateMetadataSchema = t.Object(
  {
    avatarId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The ID of the issue type's avatar.",
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the issue type.', readOnly: true }),
    ),
    entityId: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Unique ID for next-gen projects.', readOnly: true }),
    ),
    expand: t.ReadonlyOptional(
      t.String({
        description:
          'Expand options that include additional issue type metadata details in the response.',
        readOnly: true,
      }),
    ),
    fields: t.ReadonlyOptional(
      t.Record(t.String(), FieldMetadataSchema, {
        description: 'List of the fields available when creating an issue for the issue type.',
        readOnly: true,
      }),
    ),
    hierarchyLevel: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Hierarchy level of the issue type.',
        readOnly: true,
      }),
    ),
    iconUrl: t.ReadonlyOptional(
      t.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue type.', readOnly: true })),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of these issue type details.', readOnly: true }),
    ),
    subtask: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this issue type is used to create subtasks.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of the issue creation metadata for an issue type.',
  },
)

export const ProjectIssueCreateMetadataSchema = t.Object(
  {
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    expand: t.ReadonlyOptional(
      t.String({
        description:
          'Expand options that include additional project issue create metadata details in the response.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the project.', readOnly: true })),
    issuetypes: t.ReadonlyOptional(
      t.Array(IssueTypeIssueCreateMetadataSchema, {
        description: 'List of the issue types supported by the project.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the project.', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the project.', readOnly: true })),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the project.', readOnly: true })),
  },
  {
    additionalProperties: false,
    description: 'Details of the issue creation metadata for a project.',
  },
)

export const IssueCreateMetadataSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      }),
    ),
    projects: t.ReadonlyOptional(
      t.Array(ProjectIssueCreateMetadataSchema, {
        description: 'List of projects and their issue creation metadata.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The wrapper for the issue creation metadata for a list of projects.',
  },
)

export const JsonNodeSchema = t.Object(
  {
    array: t.Optional(t.Boolean()),
    bigDecimal: t.Optional(t.Boolean()),
    bigInteger: t.Optional(t.Boolean()),
    bigIntegerValue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    binary: t.Optional(t.Boolean()),
    binaryValue: t.Optional(t.Array(t.String({ format: 'byte' }))),
    boolean: t.Optional(t.Boolean()),
    booleanValue: t.Optional(t.Boolean()),
    containerNode: t.Optional(t.Boolean()),
    decimalValue: t.Optional(t.Number()),
    double: t.Optional(t.Boolean()),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    elements: t.Optional(t.Object({})),
    fieldNames: t.Optional(t.Object({})),
    fields: t.Optional(t.Object({})),
    floatingPointNumber: t.Optional(t.Boolean()),
    int: t.Optional(t.Boolean()),
    intValue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    integralNumber: t.Optional(t.Boolean()),
    long: t.Optional(t.Boolean()),
    longValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    missingNode: t.Optional(t.Boolean()),
    null: t.Optional(t.Boolean()),
    number: t.Optional(t.Boolean()),
    numberType: t.Optional(
      t.UnionEnum(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL'], {
        default: undefined,
      }),
    ),
    numberValue: t.Optional(t.Number()),
    object: t.Optional(t.Boolean()),
    pojo: t.Optional(t.Boolean()),
    textValue: t.Optional(t.String()),
    textual: t.Optional(t.Boolean()),
    valueAsBoolean: t.Optional(t.Boolean()),
    valueAsDouble: t.Optional(t.Number({ format: 'double' })),
    valueAsInt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    valueAsLong: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    valueAsText: t.Optional(t.String()),
    valueNode: t.Optional(t.Boolean()),
  },
  { minProperties: 1, maxProperties: 10, additionalProperties: false },
)

export const IssueEntityPropertiesSchema = t.Object(
  {
    entitiesIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        minItems: 1,
        maxItems: 10000,
        uniqueItems: true,
        description: 'A list of entity property IDs.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), JsonNodeSchema, {
        minProperties: 1,
        maxProperties: 10,
        description: 'A list of entity property keys and values.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export const IssueEntityPropertiesForMultiUpdateSchema = t.Object(
  {
    issueID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), JsonNodeSchema, {
        minProperties: 1,
        maxProperties: 10,
        description:
          'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
      }),
    ),
  },
  {
    minProperties: 1,
    maxProperties: 100,
    additionalProperties: false,
    description:
      'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export const IssueEventSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the event.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the event.', readOnly: true })),
  },
  { additionalProperties: false, description: 'Details about an issue event.' },
)

export const ProjectScopeBeanSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.UnionEnum(['notSelectable', 'defaultValue'], { default: undefined }), {
        uniqueItems: true,
        description:
          "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The ID of the project that the option's behavior applies to.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssueFieldOptionScopeBeanSchema = t.Object(
  {
    global: t.Optional(GlobalScopeBeanSchema),
    projects: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'DEPRECATED',
      }),
    ),
    projects2: t.Optional(
      t.Array(ProjectScopeBeanSchema, {
        uniqueItems: true,
        description:
          'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssueFieldOptionConfigurationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.UnionEnum(['notSelectable', 'defaultValue'], { default: undefined }), {
        uniqueItems: true,
        description: 'DEPRECATED',
      }),
    ),
    scope: t.Optional(IssueFieldOptionScopeBeanSchema),
  },
  {
    additionalProperties: false,
    description: 'Details of the projects the option is available in.',
  },
)

export const IssueFieldOptionSchema = t.Object(
  {
    config: t.Optional(IssueFieldOptionConfigurationSchema),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "The unique identifier for the option. This is only unique within the select field's set of options.",
    }),
    properties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
      }),
    ),
    value: t.String({ description: "The option's name, which is displayed in Jira." }),
  },
  {
    additionalProperties: false,
    description: 'Details of the options for a select list issue field.',
  },
)

export const IssueFieldOptionCreateBeanSchema = t.Object({
  config: t.Optional(IssueFieldOptionConfigurationSchema),
  properties: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
    }),
  ),
  value: t.String({ description: "The option's name, which is displayed in Jira." }),
})

export const IssueFilterForBulkPropertyDeleteSchema = t.Object(
  {
    currentValue: t.Optional(t.Unknown()),
    entityIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'List of issues to perform the bulk delete operation on.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Bulk operation filter details.' },
)

export const IssueLimitReportResponseBeanSchema = t.Object(
  {
    entitiesBreachingLimit: t.Optional(
      t.Record(
        t.String(),
        t.Record(t.String(), t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
        {
          description:
            'For each field, the ids of the individual entities breaching the limit, grouped by the id or key of the issue they belong to. Fields that hold a single value, such as description and environment, map to an empty list because the issue itself identifies the breaching content',
        },
      ),
    ),
    issuesApproachingLimit: t.Optional(
      t.Record(
        t.String(),
        t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        { description: 'A list of ids of issues approaching the limit and their field count' },
      ),
    ),
    issuesBreachingLimit: t.Optional(
      t.Record(
        t.String(),
        t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        { description: 'A list of ids of issues breaching the limit and their field count' },
      ),
    ),
    limits: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        { description: 'The fields and their defined limits' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const LinkedIssueSchema = t.Object(
  {
    fields: t.ReadonlyOptional(FieldsSchema),
    id: t.Optional(
      t.String({ description: "The ID of an issue. Required if `key` isn't provided." }),
    ),
    key: t.Optional(
      t.String({ description: "The key of an issue. Required if `id` isn't provided." }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the issue.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The ID or key of a linked issue.' },
)

export const IssueLinkTypeSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
      }),
    ),
    inward: t.Optional(
      t.String({
        description:
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
      }),
    ),
    outward: t.Optional(
      t.String({
        description:
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of the issue link type. Read only.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
  },
)

export const IssueLinkSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue link.', readOnly: true })),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the issue link.', readOnly: true }),
    ),
    type: IssueLinkTypeSchema,
  },
  { additionalProperties: false, description: 'Details of a link between issues.' },
)

export const IssueLinkTypesSchema = t.Object(
  {
    issueLinkTypes: t.ReadonlyOptional(
      t.Array(IssueLinkTypeSchema, { description: 'The issue link type bean.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A list of issue link type beans.' },
)

export const IssueListSchema = t.Object(
  { issueIds: t.Array(t.String(), { description: 'The list of issue IDs.' }) },
  { additionalProperties: false, description: 'A list of issue IDs.' },
)

export const IssueMatchesForJQLSchema = t.Object(
  {
    errors: t.Array(t.String({ description: 'A list of errors.' }), {
      uniqueItems: true,
      description: 'A list of errors.',
    }),
    matchedIssues: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A list of issue IDs.',
      }),
      { uniqueItems: true, description: 'A list of issue IDs.' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'A list of the issues matched to a JQL query or details of errors encountered during matching.',
  },
)

export const IssueMatchesSchema = t.Object(
  { matches: t.Array(IssueMatchesForJQLSchema) },
  {
    additionalProperties: false,
    description:
      'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  },
)

export const SuggestedIssueSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue.',
        readOnly: true,
      }),
    ),
    img: t.ReadonlyOptional(
      t.String({ description: "The URL of the issue type's avatar.", readOnly: true }),
    ),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the issue.', readOnly: true })),
    keyHtml: t.ReadonlyOptional(
      t.String({ description: 'The key of the issue in HTML format.', readOnly: true }),
    ),
    summary: t.ReadonlyOptional(
      t.String({
        description:
          'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
        readOnly: true,
      }),
    ),
    summaryText: t.ReadonlyOptional(
      t.String({
        description: 'The phrase containing the query string, as plain text.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An issue suggested for use in the issue picker auto-completion.',
  },
)

export const IssuePickerSuggestionsIssueTypeSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'The ID of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(SuggestedIssueSchema, {
        description: 'A list of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    label: t.ReadonlyOptional(
      t.String({
        description: 'The label of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
    msg: t.ReadonlyOptional(
      t.String({
        description:
          'If no issue suggestions are found, returns a message indicating no suggestions were found,',
        readOnly: true,
      }),
    ),
    sub: t.ReadonlyOptional(
      t.String({
        description:
          'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A type of issue suggested for use in auto-completion.',
  },
)

export const IssuePickerSuggestionsSchema = t.Object(
  {
    sections: t.ReadonlyOptional(
      t.Array(IssuePickerSuggestionsIssueTypeSchema, {
        description: 'A list of issues for an issue type suggested for use in auto-completion.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A list of issues suggested for use in auto-completion.',
  },
)

export const PermissionHolderSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description:
          'Expand options that include additional permission holder details in the response.',
        readOnly: true,
      }),
    ),
    parameter: t.Optional(
      t.String({
        description:
          "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
      }),
    ),
    type: t.String({ description: 'The type of permission holder.' }),
    value: t.Optional(
      t.String({
        description:
          'The identifier associated with the `type` value that defines the holder of the permission.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  },
)

export const IssueSecurityLevelMemberSchema = t.Object(
  {
    holder: PermissionHolderSchema,
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the issue security level member.',
    }),
    issueSecurityLevelId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the issue security level.',
    }),
  },
  { additionalProperties: false, description: 'Issue security level member.' },
)

export const IssueSecuritySchemeToProjectMappingSchema = t.Object(
  {
    issueSecuritySchemeId: t.ReadonlyOptional(t.String({ readOnly: true })),
    projectId: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { description: 'Details about an project using security scheme mapping.' },
)

export const IssueTypeCreateBeanSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the issue type.' })),
    hierarchyLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
      }),
    ),
    name: t.String({
      description: 'The unique name for the issue type. The maximum length is 60 characters.',
    }),
    type: t.Optional(
      t.UnionEnum(['subtask', 'standard'], {
        description:
          'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssueTypeIdsSchema = t.Object(
  {
    issueTypeIds: t.Array(t.String({ writeOnly: true }), {
      description: 'The list of issue type IDs.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The list of issue type IDs.' },
)

export const IssueTypeIdsToRemoveSchema = t.Object(
  {
    issueTypeIds: t.Array(t.String(), {
      description:
        'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The list of issue type IDs to be removed from the field configuration scheme.',
  },
)

export const IssueTypeInfoSchema = t.Object(
  {
    avatarId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The avatar of the issue type.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue type.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue type.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of an issue type.' },
)

export const IssueTypeSchemeSchema = t.Object(
  {
    defaultIssueTypeId: t.Optional(
      t.String({ description: 'The ID of the default issue type of the issue type scheme.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the issue type scheme.' })),
    id: t.String({ description: 'The ID of the issue type scheme.' }),
    isDefault: t.Optional(
      t.Boolean({ description: 'Whether the issue type scheme is the default.' }),
    ),
    name: t.String({ description: 'The name of the issue type scheme.' }),
  },
  { additionalProperties: false, description: 'Details of an issue type scheme.' },
)

export const IssueTypeSchemeDetailsSchema = t.Object(
  {
    defaultIssueTypeId: t.Optional(
      t.String({
        description:
          'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeIds: t.Array(t.String({ writeOnly: true }), {
      description:
        'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
      writeOnly: true,
    }),
    name: t.String({
      description:
        'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of an issue type scheme and its associated issue types.',
  },
)

export const IssueTypeSchemeIDSchema = t.Object(
  {
    issueTypeSchemeId: t.Readonly(
      t.String({ description: 'The ID of the issue type scheme.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The ID of an issue type scheme.' },
)

export const IssueTypeSchemeMappingSchema = t.Object(
  {
    issueTypeId: t.String({ description: 'The ID of the issue type.' }),
    issueTypeSchemeId: t.String({ description: 'The ID of the issue type scheme.' }),
  },
  { additionalProperties: false, description: 'Issue type scheme item.' },
)

export const IssueTypeSchemeProjectAssociationSchema = t.Object(
  {
    issueTypeSchemeId: t.String({
      description: 'The ID of the issue type scheme.',
      writeOnly: true,
    }),
    projectId: t.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    additionalProperties: false,
    description: 'Details of the association between an issue type scheme and project.',
  },
)

export const IssueTypeSchemeProjectsSchema = t.Object(
  {
    issueTypeScheme: IssueTypeSchemeSchema,
    projectIds: t.Array(t.String(), {
      description: 'The IDs of the projects using the issue type scheme.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Issue type scheme with a list of the projects that use it.',
  },
)

export const IssueTypeSchemeUpdateDetailsSchema = t.Object(
  {
    defaultIssueTypeId: t.Optional(
      t.String({
        description: 'The ID of the default issue type of the issue type scheme.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Details of the name, description, and default issue type for an issue type scheme.',
  },
)

export const IssueTypeScreenSchemeSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the issue type screen scheme.' }),
    ),
    id: t.String({ description: 'The ID of the issue type screen scheme.' }),
    name: t.String({ description: 'The name of the issue type screen scheme.' }),
  },
  { additionalProperties: false, description: 'Details of an issue type screen scheme.' },
)

export const IssueTypeScreenSchemeMappingSchema = t.Object(
  {
    issueTypeId: t.String({
      description:
        'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    screenSchemeId: t.String({
      description:
        'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
      writeOnly: true,
    }),
  },
  {
    additionalProperties: false,
    description: 'The IDs of the screen schemes for the issue type IDs.',
    writeOnly: true,
  },
)

export const IssueTypeScreenSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    issueTypeMappings: t.Array(IssueTypeScreenSchemeMappingSchema, {
      description:
        'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
      writeOnly: true,
    }),
    name: t.String({
      description:
        'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The details of an issue type screen scheme.' },
)

export const IssueTypeScreenSchemeIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({ description: 'The ID of the issue type screen scheme.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'The ID of an issue type screen scheme.' },
)

export const IssueTypeScreenSchemeItemSchema = t.Object(
  {
    issueTypeId: t.String({
      description:
        "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
    }),
    issueTypeScreenSchemeId: t.String({ description: 'The ID of the issue type screen scheme.' }),
    screenSchemeId: t.String({ description: 'The ID of the screen scheme.' }),
  },
  { additionalProperties: false, description: 'The screen scheme for an issue type.' },
)

export const IssueTypeScreenSchemeMappingDetailsSchema = t.Object(
  {
    issueTypeMappings: t.Array(IssueTypeScreenSchemeMappingSchema, {
      description:
        'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'A list of issue type screen scheme mappings.' },
)

export const IssueTypeScreenSchemeProjectAssociationSchema = t.Object(
  {
    issueTypeScreenSchemeId: t.Optional(
      t.String({ description: 'The ID of the issue type screen scheme.', writeOnly: true }),
    ),
    projectId: t.Optional(t.String({ description: 'The ID of the project.', writeOnly: true })),
  },
  { additionalProperties: false, description: 'Associated issue type screen scheme and project.' },
)

export const IssueTypeScreenSchemeUpdateDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of an issue type screen scheme.' },
)

export const IssueTypeScreenSchemesProjectsSchema = t.Object(
  {
    issueTypeScreenScheme: IssueTypeScreenSchemeSchema,
    projectIds: t.Array(t.String(), {
      description: 'The IDs of the projects using the issue type screen scheme.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Issue type screen scheme with a list of the projects that use it.',
  },
)

export const IssueTypeToContextMappingSchema = t.Object(
  {
    contextId: t.String({ description: 'The ID of the context.' }),
    isAnyIssueType: t.Optional(
      t.Boolean({ description: 'Whether the context is mapped to any issue type.' }),
    ),
    issueTypeId: t.Optional(t.String({ description: 'The ID of the issue type.' })),
  },
  { additionalProperties: false, description: 'Mapping of an issue type to a context.' },
)

export const IssueTypeUpdateBeanSchema = t.Object(
  {
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the issue type.' })),
    name: t.Optional(
      t.String({
        description: 'The unique name for the issue type. The maximum length is 60 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssueTypeWithStatusSchema = t.Object(
  {
    id: t.Readonly(t.String({ description: 'The ID of the issue type.', readOnly: true })),
    name: t.Readonly(t.String({ description: 'The name of the issue type.', readOnly: true })),
    self: t.Readonly(
      t.String({ description: "The URL of the issue type's status details.", readOnly: true }),
    ),
    statuses: t.Readonly(
      t.Array(StatusDetailsSchema, {
        description: 'List of status details for the issue type.',
        readOnly: true,
      }),
    ),
    subtask: t.Readonly(
      t.Boolean({ description: 'Whether this issue type represents subtasks.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Status details for an issue type.' },
)

export const IssueTypeWorkflowMappingSchema = t.Object(
  {
    issueType: t.Optional(
      t.String({
        description:
          'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
      }),
    ),
    updateDraftIfNeeded: t.Optional(
      t.Boolean({
        description:
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
      }),
    ),
    workflow: t.Optional(t.String({ description: 'The name of the workflow.' })),
  },
  {
    additionalProperties: false,
    description: 'Details about the mapping between an issue type and a workflow.',
  },
)

export const IssueTypesWorkflowMappingSchema = t.Object(
  {
    defaultMapping: t.Optional(
      t.Boolean({
        description: 'Whether the workflow is the default workflow for the workflow scheme.',
      }),
    ),
    issueTypes: t.Optional(t.Array(t.String(), { description: 'The list of issue type IDs.' })),
    updateDraftIfNeeded: t.Optional(
      t.Boolean({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
      }),
    ),
    workflow: t.Optional(
      t.String({
        description:
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about the mapping between issue types and a workflow.',
  },
)

export const IssueUpdateDetailsSchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
      }),
    ),
    historyMetadata: t.Optional(HistoryMetadataSchema),
    properties: t.Optional(
      t.Array(EntityPropertySchema, {
        description: 'Details of issue properties to be add or update.',
      }),
    ),
    transition: t.Optional(IssueTransitionSchema),
    update: t.Optional(
      t.Record(t.String(), t.Array(FieldUpdateOperationSchema), {
        description:
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
      }),
    ),
  },
  { description: 'Details of an issue update request.' },
)

export const IssuesAndJQLQueriesSchema = t.Object(
  {
    issueIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A list of up to 50 issue IDs.',
      }),
      { uniqueItems: true, description: 'A list of up to 50 issue IDs.' },
    ),
    jqls: t.Array(t.String({ description: 'A list of up to 10 JQL queries.' }), {
      description: 'A list of up to 10 JQL queries.',
    }),
  },
  { additionalProperties: false, description: 'List of issues and JQL queries.' },
)

export const IssuesJqlMetaDataBeanSchema = t.Object(
  {
    count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of issues that were loaded in this evaluation.',
    }),
    maxResults: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of issues that could be loaded in this evaluation.',
    }),
    startAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The index of the first issue.',
    }),
    totalCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of issues the JQL returned.',
    }),
    validationWarnings: t.Optional(
      t.Array(t.String(), {
        description:
          'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The description of the page of issues loaded by the provided JQL query.',
  },
)

export const IssuesMetaBeanSchema = t.Object(
  { jql: t.Optional(IssuesJqlMetaDataBeanSchema) },
  {
    additionalProperties: false,
    description: 'Meta data describing the `issues` context variable.',
  },
)

export const IssuesUpdateBeanSchema = t.Object({
  issueUpdates: t.Optional(t.Array(IssueUpdateDetailsSchema)),
})

export const JExpEvaluateIssuesJqlMetaDataBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.String({ description: 'Next Page token for the next page of issues.' }),
  },
  {
    additionalProperties: false,
    description:
      'The description of the page of issues loaded by the provided JQL query.This bean will be replacing IssuesJqlMetaDataBean bean as part of new `evaluate` endpoint',
  },
)

export const JExpEvaluateIssuesMetaBeanSchema = t.Object(
  { jql: t.Optional(JExpEvaluateIssuesJqlMetaDataBeanSchema) },
  {
    additionalProperties: false,
    description:
      'Meta data describing the `issues` context variable.This bean will be replacing IssuesMetaBean bean as part of new `evaluate` endpoint',
  },
)

export const JiraExpressionsComplexityValueBeanSchema = t.Object(
  {
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
    }),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The complexity value of the current expression.',
    }),
  },
  { additionalProperties: false },
)

export const JiraExpressionsComplexityBeanSchema = t.Object(
  {
    beans: JiraExpressionsComplexityValueBeanSchema,
    expensiveOperations: JiraExpressionsComplexityValueBeanSchema,
    primitiveValues: JiraExpressionsComplexityValueBeanSchema,
    steps: JiraExpressionsComplexityValueBeanSchema,
  },
  { additionalProperties: false },
)

export const JExpEvaluateMetaDataBeanSchema = t.Object(
  {
    complexity: t.Optional(JiraExpressionsComplexityBeanSchema),
    issues: t.Optional(JExpEvaluateIssuesMetaBeanSchema),
  },
  {
    additionalProperties: false,
    description:
      'Contains information about the expression evaluation. This bean will be replacing `JiraExpressionEvaluationMetaDataBean` bean as part of new `evaluate` endpoint',
  },
)

export const JExpEvaluateJiraExpressionResultBeanSchema = t.Object(
  { meta: t.Optional(JExpEvaluateMetaDataBeanSchema), value: t.Unknown() },
  {
    additionalProperties: false,
    description:
      'The result of evaluating a Jira expression.This bean will be replacing `JiraExpressionResultBean` bean as part of new evaluate endpoint',
  },
)

export const JQLCountRequestBeanSchema = t.Object(
  {
    jql: t.Optional(
      t.String({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JQLCountResultsBeanSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of issues matching JQL query.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JQLPersonalDataMigrationRequestSchema = t.Object(
  {
    queryStrings: t.Optional(
      t.Array(t.String(), {
        description: 'A list of queries with user identifiers. Maximum of 100 queries.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The JQL queries to be converted.' },
)

export const JQLReferenceDataSchema = t.Object(
  {
    jqlReservedWords: t.Optional(
      t.Array(t.String(), { description: 'List of JQL query reserved words.' }),
    ),
    visibleFieldNames: t.Optional(
      t.Array(FieldReferenceDataSchema, { description: 'List of fields usable in JQL queries.' }),
    ),
    visibleFunctionNames: t.Optional(
      t.Array(FunctionReferenceDataSchema, {
        description: 'List of functions usable in JQL queries.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Lists of JQL reference data.' },
)

export const JexpEvaluateCtxJqlIssuesSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of issues to return from the JQL query. max results value considered may be lower than the number specific here.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'The JQL query, required to be bounded. Additionally, `orderBy` clause can contain a maximum of 7 fields',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `nextPageToken` and `maxResults` properties. This bean will be replacing JexpJqlIssues bean as part of new `evaluate` endpoint',
  },
)

export const JexpEvaluateCtxIssuesSchema = t.Object(
  { jql: t.Optional(JexpEvaluateCtxJqlIssuesSchema) },
  {
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. This bean will be replacing `JexpIssues` bean as part of new `evaluate` endpoint',
  },
)

export const JexpJqlIssuesSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
      }),
    ),
    query: t.Optional(t.String({ description: 'The JQL query.' })),
    startAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first issue to return from the JQL query.',
      }),
    ),
    validation: t.Optional(
      t.UnionEnum(['strict', 'warn', 'none'], {
        description: 'Determines how to validate the JQL query and treat the validation results.',
        default: 'strict',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
  },
)

export const JexpIssuesSchema = t.Object(
  { jql: t.Optional(JexpJqlIssuesSchema) },
  {
    additionalProperties: false,
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
  },
)

export const JiraExpressionComplexitySchema = t.Object(
  {
    expensiveOperations: t.String({
      description:
        'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
    }),
    variables: t.Optional(
      t.Record(
        t.String(),
        t.String({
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
    additionalProperties: false,
    description: 'Details about the complexity of the analysed Jira expression.',
  },
)

export const JiraExpressionValidationErrorSchema = t.Object(
  {
    column: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The text column in which the error occurred.',
      }),
    ),
    expression: t.Optional(
      t.String({ description: 'The part of the expression in which the error occurred.' }),
    ),
    line: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The text line in which the error occurred.',
      }),
    ),
    message: t.String({
      example:
        '!, -, typeof, (, IDENTIFIER, null, true, false, NUMBER, STRING, TEMPLATE_LITERAL, new, [ or { expected, > encountered.',
      description: 'Details about the error.',
    }),
    type: t.UnionEnum(['syntax', 'type', 'other'], {
      description: 'The error type.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description:
      'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
  },
)

export const JiraExpressionAnalysisSchema = t.Object(
  {
    complexity: t.Optional(JiraExpressionComplexitySchema),
    errors: t.Optional(
      t.Array(JiraExpressionValidationErrorSchema, {
        description: 'A list of validation errors. Not included if the expression is valid.',
      }),
    ),
    expression: t.String({ description: 'The analysed expression.' }),
    type: t.Optional(
      t.String({ description: 'EXPERIMENTAL. The inferred type of the expression.' }),
    ),
    valid: t.Boolean({
      description:
        'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
    }),
  },
  { additionalProperties: false, description: 'Details about the analysed Jira expression.' },
)

export const JiraExpressionEvalContextBeanSchema = t.Object(
  {
    board: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      }),
    ),
    custom: t.Optional(
      t.Array(CustomContextVariableSchema, {
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      }),
    ),
    customerRequest: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      }),
    ),
    issue: t.Optional(IdOrKeyBeanSchema),
    issues: t.Optional(JexpIssuesSchema),
    project: t.Optional(IdOrKeyBeanSchema),
    serviceDesk: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      }),
    ),
    sprint: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JiraExpressionEvalRequestBeanSchema = t.Object(
  {
    context: t.Optional(JiraExpressionEvalContextBeanSchema),
    expression: t.String({
      example:
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      description: 'The Jira expression to evaluate.',
    }),
  },
  { additionalProperties: false },
)

export const JiraExpressionEvaluateContextBeanSchema = t.Object(
  {
    board: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      }),
    ),
    custom: t.Optional(
      t.Array(CustomContextVariableSchema, {
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      }),
    ),
    customerRequest: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      }),
    ),
    issue: t.Optional(IdOrKeyBeanSchema),
    issues: t.Optional(JexpEvaluateCtxIssuesSchema),
    project: t.Optional(IdOrKeyBeanSchema),
    serviceDesk: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      }),
    ),
    sprint: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JiraExpressionEvaluateRequestBeanSchema = t.Object(
  {
    context: t.Optional(JiraExpressionEvaluateContextBeanSchema),
    expression: t.String({
      example:
        '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
      description: 'The Jira expression to evaluate.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'The request to evaluate a Jira expression. This bean will be replacing `JiraExpressionEvaluateRequest` as part of new `evaluate` endpoint',
  },
)

export const JiraExpressionEvaluationMetaDataBeanSchema = t.Object(
  {
    complexity: t.Optional(JiraExpressionsComplexityBeanSchema),
    issues: t.Optional(IssuesMetaBeanSchema),
  },
  { additionalProperties: false },
)

export const JiraExpressionForAnalysisSchema = t.Object(
  {
    contextVariables: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        }),
        {
          description:
            'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
        },
      ),
    ),
    expressions: t.Array(
      t.String({
        example: "issues.map(issue => issue.properties['property_key'])",
        description: 'The list of Jira expressions to analyse.',
      }),
      {
        example: "issues.map(issue => issue.properties['property_key'])",
        description: 'The list of Jira expressions to analyse.',
      },
    ),
  },
  { additionalProperties: false, description: 'Details of Jira expressions for analysis.' },
)

export const JiraExpressionResultSchema = t.Object(
  { meta: t.Optional(JiraExpressionEvaluationMetaDataBeanSchema), value: t.Unknown() },
  { additionalProperties: false, description: 'The result of evaluating a Jira expression.' },
)

export const JiraExpressionsAnalysisSchema = t.Object(
  {
    results: t.Array(JiraExpressionAnalysisSchema, {
      description: 'The results of Jira expressions analysis.',
    }),
  },
  { additionalProperties: false, description: 'Details about the analysed Jira expression.' },
)

export const ProjectIdSchema = t.Union([
  t.Object(
    { id: t.String({ description: 'The ID of the project.' }) },
    { additionalProperties: false, description: 'Project ID details.' },
  ),
  t.Null(),
])

export const StatusScopeSchema = t.Object(
  {
    project: t.Optional(ProjectIdSchema),
    type: t.UnionEnum(['PROJECT', 'GLOBAL'], {
      description:
        'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'The scope of the status.' },
)

export const JiraStatusSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    id: t.Optional(t.String({ description: 'The ID of the status.' })),
    name: t.Optional(t.String({ description: 'The name of the status.' })),
    scope: t.Optional(StatusScopeSchema),
    statusCategory: t.Optional(
      t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
        description: 'The category of the status.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a status.' },
)

export const WorkflowLayoutSchema = t.Union([
  t.Object(
    {
      x: t.Optional(t.Number({ format: 'double', description: 'The x axis location.' })),
      y: t.Optional(t.Number({ format: 'double', description: 'The y axis location.' })),
    },
    {
      additionalProperties: false,
      description: 'The starting point for the statuses in the workflow.',
    },
  ),
  t.Null(),
])

export const WorkflowScopeSchema = t.Object(
  {
    project: t.Optional(ProjectIdSchema),
    type: t.Optional(
      t.UnionEnum(['PROJECT', 'GLOBAL'], {
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'The scope of the workflow.' },
)

export const WorkflowStatusLayoutSchema = t.Union([
  t.Object(
    {
      x: t.Optional(
        t.Union([t.Number({ format: 'double', description: 'The x axis location.' }), t.Null()]),
      ),
      y: t.Optional(
        t.Union([t.Number({ format: 'double', description: 'The y axis location.' }), t.Null()]),
      ),
    },
    {
      additionalProperties: false,
      description: 'The x and y location of the status in the workflow.',
    },
  ),
  t.Null(),
])

export const WorkflowReferenceStatusSchema = t.Object(
  {
    approvalConfiguration: t.Optional(ApprovalConfigurationSchema),
    deprecated: t.Optional(t.Boolean({ description: 'Indicates if the status is deprecated.' })),
    layout: t.Optional(WorkflowStatusLayoutSchema),
    properties: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: 'The properties associated with the status.' }),
        { description: 'The properties associated with the status.' },
      ),
    ),
    statusReference: t.Optional(t.String({ description: 'The reference of the status.' })),
  },
  { additionalProperties: false, description: 'The statuses referenced in the workflow.' },
)

export const WorkflowTransitionLinksSchema = t.Union([
  t.Object(
    {
      fromPort: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The port that the transition starts from.',
          }),
          t.Null(),
        ]),
      ),
      fromStatusReference: t.Optional(
        t.Union([
          t.String({ description: 'The status that the transition starts from.' }),
          t.Null(),
        ]),
      ),
      toPort: t.Optional(
        t.Union([
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The port that the transition goes to.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description:
        'The statuses the transition can start from, and the mapping of ports between the statuses.',
    },
  ),
  t.Null(),
])

export const WorkflowTriggerSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the trigger.' })),
    parameters: t.Record(t.String(), t.String({ description: 'The parameters of the trigger.' }), {
      description: 'The parameters of the trigger.',
    }),
    ruleKey: t.String({ description: 'The rule key of the trigger.' }),
  },
  {
    additionalProperties: false,
    description: 'The trigger configuration associated with a workflow.',
  },
)

export const WorkflowTransitionsSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(WorkflowRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: t.Optional(ConditionGroupConfigurationSchema),
    customIssueEventId: t.Optional(
      t.Union([t.String({ description: 'The custom event ID of the transition.' }), t.Null()]),
    ),
    description: t.Optional(t.String({ description: 'The description of the transition.' })),
    id: t.Optional(t.String({ description: 'The ID of the transition.' })),
    links: t.Optional(
      t.Array(WorkflowTransitionLinksSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the transition.' })),
    properties: t.Optional(
      t.Record(t.String(), t.String({ description: 'The properties of the transition.' }), {
        description: 'The properties of the transition.',
      }),
    ),
    toStatusReference: t.Optional(t.String({ description: 'The status the transition goes to.' })),
    transitionScreen: t.Optional(WorkflowRuleConfigurationSchema),
    triggers: t.Optional(
      t.Array(WorkflowTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['INITIAL', 'GLOBAL', 'DIRECTED'], {
        description: 'The transition type.',
        default: undefined,
      }),
    ),
    validators: t.Optional(
      t.Array(WorkflowRuleConfigurationSchema, {
        description: 'The validators of the transition.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The transitions of the workflow.' },
)

export const JiraWorkflowSchema = t.Object(
  {
    created: t.Optional(
      t.Union([t.String({ description: 'The creation date of the workflow.' }), t.Null()]),
    ),
    description: t.Optional(t.String({ description: 'The description of the workflow.' })),
    id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
    isEditable: t.Optional(t.Boolean({ description: 'Indicates if the workflow can be edited.' })),
    loopedTransitionContainerLayout: t.Optional(WorkflowLayoutSchema),
    name: t.Optional(t.String({ description: 'The name of the workflow.' })),
    scope: t.Optional(WorkflowScopeSchema),
    startPointLayout: t.Optional(WorkflowLayoutSchema),
    statuses: t.Optional(
      t.Array(WorkflowReferenceStatusSchema, {
        uniqueItems: true,
        description: 'The statuses referenced in this workflow.',
      }),
    ),
    taskId: t.Optional(
      t.Union([
        t.String({
          description:
            'If there is a current [asynchronous task](#async-operations) operation for this workflow.',
        }),
        t.Null(),
      ]),
    ),
    transitions: t.Optional(
      t.Array(WorkflowTransitionsSchema, {
        uniqueItems: true,
        description: 'The transitions of the workflow.',
      }),
    ),
    updated: t.Optional(
      t.Union([t.String({ description: 'The last edited date of the workflow.' }), t.Null()]),
    ),
    version: t.Optional(DocumentVersionSchema),
  },
  { additionalProperties: false, description: 'Details of a workflow.' },
)

export const WorkflowProjectIdScopeSchema = t.Union([
  t.Object(
    { id: t.Optional(t.String({ description: 'The ID of the project.' })) },
    { additionalProperties: false, description: 'Project ID details.' },
  ),
  t.Null(),
])

export const WorkflowPreviewScopeSchema = t.Object(
  {
    project: t.Optional(WorkflowProjectIdScopeSchema),
    type: t.Optional(
      t.UnionEnum(['PROJECT', 'GLOBAL'], {
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'The scope of the workflow.' },
)

export const JiraWorkflowPreviewStatusSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    id: t.Optional(t.String({ description: 'The ID of the status.' })),
    name: t.Optional(t.String({ description: 'The name of the status.' })),
    rawName: t.Optional(t.String({ description: 'The raw name of the status.' })),
    scope: t.Optional(WorkflowPreviewScopeSchema),
    statusCategory: t.Optional(
      t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
        description: 'The category of the status.',
        default: undefined,
      }),
    ),
    statusReference: t.Optional(
      t.String({
        description:
          'The reference of the status. Unique within this response but not guaranteed to be stable across requests.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a status.' },
)

export const JiraWorkflowStatusSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    id: t.Optional(t.String({ description: 'The ID of the status.' })),
    name: t.Optional(t.String({ description: 'The name of the status.' })),
    scope: t.Optional(WorkflowScopeSchema),
    statusCategory: t.Optional(
      t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
        description: 'The category of the status.',
        default: undefined,
      }),
    ),
    statusReference: t.Optional(t.String({ description: 'The reference of the status.' })),
  },
  { additionalProperties: false, description: 'Details of a status.' },
)

export const JqlFunctionPrecomputationBeanSchema = t.Object(
  {
    arguments: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        description: 'The list of arguments function was invoked with.',
        readOnly: true,
      }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp of the precomputation creation.', readOnly: true }),
    ),
    error: t.ReadonlyOptional(
      t.String({ description: 'The error message to be displayed to the user.', readOnly: true }),
    ),
    field: t.ReadonlyOptional(
      t.String({ description: 'The field the function was executed against.', readOnly: true }),
    ),
    functionKey: t.ReadonlyOptional(t.String({ description: 'The function key.', readOnly: true })),
    functionName: t.ReadonlyOptional(
      t.String({ description: 'The name of the function.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The id of the precomputation.', readOnly: true }),
    ),
    operator: t.ReadonlyOptional(
      t.String({
        description: 'The operator in context of which function was executed.',
        readOnly: true,
      }),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp of the precomputation last update.', readOnly: true }),
    ),
    used: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp of the precomputation last usage.', readOnly: true }),
    ),
    value: t.ReadonlyOptional(
      t.String({ description: 'The JQL fragment stored as the precomputation.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Jql function precomputation.' },
)

export const JqlFunctionPrecomputationGetByIdRequestSchema = t.Object(
  { precomputationIDs: t.Optional(t.Array(t.String({ writeOnly: true }), { writeOnly: true })) },
  {
    additionalProperties: false,
    description: 'Request to fetch precomputations by ID.',
    writeOnly: true,
  },
)

export const JqlFunctionPrecomputationGetByIdResponseSchema = t.Object(
  {
    notFoundPrecomputationIDs: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        description: 'List of precomputations that were not found.',
        readOnly: true,
      }),
    ),
    precomputations: t.ReadonlyOptional(
      t.Array(JqlFunctionPrecomputationBeanSchema, {
        description: 'The list of precomputations.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Get precomputations by ID response.' },
)

export const JqlFunctionPrecomputationUpdateBeanSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        description:
          'The error message to be displayed to the user if the given function clause is no longer valid during recalculation of the precomputation.',
        writeOnly: true,
      }),
    ),
    id: t.String({ description: 'The id of the precomputation to update.', writeOnly: true }),
    value: t.Optional(
      t.String({ description: 'The new value of the precomputation.', writeOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Precomputation id and its new value.',
    writeOnly: true,
  },
)

export const JqlFunctionPrecomputationUpdateErrorResponseSchema = t.Object(
  {
    errorMessages: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        description: 'The list of error messages produced by this operation.',
        readOnly: true,
      }),
    ),
    notFoundPrecomputationIDs: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        uniqueItems: true,
        description: 'List of precomputations that were not found.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Error response returned updating JQL Function precomputations fails.',
  },
)

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = t.Object(
  { values: t.Optional(t.Array(JqlFunctionPrecomputationUpdateBeanSchema)) },
  {
    additionalProperties: false,
    description: 'List of pairs (id and value) for precomputation updates.',
    writeOnly: true,
  },
)

export const JqlFunctionPrecomputationUpdateResponseSchema = t.Object(
  {
    notFoundPrecomputationIDs: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        uniqueItems: true,
        description:
          'List of precomputations that were not found and skipped. Only returned if the request passed skipNotFoundPrecomputations=true.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Result of updating JQL Function precomputations.' },
)

export const JqlQueriesToParseSchema = t.Object(
  { queries: t.Array(t.String({ minLength: 1 }), { description: 'A list of queries to parse.' }) },
  { additionalProperties: false, description: 'A list of JQL queries to parse.', writeOnly: true },
)

export const JqlQueryToSanitizeSchema = t.Object(
  {
    accountId: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          description:
            'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        }),
        t.Null(),
      ]),
    ),
    query: t.String({ description: 'The query to sanitize.' }),
  },
  {
    additionalProperties: false,
    description:
      'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
    writeOnly: true,
  },
)

export const JqlQueriesToSanitizeSchema = t.Object(
  {
    queries: t.Array(JqlQueryToSanitizeSchema, {
      description:
        'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The list of JQL queries to sanitize for the given account IDs.',
    writeOnly: true,
  },
)

export const JqlQueryOrderByClauseElementSchema = t.Object(
  {
    direction: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The direction in which to order the results.',
        default: undefined,
      }),
    ),
    field: JqlQueryFieldSchema,
  },
  { additionalProperties: false, description: 'An element of the order-by JQL clause.' },
)

export const JqlQueryOrderByClauseSchema = t.Object(
  {
    fields: t.Array(JqlQueryOrderByClauseElementSchema, {
      description: 'The list of order-by clause fields and their ordering directives.',
    }),
  },
  { additionalProperties: false, description: 'Details of the order-by JQL clause.' },
)

export const JqlQuerySchema = t.Object(
  { orderBy: t.Optional(JqlQueryOrderByClauseSchema), where: t.Optional(JqlQueryClauseSchema) },
  { additionalProperties: false, description: 'A parsed JQL query.' },
)

export const LegacyJackson1ListAttachmentSchema = t.Array(AttachmentSchema)

export const LegacyJackson1ListColumnItemSchema = t.Array(ColumnItemSchema)

export const LegacyJackson1ListIssueEventSchema = t.Array(IssueEventSchema)

export const LegacyJackson1ListIssueTypeWithStatusSchema = t.Array(IssueTypeWithStatusSchema)

export const LegacyJackson1ListProjectSchema = t.Array(ProjectSchema)

export const LegacyJackson1ListProjectComponentSchema = t.Array(ProjectComponentSchema)

export const ProjectRoleDetailsSchema = t.Object(
  {
    admin: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this role is the admin role for the project.',
        readOnly: true,
      }),
    ),
    default: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this role is the default role for the project.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the project role.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project role.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the project role.' })),
    roleConfigurable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the roles are configurable for this project.',
        readOnly: true,
      }),
    ),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL the project role details.', readOnly: true }),
    ),
    translatedName: t.Optional(
      t.String({ description: 'The translated name of the project role.' }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['DEFAULT', 'GUEST_ROLE', 'AI_AGENT_ROLE'], {
        description: 'The type of the project role. This is "DEFAULT" or "GUEST\\_ROLE".',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project role.' },
)

export const LegacyJackson1ListProjectRoleDetailsSchema = t.Array(ProjectRoleDetailsSchema)

export const ProjectTypeSchema = t.Object(
  {
    color: t.ReadonlyOptional(
      t.String({ description: 'The color of the project type.', readOnly: true }),
    ),
    descriptionI18nKey: t.ReadonlyOptional(
      t.String({ description: "The key of the project type's description.", readOnly: true }),
    ),
    formattedKey: t.ReadonlyOptional(
      t.String({ description: 'The formatted key of the project type.', readOnly: true }),
    ),
    icon: t.ReadonlyOptional(
      t.String({ description: 'The icon of the project type.', readOnly: true }),
    ),
    key: t.ReadonlyOptional(
      t.String({ description: 'The key of the project type.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project type.' },
)

export const LegacyJackson1ListProjectTypeSchema = t.Array(ProjectTypeSchema)

export const UserMigrationBeanSchema = t.Object(
  {
    accountId: t.Optional(t.String()),
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const LegacyJackson1ListUserMigrationBeanSchema = t.Array(UserMigrationBeanSchema)

export const LegacyJackson1ListVersionSchema = t.Array(VersionSchema)

export const WorklogSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserDetailsSchema),
    comment: t.Optional(t.Unknown()),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The datetime on which the worklog was created.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the worklog record.', readOnly: true }),
    ),
    issueId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the issue this worklog is for.', readOnly: true }),
    ),
    properties: t.Optional(
      t.Array(EntityPropertySchema, {
        description:
          'Details of properties for the worklog. Optional when creating or updating a worklog.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the worklog item.', readOnly: true }),
    ),
    started: t.Optional(
      t.Date({
        description:
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
      }),
    ),
    timeSpent: t.Optional(
      t.String({
        description:
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
      }),
    ),
    timeSpentSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
      }),
    ),
    updateAuthor: t.ReadonlyOptional(UserDetailsSchema),
    updated: t.ReadonlyOptional(
      t.Date({
        description: 'The datetime on which the worklog was last updated.',
        readOnly: true,
      }),
    ),
    visibility: t.Optional(VisibilitySchema),
  },
  { description: 'Details of a worklog.' },
)

export const LegacyJackson1ListWorklogSchema = t.Array(WorklogSchema)

export const LicensedApplicationSchema = t.Object(
  {
    id: t.Readonly(t.String({ description: 'The ID of the application.', readOnly: true })),
    plan: t.Readonly(
      t.UnionEnum(['UNLICENSED', 'FREE', 'PAID'], {
        description: 'The licensing plan.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a licensed Jira application.' },
)

export const LicenseSchema = t.Object(
  {
    applications: t.Readonly(
      t.Array(LicensedApplicationSchema, {
        description: 'The applications under this license.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a license for the Jira instance.' },
)

export const LicenseMetricSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The key of a specific license metric.' })),
    value: t.Optional(
      t.String({
        description:
          'The calculated value of a licence metric linked to the key. An example licence metric is the approximate number of user accounts.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A metric that provides insight into the active licence details',
  },
)

export const LimitExceededResponseBeanSchema = t.Object(
  {
    current_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    entity_type: t.Optional(t.String()),
    error_code: t.Optional(t.String()),
    limit_type: t.Optional(t.String()),
    max_allowed_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    message: t.Optional(t.String()),
    scope_id: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const LinkIssueRequestJsonBeanSchema = t.Object(
  {
    comment: t.Optional(CommentSchema),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    type: IssueLinkTypeSchema,
  },
  { additionalProperties: false },
)

export const LocaleSchema = t.Object(
  {
    locale: t.Optional(
      t.String({
        description:
          'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a locale.' },
)

export const WorkflowAssociationStatusMappingSchema = t.Object(
  { newStatusId: t.Optional(t.String()), oldStatusId: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const MappingsByIssueTypeOverrideSchema = t.Object(
  {
    issueTypeId: t.Optional(t.String()),
    statusMappings: t.Optional(t.Array(WorkflowAssociationStatusMappingSchema)),
  },
  {
    additionalProperties: false,
    description:
      "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
  },
)

export const MappingsByWorkflowSchema = t.Object(
  {
    newWorkflowId: t.String({ description: 'The ID of the new workflow.' }),
    oldWorkflowId: t.String({ description: 'The ID of the old workflow.' }),
    statusMappings: t.Array(WorkflowAssociationStatusMappingSchema, {
      description: 'The list of status mappings.',
    }),
  },
  {
    additionalProperties: false,
    description:
      "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
  },
)

export const MinimalFieldSchemeToFieldsPartialFailureSchema = t.Object(
  {
    error: t.Optional(t.String()),
    fieldId: t.String(),
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    success: t.Boolean(),
  },
  {
    additionalProperties: false,
    description:
      'Minimal partial failure result when updating field scheme to fields associations.',
  },
)

export const MinimalFieldSchemeToFieldsResponseSchema = t.Object(
  { results: t.Array(MinimalFieldSchemeToFieldsPartialFailureSchema, { uniqueItems: true }) },
  {
    additionalProperties: false,
    description: 'Minimal response for updating field scheme to fields associations.',
  },
)

export const MoveFieldBeanSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
      }),
    ),
    position: t.Optional(
      t.UnionEnum(['Earlier', 'Later', 'First', 'Last'], {
        description:
          "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const MultiIssueEntityPropertiesSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(IssueEntityPropertiesForMultiUpdateSchema, {
        description: 'A list of issue IDs and their respective properties.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  },
)

export const ResourceSchema = t.Object(
  {
    contentAsByteArray: t.Optional(t.Array(t.String({ format: 'byte' }))),
    description: t.Optional(t.String()),
    file: t.Optional(t.File()),
    filename: t.Optional(t.String()),
    inputStream: t.Optional(t.Object({})),
    open: t.Optional(t.Boolean()),
    readable: t.Optional(t.Boolean()),
    uri: t.Optional(t.String({ format: 'uri' })),
    url: t.Optional(t.String({ format: 'url' })),
  },
  { additionalProperties: false },
)

export const MultipartFileSchema = t.Object(
  {
    bytes: t.Optional(t.Array(t.String({ format: 'byte' }))),
    contentType: t.Optional(t.String()),
    empty: t.Optional(t.Boolean()),
    inputStream: t.Optional(t.Object({})),
    name: t.Optional(t.String()),
    originalFilename: t.Optional(t.String()),
    resource: t.Optional(ResourceSchema),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const MultipleCustomFieldValuesUpdateSchema = t.Object(
  {
    customField: t.String({
      description: 'The ID or key of the custom field. For example, `customfield_10010`.',
      writeOnly: true,
    }),
    issueIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
      description: 'The list of issue IDs.',
      writeOnly: true,
    }),
    value: t.Unknown(),
  },
  {
    additionalProperties: false,
    description: 'A custom field and its new value with a list of issue to update.',
    writeOnly: true,
  },
)

export const MultipleCustomFieldValuesUpdateDetailsSchema = t.Object(
  { updates: t.Optional(t.Array(MultipleCustomFieldValuesUpdateSchema)) },
  {
    additionalProperties: false,
    description: 'List of updates for a custom fields.',
    writeOnly: true,
  },
)

export const NewUserDetailsSchema = t.Object(
  {
    applicationKeys: t.Optional(t.Array(t.String(), { description: 'Deprecated, do not use.' })),
    displayName: t.Optional(
      t.String({
        description:
          'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      }),
    ),
    emailAddress: t.String({ description: 'The email address for the user.' }),
    key: t.Optional(
      t.String({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      }),
    ),
    products: t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Products the new user has access to. Valid products are: jira-core, jira-servicedesk, jira-product-discovery, jira-software. To create a user without product access, set this field to be an empty array.',
    }),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the user.', readOnly: true })),
  },
  { description: 'The user details.' },
)

export const RestrictedPermissionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
  },
  { description: 'Details of the permission.' },
)

export const NotificationRecipientsRestrictionsSchema = t.Object(
  {
    groupIds: t.Optional(
      t.Array(t.String(), {
        description: 'List of groupId memberships required to receive the notification.',
      }),
    ),
    groups: t.Optional(
      t.Array(GroupNameSchema, {
        description: 'List of group memberships required to receive the notification.',
      }),
    ),
    permissions: t.Optional(
      t.Array(RestrictedPermissionSchema, {
        description: 'List of permissions required to receive the notification.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Details of the group membership or permissions needed to receive the notification.',
  },
)

export const NotificationRecipientsSchema = t.Object(
  {
    assignee: t.Optional(
      t.Boolean({
        description: "Whether the notification should be sent to the issue's assignees.",
      }),
    ),
    groupIds: t.Optional(
      t.Array(t.String(), { description: 'List of groupIds to receive the notification.' }),
    ),
    groups: t.Optional(
      t.Array(GroupNameSchema, { description: 'List of groups to receive the notification.' }),
    ),
    reporter: t.Optional(
      t.Boolean({
        description: "Whether the notification should be sent to the issue's reporter.",
      }),
    ),
    users: t.Optional(
      t.Array(UserDetailsSchema, { description: 'List of users to receive the notification.' }),
    ),
    voters: t.Optional(
      t.Boolean({ description: "Whether the notification should be sent to the issue's voters." }),
    ),
    watchers: t.Optional(
      t.Boolean({
        description: "Whether the notification should be sent to the issue's watchers.",
      }),
    ),
  },
  { description: 'Details of the users and groups to receive the notification.' },
)

export const NotificationSchema = t.Object(
  {
    htmlBody: t.Optional(
      t.String({ description: 'The HTML body of the email notification for the issue.' }),
    ),
    restrict: t.Optional(NotificationRecipientsRestrictionsSchema),
    subject: t.Optional(
      t.String({
        description:
          'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
      }),
    ),
    textBody: t.Optional(
      t.String({ description: 'The plain text body of the email notification for the issue.' }),
    ),
    to: t.Optional(NotificationRecipientsSchema),
  },
  { description: 'Details about a notification.' },
)

export const NotificationEventSchema = t.Recursive((Self) =>
  t.Object(
    {
      description: t.Optional(t.String({ description: 'The description of the event.' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the event.' })),
      templateEvent: t.Optional(Self),
    },
    { additionalProperties: false, description: 'Details about a notification event.' },
  ),
)

export const NotificationSchemeEventSchema = t.Object(
  {
    event: t.Optional(NotificationEventSchema),
    notifications: t.Optional(t.Array(EventNotificationSchema)),
  },
  { additionalProperties: false, description: 'Details about a notification scheme event.' },
)

export const NotificationSchemeSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the notification scheme.' }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'Expand options that include additional notification scheme details in the response.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the notification scheme.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the notification scheme.' })),
    notificationSchemeEvents: t.Optional(
      t.Array(NotificationSchemeEventSchema, {
        description: 'The notification events and associated recipients.',
      }),
    ),
    projects: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The list of project IDs associated with the notification scheme.',
      }),
    ),
    scope: t.Optional(ScopeSchema),
    self: t.Optional(t.String()),
  },
  { additionalProperties: false, description: 'Details about a notification scheme.' },
)

export const NotificationSchemeAndProjectMappingJsonBeanSchema = t.Object(
  { notificationSchemeId: t.Optional(t.String()), projectId: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const NotificationSchemeIdSchema = t.Object(
  { id: t.Readonly(t.String({ description: 'The ID of a notification scheme.', readOnly: true })) },
  { description: 'The ID of a notification scheme.' },
)

export const OperationMessageSchema = t.Object(
  {
    message: t.String({ description: 'The human-readable message that describes the result.' }),
    statusCode: t.Integer({
      maximum: 9007199254740991,
      description: 'The status code of the response.',
    }),
  },
  { additionalProperties: false, example: { message: 'An example message.', statusCode: 200 } },
)

export const OrderOfCustomFieldOptionsSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        description:
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    customFieldOptionIds: t.Array(t.String({ writeOnly: true }), {
      description:
        'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
      writeOnly: true,
    }),
    position: t.Optional(
      t.UnionEnum(['First', 'Last'], {
        description:
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An ordered list of custom field option IDs and information on where to move them.',
  },
)

export const OrderOfIssueTypesSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        description:
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    issueTypeIds: t.Array(t.String({ writeOnly: true }), {
      description:
        'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
      writeOnly: true,
    }),
    position: t.Optional(
      t.UnionEnum(['First', 'Last'], {
        description:
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An ordered list of issue type IDs and information about where to move them.',
  },
)

export const PageBean2ComponentJsonBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ComponentJsonBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBean2FieldAssociationSchemeFieldSearchResultSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldAssociationSchemeFieldSearchResultSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBean2FieldAssociationSchemeProjectSearchResultSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldAssociationSchemeProjectSearchResultSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBean2GetFieldAssociationSchemeResponseSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(GetFieldAssociationSchemeResponseSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBean2GetProjectsWithFieldSchemesResponseSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(GetProjectsWithFieldSchemesResponseSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBean2JqlFunctionPrecomputationBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(JqlFunctionPrecomputationBeanSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const ProjectFieldBeanSchema = t.Object(
  {
    description: t.Optional(t.String()),
    fieldId: t.Optional(t.String()),
    isRequired: t.Optional(t.Boolean()),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PageBean2ProjectFieldBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ProjectFieldBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanBulkContextualConfigurationSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(BulkContextualConfigurationSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanChangelogSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ChangelogSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanCommentSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(CommentSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanComponentWithIssueCountSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ComponentWithIssueCountSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanContextSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ContextSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanContextDefaultValuesSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ContextDefaultValuesSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanContextForProjectAndIssueTypeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ContextForProjectAndIssueTypeSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanContextualConfigurationSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ContextualConfigurationSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanCustomFieldContextSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(CustomFieldContextSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanCustomFieldContextDefaultValueSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(CustomFieldContextDefaultValueSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanCustomFieldContextOptionSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(CustomFieldContextOptionSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanCustomFieldContextProjectMappingSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(CustomFieldContextProjectMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanDashboardSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(DashboardSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldConfigurationDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldConfigurationDetailsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldConfigurationIssueTypeItemSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldConfigurationIssueTypeItemSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldConfigurationItemSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldConfigurationItemSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldConfigurationSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldConfigurationSchemeSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldConfigurationSchemeProjectsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldConfigurationSchemeProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFieldProjectAssociationSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FieldProjectAssociationSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanFilterDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(FilterDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanGroupDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(GroupDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueFieldOptionSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueFieldOptionSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueSecurityLevelMemberSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueSecurityLevelMemberSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueSecuritySchemeToProjectMappingSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueSecuritySchemeToProjectMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeSchemeMappingSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeSchemeMappingSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeSchemeProjectsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeSchemeProjectsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeScreenSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeScreenSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeScreenSchemeItemSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeScreenSchemeItemSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeScreenSchemesProjectsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeScreenSchemesProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanIssueTypeToContextMappingSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(IssueTypeToContextMappingSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanNotificationSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(NotificationSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(NotificationSchemeAndProjectMappingJsonBeanSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanPrioritySchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(PrioritySchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PriorityWithSequenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the issue priority.' })),
    iconUrl: t.Optional(t.String({ description: 'The URL of the icon for the issue priority.' })),
    id: t.Optional(t.String({ description: 'The ID of the issue priority.' })),
    isDefault: t.Optional(t.Boolean({ description: 'Whether this priority is the default.' })),
    name: t.Optional(t.String({ description: 'The name of the issue priority.' })),
    self: t.Optional(t.String({ description: 'The URL of the issue priority.' })),
    sequence: t.Optional(t.String({ description: 'The sequence of the issue priority.' })),
    statusColor: t.Optional(
      t.String({ description: 'The color used to indicate the issue priority.' }),
    ),
  },
  { additionalProperties: false, description: 'An issue priority with sequence information.' },
)

export const PageBeanPriorityWithSequenceSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(PriorityWithSequenceSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanProjectDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ProjectDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = t.Object(
  {
    default: t.Optional(t.Boolean()),
    defaultPriorityId: t.Optional(
      t.String({ description: 'The ID of the default issue priority.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the priority scheme' })),
    id: t.String({ description: 'The ID of the priority scheme.' }),
    isDefault: t.Optional(t.Boolean({ writeOnly: true })),
    name: t.String({ description: 'The name of the priority scheme' }),
    priorities: t.Optional(PageBeanPriorityWithSequenceSchema),
    projects: t.Optional(PageBeanProjectDetailsSchema),
    self: t.Optional(t.String({ description: 'The URL of the priority scheme.' })),
  },
  { description: 'A priority scheme with paginated priorities and projects.' },
)

export const PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanProjectSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ProjectSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const ResolutionJsonBeanSchema = t.Object(
  {
    default: t.Optional(t.Boolean()),
    description: t.Optional(t.String()),
    iconUrl: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    self: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PageBeanResolutionJsonBeanSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ResolutionJsonBeanSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const ScreenSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the screen.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the screen.', readOnly: true })),
    scope: t.Optional(ScopeSchema),
  },
  { additionalProperties: false, description: 'A screen.' },
)

export const PageBeanScreenSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ScreenSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const ScreenTypesSchema = t.Object(
  {
    create: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the create screen.',
      }),
    ),
    default: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the default screen. Required when creating a screen scheme.',
    }),
    edit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the edit screen.',
      }),
    ),
    view: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the view screen.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  },
)

export const ScreenSchemeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the screen scheme.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the screen scheme.',
      }),
    ),
    issueTypeScreenSchemes: t.Optional(PageBeanIssueTypeScreenSchemeSchema),
    name: t.Optional(t.String({ description: 'The name of the screen scheme.' })),
    screens: t.Optional(ScreenTypesSchema),
  },
  { additionalProperties: false, description: 'A screen scheme.' },
)

export const PageBeanScreenSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ScreenSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const ScreenableTabSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the screen tab.',
        readOnly: true,
      }),
    ),
    name: t.String({
      description: 'The name of the screen tab. The maximum length is 255 characters.',
    }),
  },
  { additionalProperties: false, description: 'A screen tab.' },
)

export const ScreenWithTabSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the screen.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the screen.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the screen.', readOnly: true })),
    scope: t.Optional(ScopeSchema),
    tab: t.Optional(ScreenableTabSchema),
  },
  { additionalProperties: false, description: 'A screen with tab details.' },
)

export const PageBeanScreenWithTabSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(ScreenWithTabSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const SecurityLevelSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({
        description: 'The description of the issue level security item.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the issue level security item.', readOnly: true }),
    ),
    isDefault: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the issue level security item is the default.',
        readOnly: true,
      }),
    ),
    issueSecuritySchemeId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the issue level security scheme.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue level security item.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the issue level security item.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of an issue level security item.' },
)

export const PageBeanSecurityLevelSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(SecurityLevelSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const SecurityLevelMemberSchema = t.Object(
  {
    holder: t.Readonly(PermissionHolderSchema),
    id: t.Readonly(
      t.String({ description: 'The ID of the issue security level member.', readOnly: true }),
    ),
    issueSecurityLevelId: t.Readonly(
      t.String({ description: 'The ID of the issue security level.', readOnly: true }),
    ),
    issueSecuritySchemeId: t.Readonly(
      t.String({ description: 'The ID of the issue security scheme.', readOnly: true }),
    ),
    managed: t.Optional(t.Boolean({ writeOnly: true })),
  },
  { description: 'Issue security level member.' },
)

export const PageBeanSecurityLevelMemberSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(SecurityLevelMemberSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const SecuritySchemeWithProjectsSchema = t.Object(
  {
    defaultLevel: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The default level ID of the issue security scheme.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the issue security scheme.', readOnly: true }),
    ),
    id: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue security scheme.',
        readOnly: true,
      }),
    ),
    name: t.Readonly(
      t.String({ description: 'The name of the issue security scheme.', readOnly: true }),
    ),
    projectIds: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }), {
        uniqueItems: true,
        description: 'The list of project IDs associated with the issue security scheme.',
        readOnly: true,
      }),
    ),
    self: t.Readonly(
      t.String({ description: 'The URL of the issue security scheme.', readOnly: true }),
    ),
  },
  { description: 'Details about an issue security scheme.' },
)

export const PageBeanSecuritySchemeWithProjectsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(SecuritySchemeWithProjectsSchema, {
        description: 'The list of items.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanStringSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const UiModificationDetailsSchema = t.Object(
  {
    contexts: t.ReadonlyOptional(
      t.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        readOnly: true,
      }),
    ),
    data: t.ReadonlyOptional(
      t.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      }),
    ),
    id: t.Readonly(t.String({ description: 'The ID of the UI modification.', readOnly: true })),
    name: t.Readonly(
      t.String({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      }),
    ),
    self: t.Readonly(t.String({ description: 'The URL of the UI modification.', readOnly: true })),
  },
  { additionalProperties: false, description: 'The details of a UI modification.' },
)

export const PageBeanUiModificationDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(UiModificationDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanUserSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(UserSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanUserDetailsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(UserDetailsSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const UserKeySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
  },
  { additionalProperties: false, description: 'List of user account IDs.' },
)

export const PageBeanUserKeySchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(UserKeySchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanVersionSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(VersionSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const WebhookSchema = t.Object(
  {
    events: t.Array(
      t.UnionEnum(
        [
          'jira:issue_created',
          'jira:issue_updated',
          'jira:issue_deleted',
          'comment_created',
          'comment_updated',
          'comment_deleted',
          'issue_property_set',
          'issue_property_deleted',
          'sprint_created',
          'sprint_updated',
          'sprint_closed',
          'sprint_deleted',
          'sprint_started',
          'jira:version_released',
          'jira:version_unreleased',
          'jira:version_created',
          'jira:version_moved',
          'jira:version_updated',
          'jira:version_merged',
          'jira:version_deleted',
        ],
        { default: undefined },
      ),
      { description: 'The Jira events that trigger the webhook.' },
    ),
    expirationDate: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
        readOnly: true,
      }),
    ),
    fieldIdsFilter: t.Optional(
      t.Array(
        t.String({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
        {
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        },
      ),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the webhook.',
    }),
    issuePropertyKeysFilter: t.Optional(
      t.Array(
        t.String({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
        {
          description:
            'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        },
      ),
    ),
    jqlFilter: t.String({
      description: 'The JQL filter that specifies which issues the webhook is sent for.',
    }),
    url: t.String({ description: 'The URL that specifies where the webhooks are sent.' }),
  },
  { additionalProperties: false, description: 'A webhook.' },
)

export const PageBeanWebhookSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(WebhookSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PublishedWorkflowIdSchema = t.Object(
  {
    entityId: t.Optional(t.String({ description: 'The entity ID of the workflow.' })),
    name: t.String({ description: 'The name of the workflow.' }),
  },
  { additionalProperties: false, description: 'Properties that identify a published workflow.' },
)

export const WorkflowOperationsSchema = t.Object(
  {
    canDelete: t.Boolean({ description: 'Whether the workflow can be deleted.' }),
    canEdit: t.Boolean({ description: 'Whether the workflow can be updated.' }),
  },
  { additionalProperties: false, description: 'Operations allowed on a workflow' },
)

export const WorkflowSchemeIdNameSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the workflow scheme.' }),
    name: t.String({ description: 'The name of the workflow scheme.' }),
  },
  { additionalProperties: false, description: 'The ID and the name of the workflow scheme.' },
)

export const WorkflowStatusSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the issue status.' }),
    name: t.String({ description: 'The name of the status in the workflow.' }),
    properties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a workflow status.' },
)

export const WorkflowSimpleConditionSchema = t.Object(
  {
    configuration: t.Optional(
      t.Object({}, { description: 'EXPERIMENTAL. The configuration of the transition rule.' }),
    ),
    nodeType: t.String(),
    type: t.String({ description: 'The type of the transition rule.' }),
  },
  {
    description:
      'A workflow transition rule condition. This object returns `nodeType` as `simple`.',
  },
)

export const WorkflowCompoundConditionSchema = t.Recursive((Self) =>
  t.Object(
    {
      conditions: t.Array(
        t.Union([WorkflowSimpleConditionSchema, Self], {
          description: 'The workflow transition rule conditions tree.',
        }),
        { description: 'The list of workflow conditions.' },
      ),
      nodeType: t.String(),
      operator: t.UnionEnum(['AND', 'OR'], {
        description: 'The compound condition operator.',
        default: undefined,
      }),
    },
    {
      description:
        'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
    },
  ),
)

export const WorkflowConditionSchema = t.Union(
  [WorkflowSimpleConditionSchema, WorkflowCompoundConditionSchema],
  { description: 'The workflow transition rule conditions tree.' },
)

export const WorkflowTransitionRuleSchema = t.Object(
  {
    configuration: t.Optional(t.Unknown()),
    type: t.String({ description: 'The type of the transition rule.' }),
  },
  { additionalProperties: false, description: 'A workflow transition rule.' },
)

export const WorkflowRulesSchema = t.Object(
  {
    conditionsTree: t.Optional(WorkflowConditionSchema),
    postFunctions: t.Optional(
      t.Array(WorkflowTransitionRuleSchema, { description: 'The workflow post functions.' }),
    ),
    validators: t.Optional(
      t.Array(WorkflowTransitionRuleSchema, { description: 'The workflow validators.' }),
    ),
  },
  { additionalProperties: false, description: 'A collection of transition rules.' },
)

export const TransitionScreenDetailsSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the screen.' }),
    name: t.Optional(t.String({ description: 'The name of the screen.' })),
  },
  { additionalProperties: false, description: 'The details of a transition screen.' },
)

export const TransitionSchema = t.Object(
  {
    description: t.String({ description: 'The description of the transition.' }),
    from: t.Array(t.String({ description: 'The statuses the transition can start from.' }), {
      description: 'The statuses the transition can start from.',
    }),
    id: t.String({ description: 'The ID of the transition.' }),
    name: t.String({ description: 'The name of the transition.' }),
    properties: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The properties of the transition.' }),
    ),
    rules: t.Optional(WorkflowRulesSchema),
    screen: t.Optional(TransitionScreenDetailsSchema),
    to: t.String({ description: 'The status the transition goes to.' }),
    type: t.UnionEnum(['global', 'initial', 'directed'], {
      description: 'The type of the transition.',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'Details of a workflow transition.' },
)

export const WorkflowSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'The creation date of the workflow.' })),
    description: t.String({ description: 'The description of the workflow.' }),
    hasDraftWorkflow: t.Optional(
      t.Boolean({ description: 'Whether the workflow has a draft version.' }),
    ),
    id: PublishedWorkflowIdSchema,
    isDefault: t.Optional(t.Boolean({ description: 'Whether this is the default workflow.' })),
    operations: t.Optional(WorkflowOperationsSchema),
    projects: t.Optional(
      t.Array(ProjectDetailsSchema, {
        description: 'The projects the workflow is assigned to, through workflow schemes.',
      }),
    ),
    schemes: t.Optional(
      t.Array(WorkflowSchemeIdNameSchema, {
        description: 'The workflow schemes the workflow is assigned to.',
      }),
    ),
    statuses: t.Optional(
      t.Array(WorkflowStatusSchema, { description: 'The statuses of the workflow.' }),
    ),
    transitions: t.Optional(
      t.Array(TransitionSchema, { description: 'The transitions of the workflow.' }),
    ),
    updated: t.Optional(t.Date({ description: 'The last edited date of the workflow.' })),
  },
  { additionalProperties: false, description: 'Details about a workflow.' },
)

export const PageBeanWorkflowSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(WorkflowSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageBeanWorkflowSchemeSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(WorkflowSchemeSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const WorkflowIdSchema = t.Object(
  {
    draft: t.Optional(
      t.Boolean({
        description:
          "**Deprecated:** Whether the workflow is in the draft state. The 'draft' parameter will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).",
      }),
    ),
    name: t.String({ description: 'The name of the workflow.' }),
  },
  { additionalProperties: false, description: 'Properties that identify a workflow.' },
)

export const WorkflowTransitionRulesSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of conditions within the workflow.',
      }),
    ),
    postFunctions: t.Optional(
      t.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of post functions within the workflow.',
      }),
    ),
    validators: t.Optional(
      t.Array(AppWorkflowTransitionRuleSchema, {
        description: 'The list of validators within the workflow.',
      }),
    ),
    workflowId: WorkflowIdSchema,
  },
  { additionalProperties: false, description: 'A workflow with transition rules.' },
)

export const PageBeanWorkflowTransitionRulesSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether this is the last page.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    nextPage: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the page.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
    values: t.ReadonlyOptional(
      t.Array(WorkflowTransitionRulesSchema, { description: 'The list of items.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A page of items.' },
)

export const PageOfCommentsSchema = t.Object(
  {
    comments: t.ReadonlyOptional(
      t.Array(CommentSchema, { description: 'The list of comments.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A page of comments.' },
)

export const PageOfCreateMetaIssueTypeWithFieldSchema = t.Object(
  {
    fields: t.ReadonlyOptional(
      t.Array(FieldCreateMetadataSchema, {
        description: 'The collection of FieldCreateMetaBeans.',
        readOnly: true,
      }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items to return per page.',
        readOnly: true,
      }),
    ),
    results: t.Optional(t.Array(FieldCreateMetadataSchema)),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of items in all pages.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A page of CreateMetaIssueType with Field.' },
)

export const PageOfCreateMetaIssueTypesSchema = t.Object(
  {
    createMetaIssueType: t.Optional(
      t.Array(IssueTypeIssueCreateMetadataSchema, { writeOnly: true }),
    ),
    issueTypes: t.ReadonlyOptional(
      t.Array(IssueTypeIssueCreateMetadataSchema, {
        description: 'The list of CreateMetaIssueType.',
        readOnly: true,
      }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items to return per page.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of items in all pages.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A page of CreateMetaIssueTypes.' },
)

export const PageOfDashboardsSchema = t.Object(
  {
    dashboards: t.ReadonlyOptional(
      t.Array(DashboardSchema, { description: 'List of dashboards.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    next: t.ReadonlyOptional(
      t.String({ description: 'The URL of the next page of results, if any.', readOnly: true }),
    ),
    prev: t.ReadonlyOptional(
      t.String({ description: 'The URL of the previous page of results, if any.', readOnly: true }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page containing dashboard details.' },
)

export const PageOfStatusesSchema = t.Object(
  {
    isLast: t.Optional(t.Boolean({ description: 'Whether this is the last page.' })),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
      }),
    ),
    nextPage: t.Optional(t.String({ description: 'The URL of the next page of results, if any.' })),
    self: t.Optional(t.String({ description: 'The URL of this page.' })),
    startAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned on the page.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of items that satisfy the search.',
      }),
    ),
    values: t.Optional(t.Array(JiraStatusSchema, { description: 'The list of items.' })),
  },
  { additionalProperties: false },
)

export const PageOfWorklogsSchema = t.Object(
  {
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
    worklogs: t.ReadonlyOptional(
      t.Array(WorklogSchema, { description: 'List of worklogs.', readOnly: true }),
    ),
  },
  { description: 'Paginated list of worklog details' },
)

export const PageWithCursorGetPlanResponseForPageSchema = t.Object(
  {
    cursor: t.Optional(t.String()),
    last: t.Optional(t.Boolean()),
    nextPageCursor: t.Optional(t.String()),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    values: t.Optional(t.Array(GetPlanResponseForPageSchema)),
  },
  { additionalProperties: false },
)

export const PageWithCursorGetTeamResponseForPageSchema = t.Object(
  {
    cursor: t.Optional(t.String()),
    last: t.Optional(t.Boolean()),
    nextPageCursor: t.Optional(t.String()),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    values: t.Optional(t.Array(GetTeamResponseForPageSchema)),
  },
  { additionalProperties: false },
)

export const PaginatedResponseCommentSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    results: t.Optional(t.Array(CommentSchema)),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PaginatedResponseFieldCreateMetadataSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    results: t.Optional(t.Array(FieldCreateMetadataSchema)),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PaginatedResponseIssueTypeIssueCreateMetadataSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    results: t.Optional(t.Array(IssueTypeIssueCreateMetadataSchema)),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const ParameterRemovalDetailsSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(t.String({ description: 'Set of parameter names to remove' }), {
        uniqueItems: true,
        description: 'Set of parameter names to remove',
      }),
    ),
    schemeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID of the field scheme',
      }),
    ),
    workTypeIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Set of work type (issue type) IDs',
        }),
        { uniqueItems: true, description: 'Set of work type (issue type) IDs' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ParsedJqlQuerySchema = t.Object(
  {
    errors: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description: 'The list of syntax or validation errors.',
      }),
    ),
    query: t.String({ description: 'The JQL query that was parsed and validated.' }),
    structure: t.Optional(JqlQuerySchema),
    warnings: t.Optional(
      t.Array(t.String(), { uniqueItems: true, description: 'The list of warning messages' }),
    ),
  },
  { additionalProperties: false, description: 'Details of a parsed JQL query.' },
)

export const ParsedJqlQueriesSchema = t.Object(
  { queries: t.Array(ParsedJqlQuerySchema, { description: 'A list of parsed JQL queries.' }) },
  { additionalProperties: false, description: 'A list of parsed JQL queries.' },
)

export const PermissionGrantSchema = t.Object(
  {
    holder: t.Optional(PermissionHolderSchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the permission granted details.',
        readOnly: true,
      }),
    ),
    permission: t.Optional(
      t.String({
        description:
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of the permission granted details.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details about a permission granted to a user or group.' },
)

export const PermissionGrantsSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description:
          'Expand options that include additional permission grant details in the response.',
        readOnly: true,
      }),
    ),
    permissions: t.ReadonlyOptional(
      t.Array(PermissionGrantSchema, { description: 'Permission grants list.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of permission grants.' },
)

export const PermissionSchemeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A description for the permission scheme.' })),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'The expand options available for the permission scheme.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the permission scheme.',
        readOnly: true,
      }),
    ),
    name: t.String({ description: 'The name of the permission scheme. Must be unique.' }),
    permissions: t.Optional(
      t.Array(PermissionGrantSchema, {
        description:
          'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
      }),
    ),
    scope: t.Optional(ScopeSchema),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the permission scheme.', readOnly: true }),
    ),
  },
  { description: 'Details of a permission scheme.' },
)

export const PermissionSchemesSchema = t.Object(
  {
    permissionSchemes: t.ReadonlyOptional(
      t.Array(PermissionSchemeSchema, { description: 'Permission schemes list.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of all permission schemes.' },
)

export const UserPermissionSchema = t.Object(
  {
    deprecatedKey: t.Optional(
      t.Boolean({
        description:
          'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the permission.' })),
    havePermission: t.Optional(
      t.Boolean({
        description: 'Whether the permission is available to the user in the queried context.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the permission.' })),
    type: t.Optional(
      t.UnionEnum(['GLOBAL', 'PROJECT'], {
        description: 'The type of the permission.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details of a permission and its availability to a user.' },
)

export const PermissionsSchema = t.Object(
  {
    permissions: t.ReadonlyOptional(
      t.Record(t.String(), UserPermissionSchema, {
        description: 'List of permissions.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about permissions.' },
)

export const PermissionsKeysBeanSchema = t.Object(
  { permissions: t.Array(t.String(), { description: 'A list of permission keys.' }) },
  { additionalProperties: false },
)

export const ProjectIdentifierBeanSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the project.', readOnly: true })),
  },
  { additionalProperties: false, description: 'The identifiers for a project.' },
)

export const PermittedProjectsSchema = t.Object(
  {
    projects: t.ReadonlyOptional(
      t.Array(ProjectIdentifierBeanSchema, { description: 'A list of projects.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A list of projects in which a user is granted permissions.',
  },
)

export const PolicySummarySchema = t.Object(
  {
    appliedProjectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ),
    id: t.Optional(t.String()),
    isDefault: t.Optional(t.Boolean()),
    policyDescription: t.Optional(t.String()),
    policyName: t.Optional(t.String()),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PolicySummaryResponseSchema = t.Object(
  {
    isLast: t.Optional(t.Boolean()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nextPageCursor: t.Optional(t.String()),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    values: t.Optional(t.Array(PolicySummarySchema)),
  },
  { additionalProperties: false },
)

export const PreviewRuleConfigurationSchema = t.Union([
  t.Object(
    {
      id: t.Optional(
        t.String({
          description:
            'A transient identifier for this element, unique within this response but not guaranteed to stable across requests.',
        }),
      ),
      parameters: t.Optional(
        t.Record(t.String(), t.String({ description: 'The parameters of the rule.' }), {
          description: 'The parameters of the rule.',
        }),
      ),
      ruleKey: t.Optional(t.String({ description: 'The rule key of the rule.' })),
    },
    { additionalProperties: false, description: 'Rule configuration for workflow transitions.' },
  ),
  t.Null(),
])

export const PreviewConditionGroupConfigurationSchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      {
        conditionGroups: t.Optional(
          t.Array(Self, { description: 'The nested conditions of the condition group.' }),
        ),
        conditions: t.Optional(
          t.Array(PreviewRuleConfigurationSchema, { description: 'The rules for this condition.' }),
        ),
        operation: t.Optional(
          t.UnionEnum(['ANY', 'ALL'], {
            description:
              'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
            default: undefined,
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Condition group configuration for workflow transitions.',
      },
    ),
    t.Null(),
  ]),
)

export const PreviewTriggerSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the trigger.' })),
    ruleKey: t.Optional(t.String({ description: 'The key of the trigger rule.' })),
  },
  { additionalProperties: false, description: 'Trigger configuration for workflow transitions.' },
)

export const PriorityIdSchema = t.Object(
  { id: t.Readonly(t.String({ description: 'The ID of the issue priority.', readOnly: true })) },
  { description: 'The ID of an issue priority.' },
)

export const PrioritySchemeChangesWithoutMappingsSchema = t.Object(
  {
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
      description: 'Affected entity ids.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, writeOnly: true },
)

export const TaskProgressBeanJsonNodeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the task.' })),
    elapsedRuntime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was finished.',
      }),
    ),
    id: t.String({ description: 'The ID of the task.' }),
    lastUpdate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: t.Optional(t.String({ description: 'Information about the progress of the task.' })),
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The progress of the task, as a percentage complete.',
    }),
    result: t.Optional(JsonNodeSchema),
    self: t.String({ format: 'uri', description: 'The URL of the task.' }),
    started: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was started.',
      }),
    ),
    status: t.UnionEnum(
      ['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'],
      { description: 'The status of the task.', default: undefined },
    ),
    submitted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task was submitted.',
    }),
    submittedBy: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who submitted the task.',
    }),
  },
  { additionalProperties: false, description: 'Details about a task.' },
)

export const PrioritySchemeIdSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the priority scheme.', readOnly: true }),
    ),
    task: t.ReadonlyOptional(TaskProgressBeanJsonNodeSchema),
  },
  { additionalProperties: false, description: 'The ID of a priority scheme.' },
)

export const ProjectAndIssueTypePairSchema = t.Object(
  {
    issueTypeId: t.String({ description: 'The ID of the issue type.' }),
    projectId: t.String({ description: 'The ID of the project.' }),
  },
  {
    additionalProperties: false,
    description: 'A project and issueType ID pair that identifies a status mapping.',
  },
)

export const ProjectArchetypeSchema = t.Object(
  {
    realType: t.Optional(
      t.UnionEnum(
        ['BUSINESS', 'SOFTWARE', 'PRODUCT_DISCOVERY', 'SERVICE_DESK', 'CUSTOMER_SERVICE', 'OPS'],
        { default: undefined },
      ),
    ),
    style: t.Optional(t.UnionEnum(['classic', 'next-gen'], { default: undefined })),
    type: t.Optional(
      t.UnionEnum(
        ['BUSINESS', 'SOFTWARE', 'PRODUCT_DISCOVERY', 'SERVICE_DESK', 'CUSTOMER_SERVICE', 'OPS'],
        { default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ProjectAvatarsSchema = t.Object(
  {
    custom: t.ReadonlyOptional(
      t.Array(AvatarSchema, {
        description: 'List of avatars added to Jira. These avatars may be deleted.',
        readOnly: true,
      }),
    ),
    system: t.ReadonlyOptional(
      t.Array(AvatarSchema, {
        description: 'List of avatars included with Jira. These avatars cannot be deleted.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'List of project avatars.' },
)

export const ProjectCustomTemplateCreateRequestDTOSchema = t.Object(
  {
    details: t.Optional(CustomTemplatesProjectDetailsSchema),
    template: t.Optional(CustomTemplateRequestDTOSchema),
  },
  {
    additionalProperties: false,
    description: 'Request to create a project using a custom template',
  },
)

export const ProjectDataPolicySchema = t.Object(
  {
    anyContentBlocked: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the project contains any content inaccessible to the requesting application.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about data policy.' },
)

export const ProjectWithDataPolicySchema = t.Object(
  {
    dataPolicy: t.ReadonlyOptional(ProjectDataPolicySchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The project ID.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about data policies for a project.' },
)

export const ProjectDataPoliciesSchema = t.Object(
  {
    projectDataPolicies: t.ReadonlyOptional(
      t.Array(ProjectWithDataPolicySchema, {
        description: 'List of projects with data policies.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about data policies for a list of projects.',
  },
)

export const ProjectEmailAddressSchema = t.Object(
  {
    emailAddress: t.Optional(t.String({ description: 'The email address.' })),
    emailAddressStatus: t.Optional(
      t.Array(t.String(), {
        description: 'When using a custom domain, the status of the email address.',
      }),
    ),
  },
  { additionalProperties: false, description: "A project's sender email address." },
)

export const ProjectFeatureStateSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'COMING_SOON'], {
        description: 'The feature state.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of the feature state.' },
)

export const ProjectIdAssociationContextSchema = t.Intersect([
  AssociationContextObjectSchema,
  t.Object({ identifier: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
])

export const ProjectIdentifiersSchema = t.Object(
  {
    id: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the created project.',
        readOnly: true,
      }),
    ),
    key: t.Readonly(t.String({ description: 'The key of the created project.', readOnly: true })),
    self: t.Readonly(
      t.String({ format: 'uri', description: 'The URL of the created project.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Identifiers for a project.' },
)

export const ProjectIdsSchema = t.Object(
  {
    projectIds: t.Array(t.String({ writeOnly: true }), {
      description: 'The IDs of projects.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'A list of project IDs.' },
)

export const ProjectIssueSecurityLevelsSchema = t.Object(
  {
    levels: t.Readonly(
      t.Array(SecurityLevelSchema, {
        description: 'Issue level security items list.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'List of issue level security items in a project.' },
)

export const ProjectIssueTypesHierarchyLevelSchema = t.Object(
  {
    entityId: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description:
          'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        readOnly: true,
      }),
    ),
    issueTypes: t.ReadonlyOptional(
      t.Array(IssueTypeInfoSchema, {
        description: 'The list of issue types in the hierarchy level.',
        readOnly: true,
      }),
    ),
    level: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The level of the issue type hierarchy level.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue type hierarchy level.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details of an issue type hierarchy level.' },
)

export const ProjectIssueTypeHierarchySchema = t.Object(
  {
    hierarchy: t.ReadonlyOptional(
      t.Array(ProjectIssueTypesHierarchyLevelSchema, {
        description: 'Details of an issue type hierarchy level.',
        readOnly: true,
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the project.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The hierarchy of issue types within a project.' },
)

export const ProjectIssueTypeMappingSchema = t.Object(
  {
    issueTypeId: t.String({ description: 'The ID of the issue type.', writeOnly: true }),
    projectId: t.String({ description: 'The ID of the project.', writeOnly: true }),
  },
  {
    additionalProperties: false,
    description: 'The project and issue type mapping.',
    writeOnly: true,
  },
)

export const ProjectIssueTypeMappingsSchema = t.Object(
  {
    mappings: t.Array(ProjectIssueTypeMappingSchema, {
      description: 'The project and issue type mappings.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The project and issue type mappings.' },
)

export const ProjectIssueTypeQueryContextSchema = t.Object(
  {
    issueTypes: t.Optional(
      t.Array(t.String({ description: 'The set of issue type IDs.' }), {
        description: 'The set of issue type IDs.',
      }),
    ),
    project: t.Optional(t.String({ description: 'The ID of the project.' })),
  },
  {
    additionalProperties: false,
    description: 'Project and issue type context for workflow queries made using issue types.',
  },
)

export const ProjectRoleActorsUpdateBeanSchema = t.Object(
  {
    categorisedActors: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description:
          'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ProjectTemplateKeySchema = t.Object(
  { key: t.Optional(t.String()), uuid: t.Optional(t.String({ format: 'uuid' })) },
  { additionalProperties: false },
)

export const ProjectTemplateModelSchema = t.Object(
  {
    archetype: t.Optional(ProjectArchetypeSchema),
    defaultBoardView: t.Optional(t.String()),
    description: t.Optional(t.String()),
    liveTemplateProjectIdReference: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    name: t.Optional(t.String()),
    projectTemplateKey: t.Optional(ProjectTemplateKeySchema),
    snapshotTemplate: t.Optional(t.Record(t.String(), t.Unknown())),
    templateGenerationOptions: t.Optional(CustomTemplateOptionsSchema),
    type: t.Optional(t.UnionEnum(['LIVE', 'SNAPSHOT'], { default: undefined })),
  },
  { additionalProperties: false },
)

export const ProjectUsageSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The project ID.' })) },
  { additionalProperties: false, description: 'The project.' },
)

export const ProjectUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Page token for the next page of project usages.' }),
    ),
    values: t.Optional(t.Array(ProjectUsageSchema, { description: 'The list of projects.' })),
  },
  { additionalProperties: false, description: 'A page of projects.' },
)

export const PropertyKeySchema = t.Object(
  {
    key: t.ReadonlyOptional(t.String({ description: 'The key of the property.', readOnly: true })),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the property.', readOnly: true })),
  },
  { additionalProperties: false, description: 'Property key details.' },
)

export const PropertyKeysSchema = t.Object(
  {
    keys: t.ReadonlyOptional(
      t.Array(PropertyKeySchema, { description: 'Property key details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of property keys.' },
)

export const StatusMappingSchema = t.Object(
  {
    issueTypeId: t.String({ description: 'The ID of the issue type.' }),
    newStatusId: t.String({ description: 'The ID of the new status.' }),
    statusId: t.String({ description: 'The ID of the status.' }),
  },
  {
    additionalProperties: false,
    description: 'Details about the mapping from a status to a new status for an issue type.',
  },
)

export const PublishDraftWorkflowSchemeSchema = t.Object(
  {
    statusMappings: t.Optional(
      t.Array(StatusMappingSchema, {
        uniqueItems: true,
        description: 'Mappings of statuses to new statuses for issue types.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about the status mappings for publishing a draft workflow scheme.',
  },
)

export const RedactionJobStatusResponseSchema = t.Object(
  {
    bulkRedactionResponse: t.Optional(BulkRedactionResponseSchema),
    jobStatus: t.Optional(
      t.UnionEnum(['PENDING', 'IN_PROGRESS', 'COMPLETED'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const StatusSchema = t.Object(
  {
    icon: t.Optional(IconSchema),
    resolved: t.Optional(
      t.Boolean({
        description:
          'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
      }),
    ),
  },
  { description: 'The status of the item.' },
)

export const RemoteObjectSchema = t.Object(
  {
    icon: t.Optional(IconSchema),
    status: t.Optional(StatusSchema),
    summary: t.Optional(t.String({ description: 'The summary details of the item.' })),
    title: t.String({ description: 'The title of the item.' }),
    url: t.String({ description: 'The URL of the item.' }),
  },
  { description: 'The linked item.' },
)

export const RemoteIssueLinkSchema = t.Object(
  {
    application: t.Optional(ApplicationSchema),
    globalId: t.Optional(
      t.String({
        description: 'The global ID of the link, such as the ID of the item on the remote system.',
      }),
    ),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The ID of the link.' }),
    ),
    object: t.Optional(RemoteObjectSchema),
    relationship: t.Optional(
      t.String({
        description: 'Description of the relationship between the issue and the linked item.',
      }),
    ),
    self: t.Optional(t.String({ format: 'uri', description: 'The URL of the link.' })),
  },
  { additionalProperties: false, description: 'Details of an issue remote link.' },
)

export const RemoteIssueLinkIdentifiesSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the remote issue link, such as the ID of the item on the remote system.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the remote issue link.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of the identifiers for a created or updated remote issue link.',
  },
)

export const RemoteIssueLinkRequestSchema = t.Object(
  {
    application: t.Optional(ApplicationSchema),
    globalId: t.Optional(
      t.String({
        description:
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
      }),
    ),
    object: RemoteObjectSchema,
    relationship: t.Optional(
      t.String({
        description:
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
      }),
    ),
  },
  { description: 'Details of a remote issue link.' },
)

export const RemoveFieldAssociationsRequestItemSchema = t.Object(
  {
    schemeIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Set of scheme IDs from which to remove field associations',
      }),
      {
        uniqueItems: true,
        description: 'Set of scheme IDs from which to remove field associations',
      },
    ),
  },
  {
    additionalProperties: false,
    description: 'Request item for removing field associations.',
    writeOnly: true,
  },
)

export const RemoveFieldParametersResultErrorSchema = t.Object(
  { code: t.Optional(t.String()), message: t.Optional(t.String()) },
  { additionalProperties: false, description: 'Error during remove field parameters operation.' },
)

export const SuccessOrErrorResultsSchema = t.Object(
  {
    error: t.Optional(RemoveFieldParametersResultErrorSchema),
    fieldId: t.Optional(t.String()),
    schemeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
    workTypeIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
  },
  { additionalProperties: false },
)

export const RemoveFieldParametersResultSchema = t.Object(
  { results: t.Optional(t.Array(SuccessOrErrorResultsSchema)) },
  { additionalProperties: false, description: 'Result of remove field parameters operation.' },
)

export const SimpleErrorCollectionSchema = t.Object(
  {
    errorMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      }),
    ),
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      }),
    ),
    httpStatusCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const RemoveOptionFromIssuesResultSchema = t.Object(
  {
    errors: t.Optional(SimpleErrorCollectionSchema),
    modifiedIssues: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The IDs of the modified issues.',
      }),
    ),
    unmodifiedIssues: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The IDs of the unchanged issues, those issues where errors prevent modification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReorderIssuePrioritiesSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        description: "The ID of the priority. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: t.Array(t.String({ writeOnly: true }), {
      description: 'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: t.Optional(
      t.String({
        description:
          "The position for issue priorities to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Change the order of issue priorities.' },
)

export const ReorderIssueResolutionsRequestSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        description: "The ID of the resolution. Required if `position` isn't provided.",
        writeOnly: true,
      }),
    ),
    ids: t.Array(t.String({ writeOnly: true }), {
      description:
        'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
      writeOnly: true,
    }),
    position: t.Optional(
      t.String({
        description:
          "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Change the order of issue resolutions.' },
)

export const RequiredMappingByIssueTypeSchema = t.Object(
  {
    issueTypeId: t.Optional(t.String({ description: 'The ID of the issue type.' })),
    statusIds: t.Optional(
      t.Array(t.String({ description: 'The status IDs requiring mapping.' }), {
        uniqueItems: true,
        description: 'The status IDs requiring mapping.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The list of required status mappings by issue type.',
  },
)

export const RequiredMappingByWorkflowsSchema = t.Object(
  {
    sourceWorkflowId: t.Optional(t.String({ description: 'The ID of the source workflow.' })),
    statusIds: t.Optional(
      t.Array(t.String({ description: 'The status IDs requiring mapping.' }), {
        uniqueItems: true,
        description: 'The status IDs requiring mapping.',
      }),
    ),
    targetWorkflowId: t.Optional(t.String({ description: 'The ID of the target workflow.' })),
  },
  { additionalProperties: false, description: 'The list of required status mappings by workflow.' },
)

export const ResolutionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the issue resolution.' })),
    id: t.Optional(t.String({ description: 'The ID of the issue resolution.' })),
    name: t.Optional(t.String({ description: 'The name of the issue resolution.' })),
    self: t.Optional(t.String({ format: 'uri', description: 'The URL of the issue resolution.' })),
  },
  { additionalProperties: false, description: 'Details of an issue resolution.' },
)

export const ResolutionIdSchema = t.Object(
  { id: t.Readonly(t.String({ description: 'The ID of the issue resolution.', readOnly: true })) },
  { description: 'The ID of an issue resolution.' },
)

export const RichTextSchema = t.Object({
  empty: t.Optional(t.Boolean()),
  emptyAdf: t.Optional(t.Boolean()),
  finalised: t.Optional(t.Boolean()),
  valueSet: t.Optional(t.Boolean()),
})

export const SanitizedJqlQuerySchema = t.Object(
  {
    accountId: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          description: 'The account ID of the user for whom sanitization was performed.',
        }),
        t.Null(),
      ]),
    ),
    errors: t.Optional(ErrorCollectionSchema),
    initialQuery: t.Optional(t.String({ description: 'The initial query.' })),
    sanitizedQuery: t.Optional(
      t.Union([
        t.String({ description: 'The sanitized query, if there were no errors.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Details of the sanitized JQL query.' },
)

export const SanitizedJqlQueriesSchema = t.Object(
  {
    queries: t.Optional(
      t.Array(SanitizedJqlQuerySchema, { description: 'The list of sanitized JQL queries.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The sanitized JQL queries for the given account IDs.',
  },
)

export const SaveProjectTemplateRequestSchema = t.Object(
  {
    projectId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the target project',
      }),
    ),
    templateGenerationOptions: t.Optional(CustomTemplateOptionsSchema),
    templateType: t.Optional(
      t.UnionEnum(['LIVE', 'SNAPSHOT'], {
        description: 'The type of the template: LIVE | SNAPSHOT',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The request details to generate template from a project',
  },
)

export const SaveTemplateRequestSchema = t.Object(
  {
    templateDescription: t.Optional(
      t.String({ maxLength: 150, description: 'The description of the template' }),
    ),
    templateFromProjectRequest: t.Optional(SaveProjectTemplateRequestSchema),
    templateName: t.Optional(t.String({ maxLength: 50, description: 'The name of the template' })),
  },
  { additionalProperties: false, description: 'Request to save a custom template' },
)

export const SaveTemplateResponseSchema = t.Object(
  { projectTemplateKey: t.Optional(ProjectTemplateKeySchema) },
  { additionalProperties: false },
)

export const ScreenDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      description:
        'The name of the screen. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'Details of a screen.' },
)

export const ScreenSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      description:
        'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
      writeOnly: true,
    }),
    screens: ScreenTypesSchema,
  },
  { additionalProperties: false, description: 'Details of a screen scheme.' },
)

export const ScreenSchemeIdSchema = t.Object(
  {
    id: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the screen scheme.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The ID of a screen scheme.' },
)

export const ScreenableFieldSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the screen tab field.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
      }),
    ),
  },
  { additionalProperties: false, description: 'A screen tab field.' },
)

export const SearchAndReconcileRequestBeanSchema = t.Object(
  {
    expand: t.Optional(
      t.String({
        description:
          'Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a comma-delimited string of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field\'s value, with the highest numbered item representing the most recent version.\n\nExamples: `"names,changelog"` Returns the display name of each field as well as a list of recent updates to an issue.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of fields to return for each issue. Use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  `id` Returns only issue IDs.\n *  Any issue field, prefixed with a dash to exclude.\n\nThe default is `id`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: By default, this resource returns IDs only. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      }),
    ),
    fieldsByKeys: t.Optional(
      t.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    includeArchivedProjects: t.Optional(
      t.Boolean({
        description:
          'Whether to also return issues that belong to archived projects. Archived projects are excluded by default. Requires *Browse projects* permission on the archived project. The default is `false`.',
      }),
    ),
    jql: t.Optional(
      t.String({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.\n\n *  Example of an unbounded query: `order by key desc`.\n *  Example of a bounded query: `assignee = currentUser() order by key`.\n\nAdditionally, `orderBy` clause can contain a maximum of 7 fields.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of items to return per page. To manage page size, API may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only. It returns max 5000 issues.',
        default: 50,
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      }),
    ),
    properties: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      }),
    ),
    reconcileIssues: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'Strong consistency issue ids to be reconciled with search results. Accepts max 50 ids. This list of ids should be consistent with each paginated request across different pages.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchWarningLimitDetailsSchema = t.Object(
  {
    actual: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The actual number of arguments supplied that exceeded the limit.',
        readOnly: true,
      }),
    ),
    arguments: t.ReadonlyOptional(
      t.String({ description: 'The arguments passed to the JQL clause.', readOnly: true }),
    ),
    clause: t.ReadonlyOptional(
      t.String({
        description: 'The JQL clause that triggered the limit, e.g. issueHistory().',
        readOnly: true,
      }),
    ),
    limit: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of arguments allowed for the clause.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Experimental. Structured details about a JQL clause exceeding its argument limit.',
  },
)

export const SearchWarningSchema = t.Object(
  {
    details: t.Optional(SearchWarningLimitDetailsSchema),
    message: t.ReadonlyOptional(
      t.String({
        description:
          'A human-readable explanation of the warning suitable for surfacing to end users.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description: 'The type of warning, e.g. CLAUSE\\_LIMIT\\_EXCEEDED.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Experimental. A warning returned alongside successful search results.',
  },
)

export const SearchAndReconcileResultsSchema = t.Object(
  {
    isLast: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(IssueBeanSchema, {
        description: 'The list of issues found by the search or reconsiliation.',
        readOnly: true,
      }),
    ),
    names: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description: 'The ID and name of each field in the search results.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page this token will be null. This token will expire in 7 days.',
        readOnly: true,
      }),
    ),
    schema: t.ReadonlyOptional(
      t.Record(t.String(), JsonTypeBeanSchema, {
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      }),
    ),
    warnings: t.ReadonlyOptional(
      t.Array(SearchWarningSchema, {
        description:
          'Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and may be absent, empty, or change shape without notice until generally available.',
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The result of a JQL search with issues reconsilation.',
  },
)

export const SearchAutoCompleteFilterSchema = t.Object(
  {
    includeCollapsedFields: t.Optional(
      t.Boolean({
        description: 'Include collapsed fields for fields that have non-unique names.',
        default: false,
      }),
    ),
    projectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'List of project IDs used to filter the visible field details returned.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of how to filter and list search auto complete information.',
  },
)

export const SearchRequestBeanSchema = t.Object(
  {
    expand: t.Optional(
      t.Array(t.String(), {
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      }),
    ),
    fieldsByKeys: t.Optional(
      t.Boolean({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      }),
    ),
    jql: t.Optional(
      t.String({ description: 'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.' }),
    ),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items to return per page.',
        default: 50,
      }),
    ),
    properties: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      }),
    ),
    startAt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the first item to return in the page of results (page offset). The base index is `0`.',
      }),
    ),
    validateQuery: t.Optional(
      t.UnionEnum(['strict', 'warn', 'none', 'true', 'false'], {
        description:
          'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchResultsSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description:
          'Expand options that include additional search result details in the response.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(IssueBeanSchema, {
        description: 'The list of issues found by the search.',
        readOnly: true,
      }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    names: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description: 'The ID and name of each field in the search results.',
        readOnly: true,
      }),
    ),
    schema: t.ReadonlyOptional(
      t.Record(t.String(), JsonTypeBeanSchema, {
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
    warningMessages: t.ReadonlyOptional(
      t.Array(t.String({ readOnly: true }), {
        description: 'Any warnings related to the JQL query.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The result of a JQL search.' },
)

export const SecuritySchemeSchema = t.Object(
  {
    defaultSecurityLevelId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the default security level.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the issue security scheme.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the issue security scheme.',
        readOnly: true,
      }),
    ),
    levels: t.Optional(t.Array(SecurityLevelSchema)),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue security scheme.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the issue security scheme.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a security scheme.' },
)

export const SecuritySchemeIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({ description: 'The ID of the issue security scheme.', readOnly: true }),
    ),
  },
  { description: 'The ID of the issue security scheme.' },
)

export const SecuritySchemeMembersRequestSchema = t.Object(
  {
    members: t.Optional(
      t.Array(SecuritySchemeLevelMemberBeanSchema, {
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details of issue security scheme level new members.',
  },
)

export const SecuritySchemesSchema = t.Object(
  {
    issueSecuritySchemes: t.ReadonlyOptional(
      t.Array(SecuritySchemeSchema, { description: 'List of security schemes.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of security schemes.' },
)

export const ServerInformationSchema = t.Object(
  {
    baseUrl: t.Optional(t.String({ description: 'The base URL of the Jira instance.' })),
    buildDate: t.Optional(
      t.Date({ description: 'The timestamp when the Jira version was built.' }),
    ),
    buildNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The build number of the Jira version.',
      }),
    ),
    deploymentType: t.Optional(
      t.String({
        description: 'The type of server deployment. This is always returned as *Cloud*.',
      }),
    ),
    displayUrl: t.Optional(t.String({ description: 'The display URL of the Jira instance.' })),
    displayUrlConfluence: t.Optional(t.String({ description: 'The display URL of Confluence.' })),
    displayUrlServicedeskHelpCenter: t.Optional(
      t.String({ description: 'The display URL of the Servicedesk Help Center.' }),
    ),
    healthChecks: t.Optional(
      t.Array(HealthCheckResultSchema, {
        description: 'Jira instance health check results. Deprecated and no longer returned.',
      }),
    ),
    scmInfo: t.Optional(t.String({ description: 'The unique identifier of the Jira version.' })),
    serverTime: t.Optional(
      t.Date({ description: 'The time in Jira when this request was responded to.' }),
    ),
    serverTimeZone: t.Optional(
      t.String({
        description:
          'The default timezone of the Jira server. In a format known as Olson Time Zones, IANA Time Zones or TZ Database Time Zones.',
      }),
    ),
    serverTitle: t.Optional(t.String({ description: 'The name of the Jira instance.' })),
    version: t.Optional(t.String({ description: 'The version of Jira.' })),
    versionNumbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'The major, minor, and revision version numbers of the Jira version.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about the Jira instance.' },
)

export const ServiceManagementNavigationInfoSchema = t.Object({
  queueCategory: t.Optional(t.String()),
  queueId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  queueName: t.Optional(t.String()),
})

export const ServiceRegistryTierSchema = t.Object({
  description: t.Optional(t.Union([t.String({ description: 'tier description' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', description: 'tier ID' })),
  level: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'tier level' })),
  name: t.Optional(t.Union([t.String({ description: 'tier name' }), t.Null()])),
  nameKey: t.Optional(
    t.String({ example: 'service-registry.tier1.name', description: 'name key of the tier' }),
  ),
})

export const ServiceRegistrySchema = t.Object({
  description: t.Optional(t.Union([t.String({ description: 'service description' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', description: 'service ID' })),
  name: t.Optional(t.String({ description: 'service name' })),
  organizationId: t.Optional(t.String({ description: 'organization ID' })),
  revision: t.Optional(t.String({ description: 'service revision' })),
  serviceTier: t.Optional(ServiceRegistryTierSchema),
})

export const SetDefaultLevelsRequestSchema = t.Object(
  {
    defaultValues: t.Array(DefaultLevelValueSchema, {
      description: 'List of objects with issue security scheme ID and new default level ID.',
      writeOnly: true,
    }),
  },
  { description: 'Details of new default levels.' },
)

export const SetDefaultPriorityRequestSchema = t.Object(
  {
    id: t.String({
      description:
        'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The new default issue priority.' },
)

export const SetDefaultResolutionRequestSchema = t.Object(
  {
    id: t.String({
      description:
        'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The new default issue resolution.' },
)

export const SetProjectPoliciesRequestSchema = t.Object(
  { policyIds: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const SharePermissionInputBeanSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      }),
    ),
    groupId: t.Optional(
      t.String({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
      }),
    ),
    groupname: t.Optional(
      t.String({
        description:
          'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'The ID of the project to share the filter with. Set `type` to `project`.',
      }),
    ),
    projectRoleId: t.Optional(
      t.String({
        description:
          'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
      }),
    ),
    rights: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The rights for the share permission.',
      }),
    ),
    type: t.UnionEnum(['user', 'project', 'group', 'projectRole', 'global', 'authenticated'], {
      description:
        'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const SimpleApplicationPropertyBeanSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the application property.' })),
    value: t.Optional(t.String({ description: 'The new value.' })),
  },
  { additionalProperties: false },
)

export const SoftwareNavigationInfoSchema = t.Object({
  boardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  boardName: t.Optional(t.String()),
  simpleBoard: t.Optional(t.Boolean()),
  totalBoardsInProject: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const StatePolicyRuleSchema = t.Object(
  {
    description: t.Optional(t.String()),
    domain: t.Optional(t.String()),
    properties: t.Optional(t.Record(t.String(), t.Unknown())),
    ruleId: t.Optional(t.String()),
    ruleTypeId: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const StatePolicyDocumentSchema = t.Object(
  {
    id: t.Optional(t.String()),
    isDefault: t.Optional(t.Boolean()),
    policyDescription: t.Optional(t.String()),
    policyName: t.Optional(t.String()),
    rulesByDomain: t.Optional(t.Record(t.String(), t.Array(StatePolicyRuleSchema))),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const StatusCreateSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    name: t.String({ maxLength: 255, description: 'The name of the status.' }),
    statusCategory: t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
      description: 'The category of the status.',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'Details of the status being created.' },
)

export const StatusCreateRequestSchema = t.Object(
  {
    scope: StatusScopeSchema,
    statuses: t.Array(StatusCreateSchema, {
      description: 'Details of the statuses being created.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of the statuses being created and their scope.',
  },
)

export const StatusLayoutUpdateSchema = t.Object(
  {
    approvalConfiguration: t.Optional(ApprovalConfigurationSchema),
    layout: t.Optional(WorkflowLayoutSchema),
    properties: t.Record(
      t.String(),
      t.String({ description: 'The properties for this status layout.' }),
      { description: 'The properties for this status layout.' },
    ),
    statusReference: t.String({
      description: 'A unique ID which the status will use to refer to this layout configuration.',
    }),
  },
  { description: 'The statuses associated with this workflow.' },
)

export const StatusMigrationSchema = t.Object(
  {
    newStatusReference: t.String({ description: 'The new status ID.' }),
    oldStatusReference: t.String({ description: 'The old status ID.' }),
  },
  { description: 'The mapping of old to new status ID.' },
)

export const StatusMappingDTOSchema = t.Object(
  {
    issueTypeId: t.String({ description: 'The issue type for the status mapping.' }),
    projectId: t.String({ description: 'The project for the status mapping.' }),
    statusMigrations: t.Array(StatusMigrationSchema, {
      description:
        'The list of old and new status ID mappings for the specified project and issue type.',
    }),
  },
  { description: 'The mapping of old to new status ID for a specific project and issue type.' },
)

export const StatusMetadataSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
        description: 'The category of the status.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the status.' })),
    name: t.Optional(t.String({ description: 'The name of the status.' })),
  },
  {
    additionalProperties: false,
    description: 'The details of the statuses in the associated workflows.',
  },
)

export const StatusProjectIssueTypeUsageSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The issue type ID.' })) },
  { additionalProperties: false, description: 'The list of issue types.' },
)

export const StatusProjectIssueTypeUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: t.Optional(
      t.Array(StatusProjectIssueTypeUsageSchema, { description: 'The list of issue types.' }),
    ),
  },
  { additionalProperties: false, description: 'A page of issue types.' },
)

export const StatusProjectIssueTypeUsageDTOSchema = t.Object(
  {
    issueTypes: t.Optional(StatusProjectIssueTypeUsagePageSchema),
    projectId: t.Optional(t.String({ description: 'The project ID.' })),
    statusId: t.Optional(t.String({ description: 'The status ID.' })),
  },
  { additionalProperties: false, description: 'The issue types using this status in a project.' },
)

export const StatusProjectUsageSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The project ID.' })) },
  { additionalProperties: false, description: 'The project.' },
)

export const StatusProjectUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: t.Optional(t.Array(StatusProjectUsageSchema, { description: 'The list of projects.' })),
  },
  { additionalProperties: false, description: 'A page of projects.' },
)

export const StatusProjectUsageDTOSchema = t.Object(
  {
    projects: t.Optional(StatusProjectUsagePageSchema),
    statusId: t.Optional(t.String({ description: 'The status ID.' })),
  },
  { additionalProperties: false, description: 'The projects using this status.' },
)

export const StatusUpdateSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    id: t.String({ description: 'The ID of the status.' }),
    name: t.String({ description: 'The name of the status.' }),
    statusCategory: t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
      description: 'The category of the status.',
      default: undefined,
    }),
  },
  { description: 'Details of the status being updated.' },
)

export const StatusUpdateRequestSchema = t.Object(
  {
    statuses: t.Array(StatusUpdateSchema, {
      description: 'The list of statuses that will be updated.',
    }),
  },
  { additionalProperties: false, description: 'The list of statuses that will be updated.' },
)

export const StatusWorkflowUsageWorkflowSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The workflow ID.' })) },
  { additionalProperties: false, description: 'The worflow.' },
)

export const StatusWorkflowUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Page token for the next page of issue type usages.' }),
    ),
    values: t.Optional(
      t.Array(StatusWorkflowUsageWorkflowSchema, { description: 'The list of statuses.' }),
    ),
  },
  { additionalProperties: false, description: 'A page of workflows.' },
)

export const StatusWorkflowUsageDTOSchema = t.Object(
  {
    statusId: t.Optional(t.String({ description: 'The status ID.' })),
    workflows: t.Optional(StatusWorkflowUsagePageSchema),
  },
  { additionalProperties: false, description: 'Workflows using the status.' },
)

export const StatusesPerWorkflowSchema = t.Object(
  {
    initialStatusId: t.Optional(
      t.String({ description: 'The ID of the initial status for the workflow.' }),
    ),
    statuses: t.Optional(
      t.Array(t.String({ description: 'The status IDs associated with the workflow.' }), {
        uniqueItems: true,
        description: 'The status IDs associated with the workflow.',
      }),
    ),
    workflowId: t.Optional(t.String({ description: 'The ID of the workflow.' })),
  },
  { additionalProperties: false, description: 'The statuses associated with each workflow.' },
)

export const StreamingResponseBodySchema = t.Object({}, { additionalProperties: false })

export const StringListSchema = t.Object({}, { additionalProperties: false })

export const SubmittedBulkOperationSchema = t.Object(
  { taskId: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SuggestedMappingsForPrioritiesRequestBeanSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      }),
    ),
    remove: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "Details of changes to a priority scheme's priorities that require suggested priority mappings.",
    writeOnly: true,
  },
)

export const SuggestedMappingsForProjectsRequestBeanSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }), {
        description: 'The ids of projects being added to the scheme.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "Details of changes to a priority scheme's projects that require suggested priority mappings.",
    writeOnly: true,
  },
)

export const SuggestedMappingsRequestBeanSchema = t.Object(
  {
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        writeOnly: true,
      }),
    ),
    priorities: t.Optional(SuggestedMappingsForPrioritiesRequestBeanSchema),
    projects: t.Optional(SuggestedMappingsForProjectsRequestBeanSchema),
    schemeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The id of the priority scheme.',
        writeOnly: true,
      }),
    ),
    startAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned on the page.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Details of changes to a priority scheme that require suggested priority mappings.',
  },
)

export const SystemAvatarsSchema = t.Object(
  {
    system: t.ReadonlyOptional(
      t.Array(AvatarSchema, { description: 'A list of avatar details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of system avatars.' },
)

export const TaskProgressSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the task.' })),
    elapsedRuntime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: t.Optional(
      t.Date({ description: 'A timestamp recording when the task was finished.' }),
    ),
    id: t.String({ description: 'The ID of the task.' }),
    lastUpdate: t.Date({
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: t.Optional(t.String({ description: 'Information about the progress of the task.' })),
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The progress of the task, as a percentage complete.',
    }),
    result: t.Optional(t.Unknown()),
    self: t.String({ format: 'uri', description: 'The URL of the task.' }),
    started: t.Optional(
      t.Date({ description: 'A timestamp recording when the task was started.' }),
    ),
    status: t.UnionEnum(
      ['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'],
      { description: 'The status of the task.', default: undefined },
    ),
    submitted: t.Optional(
      t.Date({ description: 'A timestamp recording when the task was submitted.' }),
    ),
    submittedBy: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who submitted the task.',
    }),
  },
  { description: 'Details about a task.' },
)

export const TaskProgressBeanObjectSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the task.' })),
    elapsedRuntime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was finished.',
      }),
    ),
    id: t.String({ description: 'The ID of the task.' }),
    lastUpdate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: t.Optional(t.String({ description: 'Information about the progress of the task.' })),
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The progress of the task, as a percentage complete.',
    }),
    result: t.Optional(t.Unknown()),
    self: t.String({ format: 'uri', description: 'The URL of the task.' }),
    started: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was started.',
      }),
    ),
    status: t.UnionEnum(
      ['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'],
      { description: 'The status of the task.', default: undefined },
    ),
    submitted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task was submitted.',
    }),
    submittedBy: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who submitted the task.',
    }),
  },
  { additionalProperties: false, description: 'Details about a task.' },
)

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the task.' })),
    elapsedRuntime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The execution time of the task, in milliseconds.',
    }),
    finished: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was finished.',
      }),
    ),
    id: t.String({ description: 'The ID of the task.' }),
    lastUpdate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task progress was last updated.',
    }),
    message: t.Optional(t.String({ description: 'Information about the progress of the task.' })),
    progress: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The progress of the task, as a percentage complete.',
    }),
    result: t.Optional(RemoveOptionFromIssuesResultSchema),
    self: t.String({ format: 'uri', description: 'The URL of the task.' }),
    started: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A timestamp recording when the task was started.',
      }),
    ),
    status: t.UnionEnum(
      ['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'],
      { description: 'The status of the task.', default: undefined },
    ),
    submitted: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp recording when the task was submitted.',
    }),
    submittedBy: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who submitted the task.',
    }),
  },
  { additionalProperties: false, description: 'Details about a task.' },
)

export const TimeTrackingProviderSchema = t.Object(
  {
    key: t.String({ description: 'The key for the time tracking provider. For example, *JIRA*.' }),
    name: t.Optional(
      t.String({
        description:
          'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
      }),
    ),
    url: t.ReadonlyOptional(
      t.String({
        description:
          'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about the time tracking provider.' },
)

export const TransitionLinkSchema = t.Object(
  {
    fromPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The from port number.',
      }),
    ),
    fromStatusReference: t.Optional(t.String({ description: 'The from status reference.' })),
    toPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The to port number.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Link information for workflow transitions.' },
)

export const TransitionPreviewSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(PreviewRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: t.Optional(PreviewConditionGroupConfigurationSchema),
    customIssueEventId: t.Optional(
      t.String({ description: 'The custom issue event ID for the transition.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the transition.' })),
    id: t.Optional(t.String({ description: 'The ID of the transition.' })),
    links: t.Optional(
      t.Array(TransitionLinkSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the transition.' })),
    toStatusReference: t.Optional(t.String({ description: 'The status the transition goes to.' })),
    transitionScreen: t.Optional(PreviewRuleConfigurationSchema),
    triggers: t.Optional(
      t.Array(PreviewTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['INITIAL', 'GLOBAL', 'DIRECTED'], {
        description: 'The transition type.',
        default: undefined,
      }),
    ),
    validators: t.Optional(
      t.Array(PreviewRuleConfigurationSchema, { description: 'The validators of the transition.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Details about a workflow transition in preview context.',
  },
)

export const TransitionUpdateDTOSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(WorkflowRuleConfigurationSchema, {
        description: 'The post-functions of the transition.',
      }),
    ),
    conditions: t.Optional(ConditionGroupUpdateSchema),
    customIssueEventId: t.Optional(
      t.String({ description: 'The custom event ID of the transition.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the transition.' })),
    id: t.Optional(t.String({ description: 'The ID of the transition.' })),
    links: t.Optional(
      t.Array(WorkflowTransitionLinksSchema, {
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the transition.' })),
    properties: t.Optional(
      t.Record(t.String(), t.String({ description: 'The properties of the transition.' }), {
        description: 'The properties of the transition.',
      }),
    ),
    toStatusReference: t.Optional(t.String({ description: 'The status the transition goes to.' })),
    transitionScreen: t.Optional(WorkflowRuleConfigurationSchema),
    triggers: t.Optional(
      t.Array(WorkflowTriggerSchema, { description: 'The triggers of the transition.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['INITIAL', 'GLOBAL', 'DIRECTED'], {
        description: 'The transition type.',
        default: undefined,
      }),
    ),
    validators: t.Optional(
      t.Array(WorkflowRuleConfigurationSchema, {
        description: 'The validators of the transition.',
      }),
    ),
  },
  { description: 'The transition update data.' },
)

export const TransitionsSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional transitions details in the response.',
        readOnly: true,
      }),
    ),
    transitions: t.ReadonlyOptional(
      t.Array(IssueTransitionSchema, { description: 'List of issue transitions.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of issue transitions.' },
)

export const UiModificationIdentifiersSchema = t.Object(
  {
    id: t.Readonly(t.String({ description: 'The ID of the UI modification.', readOnly: true })),
    self: t.Readonly(t.String({ description: 'The URL of the UI modification.', readOnly: true })),
  },
  { additionalProperties: false, description: 'Identifiers for a UI modification.' },
)

export const UnrestrictedUserEmailSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'The accountId of the user' })),
  email: t.Optional(t.String({ description: 'The email of the user' })),
})

export const UpdateCustomFieldDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the custom field. The maximum length is 40000 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
      }),
    ),
    searcherKey: t.Optional(
      t.UnionEnum(
        [
          'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:daterange',
          'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange',
          'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber',
          'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:numberrange',
          'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher',
          'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher',
        ],
        {
          description:
            'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false, description: 'Details of a custom field.', writeOnly: true },
)

export const UpdateDefaultProjectClassificationBeanSchema = t.Object(
  { id: t.String({ description: 'The ID of the project classification.' }) },
  {
    additionalProperties: false,
    description: 'The request for updating the default project classification level.',
  },
)

export const UpdateDefaultScreenSchemeSchema = t.Object(
  { screenSchemeId: t.String({ description: 'The ID of the screen scheme.', writeOnly: true }) },
  { additionalProperties: false, description: 'The ID of a screen scheme.' },
)

export const UpdateFieldAssociationSchemeLinksBeanSchema = t.Object(
  { associations: t.Optional(t.String()), projects: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const UpdateFieldAssociationSchemeRequestSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description value to update' })),
    name: t.Optional(t.String({ description: 'The name value to update' })),
  },
  {
    additionalProperties: false,
    description: 'Request object for updating an existing field association scheme.',
    writeOnly: true,
  },
)

export const UpdateFieldAssociationSchemeResponseSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    links: t.Optional(UpdateFieldAssociationSchemeLinksBeanSchema),
    name: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description:
      'Response object after successfully updating an existing field association scheme.',
  },
)

export const UpdateFieldAssociationsRequestItemSchema = t.Object(
  {
    restrictedToWorkTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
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
    schemeIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Scheme IDs to associate field with',
      }),
      { uniqueItems: true, description: 'Scheme IDs to associate field with' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Represents an association between a field and its operations.',
    writeOnly: true,
  },
)

export const UpdateFieldConfigurationSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'The description of the field configuration scheme.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 255,
      description: 'The name of the field configuration scheme. The name must be unique.',
      writeOnly: true,
    }),
  },
  { additionalProperties: false, description: 'The details of the field configuration scheme.' },
)

export const UpdateFieldSchemeParametersPartialFailureSchema = t.Object(
  {
    error: t.Optional(t.String()),
    fieldId: t.String(),
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    success: t.Boolean(),
    workTypeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    additionalProperties: false,
    description:
      'Result of updating field scheme parameters for a specific field, scheme, and optional work type.',
  },
)

export const UpdateFieldSchemeParametersRequestSchema = t.Object(
  {
    parameters: t.Optional(FieldsSchemeItemParameterSchema),
    schemeIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The list of field scheme IDs to update',
        }),
        { description: 'The list of field scheme IDs to update' },
      ),
    ),
    workTypeParameters: t.Optional(
      t.Array(FieldsSchemeItemWorkTypeParameterSchema, {
        description:
          'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Request bean for updating field scheme parameters across multiple schemes and work types.',
    writeOnly: true,
  },
)

export const UpdateFieldSchemeParametersResponseSchema = t.Object(
  { results: t.Array(UpdateFieldSchemeParametersPartialFailureSchema, { uniqueItems: true }) },
  {
    additionalProperties: false,
    description: 'Response bean for field scheme parameter update operations.',
  },
)

export const UpdateIssueSecurityLevelDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the issue security scheme level.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 60,
        description: 'The name of the issue security scheme level. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Details of issue security scheme level.' },
)

export const UpdateIssueSecuritySchemeRequestBeanSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the security scheme scheme.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 60,
        description: 'The name of the security scheme scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateNotificationSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The description of the notification scheme.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The name of the notification scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Details of a notification scheme.' },
)

export const UpdatePrioritiesInSchemeRequestBeanSchema = t.Object(
  {
    add: t.Optional(PrioritySchemeChangesWithoutMappingsSchema),
    remove: t.Optional(PrioritySchemeChangesWithoutMappingsSchema),
  },
  { description: 'Update priorities in a scheme', writeOnly: true },
)

export const UpdatePriorityDetailsSchema = t.Object(
  {
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The description of the priority.',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    iconUrl: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            '/images/icons/priorities/blocker.png',
            '/images/icons/priorities/critical.png',
            '/images/icons/priorities/high.png',
            '/images/icons/priorities/highest.png',
            '/images/icons/priorities/low.png',
            '/images/icons/priorities/lowest.png',
            '/images/icons/priorities/major.png',
            '/images/icons/priorities/medium.png',
            '/images/icons/priorities/minor.png',
            '/images/icons/priorities/trivial.png',
            '/images/icons/priorities/blocker_new.png',
            '/images/icons/priorities/critical_new.png',
            '/images/icons/priorities/high_new.png',
            '/images/icons/priorities/highest_new.png',
            '/images/icons/priorities/low_new.png',
            '/images/icons/priorities/lowest_new.png',
            '/images/icons/priorities/major_new.png',
            '/images/icons/priorities/medium_new.png',
            '/images/icons/priorities/minor_new.png',
            '/images/icons/priorities/trivial_new.png',
          ],
          {
            description:
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
            writeOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 60,
          description: 'The name of the priority. Must be unique.',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    statusColor: t.Optional(
      t.Union([
        t.String({
          description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Details of an issue priority.' },
)

export const UpdateProjectsInSchemeRequestBeanSchema = t.Object(
  {
    add: t.Optional(PrioritySchemeChangesWithoutMappingsSchema),
    remove: t.Optional(PrioritySchemeChangesWithoutMappingsSchema),
  },
  { description: 'Update projects in a scheme', writeOnly: true },
)

export const UpdatePrioritySchemeRequestBeanSchema = t.Object(
  {
    defaultPriorityId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The default priority of the scheme.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The description of the priority scheme.',
        writeOnly: true,
      }),
    ),
    mappings: t.Optional(PriorityMappingSchema),
    name: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The name of the priority scheme. Must be unique.',
        writeOnly: true,
      }),
    ),
    priorities: t.Optional(UpdatePrioritiesInSchemeRequestBeanSchema),
    projects: t.Optional(UpdateProjectsInSchemeRequestBeanSchema),
  },
  { additionalProperties: false, description: 'Details of a priority scheme.' },
)

export const UpdatePrioritySchemeResponseBeanSchema = t.Object(
  {
    priorityScheme: t.Optional(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema),
    task: t.ReadonlyOptional(TaskProgressBeanJsonNodeSchema),
  },
  { description: 'Details of the updated priority scheme.' },
)

export const UpdateProjectDetailsSchema = t.Object(
  {
    assigneeType: t.Optional(
      t.UnionEnum(['PROJECT_LEAD', 'UNASSIGNED'], {
        description: 'The default assignee when creating issues for this project.',
        default: undefined,
      }),
    ),
    avatarId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "An integer value for the project's avatar.",
      }),
    ),
    categoryId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
      }),
    ),
    description: t.Optional(t.String({ description: 'A brief description of the project.' })),
    issueSecurityScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      }),
    ),
    lead: t.Optional(
      t.String({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
      }),
    ),
    leadAccountId: t.Optional(
      t.String({
        maxLength: 128,
        description: 'The account ID of the project lead. Cannot be provided with `lead`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the project.' })),
    notificationScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      }),
    ),
    permissionScheme: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      }),
    ),
    releasedProjectKeys: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
      }),
    ),
    url: t.Optional(
      t.String({
        description: 'A link to information about this project, such as project documentation',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about the project.' },
)

export const UpdateResolutionDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the resolution.',
        writeOnly: true,
      }),
    ),
    name: t.String({
      maxLength: 60,
      description: 'The name of the resolution. Must be unique.',
      writeOnly: true,
    }),
  },
  { description: 'Details of an issue resolution.' },
)

export const UpdateScreenDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a screen.' },
)

export const UpdateScreenTypesSchema = t.Object(
  {
    create: t.Optional(
      t.String({
        description: 'The ID of the create screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    default: t.Optional(
      t.String({
        description:
          'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
        writeOnly: true,
      }),
    ),
    edit: t.Optional(
      t.String({
        description: 'The ID of the edit screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
    view: t.Optional(
      t.String({
        description: 'The ID of the view screen. To remove the screen association, pass a null.',
        writeOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  },
)

export const UpdateScreenSchemeDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    screens: t.Optional(UpdateScreenTypesSchema),
  },
  { additionalProperties: false, description: 'Details of a screen scheme.' },
)

export const UpdateUiModificationDetailsSchema = t.Object(
  {
    contexts: t.Optional(
      t.Array(UiModificationContextDetailsSchema, {
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
        writeOnly: true,
      }),
    ),
    data: t.Optional(
      t.String({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The details of a UI modification.' },
)

export const UpdateUserToGroupBeanSchema = t.Object({
  accountId: t.Optional(
    t.String({
      maxLength: 128,
      description:
        'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    }),
  ),
})

export const UserColumnRequestBodySchema = t.Object(
  { columns: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const ValidatePolicyRequestSchema = t.Object(
  { policyIds: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const ValidationOptionsForCreateSchema = t.Object(
  {
    levels: t.Optional(
      t.Array(t.UnionEnum(['WARNING', 'ERROR'], { default: undefined }), { maxItems: 2 }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  },
)

export const ValidationOptionsForUpdateSchema = t.Object(
  {
    levels: t.Optional(
      t.Array(t.UnionEnum(['WARNING', 'ERROR'], { default: undefined }), { maxItems: 2 }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  },
)

export const VersionUsageInCustomFieldSchema = t.Object(
  {
    customFieldId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the custom field.',
        readOnly: true,
      }),
    ),
    fieldName: t.ReadonlyOptional(
      t.String({ description: 'The name of the custom field.', readOnly: true }),
    ),
    issueCountWithVersionInCustomField: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of the issues where the custom field contains the version.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'List of custom fields using the version.' },
)

export const VersionIssueCountsSchema = t.Object(
  {
    customFieldUsage: t.ReadonlyOptional(
      t.Array(VersionUsageInCustomFieldSchema, {
        description: 'List of custom fields using the version.',
        readOnly: true,
      }),
    ),
    issueCountWithCustomFieldsShowingVersion: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues where a version custom field is set to the version.',
        readOnly: true,
      }),
    ),
    issuesAffectedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues where the `affectedVersion` is set to the version.',
        readOnly: true,
      }),
    ),
    issuesFixedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues where the `fixVersion` is set to the version.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of these count details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Various counts of issues within a version.' },
)

export const VersionMoveBeanSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
      }),
    ),
    position: t.Optional(
      t.UnionEnum(['Earlier', 'Later', 'First', 'Last'], {
        description:
          'An absolute position in which to place the moved version. Cannot be used with `after`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const VersionRelatedWorkSchema = t.Object(
  {
    category: t.String({ description: 'The category of the related work' }),
    issueId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
        readOnly: true,
      }),
    ),
    relatedWorkId: t.ReadonlyOptional(
      t.String({
        description:
          'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
        readOnly: true,
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the related work' })),
    url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Associated related work to a version' },
)

export const VersionUnresolvedIssuesCountSchema = t.Object(
  {
    issuesCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of issues.',
        readOnly: true,
      }),
    ),
    issuesUnresolvedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of unresolved issues.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of these count details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: "Count of a version's unresolved issues." },
)

export const VotesSchema = t.Object(
  {
    hasVoted: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the user making this request has voted on the issue.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'The URL of these issue vote details.',
        readOnly: true,
      }),
    ),
    voters: t.ReadonlyOptional(
      t.Array(UserSchema, {
        description:
          "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
        readOnly: true,
      }),
    ),
    votes: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of votes on the issue.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The details of votes on an issue.' },
)

export const WatchersSchema = t.Object(
  {
    isWatching: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the calling user is watching this issue.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of these issue watcher details.', readOnly: true }),
    ),
    watchCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of users watching this issue.',
        readOnly: true,
      }),
    ),
    watchers: t.ReadonlyOptional(
      t.Array(UserDetailsSchema, {
        description: 'Details of the users watching this issue.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The details of watchers on an issue.' },
)

export const WebhookDetailsSchema = t.Object(
  {
    events: t.Array(
      t.UnionEnum(
        [
          'jira:issue_created',
          'jira:issue_updated',
          'jira:issue_deleted',
          'comment_created',
          'comment_updated',
          'comment_deleted',
          'issue_property_set',
          'issue_property_deleted',
          'sprint_created',
          'sprint_updated',
          'sprint_closed',
          'sprint_deleted',
          'sprint_started',
          'jira:version_released',
          'jira:version_unreleased',
          'jira:version_created',
          'jira:version_moved',
          'jira:version_updated',
          'jira:version_merged',
          'jira:version_deleted',
        ],
        { default: undefined },
      ),
      { description: 'The Jira events that trigger the webhook.' },
    ),
    fieldIdsFilter: t.Optional(
      t.Array(
        t.String({
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
        }),
        {
          description:
            'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
        },
      ),
    ),
    issuePropertyKeysFilter: t.Optional(
      t.Array(
        t.String({
          description:
            'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        }),
        {
          description:
            'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
        },
      ),
    ),
    jqlFilter: t.String({
      description:
        'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
    }),
  },
  { additionalProperties: false, description: 'A list of webhooks.' },
)

export const WebhookRegistrationDetailsSchema = t.Object(
  {
    url: t.String({
      description:
        'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
    }),
    webhooks: t.Array(WebhookDetailsSchema, { description: 'A list of webhooks.' }),
  },
  { additionalProperties: false, description: 'Details of webhooks to register.' },
)

export const WebhooksExpirationDateSchema = t.Object(
  {
    expirationDate: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The expiration date of all the refreshed webhooks.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'The date the refreshed webhooks expire.' },
)

export const WorkManagementNavigationInfoSchema = t.Object({ boardName: t.Optional(t.String()) })

export const WorkflowCapabilitiesSchema = t.Object(
  {
    connectRules: t.Optional(
      t.Array(AvailableWorkflowConnectRuleSchema, {
        description: 'The Connect provided ecosystem rules available.',
      }),
    ),
    editorScope: t.Optional(
      t.UnionEnum(['PROJECT', 'GLOBAL'], {
        description:
          'The scope of the workflow capabilities. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
        default: undefined,
      }),
    ),
    forgeRules: t.Optional(
      t.Array(AvailableWorkflowForgeRuleSchema, {
        description: 'The Forge provided ecosystem rules available.',
      }),
    ),
    projectTypes: t.Optional(
      t.Array(
        t.UnionEnum(['software', 'service_desk', 'product_discovery', 'business', 'unknown'], {
          default: undefined,
        }),
        { description: 'The types of projects that this capability set is available for.' },
      ),
    ),
    systemRules: t.Optional(
      t.Array(AvailableWorkflowSystemRuleSchema, {
        description: 'The Atlassian provided system rules available.',
      }),
    ),
    triggerRules: t.Optional(
      t.Array(AvailableWorkflowTriggersSchema, { description: 'The trigger rules available.' }),
    ),
  },
  { additionalProperties: false },
)

export const WorkflowCopyRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'The description of the new workflow to create. Defaults to an empty description.',
      }),
    ),
    workflowId: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the workflow to copy.',
    }),
    workflowName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the new workflow to create.',
    }),
  },
  { additionalProperties: false, description: 'The copy workflow payload.' },
)

export const WorkflowCreateSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of the workflow to create.' }),
    ),
    loopedTransitionContainerLayout: t.Optional(WorkflowLayoutSchema),
    name: t.String({ description: 'The name of the workflow to create.' }),
    startPointLayout: t.Optional(WorkflowLayoutSchema),
    statuses: t.Array(StatusLayoutUpdateSchema, {
      description: 'The statuses associated with this workflow.',
    }),
    transitions: t.Array(TransitionUpdateDTOSchema, {
      description: 'The transitions of this workflow.',
    }),
  },
  { additionalProperties: false, description: 'The details of the workflows to create.' },
)

export const WorkflowStatusUpdateSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the status.' })),
    id: t.Optional(
      t.String({
        description:
          'The ID of the status. When reusing an existing status, this field should be provided.',
      }),
    ),
    name: t.String({ description: 'The name of the status.' }),
    statusCategory: t.UnionEnum(['TODO', 'IN_PROGRESS', 'DONE'], {
      description: 'The category of the status.',
      default: undefined,
    }),
    statusReference: t.String({
      description:
        'The reference of the status. If adding a new status to a team-managed workflow, this must be a UUID (for company-managed a UUID is not needed).',
    }),
  },
  { description: 'Details of the status being updated.' },
)

export const WorkflowCreateRequestSchema = t.Object(
  {
    scope: t.Optional(WorkflowScopeSchema),
    statuses: t.Optional(
      t.Array(WorkflowStatusUpdateSchema, {
        description: 'The statuses to associate with the workflows.',
      }),
    ),
    workflows: t.Optional(
      t.Array(WorkflowCreateSchema, { description: 'The details of the workflows to create.' }),
    ),
  },
  { additionalProperties: false, description: 'The create workflows payload.' },
)

export const WorkflowCreateResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(JiraWorkflowStatusSchema, {
        uniqueItems: true,
        description: 'List of created statuses.',
      }),
    ),
    workflows: t.Optional(
      t.Array(JiraWorkflowSchema, { uniqueItems: true, description: 'List of created workflows.' }),
    ),
  },
  { additionalProperties: false, description: 'Details of the created workflows and statuses.' },
)

export const WorkflowCreateValidateRequestSchema = t.Object(
  {
    payload: WorkflowCreateRequestSchema,
    validationOptions: t.Optional(ValidationOptionsForCreateSchema),
  },
  { additionalProperties: false },
)

export const WorkflowDocumentDTOSchema = t.Object(
  {
    created: t.Optional(t.String()),
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    lastUpdateAuthorAAID: t.Optional(t.String()),
    loopedTransitionContainerLayout: t.Optional(WorkflowLayoutSchema),
    name: t.Optional(t.String()),
    scope: t.Optional(WorkflowScopeSchema),
    startPointLayout: t.Optional(WorkflowLayoutSchema),
    statuses: t.Optional(t.Array(WorkflowReferenceStatusSchema, { uniqueItems: true })),
    transitions: t.Optional(t.Array(WorkflowTransitionsSchema, { uniqueItems: true })),
    updated: t.Optional(t.String()),
    version: t.Optional(DocumentVersionSchema),
  },
  { additionalProperties: false, description: 'The workflow stored for the specified version.' },
)

export const WorkflowDocumentStatusDTOSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    scope: t.Optional(WorkflowScopeSchema),
    statusCategory: t.Optional(t.String()),
    statusReference: t.Optional(t.String()),
  },
  { additionalProperties: false, description: 'The statuses stored for the specified version.' },
)

export const WorkflowDocumentVersionBeanSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The version UUID.' })),
    versionNumber: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The version number.' }),
    ),
  },
  { additionalProperties: false, description: 'The version details of the workflow.' },
)

export const WorkflowElementReferenceSchema = t.Object(
  {
    propertyKey: t.Optional(t.String({ description: 'A property key.' })),
    ruleId: t.Optional(t.String({ description: 'A rule ID.' })),
    statusMappingReference: t.Optional(ProjectAndIssueTypePairSchema),
    statusReference: t.Optional(t.String({ description: 'A status reference.' })),
    transitionId: t.Optional(t.String({ description: 'A transition ID.' })),
  },
  {
    additionalProperties: false,
    description:
      'A reference to the location of the error. This will be null if the error does not refer to a specific element.',
  },
)

export const WorkflowHistoryItemDTOSchema = t.Object(
  {
    isIntermediate: t.Optional(
      t.Boolean({
        description:
          'Whether the version is an intermediate workflow state, sometimes created during workflow updates.',
      }),
    ),
    workflowId: t.Optional(t.String()),
    workflowVersion: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    writtenAt: t.Optional(
      t.String({ description: 'The timestamp when this workflow version was created.' }),
    ),
  },
  { additionalProperties: false, description: 'A single entry in the WorkflowHistoryPage.' },
)

export const WorkflowHistoryListRequestSchema = t.Object(
  {
    workflowId: t.Optional(
      t.String({ description: 'The id of the workflow to read the history for.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A request to read all the workflow history entries for a specific workflow.',
  },
)

export const WorkflowHistoryListResponseDTOSchema = t.Object(
  { entries: t.Optional(t.Array(WorkflowHistoryItemDTOSchema)) },
  { additionalProperties: false, description: 'A list of workflow history entries.' },
)

export const WorkflowHistoryReadRequestSchema = t.Object(
  {
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflowId: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description: 'A request to read a specific workflow version from history.',
  },
)

export const WorkflowHistoryReadResponseDTOSchema = t.Object(
  {
    statuses: t.Optional(t.Array(WorkflowDocumentStatusDTOSchema, { uniqueItems: true })),
    workflows: t.Optional(t.Array(WorkflowDocumentDTOSchema, { uniqueItems: true })),
  },
  { additionalProperties: false, description: 'The specified workflow version read from history.' },
)

export const WorkflowMetadataRestModelSchema = t.Object(
  {
    description: t.String({ description: 'The description of the workflow.' }),
    id: t.String({ description: 'The ID of the workflow.' }),
    name: t.String({ description: 'The name of the workflow.' }),
    version: DocumentVersionSchema,
  },
  { additionalProperties: false, description: 'Workflow metadata and usage detail.' },
)

export const WorkflowMetadataAndIssueTypeRestModelSchema = t.Object(
  {
    issueTypeIds: t.Array(
      t.String({ description: 'The list of issue type IDs for the mapping.' }),
      { description: 'The list of issue type IDs for the mapping.' },
    ),
    workflow: WorkflowMetadataRestModelSchema,
  },
  {
    additionalProperties: false,
    description: 'The workflow metadata and issue type IDs which use this workflow.',
  },
)

export const WorkflowPreviewLayoutSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'double', description: 'The X coordinate.' })),
    y: t.Optional(t.Number({ format: 'double', description: 'The Y coordinate.' })),
  },
  { additionalProperties: false, description: 'Layout coordinates for workflow elements.' },
)

export const WorkflowPreviewStatusSchema = t.Object(
  {
    approvalConfiguration: t.Optional(ApprovalConfigurationPreviewSchema),
    deprecated: t.Optional(t.Boolean({ description: 'Whether the status is deprecated.' })),
    layout: t.Optional(WorkflowPreviewLayoutSchema),
    statusReference: t.Optional(t.String({ description: 'The reference of the status.' })),
  },
  {
    additionalProperties: false,
    description: 'Details about a workflow status in preview context.',
  },
)

export const WorkflowPreviewSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the workflow.' })),
    id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
    loopedTransitionContainerLayout: t.Optional(WorkflowPreviewLayoutSchema),
    name: t.Optional(t.String({ description: 'The name of the workflow.' })),
    queryContext: t.Optional(
      t.Array(ProjectIssueTypeQueryContextSchema, {
        description: 'The project and issue type context for this workflow query.',
      }),
    ),
    scope: t.Optional(WorkflowPreviewScopeSchema),
    startPointLayout: t.Optional(WorkflowPreviewLayoutSchema),
    statuses: t.Optional(
      t.Array(WorkflowPreviewStatusSchema, {
        description: 'The statuses referenced in this workflow.',
      }),
    ),
    transitions: t.Optional(
      t.Array(TransitionPreviewSchema, { description: 'The transitions of the workflow.' }),
    ),
    version: t.Optional(WorkflowDocumentVersionBeanSchema),
  },
  { additionalProperties: false, description: 'Details of a workflow.' },
)

export const WorkflowPreviewRequestSchema = t.Object(
  {
    issueTypeIds: t.Optional(
      t.Array(
        t.String({
          description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
        }),
        {
          minItems: 0,
          maxItems: 25,
          description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
        },
      ),
    ),
    projectId: t.String({
      description:
        'The projectId parameter is required and will be used for permission checks. In addition, you must supply at least one of the following lookup terms: *workflowNames*, *workflowIds*, or *issueTypeIds*. The specified workflows must be associated with the given project.',
    }),
    workflowIds: t.Optional(
      t.Array(
        t.String({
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
    workflowNames: t.Optional(
      t.Array(
        t.String({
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
  { additionalProperties: false, description: 'The details of the preview workflow request.' },
)

export const WorkflowPreviewResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(JiraWorkflowPreviewStatusSchema, {
        description: 'The list of statuses referenced by the workflows.',
      }),
    ),
    workflows: t.Optional(
      t.Array(WorkflowPreviewSchema, {
        description:
          'The list of workflows. The workflows are returned in the same order as specified in the request.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The preview workflow response containing workflows and statuses.',
  },
)

export const WorkflowProjectIssueTypeUsageSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The ID of the issue type.' })) },
  { additionalProperties: false, description: 'The issue type.' },
)

export const WorkflowProjectIssueTypeUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token for the next page of issue type usages.' }),
    ),
    values: t.Optional(
      t.Array(WorkflowProjectIssueTypeUsageSchema, { description: 'The list of issue types.' }),
    ),
  },
  { additionalProperties: false, description: 'A page of issue types.' },
)

export const WorkflowProjectIssueTypeUsageDTOSchema = t.Object(
  {
    issueTypes: t.Optional(WorkflowProjectIssueTypeUsagePageSchema),
    projectId: t.Optional(t.String({ description: 'The ID of the project.' })),
    workflowId: t.Optional(t.String({ description: 'The ID of the workflow.' })),
  },
  {
    additionalProperties: false,
    description: 'Issue types associated with the workflow for a project.',
  },
)

export const WorkflowProjectUsageDTOSchema = t.Object(
  {
    projects: t.Optional(ProjectUsagePageSchema),
    workflowId: t.Optional(t.String({ description: 'The workflow ID.' })),
  },
  { additionalProperties: false, description: 'Projects using the workflow.' },
)

export const WorkflowReadRequestSchema = t.Object(
  {
    projectAndIssueTypes: t.Optional(
      t.Array(ProjectAndIssueTypePairSchema, {
        description: 'The list of projects and issue types to query.',
      }),
    ),
    workflowIds: t.Optional(
      t.Array(t.String({ description: 'The list of workflow IDs to query.' }), {
        description: 'The list of workflow IDs to query.',
      }),
    ),
    workflowNames: t.Optional(
      t.Array(t.String({ description: 'The list of workflow names to query.' }), {
        description: 'The list of workflow names to query.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WorkflowReadResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(JiraWorkflowStatusSchema, { uniqueItems: true, description: 'List of statuses.' }),
    ),
    workflows: t.Optional(
      t.Array(JiraWorkflowSchema, { uniqueItems: true, description: 'List of workflows.' }),
    ),
  },
  { additionalProperties: false, description: 'Details of workflows and related statuses.' },
)

export const WorkflowRulesSearchSchema = t.Object(
  {
    expand: t.Optional(
      t.String({
        example: 'transition',
        description:
          'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
      }),
    ),
    ruleIds: t.Array(
      t.String({
        format: 'uuid',
        example: '55d44f1d-c859-42e5-9c27-2c5ec3f340b1',
        description: 'Workflow rule ID.',
      }),
      { minItems: 1, maxItems: 10, description: 'The list of workflow rule IDs.' },
    ),
    workflowEntityId: t.String({
      format: 'uuid',
      example: 'a498d711-685d-428d-8c3e-bc03bb450ea7',
      description: 'The workflow ID.',
    }),
  },
  { description: 'Details of the workflow and its transition rules.' },
)

export const WorkflowRulesSearchDetailsSchema = t.Object(
  {
    invalidRules: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          example: '55d44f1d-c859-42e5-9c27-2c5ec3f340b1',
          description: 'Workflow rule ID.',
        }),
        {
          description:
            'List of workflow rule IDs that do not belong to the workflow or can not be found.',
        },
      ),
    ),
    validRules: t.Optional(
      t.Array(WorkflowTransitionRulesSchema, {
        description: 'List of valid workflow transition rules.',
      }),
    ),
    workflowEntityId: t.Optional(
      t.String({
        format: 'uuid',
        example: 'a498d711-685d-428d-8c3e-bc03bb450ea7',
        description: 'The workflow ID.',
      }),
    ),
  },
  { description: 'Details of workflow transition rules.' },
)

export const WorkflowSchemeAssociationSchema = t.Object(
  {
    issueTypeIds: t.Array(t.String({ description: 'The issue types assigned to the workflow.' }), {
      uniqueItems: true,
      description: 'The issue types assigned to the workflow.',
    }),
    workflowId: t.String({ description: 'The ID of the workflow.' }),
  },
  {
    additionalProperties: false,
    description:
      'The explicit association between issue types and a workflow in a workflow scheme.',
  },
)

export const WorkflowSchemeProjectAssociationSchema = t.Object(
  {
    projectId: t.String({ description: 'The ID of the project.' }),
    workflowSchemeId: t.Optional(
      t.String({
        description:
          'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
      }),
    ),
  },
  { additionalProperties: false, description: 'An associated workflow scheme and project.' },
)

export const WorkflowSchemeProjectSwitchBeanSchema = t.Object(
  {
    mappingsByIssueTypeOverride: t.Optional(
      t.Array(MappingsByIssueTypeOverrideSchema, {
        description:
          "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
      }),
    ),
    projectId: t.Optional(
      t.String({
        example: '10001',
        description: 'The ID of the project to switch the workflow scheme for',
      }),
    ),
    targetSchemeId: t.Optional(
      t.String({
        example: '10002',
        description: 'The ID of the target workflow scheme to switch to',
      }),
    ),
  },
  { description: "Request to switch a project's workflow scheme" },
)

export const WorkflowSchemeProjectUsageDTOSchema = t.Object(
  {
    projects: t.Optional(ProjectUsagePageSchema),
    workflowSchemeId: t.Optional(t.String({ description: 'The workflow scheme ID.' })),
  },
  { additionalProperties: false, description: 'Projects using the workflow scheme.' },
)

export const WorkflowSchemeReadRequestSchema = t.Object(
  {
    projectIds: t.Optional(
      t.Union([
        t.Array(
          t.Union([t.String({ description: 'The list of project IDs to query.' }), t.Null()]),
          { description: 'The list of project IDs to query.' },
        ),
        t.Null(),
      ]),
    ),
    workflowSchemeIds: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.String({ description: 'The list of workflow scheme IDs to query.' }),
            t.Null(),
          ]),
          { description: 'The list of workflow scheme IDs to query.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The workflow scheme read request body.' },
)

export const WorkflowSchemeReadResponseSchema = t.Object(
  {
    defaultWorkflow: t.Optional(WorkflowMetadataRestModelSchema),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the workflow scheme.' }), t.Null()]),
    ),
    id: t.String({ description: 'The ID of the workflow scheme.' }),
    name: t.String({ description: 'The name of the workflow scheme.' }),
    scope: WorkflowScopeSchema,
    taskId: t.Optional(
      t.Union([
        t.String({
          description:
            "Indicates if there's an [asynchronous task](#async-operations) for this workflow scheme.",
        }),
        t.Null(),
      ]),
    ),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: t.Array(WorkflowMetadataAndIssueTypeRestModelSchema, {
      description: 'Mappings from workflows to issue types.',
    }),
  },
  { additionalProperties: false },
)

export const WorkflowSchemeUpdateRequestSchema = t.Object(
  {
    defaultWorkflowId: t.Optional(
      t.String({
        description:
          "The ID of the workflow for issue types without having a mapping defined in this workflow scheme. Only used in global-scoped workflow schemes. If the `defaultWorkflowId` isn't specified, this is set to *Jira Workflow (jira)*.",
      }),
    ),
    description: t.String({ description: 'The new description for this workflow scheme.' }),
    id: t.String({ description: 'The ID of this workflow scheme.' }),
    name: t.String({ description: 'The new name for this workflow scheme.' }),
    statusMappingsByIssueTypeOverride: t.Optional(
      t.Array(MappingsByIssueTypeOverrideSchema, {
        description:
          "Overrides, for the selected issue types, any status mappings provided in `statusMappingsByWorkflows`. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      }),
    ),
    statusMappingsByWorkflows: t.Optional(
      t.Array(MappingsByWorkflowSchema, {
        description:
          "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      }),
    ),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: t.Optional(
      t.Array(WorkflowSchemeAssociationSchema, {
        description: 'Mappings from workflows to issue types.',
      }),
    ),
  },
  { description: 'The update workflow scheme payload.' },
)

export const WorkflowSchemeUpdateRequiredMappingsRequestSchema = t.Object(
  {
    defaultWorkflowId: t.Optional(
      t.Union([
        t.String({
          description:
            "The ID of the new default workflow for this workflow scheme. Only used in global-scoped workflow schemes. If it isn't specified, is set to *Jira Workflow (jira)*.",
        }),
        t.Null(),
      ]),
    ),
    id: t.String({ description: 'The ID of the workflow scheme.' }),
    workflowsForIssueTypes: t.Array(WorkflowSchemeAssociationSchema, {
      description: 'The new workflow to issue type mappings for this workflow scheme.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The request payload to get the required mappings for updating a workflow scheme.',
  },
)

export const WorkflowSchemeUpdateRequiredMappingsResponseSchema = t.Object(
  {
    statusMappingsByIssueTypes: t.Optional(
      t.Array(RequiredMappingByIssueTypeSchema, {
        uniqueItems: true,
        description: 'The list of required status mappings by issue type.',
      }),
    ),
    statusMappingsByWorkflows: t.Optional(
      t.Array(RequiredMappingByWorkflowsSchema, {
        uniqueItems: true,
        description: 'The list of required status mappings by workflow.',
      }),
    ),
    statuses: t.Optional(
      t.Array(StatusMetadataSchema, {
        uniqueItems: true,
        description: 'The details of the statuses in the associated workflows.',
      }),
    ),
    statusesPerWorkflow: t.Optional(
      t.Array(StatusesPerWorkflowSchema, {
        uniqueItems: true,
        description: 'The statuses associated with each workflow.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WorkflowSchemeUsageSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The workflow scheme ID.' })) },
  { additionalProperties: false, description: 'The worflow scheme.' },
)

export const WorkflowSchemeUsagePageSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token for the next page of issue type usages.' }),
    ),
    values: t.Optional(
      t.Array(WorkflowSchemeUsageSchema, { description: 'The list of workflow schemes.' }),
    ),
  },
  { additionalProperties: false, description: 'A page of workflow schemes.' },
)

export const WorkflowSchemeUsageDTOSchema = t.Object(
  {
    workflowId: t.Optional(t.String({ description: 'The workflow ID.' })),
    workflowSchemes: t.Optional(WorkflowSchemeUsagePageSchema),
  },
  { additionalProperties: false, description: 'Workflow schemes using the workflow.' },
)

export const WorkflowSearchResponseSchema = t.Object(
  {
    isLast: t.Optional(t.Boolean({ description: 'Whether this is the last page.' })),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of items that could be returned.',
      }),
    ),
    nextPage: t.Optional(
      t.String({ description: 'If there is another page of results, the URL of the next page.' }),
    ),
    self: t.Optional(t.String({ description: 'The URL of the page.' })),
    startAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The index of the first item returned.',
      }),
    ),
    statuses: t.Optional(t.Array(JiraWorkflowStatusSchema, { description: 'List of statuses.' })),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of items returned.',
      }),
    ),
    values: t.Optional(t.Array(JiraWorkflowSchema, { description: 'List of workflows.' })),
  },
  {
    additionalProperties: false,
    description: 'Page of items, including workflows and related statuses.',
  },
)

export const WorkflowTransitionRulesDetailsSchema = t.Object(
  {
    workflowId: WorkflowIdSchema,
    workflowRuleIds: t.Array(t.String({ description: 'The list of connect workflow rule IDs.' }), {
      uniqueItems: true,
      description: 'The list of connect workflow rule IDs.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details about a workflow configuration update request.',
  },
)

export const WorkflowTransitionRulesUpdateSchema = t.Object(
  {
    workflows: t.Array(WorkflowTransitionRulesSchema, {
      description: 'The list of workflows with transition rules to update.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details about a workflow configuration update request.',
  },
)

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = t.Object(
  {
    ruleUpdateErrors: t.Record(
      t.String(),
      t.Array(
        t.String({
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
    updateErrors: t.Array(
      t.String({ description: 'An error specifying why the workflow update failed.' }),
      {
        uniqueItems: true,
        description:
          'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
      },
    ),
    workflowId: WorkflowIdSchema,
  },
  {
    additionalProperties: false,
    description:
      'Details of any errors encountered while updating workflow transition rules for a workflow.',
  },
)

export const WorkflowTransitionRulesUpdateErrorsSchema = t.Object(
  {
    updateResults: t.Array(WorkflowTransitionRulesUpdateErrorDetailsSchema, {
      description: 'A list of workflows.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of any errors encountered while updating workflow transition rules.',
  },
)

export const WorkflowUpdateSchema = t.Object(
  {
    defaultStatusMappings: t.Optional(
      t.Array(StatusMigrationSchema, { description: 'The mapping of old to new status ID.' }),
    ),
    description: t.Optional(t.String({ description: 'The new description for this workflow.' })),
    id: t.String({ description: 'The ID of this workflow.' }),
    loopedTransitionContainerLayout: t.Optional(WorkflowLayoutSchema),
    startPointLayout: t.Optional(WorkflowLayoutSchema),
    statusMappings: t.Optional(
      t.Array(StatusMappingDTOSchema, {
        description: 'The mapping of old to new status ID for a specific project and issue type.',
      }),
    ),
    statuses: t.Array(StatusLayoutUpdateSchema, {
      description: 'The statuses associated with this workflow.',
    }),
    transitions: t.Array(TransitionUpdateDTOSchema, {
      description: 'The transitions of this workflow.',
    }),
    version: DocumentVersionSchema,
  },
  { description: 'The details of the workflows to update.' },
)

export const WorkflowUpdateRequestSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(WorkflowStatusUpdateSchema, {
        description: 'The statuses to associate with the workflows.',
      }),
    ),
    workflows: t.Optional(
      t.Array(WorkflowUpdateSchema, { description: 'The details of the workflows to update.' }),
    ),
  },
  { additionalProperties: false, description: 'The update workflows payload.' },
)

export const WorkflowUpdateResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(JiraWorkflowStatusSchema, {
        uniqueItems: true,
        description: 'List of updated statuses.',
      }),
    ),
    taskId: t.Optional(
      t.Union([
        t.String({
          description:
            'If there is a [asynchronous task](#async-operations) operation, as a result of this update.',
        }),
        t.Null(),
      ]),
    ),
    workflows: t.Optional(
      t.Array(JiraWorkflowSchema, { uniqueItems: true, description: 'List of updated workflows.' }),
    ),
  },
  { additionalProperties: false },
)

export const WorkflowUpdateValidateRequestBeanSchema = t.Object(
  {
    payload: WorkflowUpdateRequestSchema,
    validationOptions: t.Optional(ValidationOptionsForUpdateSchema),
  },
  { additionalProperties: false },
)

export const WorkflowValidationErrorSchema = t.Object(
  {
    additionalDetails: t.Optional(
      t.String({ description: 'Additional details about the validation error.' }),
    ),
    code: t.Optional(t.String({ description: 'An error code.' })),
    elementReference: t.Optional(WorkflowElementReferenceSchema),
    level: t.Optional(
      t.UnionEnum(['WARNING', 'ERROR'], {
        description: 'The validation error level.',
        default: undefined,
      }),
    ),
    message: t.Optional(t.String({ description: 'An error message.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'RULE',
          'STATUS',
          'STATUS_LAYOUT',
          'STATUS_PROPERTY',
          'WORKFLOW',
          'TRANSITION',
          'TRANSITION_PROPERTY',
          'SCOPE',
          'STATUS_MAPPING',
          'TRIGGER',
        ],
        { description: 'The type of element the error or warning references.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false, description: 'The details about a workflow validation error.' },
)

export const WorkflowValidationErrorListSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(WorkflowValidationErrorSchema, { description: 'The list of validation errors.' }),
    ),
  },
  { additionalProperties: false },
)

export const WorkflowsWithTransitionRulesDetailsSchema = t.Object(
  {
    workflows: t.Array(WorkflowTransitionRulesDetailsSchema, {
      description: 'The list of workflows with transition rules to delete.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Details of workflows and their transition rules to delete.',
  },
)

export const WorklogIdsRequestBeanSchema = t.Object(
  {
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
      description: 'A list of worklog IDs.',
    }),
  },
  { additionalProperties: false },
)

export const WorklogsMoveRequestBeanSchema = t.Object(
  {
    ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        uniqueItems: true,
        description: 'A list of worklog IDs.',
      }),
    ),
    issueIdOrKey: t.Optional(
      t.String({ description: 'The issue id or key of the destination issue' }),
    ),
  },
  { additionalProperties: false },
)

export const WorkspaceDataPolicySchema = t.Object(
  {
    anyContentBlocked: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the workspace contains any content inaccessible to the requesting application.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about data policy.' },
)
