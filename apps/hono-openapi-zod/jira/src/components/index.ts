import * as z from 'zod'

export const ActorInputBeanSchema = z
  .strictObject({
    group: z
      .array(z.string())
      .meta({
        description:
          'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
      })
      .exactOptional(),
    groupId: z
      .array(z.string())
      .meta({
        description:
          'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
      })
      .exactOptional(),
    user: z
      .array(z.string())
      .meta({
        description:
          'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ActorInputBean' })

export type ActorInputBean = z.infer<typeof ActorInputBeanSchema>

export const ActorsMapSchema = z
  .strictObject({
    group: z
      .array(z.string())
      .meta({
        description:
          "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
      })
      .exactOptional(),
    groupId: z
      .array(z.string())
      .meta({
        description:
          'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
      })
      .exactOptional(),
    user: z
      .array(z.string())
      .meta({ description: 'The user account ID of the user to add.' })
      .exactOptional(),
  })
  .meta({ ref: 'ActorsMap' })

export type ActorsMap = z.infer<typeof ActorsMapSchema>

export const AddAtlassianTeamRequestSchema = z
  .strictObject({
    capacity: z
      .number()
      .meta({ description: 'The capacity for the Atlassian team.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The Atlassian team ID.' }),
    issueSourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue source for the Atlassian team.' })
      .exactOptional(),
    planningStyle: z
      .enum(['Scrum', 'Kanban'])
      .meta({
        description: 'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
      }),
    sprintLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The sprint length for the Atlassian team.' })
      .exactOptional(),
  })
  .meta({ ref: 'AddAtlassianTeamRequest' })

export type AddAtlassianTeamRequest = z.infer<typeof AddAtlassianTeamRequestSchema>

export const AddFieldBeanSchema = z
  .strictObject({ fieldId: z.string().meta({ description: 'The ID of the field to add.' }) })
  .meta({ ref: 'AddFieldBean' })

export type AddFieldBean = z.infer<typeof AddFieldBeanSchema>

export const AddGroupBeanSchema = z
  .looseObject({ name: z.string().meta({ description: 'The name of the group.' }) })
  .meta({ ref: 'AddGroupBean' })

export type AddGroupBean = z.infer<typeof AddGroupBeanSchema>

export const AddIssueTypesToContextSchema = z
  .strictObject({
    isAnyIssueType: z
      .boolean()
      .meta({
        description:
          'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
      })
      .exactOptional(),
    issueTypeIds: z
      .array(
        z
          .string()
          .nullable()
          .meta({
            description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
          }),
      )
      .nullable()
      .meta({ description: 'The issue type IDs to add. Optional when isAnyIssueType is true.' })
      .exactOptional(),
  })
  .meta({ ref: 'AddIssueTypesToContext' })

export type AddIssueTypesToContext = z.infer<typeof AddIssueTypesToContextSchema>

export const NotificationSchemeEventTypeIdSchema = z
  .looseObject({
    id: z
      .string()
      .meta({ description: 'The ID of the notification scheme event.', writeOnly: true }),
  })
  .meta({
    description: 'The ID of an event that is being mapped to notifications.',
    writeOnly: true,
  })
  .meta({ ref: 'NotificationSchemeEventTypeId' })

export type NotificationSchemeEventTypeId = z.infer<typeof NotificationSchemeEventTypeIdSchema>

export const NotificationSchemeNotificationDetailsSchema = z
  .looseObject({
    notificationType: z
      .string()
      .meta({
        description: 'The notification type, e.g `CurrentAssignee`, `Group`, `EmailAddress`.',
        writeOnly: true,
      }),
    parameter: z
      .string()
      .meta({
        description: 'The value corresponding to the specified notification type.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a notification within a notification scheme.', writeOnly: true })
  .meta({ ref: 'NotificationSchemeNotificationDetails' })

export type NotificationSchemeNotificationDetails = z.infer<
  typeof NotificationSchemeNotificationDetailsSchema
>

export const NotificationSchemeEventDetailsSchema = z
  .looseObject({
    event: NotificationSchemeEventTypeIdSchema.meta({ description: 'The ID of the event.' }),
    notifications: z
      .array(NotificationSchemeNotificationDetailsSchema)
      .meta({
        description: 'The list of notifications mapped to a specified event.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of a notification scheme event.', writeOnly: true })
  .meta({ ref: 'NotificationSchemeEventDetails' })

export type NotificationSchemeEventDetails = z.infer<typeof NotificationSchemeEventDetailsSchema>

export const AddNotificationsDetailsSchema = z
  .looseObject({
    notificationSchemeEvents: z
      .array(NotificationSchemeEventDetailsSchema)
      .meta({
        description: 'The list of notifications which should be added to the notification scheme.',
        writeOnly: true,
      }),
  })
  .meta({
    description: 'Details of notifications which should be added to the notification scheme.',
  })
  .meta({ ref: 'AddNotificationsDetails' })

export type AddNotificationsDetails = z.infer<typeof AddNotificationsDetailsSchema>

export const SecuritySchemeLevelMemberBeanSchema = z
  .strictObject({
    parameter: z
      .string()
      .meta({
        description: 'The value corresponding to the specified member type.',
        writeOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The issue security level member type, e.g `reporter`, `group`, `user`, `projectrole`, `applicationRole`.',
        writeOnly: true,
      }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'SecuritySchemeLevelMemberBean' })

export type SecuritySchemeLevelMemberBean = z.infer<typeof SecuritySchemeLevelMemberBeanSchema>

export const SecuritySchemeLevelBeanSchema = z
  .strictObject({
    description: z
      .string()
      .max(4000)
      .meta({ description: 'The description of the issue security scheme level.', writeOnly: true })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description: 'Specifies whether the level is the default level. False by default.',
        writeOnly: true,
      })
      .exactOptional(),
    members: z
      .array(SecuritySchemeLevelMemberBeanSchema)
      .meta({
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the issue security scheme level. Must be unique.',
        writeOnly: true,
      }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'SecuritySchemeLevelBean' })

export type SecuritySchemeLevelBean = z.infer<typeof SecuritySchemeLevelBeanSchema>

export const AddSecuritySchemeLevelsRequestBeanSchema = z
  .strictObject({
    levels: z
      .array(SecuritySchemeLevelBeanSchema)
      .meta({
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AddSecuritySchemeLevelsRequestBean' })

export type AddSecuritySchemeLevelsRequestBean = z.infer<
  typeof AddSecuritySchemeLevelsRequestBeanSchema
>

export const AnnouncementBannerConfigurationSchema = z
  .strictObject({
    hashId: z
      .string()
      .meta({
        description: 'Hash of the banner data. The client detects updates by comparing hash IDs.',
        readOnly: true,
      })
      .exactOptional(),
    isDismissible: z
      .boolean()
      .meta({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
        readOnly: true,
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({
        description: 'Flag indicating if the announcement banner is enabled or not.',
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The text on the announcement banner.', readOnly: true })
      .exactOptional(),
    visibility: z
      .enum(['public', 'private'])
      .meta({ description: 'Visibility of the announcement banner.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Announcement banner configuration.' })
  .meta({ ref: 'AnnouncementBannerConfiguration' })

export type AnnouncementBannerConfiguration = z.infer<typeof AnnouncementBannerConfigurationSchema>

export const AnnouncementBannerConfigurationUpdateSchema = z
  .strictObject({
    isDismissible: z
      .boolean()
      .meta({
        description: 'Flag indicating if the announcement banner can be dismissed by the user.',
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({ description: 'Flag indicating if the announcement banner is enabled or not.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The text on the announcement banner.' })
      .exactOptional(),
    visibility: z
      .string()
      .meta({ description: 'Visibility of the announcement banner. Can be public or private.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the announcement banner.', writeOnly: true })
  .meta({ ref: 'AnnouncementBannerConfigurationUpdate' })

export type AnnouncementBannerConfigurationUpdate = z.infer<
  typeof AnnouncementBannerConfigurationUpdateSchema
>

export const RuleConfigurationSchema = z
  .strictObject({
    disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the rule is disabled.' })
      .exactOptional(),
    tag: z
      .string()
      .max(255)
      .meta({
        description:
          'A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Configuration of the rule, as it is stored by the Connect or the Forge app on the rule configuration page.',
      }),
  })
  .meta({ description: 'A rule configuration.' })
  .meta({ ref: 'RuleConfiguration' })

export type RuleConfiguration = z.infer<typeof RuleConfigurationSchema>

export const WorkflowTransitionSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'The transition ID.' }),
    name: z.string().meta({ description: 'The transition name.' }),
  })
  .meta({ description: 'A workflow transition.' })
  .meta({ ref: 'WorkflowTransition' })

export type WorkflowTransition = z.infer<typeof WorkflowTransitionSchema>

export const AppWorkflowTransitionRuleSchema = z
  .strictObject({
    configuration: RuleConfigurationSchema,
    id: z.string().meta({ description: 'The ID of the transition rule.' }),
    key: z
      .string()
      .meta({
        description: 'The key of the rule, as defined in the Connect or the Forge app descriptor.',
        readOnly: true,
      }),
    transition: WorkflowTransitionSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A workflow transition rule.' })
  .meta({ ref: 'AppWorkflowTransitionRule' })

export type AppWorkflowTransitionRule = z.infer<typeof AppWorkflowTransitionRuleSchema>

export const ApplicationSchema = z
  .looseObject({
    name: z
      .string()
      .meta({
        description:
          'The name of the application. Used in conjunction with the (remote) object icon title to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank items are excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link". Grouping and sorting of links may place links without an application name last.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The name-spaced type of the application, used by registered rendering apps.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The application the linked item is in.' })
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationPropertySchema = z
  .strictObject({
    allowedValues: z
      .array(z.string())
      .meta({ description: 'The allowed values, if applicable.' })
      .exactOptional(),
    defaultValue: z
      .string()
      .meta({ description: 'The default value of the application property.' })
      .exactOptional(),
    desc: z
      .string()
      .meta({ description: 'The description of the application property.' })
      .exactOptional(),
    example: z.string().exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the application property. The ID and key are the same.' })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the application property. The ID and key are the same.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the application property.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'The data type of the application property.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The new value.' }).exactOptional(),
  })
  .meta({ description: 'Details of an application property.' })
  .meta({ ref: 'ApplicationProperty' })

export type ApplicationProperty = z.infer<typeof ApplicationPropertySchema>

export const GroupNameSchema = z
  .strictObject({
    groupId: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of group.' }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL for these group details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a group.' })
  .meta({ ref: 'GroupName' })

export type GroupName = z.infer<typeof GroupNameSchema>

export const ApplicationRoleSchema = z
  .strictObject({
    defaultGroups: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "The groups that are granted default access for this application role. As a group's name can change, use of `defaultGroupsDetails` is recommended to identify a groups.",
      })
      .exactOptional(),
    defaultGroupsDetails: z
      .array(GroupNameSchema)
      .meta({
        description: 'The groups that are granted default access for this application role.',
      })
      .exactOptional(),
    defined: z.boolean().meta({ description: 'Deprecated.' }).exactOptional(),
    groupDetails: z
      .array(GroupNameSchema)
      .meta({ description: 'The groups associated with the application role.' })
      .exactOptional(),
    groups: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "The groups associated with the application role. As a group's name can change, use of `groupDetails` is recommended to identify a groups.",
      })
      .exactOptional(),
    hasUnlimitedSeats: z.boolean().exactOptional(),
    key: z.string().meta({ description: 'The key of the application role.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the application role.' })
      .exactOptional(),
    numberOfSeats: z
      .int32()
      .meta({ description: 'The maximum count of users on your license.' })
      .exactOptional(),
    platform: z
      .boolean()
      .meta({
        description: 'Indicates if the application role belongs to Jira platform (`jira-core`).',
      })
      .exactOptional(),
    remainingSeats: z
      .int32()
      .meta({ description: 'The count of users remaining on your license.' })
      .exactOptional(),
    selectedByDefault: z
      .boolean()
      .meta({
        description:
          'Determines whether this application role should be selected by default on user creation.',
      })
      .exactOptional(),
    userCount: z
      .int32()
      .meta({ description: 'The number of users counting against your license.' })
      .exactOptional(),
    userCountDescription: z
      .string()
      .meta({
        description:
          'The [type of users](https://confluence.atlassian.com/x/lRW3Ng) being counted against your license.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an application role.' })
  .meta({ ref: 'ApplicationRole' })

export type ApplicationRole = z.infer<typeof ApplicationRoleSchema>

export const ApprovalConfigurationSchema = z
  .strictObject({
    active: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether the approval configuration is active.' }),
    conditionType: z
      .enum(['number', 'percent', 'numberPerPrincipal'])
      .meta({
        description:
          'How the required approval count is calculated. It may be configured to require a specific number of approvals, or approval by a percentage of approvers. If the approvers source field is Approver groups, you can configure how many approvals per group are required for the request to be approved. The number will be the same across all groups.',
      }),
    conditionValue: z
      .string()
      .meta({
        description:
          'The number or percentage of approvals required for a request to be approved. If `conditionType` is `number`, the value must be 20 or less. If `conditionType` is `percent`, the value must be 100 or less.',
      }),
    exclude: z
      .array(
        z
          .enum(['assignee', 'reporter'])
          .nullable()
          .meta({ description: 'A list of roles that should be excluded as possible approvers.' }),
      )
      .nullable()
      .meta({ description: 'A list of roles that should be excluded as possible approvers.' })
      .exactOptional(),
    fieldId: z
      .string()
      .meta({ description: 'The custom field ID of the "Approvers" or "Approver Groups" field.' }),
    prePopulatedFieldId: z
      .string()
      .nullable()
      .meta({
        description:
          'The custom field ID of the field used to pre-populate the Approver field. Only supports the "Affected Services" field.',
      })
      .exactOptional(),
    transitionApproved: z
      .string()
      .meta({
        description: 'The numeric ID of the transition to be executed if the request is approved.',
      }),
    transitionRejected: z
      .string()
      .meta({
        description: 'The numeric ID of the transition to be executed if the request is declined.',
      }),
  })
  .nullable()
  .meta({
    description:
      'The approval configuration of a status within a workflow. Applies only to Jira Service Management approvals.',
  })
  .meta({ ref: 'ApprovalConfiguration' })

export type ApprovalConfiguration = z.infer<typeof ApprovalConfigurationSchema>

export const ApprovalConfigurationPreviewSchema = z
  .strictObject({
    active: z.string().meta({ description: 'The active approval configuration.' }).exactOptional(),
    transitionApproved: z
      .string()
      .meta({ description: 'The transition ID for approved state.' })
      .exactOptional(),
    transitionRejected: z
      .string()
      .meta({ description: 'The transition ID for rejected state.' })
      .exactOptional(),
  })
  .meta({ description: 'Approval configuration.' })
  .meta({ ref: 'ApprovalConfigurationPreview' })

export type ApprovalConfigurationPreview = z.infer<typeof ApprovalConfigurationPreviewSchema>

export const ArchiveIssueAsyncRequestSchema = z
  .strictObject({ jql: z.string().exactOptional() })
  .meta({ ref: 'ArchiveIssueAsyncRequest' })

export type ArchiveIssueAsyncRequest = z.infer<typeof ArchiveIssueAsyncRequestSchema>

export const DateRangeFilterRequestSchema = z
  .strictObject({
    dateAfter: z
      .string()
      .meta({
        description:
          'List issues archived after a specified date, passed in the YYYY-MM-DD format.',
      }),
    dateBefore: z
      .string()
      .meta({
        description:
          'List issues archived before a specified date provided in the YYYY-MM-DD format.',
      }),
  })
  .meta({ description: 'List issues archived within a specified date range.' })
  .meta({ ref: 'DateRangeFilterRequest' })

export type DateRangeFilterRequest = z.infer<typeof DateRangeFilterRequestSchema>

export const ArchivedIssuesFilterRequestSchema = z
  .looseObject({
    archivedBy: z
      .array(z.string())
      .meta({ description: 'List archived issues archived by a specified account ID.' })
      .exactOptional(),
    archivedDateRange: DateRangeFilterRequestSchema.exactOptional(),
    issueTypes: z
      .array(z.string())
      .meta({ description: 'List archived issues with a specified issue type ID.' })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({ description: 'List archived issues with a specified project key.' })
      .exactOptional(),
    reporters: z
      .array(z.string())
      .meta({ description: 'List archived issues where the reporter is a specified account ID.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a filter for exporting archived issues.' })
  .meta({ ref: 'ArchivedIssuesFilterRequest' })

export type ArchivedIssuesFilterRequest = z.infer<typeof ArchivedIssuesFilterRequestSchema>

export const FieldConfigurationToIssueTypeMappingSchema = z
  .strictObject({
    fieldConfigurationId: z
      .string()
      .meta({ description: 'The ID of the field configuration.', writeOnly: true }),
    issueTypeId: z
      .string()
      .meta({
        description:
          'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration. An issue type can be included only once in a request.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The field configuration to issue type mapping.', writeOnly: true })
  .meta({ ref: 'FieldConfigurationToIssueTypeMapping' })

export type FieldConfigurationToIssueTypeMapping = z.infer<
  typeof FieldConfigurationToIssueTypeMappingSchema
>

export const AssociateFieldConfigurationsWithIssueTypesRequestSchema = z
  .strictObject({
    mappings: z
      .array(FieldConfigurationToIssueTypeMappingSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Field configuration to issue type mappings.', writeOnly: true }),
  })
  .meta({ description: 'Details of a field configuration to issue type mappings.' })
  .meta({ ref: 'AssociateFieldConfigurationsWithIssueTypesRequest' })

export type AssociateFieldConfigurationsWithIssueTypesRequest = z.infer<
  typeof AssociateFieldConfigurationsWithIssueTypesRequestSchema
>

export const OldToNewSecurityLevelMappingsBeanSchema = z
  .strictObject({
    newLevelId: z
      .string()
      .meta({
        description:
          'The new issue security level ID. Providing null will clear the assigned old level from issues.',
        writeOnly: true,
      }),
    oldLevelId: z
      .string()
      .meta({
        description:
          'The old issue security level ID. Providing null will remap all issues without any assigned levels.',
        writeOnly: true,
      }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'OldToNewSecurityLevelMappingsBean' })

export type OldToNewSecurityLevelMappingsBean = z.infer<
  typeof OldToNewSecurityLevelMappingsBeanSchema
>

export const AssociateSecuritySchemeWithProjectDetailsSchema = z
  .strictObject({
    oldToNewSecurityLevelMappings: z
      .array(OldToNewSecurityLevelMappingsBeanSchema)
      .meta({
        description:
          'The list of scheme levels which should be remapped to new levels of the issue security scheme.',
        writeOnly: true,
      })
      .exactOptional(),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
    schemeId: z
      .string()
      .meta({
        description:
          'The ID of the issue security scheme. Providing null will clear the association with the issue security scheme.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Issue security scheme, project, and remapping details.' })
  .meta({ ref: 'AssociateSecuritySchemeWithProjectDetails' })

export type AssociateSecuritySchemeWithProjectDetails = z.infer<
  typeof AssociateSecuritySchemeWithProjectDetailsSchema
>

export const AssociatedItemBeanSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the associated record.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the associated record.', readOnly: true })
      .exactOptional(),
    parentId: z
      .string()
      .meta({ description: 'The ID of the associated parent record.', readOnly: true })
      .exactOptional(),
    parentName: z
      .string()
      .meta({ description: 'The name of the associated parent record.', readOnly: true })
      .exactOptional(),
    typeName: z
      .string()
      .meta({ description: 'The type of the associated record.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an item associated with the changed record.' })
  .meta({ ref: 'AssociatedItemBean' })

export type AssociatedItemBean = z.infer<typeof AssociatedItemBeanSchema>

export const AssociationContextObjectSchema = z
  .strictObject({ identifier: z.object({}).exactOptional(), type: z.string() })
  .meta({ description: 'Field association for example PROJECT\\_ID.', writeOnly: true })
  .meta({ ref: 'AssociationContextObject' })

export type AssociationContextObject = z.infer<typeof AssociationContextObjectSchema>

export const AvatarUrlsBeanSchema = z
  .strictObject({
    '16x16': z
      .url()
      .meta({ description: "The URL of the item's 16x16 pixel avatar." })
      .exactOptional(),
    '24x24': z
      .url()
      .meta({ description: "The URL of the item's 24x24 pixel avatar." })
      .exactOptional(),
    '32x32': z
      .url()
      .meta({ description: "The URL of the item's 32x32 pixel avatar." })
      .exactOptional(),
    '48x48': z
      .url()
      .meta({ description: "The URL of the item's 48x48 pixel avatar." })
      .exactOptional(),
  })
  .meta({ ref: 'AvatarUrlsBean' })

export type AvatarUrlsBean = z.infer<typeof AvatarUrlsBeanSchema>

export const UserDetailsSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether the user is active.', readOnly: true })
      .exactOptional(),
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: 'The avatars of the user.',
      readOnly: true,
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.string().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })
  .meta({ ref: 'UserDetails' })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const AttachmentSchema = z
  .looseObject({
    author: UserDetailsSchema.meta({
      description: 'Details of the user who added the attachment.',
      readOnly: true,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the attachment.', readOnly: true })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the attachment was created.', readOnly: true })
      .exactOptional(),
    filename: z
      .string()
      .meta({ description: 'The file name of the attachment.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the attachment.', readOnly: true })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The MIME type of the attachment.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the attachment details response.', readOnly: true })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the attachment.', readOnly: true })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'The URL of a thumbnail representing the attachment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about an attachment.' })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentArchiveEntrySchema = z
  .strictObject({
    abbreviatedName: z.string().exactOptional(),
    entryIndex: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentArchiveEntry' })

export type AttachmentArchiveEntry = z.infer<typeof AttachmentArchiveEntrySchema>

export const AttachmentArchiveSchema = z
  .strictObject({
    entries: z.array(AttachmentArchiveEntrySchema).exactOptional(),
    moreAvailable: z.boolean().exactOptional(),
    totalEntryCount: z.int32().exactOptional(),
    totalNumberOfEntriesAvailable: z.int32().exactOptional(),
  })
  .meta({ ref: 'AttachmentArchive' })

export type AttachmentArchive = z.infer<typeof AttachmentArchiveSchema>

export const AttachmentArchiveImplSchema = z
  .strictObject({
    entries: z
      .array(AttachmentArchiveEntrySchema)
      .meta({ description: 'The list of the items included in the archive.' })
      .exactOptional(),
    totalEntryCount: z
      .int32()
      .meta({ description: 'The number of items in the archive.' })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentArchiveImpl' })

export type AttachmentArchiveImpl = z.infer<typeof AttachmentArchiveImplSchema>

export const AttachmentArchiveItemReadableSchema = z
  .strictObject({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The position of the item within the archive.', readOnly: true })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'The label for the archive item.', readOnly: true })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({ description: 'The MIME type of the archive item.', readOnly: true })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path of the archive item.', readOnly: true })
      .exactOptional(),
    size: z
      .string()
      .meta({ description: 'The size of the archive item.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for an item in an attachment archive.' })
  .meta({ ref: 'AttachmentArchiveItemReadable' })

export type AttachmentArchiveItemReadable = z.infer<typeof AttachmentArchiveItemReadableSchema>

export const AttachmentArchiveMetadataReadableSchema = z
  .strictObject({
    entries: z
      .array(AttachmentArchiveItemReadableSchema)
      .meta({ description: 'The list of the items included in the archive.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the attachment.', readOnly: true })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({ description: 'The MIME type of the attachment.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the archive file.', readOnly: true })
      .exactOptional(),
    totalEntryCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items included in the archive.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for an archive (for example a zip) and its contents.' })
  .meta({ ref: 'AttachmentArchiveMetadataReadable' })

export type AttachmentArchiveMetadataReadable = z.infer<
  typeof AttachmentArchiveMetadataReadableSchema
>

export const ListWrapperCallbackApplicationRoleSchema = z
  .strictObject({})
  .meta({ ref: 'ListWrapperCallbackApplicationRole' })

export type ListWrapperCallbackApplicationRole = z.infer<
  typeof ListWrapperCallbackApplicationRoleSchema
>

export const SimpleListWrapperApplicationRoleSchema = z
  .strictObject({
    callback: ListWrapperCallbackApplicationRoleSchema.exactOptional(),
    items: z.array(ApplicationRoleSchema).exactOptional(),
    'max-results': z.int32().exactOptional(),
    pagingCallback: ListWrapperCallbackApplicationRoleSchema.exactOptional(),
    size: z.int32().exactOptional(),
  })
  .meta({ ref: 'SimpleListWrapperApplicationRole' })

export type SimpleListWrapperApplicationRole = z.infer<
  typeof SimpleListWrapperApplicationRoleSchema
>

export const ListWrapperCallbackGroupNameSchema = z
  .strictObject({})
  .meta({ ref: 'ListWrapperCallbackGroupName' })

export type ListWrapperCallbackGroupName = z.infer<typeof ListWrapperCallbackGroupNameSchema>

export const SimpleListWrapperGroupNameSchema = z
  .strictObject({
    callback: ListWrapperCallbackGroupNameSchema.exactOptional(),
    items: z.array(GroupNameSchema).exactOptional(),
    'max-results': z.int32().exactOptional(),
    pagingCallback: ListWrapperCallbackGroupNameSchema.exactOptional(),
    size: z.int32().exactOptional(),
  })
  .meta({ ref: 'SimpleListWrapperGroupName' })

export type SimpleListWrapperGroupName = z.infer<typeof SimpleListWrapperGroupNameSchema>

export const UserSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
      })
      .exactOptional(),
    accountType: z
      .enum(['atlassian', 'app', 'customer', 'unknown'])
      .meta({
        description:
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
        readOnly: true,
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether the user is active.', readOnly: true })
      .exactOptional(),
    appType: z
      .string()
      .meta({
        description:
          "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
        readOnly: true,
      })
      .exactOptional(),
    applicationRoles: SimpleListWrapperApplicationRoleSchema.meta({
      description: 'The application roles the user is assigned to.',
      readOnly: true,
    }).exactOptional(),
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: 'The avatars of the user.',
      readOnly: true,
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
        readOnly: true,
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional user details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    groups: SimpleListWrapperGroupNameSchema.meta({
      description: 'The groups that the user belongs to.',
      readOnly: true,
    }).exactOptional(),
    guest: z
      .boolean()
      .meta({ description: 'Whether the user is a guest.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const AttachmentMetadataSchema = z
  .strictObject({
    author: UserSchema.meta({
      description: 'Details of the user who attached the file.',
      readOnly: true,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The URL of the attachment.', readOnly: true })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime the attachment was created.', readOnly: true })
      .exactOptional(),
    filename: z
      .string()
      .meta({ description: 'The name of the attachment file.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the attachment.', readOnly: true })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The MIME type of the attachment.', readOnly: true })
      .exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({ description: 'Additional properties of the attachment.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the attachment metadata details.', readOnly: true })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the attachment.', readOnly: true })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'The URL of a thumbnail representing the attachment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for an issue attachment.' })
  .meta({ ref: 'AttachmentMetadata' })

export type AttachmentMetadata = z.infer<typeof AttachmentMetadataSchema>

export const AttachmentSettingsSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the ability to add attachments is enabled.', readOnly: true })
      .exactOptional(),
    uploadLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum size of attachments permitted, in bytes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Details of the instance's attachment settings." })
  .meta({ ref: 'AttachmentSettings' })

export type AttachmentSettings = z.infer<typeof AttachmentSettingsSchema>

export const AuditUserAvatarUrlsSchema = z
  .strictObject({
    '16x16': z.url().exactOptional(),
    '24x24': z.url().exactOptional(),
    '32x32': z.url().exactOptional(),
    '48x48': z.url().exactOptional(),
  })
  .meta({ ref: 'AuditUserAvatarUrls' })

export type AuditUserAvatarUrls = z.infer<typeof AuditUserAvatarUrlsSchema>

export const AuditUserSchema = z
  .strictObject({
    accountId: z.string().exactOptional(),
    active: z.boolean().exactOptional(),
    avatarUrls: AuditUserAvatarUrlsSchema.exactOptional(),
    displayName: z.string().exactOptional(),
    key: z.string().exactOptional(),
    name: z.string().exactOptional(),
    self: z.url().exactOptional(),
  })
  .meta({ ref: 'AuditUser' })

export type AuditUser = z.infer<typeof AuditUserSchema>

export const AuditEntrySchema = z
  .strictObject({
    caller: z.string().exactOptional(),
    createdAt: z.string().exactOptional(),
    filterId: z.string().exactOptional(),
    jql: z.string().exactOptional(),
    requestUrl: z.string().exactOptional(),
    user: AuditUserSchema.exactOptional(),
    userAgent: z.string().exactOptional(),
    validationMessage: z.string().exactOptional(),
  })
  .meta({ ref: 'AuditEntry' })

export type AuditEntry = z.infer<typeof AuditEntrySchema>

export const AuditPageSchema = z
  .strictObject({
    entries: z.array(AuditEntrySchema).exactOptional(),
    isLast: z.boolean().exactOptional(),
    nextPageToken: z.string().exactOptional(),
    nextPageURL: z.string().exactOptional(),
  })
  .meta({ ref: 'AuditPage' })

export type AuditPage = z.infer<typeof AuditPageSchema>

export const ChangedValueBeanSchema = z
  .strictObject({
    changedFrom: z
      .string()
      .meta({ description: 'The value of the field before the change.', readOnly: true })
      .exactOptional(),
    changedTo: z
      .string()
      .meta({ description: 'The value of the field after the change.', readOnly: true })
      .exactOptional(),
    fieldName: z
      .string()
      .meta({ description: 'The name of the field changed.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of names changed in the record event.' })
  .meta({ ref: 'ChangedValueBean' })

export type ChangedValueBean = z.infer<typeof ChangedValueBeanSchema>

export const AuditRecordBeanSchema = z
  .strictObject({
    associatedItems: z
      .array(AssociatedItemBeanSchema)
      .meta({
        description: 'The list of items associated with the changed record.',
        readOnly: true,
      })
      .exactOptional(),
    authorKey: z
      .string()
      .meta({
        description:
          'Deprecated, use `authorAccountId` instead. The key of the user who created the audit record.',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The category of the audit record. For a list of these categories, see the help article [Auditing in Jira applications](https://confluence.atlassian.com/x/noXKM).',
        readOnly: true,
      })
      .exactOptional(),
    changedValues: z
      .array(ChangedValueBeanSchema)
      .meta({ description: 'The list of values changed in the record event.', readOnly: true })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time on which the audit record was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the audit record.', readOnly: true })
      .exactOptional(),
    eventSource: z
      .string()
      .meta({ description: 'The event the audit record originated from.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the audit record.', readOnly: true })
      .exactOptional(),
    objectItem: AssociatedItemBeanSchema.exactOptional(),
    remoteAddress: z
      .string()
      .meta({
        description:
          'The URL of the computer where the creation of the audit record was initiated.',
        readOnly: true,
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'The summary of the audit record.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An audit record.' })
  .meta({ ref: 'AuditRecordBean' })

export type AuditRecordBean = z.infer<typeof AuditRecordBeanSchema>

export const AuditRecordsSchema = z
  .strictObject({
    limit: z
      .int32()
      .meta({
        description: 'The requested or default limit on the number of audit items to be returned.',
        readOnly: true,
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description: 'The number of audit items skipped before the first item in this list.',
        readOnly: true,
      })
      .exactOptional(),
    records: z
      .array(AuditRecordBeanSchema)
      .meta({ description: 'The list of audit items.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of audit items returned.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Container for a list of audit records.' })
  .meta({ ref: 'AuditRecords' })

export type AuditRecords = z.infer<typeof AuditRecordsSchema>

export const AutoCompleteSuggestionSchema = z
  .strictObject({
    displayName: z
      .string()
      .meta({
        description:
          'The display name of a suggested item. If `fieldValue` or `predicateValue` are provided, the matching text is highlighted with the HTML bold tag.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of a suggested item.' }).exactOptional(),
  })
  .meta({ description: 'A field auto-complete suggestion.' })
  .meta({ ref: 'AutoCompleteSuggestion' })

export type AutoCompleteSuggestion = z.infer<typeof AutoCompleteSuggestionSchema>

export const AutoCompleteSuggestionsSchema = z
  .strictObject({
    results: z
      .array(AutoCompleteSuggestionSchema)
      .meta({ description: 'The list of suggested item.' })
      .exactOptional(),
  })
  .meta({ description: 'The results from a JQL query.' })
  .meta({ ref: 'AutoCompleteSuggestions' })

export type AutoCompleteSuggestions = z.infer<typeof AutoCompleteSuggestionsSchema>

export const AvailableDashboardGadgetSchema = z
  .strictObject({
    moduleKey: z
      .string()
      .meta({ description: 'The module key of the gadget type.', readOnly: true })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the gadget.', readOnly: true }),
    uri: z
      .string()
      .meta({ description: 'The URI of the gadget type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of the available dashboard gadget.' })
  .meta({ ref: 'AvailableDashboardGadget' })

export type AvailableDashboardGadget = z.infer<typeof AvailableDashboardGadgetSchema>

export const AvailableDashboardGadgetsResponseSchema = z
  .strictObject({
    gadgets: z
      .array(AvailableDashboardGadgetSchema)
      .meta({ description: 'The list of available gadgets.', readOnly: true }),
  })
  .meta({ description: 'The list of available gadgets.' })
  .meta({ ref: 'AvailableDashboardGadgetsResponse' })

export type AvailableDashboardGadgetsResponse = z.infer<
  typeof AvailableDashboardGadgetsResponseSchema
>

export const AvailableWorkflowConnectRuleSchema = z
  .strictObject({
    addonKey: z.string().meta({ description: 'The add-on providing the rule.' }).exactOptional(),
    createUrl: z
      .string()
      .meta({ description: 'The URL creation path segment defined in the Connect module.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The rule description.' }).exactOptional(),
    editUrl: z
      .string()
      .meta({ description: 'The URL edit path segment defined in the Connect module.' })
      .exactOptional(),
    moduleKey: z.string().meta({ description: 'The module providing the rule.' }).exactOptional(),
    name: z.string().meta({ description: 'The rule name.' }).exactOptional(),
    ruleKey: z.string().meta({ description: 'The rule key.' }).exactOptional(),
    ruleType: z
      .enum(['Condition', 'Validator', 'Function', 'Screen'])
      .meta({ description: 'The rule type.' })
      .exactOptional(),
    viewUrl: z
      .string()
      .meta({ description: 'The URL view path segment defined in the Connect module.' })
      .exactOptional(),
  })
  .meta({ description: 'The Connect provided ecosystem rules available.' })
  .meta({ ref: 'AvailableWorkflowConnectRule' })

export type AvailableWorkflowConnectRule = z.infer<typeof AvailableWorkflowConnectRuleSchema>

export const AvailableWorkflowForgeRuleSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The rule description.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique ARI of the forge rule type.' }).exactOptional(),
    name: z.string().meta({ description: 'The rule name.' }).exactOptional(),
    ruleKey: z.string().meta({ description: 'The rule key.' }).exactOptional(),
    ruleType: z
      .enum(['Condition', 'Validator', 'Function', 'Screen'])
      .meta({ description: 'The rule type.' })
      .exactOptional(),
  })
  .meta({ description: 'The Forge provided ecosystem rules available.' })
  .meta({ ref: 'AvailableWorkflowForgeRule' })

export type AvailableWorkflowForgeRule = z.infer<typeof AvailableWorkflowForgeRuleSchema>

export const AvailableWorkflowSystemRuleSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The rule description.' }),
    incompatibleRuleKeys: z
      .array(z.string().meta({ description: 'List of rules that conflict with this one.' }))
      .meta({ description: 'List of rules that conflict with this one.' }),
    isAvailableForInitialTransition: z
      .boolean()
      .meta({ description: 'Whether the rule can be added added to an initial transition.' }),
    isVisible: z.boolean().meta({ description: 'Whether the rule is visible.' }),
    name: z.string().meta({ description: 'The rule name.' }),
    ruleKey: z.string().meta({ description: 'The rule key.' }),
    ruleType: z
      .enum(['Condition', 'Validator', 'Function', 'Screen'])
      .meta({ description: 'The rule type.' }),
  })
  .meta({ description: 'The Atlassian provided system rules available.' })
  .meta({ ref: 'AvailableWorkflowSystemRule' })

export type AvailableWorkflowSystemRule = z.infer<typeof AvailableWorkflowSystemRuleSchema>

export const AvailableWorkflowTriggerTypesSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the trigger rule.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the trigger rule.' }).exactOptional(),
    type: z.string().meta({ description: 'The type identifier of trigger rule.' }).exactOptional(),
  })
  .meta({ description: 'The list of available trigger types.' })
  .meta({ ref: 'AvailableWorkflowTriggerTypes' })

export type AvailableWorkflowTriggerTypes = z.infer<typeof AvailableWorkflowTriggerTypesSchema>

export const AvailableWorkflowTriggersSchema = z
  .strictObject({
    availableTypes: z
      .array(AvailableWorkflowTriggerTypesSchema)
      .meta({ description: 'The list of available trigger types.' }),
    ruleKey: z.string().meta({ description: 'The rule key of the rule.' }),
  })
  .meta({ description: 'The trigger rules available.' })
  .meta({ ref: 'AvailableWorkflowTriggers' })

export type AvailableWorkflowTriggers = z.infer<typeof AvailableWorkflowTriggersSchema>

export const AvatarSchema = z
  .looseObject({
    fileName: z
      .string()
      .meta({
        description: 'The file name of the avatar icon. Returned for system avatars.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the avatar.' }),
    isDeletable: z
      .boolean()
      .meta({ description: 'Whether the avatar can be deleted.', readOnly: true })
      .exactOptional(),
    isSelected: z
      .boolean()
      .meta({
        description:
          "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
        readOnly: true,
      })
      .exactOptional(),
    isSystemAvatar: z
      .boolean()
      .meta({ description: 'Whether the avatar is a system avatar.', readOnly: true })
      .exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
        readOnly: true,
      })
      .exactOptional(),
    urls: z
      .record(z.string(), z.url().meta({ readOnly: true }))
      .meta({ description: 'The list of avatar icon URLs.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an avatar.' })
  .meta({ ref: 'Avatar' })

export type Avatar = z.infer<typeof AvatarSchema>

export const AvatarsSchema = z
  .strictObject({
    custom: z
      .array(AvatarSchema)
      .meta({ description: 'Custom avatars list.', readOnly: true })
      .exactOptional(),
    system: z
      .array(AvatarSchema)
      .meta({ description: 'System avatars list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about system and custom avatars.' })
  .meta({ ref: 'Avatars' })

export type Avatars = z.infer<typeof AvatarsSchema>

export const ProjectCreateResourceIdentifierSchema = z
  .strictObject({
    anID: z.boolean().exactOptional(),
    areference: z.boolean().exactOptional(),
    entityId: z.string().exactOptional(),
    entityType: z.string().exactOptional(),
    id: z.string().exactOptional(),
    type: z.enum(['id', 'ref']).exactOptional(),
  })
  .meta({
    description:
      'Every project-created entity has an ID that must be unique within the scope of the project creation. PCRI (Project Create Resource Identifier) is a standard format for creating IDs and references to other project entities. PCRI format is defined as follows: pcri:\\[entityType\\]:\\[type\\]:\\[entityId\\] entityType - the type of an entity, e.g. status, role, workflow type - PCRI type, either `id` - The ID of an entity that already exists in the target site, or `ref` - A unique reference to an entity that is being created entityId - entity identifier, if type is `id` - must be an existing entity ID that exists in the Jira site, if `ref` - must be unique across all entities in the scope of this project template creation',
    examples: ['pcri:permissionScheme:id:10001'],
  })
  .meta({ ref: 'ProjectCreateResourceIdentifier' })

export type ProjectCreateResourceIdentifier = z.infer<typeof ProjectCreateResourceIdentifierSchema>

export const BoardColumnPayloadSchema = z
  .strictObject({
    maximumIssueConstraint: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum issue constraint for the column' })
      .exactOptional(),
    minimumIssueConstraint: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The minimum issue constraint for the column' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the column', examples: ['TODO'] })
      .exactOptional(),
    statusIds: z
      .array(ProjectCreateResourceIdentifierSchema)
      .meta({ description: 'The status IDs for the column', examples: ['pcri:status:ref:done'] })
      .exactOptional(),
  })
  .meta({ description: 'The payload for creating a board column' })
  .meta({ ref: 'BoardColumnPayload' })

export type BoardColumnPayload = z.infer<typeof BoardColumnPayloadSchema>

export const BoardFeaturePayloadSchema = z
  .strictObject({
    featureKey: z
      .enum(['ESTIMATION', 'SPRINTS'])
      .meta({ description: 'The key of the feature' })
      .exactOptional(),
    state: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Whether the feature should be turned on or off' })
      .exactOptional(),
  })
  .meta({ description: 'The payload for setting a board feature' })
  .meta({ ref: 'BoardFeaturePayload' })

export type BoardFeaturePayload = z.infer<typeof BoardFeaturePayloadSchema>

export const BoardFeaturesPayloadSchema = z
  .strictObject({
    boardFeatures: z
      .record(
        z.string(),
        z
          .array(BoardFeaturePayloadSchema)
          .meta({
            description: 'A map of board PCRIs to the list of features to enable on each board.',
          }),
      )
      .meta({
        description: 'A map of board PCRIs to the list of features to enable on each board.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Configuration of features for one or more boards. Replaces the deprecated features field on BoardPayload',
  })
  .meta({ ref: 'BoardFeaturesPayload' })

export type BoardFeaturesPayload = z.infer<typeof BoardFeaturesPayloadSchema>

export const CardLayoutSchema = z
  .strictObject({
    showDaysInColumn: z
      .union([z.literal(true), z.literal(false)])
      .default(false)
      .meta({ description: 'Whether to show days in column' })
      .exactOptional(),
  })
  .meta({ description: 'Card layout configuration.' })
  .meta({ ref: 'CardLayout' })

export type CardLayout = z.infer<typeof CardLayoutSchema>

export const CardLayoutFieldSchema = z
  .strictObject({
    fieldId: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    mode: z.enum(['PLAN', 'WORK']).exactOptional(),
    position: z.int32().exactOptional(),
  })
  .meta({ description: 'Card layout settings of the board' })
  .meta({ ref: 'CardLayoutField' })

export type CardLayoutField = z.infer<typeof CardLayoutFieldSchema>

export const QuickFilterPayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the quick filter' })
      .exactOptional(),
    jqlQuery: z
      .string()
      .meta({ description: 'The jql query for the quick filter' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the quick filter' }).exactOptional(),
  })
  .meta({ description: 'The payload for defining quick filters' })
  .meta({ ref: 'QuickFilterPayload' })

export type QuickFilterPayload = z.infer<typeof QuickFilterPayloadSchema>

export const SwimlanePayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the quick filter' })
      .exactOptional(),
    jqlQuery: z
      .string()
      .meta({ description: 'The jql query for the quick filter' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the quick filter' }).exactOptional(),
  })
  .meta({ description: 'The payload for custom swimlanes' })
  .meta({ ref: 'SwimlanePayload' })

export type SwimlanePayload = z.infer<typeof SwimlanePayloadSchema>

export const SwimlanesPayloadSchema = z
  .strictObject({
    customSwimlanes: z
      .array(SwimlanePayloadSchema)
      .meta({ description: 'The custom swimlane definitions.' })
      .exactOptional(),
    defaultCustomSwimlaneName: z
      .string()
      .meta({
        description:
          "The name of the custom swimlane to use for work items that don't match any other swimlanes.",
      })
      .exactOptional(),
    swimlaneStrategy: z
      .enum([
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
      ])
      .meta({ description: 'The swimlane strategy for the board.' })
      .exactOptional(),
  })
  .meta({ description: 'The payload for customising a swimlanes on a board' })
  .meta({ ref: 'SwimlanesPayload' })

export type SwimlanesPayload = z.infer<typeof SwimlanesPayloadSchema>

export const NonWorkingDaySchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iso8601Date: z.string().exactOptional(),
  })
  .meta({ ref: 'NonWorkingDay' })

export type NonWorkingDay = z.infer<typeof NonWorkingDaySchema>

export const WorkingDaysConfigSchema = z
  .strictObject({
    friday: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    monday: z.boolean().exactOptional(),
    nonWorkingDays: z
      .array(NonWorkingDaySchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    saturday: z.boolean().exactOptional(),
    sunday: z.boolean().exactOptional(),
    thursday: z.boolean().exactOptional(),
    timezoneId: z.string().exactOptional(),
    tuesday: z.boolean().exactOptional(),
    wednesday: z.boolean().exactOptional(),
  })
  .meta({ description: 'Working days configuration' })
  .meta({ ref: 'WorkingDaysConfig' })

export type WorkingDaysConfig = z.infer<typeof WorkingDaysConfigSchema>

export const BoardPayloadSchema = z
  .strictObject({
    boardFilterJQL: z
      .string()
      .meta({
        description:
          "Takes in a JQL string to create a new filter. If no value is provided, it'll default to a JQL filter for the project creating",
        examples: ["project = 'My Project'"],
      })
      .exactOptional(),
    cardColorStrategy: z
      .enum(['ISSUE_TYPE', 'REQUEST_TYPE', 'ASSIGNEE', 'PRIORITY', 'NONE', 'CUSTOM'])
      .meta({ description: 'Card color settings of the board' })
      .exactOptional(),
    cardLayout: CardLayoutSchema.exactOptional(),
    cardLayouts: z
      .array(CardLayoutFieldSchema)
      .meta({ description: 'Card layout settings of the board' })
      .exactOptional(),
    columns: z
      .array(BoardColumnPayloadSchema)
      .meta({ description: 'The columns of the board' })
      .exactOptional(),
    enableCardCover: z
      .boolean()
      .meta({ description: 'Whether to enable the card cover option on this board' })
      .exactOptional(),
    features: z
      .array(BoardFeaturePayloadSchema)
      .meta({
        description:
          'Feature settings for the board. Deprecated: use boardFeatures capability instead.',
        deprecated: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the board' }).exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    quickFilters: z
      .array(QuickFilterPayloadSchema)
      .meta({ description: 'The quick filters for the board.' })
      .exactOptional(),
    supportsSprint: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether sprints are supported on the board' })
      .exactOptional(),
    swimlanes: SwimlanesPayloadSchema.exactOptional(),
    workingDaysConfig: WorkingDaysConfigSchema.exactOptional(),
  })
  .meta({ description: 'The payload for creating a board' })
  .meta({ ref: 'BoardPayload' })

export type BoardPayload = z.infer<typeof BoardPayloadSchema>

export const BoardsPayloadSchema = z
  .strictObject({
    boards: z
      .array(BoardPayloadSchema)
      .meta({ description: 'The boards to be associated with the project.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ ref: 'BoardsPayload' })

export type BoardsPayload = z.infer<typeof BoardsPayloadSchema>

export const BulkAgentSessionInvocationSchema = z
  .strictObject({
    agentId: z
      .string()
      .meta({ description: 'Rovo agent ID.', examples: ['0010fa86-cd74-46eb-a2ee-229a98250b9c'] }),
    issueId: z.string().meta({ description: 'Numeric issue ID as a string.', examples: ['10001'] }),
    requestId: z.uuid().meta({ description: 'Unique per-item UUID.' }),
    userPrompt: z
      .string()
      .nullable()
      .meta({ description: 'Optional prompt for this invocation.' })
      .exactOptional(),
  })
  .meta({ description: 'One agent-session invocation for an issue.' })
  .meta({ ref: 'BulkAgentSessionInvocation' })

export type BulkAgentSessionInvocation = z.infer<typeof BulkAgentSessionInvocationSchema>

export const BulkAgentSessionItemErrorSchema = z
  .strictObject({
    message: z.string().meta({ description: 'Error message.' }).exactOptional(),
    statusCode: z.int32().meta({ description: 'HTTP status code.' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Error type.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An item-level error inside an HTTP 200 response.' })
  .meta({ ref: 'BulkAgentSessionItemError' })

export type BulkAgentSessionItemError = z.infer<typeof BulkAgentSessionItemErrorSchema>

export const BulkAgentSessionOutcomeSchema = z
  .strictObject({
    agentId: z.string().meta({ description: "The caller's Rovo agent ID." }).exactOptional(),
    conversationId: z
      .string()
      .nullable()
      .meta({ description: 'Conversation ID for STARTED or ALREADY\\_STARTED only.' })
      .exactOptional(),
    error: BulkAgentSessionItemErrorSchema.exactOptional(),
    issueId: z
      .string()
      .meta({ description: 'Numeric issue ID.', examples: ['10001'] })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description: 'The per-item requestId for batch; the shared clientMutationId for uniform.',
      })
      .exactOptional(),
    result: z
      .enum(['STARTED', 'ALREADY_STARTED', 'FAILED', 'RATE_LIMITED', 'IN_DOUBT'])
      .meta({
        description:
          'STARTED: session started; ALREADY\\_STARTED: recorded successful retry; FAILED: invocation failed; RATE\\_LIMITED: admission denied; IN\\_DOUBT: start could not be confirmed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The start outcome for one invocation.' })
  .meta({ ref: 'BulkAgentSessionOutcome' })

export type BulkAgentSessionOutcome = z.infer<typeof BulkAgentSessionOutcomeSchema>

export const BulkAgentSessionsResponseSchema = z
  .strictObject({
    alreadyStartedCount: z
      .int32()
      .min(0)
      .meta({ description: 'Number of ALREADY\\_STARTED items.' })
      .exactOptional(),
    failedCount: z
      .int32()
      .min(0)
      .meta({ description: 'Number of FAILED and IN\\_DOUBT items.' })
      .exactOptional(),
    rateLimitedCount: z
      .int32()
      .min(0)
      .meta({ description: 'Number of RATE\\_LIMITED items.' })
      .exactOptional(),
    results: z
      .array(BulkAgentSessionOutcomeSchema)
      .meta({ description: 'One outcome per requested item.' })
      .exactOptional(),
    startedCount: z
      .int32()
      .min(0)
      .meta({ description: 'Number of STARTED items.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({
        description:
          'True when startedCount or alreadyStartedCount is greater than zero. Does not indicate that every item succeeded.',
      })
      .exactOptional(),
  })
  .meta({ description: "Session-start outcomes, not completion of the agent's work." })
  .meta({ ref: 'BulkAgentSessionsResponse' })

export type BulkAgentSessionsResponse = z.infer<typeof BulkAgentSessionsResponseSchema>

export const BulkChangeOwnerDetailsSchema = z
  .strictObject({
    autofixName: z
      .boolean()
      .meta({
        description:
          "Whether the name is fixed automatically if it's duplicated after changing owner.",
      }),
    newOwner: z.string().meta({ description: 'The account id of the new owner.' }),
  })
  .meta({ description: 'Details for changing owners of shareable entities' })
  .meta({ ref: 'BulkChangeOwnerDetails' })

export type BulkChangeOwnerDetails = z.infer<typeof BulkChangeOwnerDetailsSchema>

export const BulkChangelogRequestBeanSchema = z
  .strictObject({
    fieldIds: z
      .array(z.string().meta({ description: 'List of field IDs to filter changelogs' }))
      .min(0)
      .max(10)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of field IDs to filter changelogs' })
      .exactOptional(),
    issueIdsOrKeys: z
      .array(z.string().meta({ description: 'List of issue IDs/keys to fetch changelogs for' }))
      .min(1)
      .max(1000)
      .meta({ description: 'List of issue IDs/keys to fetch changelogs for' }),
    maxResults: z
      .int32()
      .min(1)
      .max(10000)
      .default(1000)
      .meta({ description: 'The maximum number of items to return per page' })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'The cursor for pagination' }).exactOptional(),
  })
  .meta({ description: 'Request bean for bulk changelog retrieval' })
  .meta({ ref: 'BulkChangelogRequestBean' })

export type BulkChangelogRequestBean = z.infer<typeof BulkChangelogRequestBeanSchema>

export const HistoryMetadataParticipantSchema = z
  .looseObject({
    avatarUrl: z
      .string()
      .meta({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the user or system associated with a history record.',
      })
      .exactOptional(),
    displayNameKey: z
      .string()
      .meta({
        description:
          'The key of the display name of the user or system associated with a history record.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the user or system associated with a history record.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the user or system associated with a history record.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the user or system associated with a history record.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of user or system associated with a issue history metadata item.' })
  .meta({ ref: 'HistoryMetadataParticipant' })

export type HistoryMetadataParticipant = z.infer<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = z
  .looseObject({
    activityDescription: z
      .string()
      .meta({ description: 'The activity described in the history record.' })
      .exactOptional(),
    activityDescriptionKey: z
      .string()
      .meta({ description: 'The key of the activity described in the history record.' })
      .exactOptional(),
    actor: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the user whose action created the history record.',
    }).exactOptional(),
    cause: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the cause that triggered the creation the history record.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the history record.' })
      .exactOptional(),
    descriptionKey: z
      .string()
      .meta({ description: 'The description key of the history record.' })
      .exactOptional(),
    emailDescription: z
      .string()
      .meta({ description: 'The description of the email address associated the history record.' })
      .exactOptional(),
    emailDescriptionKey: z
      .string()
      .meta({
        description: 'The description key of the email address associated the history record.',
      })
      .exactOptional(),
    extraData: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional arbitrary information about the history record.' })
      .exactOptional(),
    generator: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the system that generated the history record.',
    }).exactOptional(),
    type: z.string().meta({ description: 'The type of the history record.' }).exactOptional(),
  })
  .meta({ description: 'Details of issue history metadata.' })
  .meta({ ref: 'HistoryMetadata' })

export type HistoryMetadata = z.infer<typeof HistoryMetadataSchema>

export const ChangeDetailsSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'The name of the field changed.', readOnly: true })
      .exactOptional(),
    fieldId: z
      .string()
      .meta({ description: 'The ID of the field changed.', readOnly: true })
      .exactOptional(),
    fieldtype: z
      .string()
      .meta({ description: 'The type of the field changed.', readOnly: true })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The details of the original value.', readOnly: true })
      .exactOptional(),
    fromString: z
      .string()
      .meta({ description: 'The details of the original value as a string.', readOnly: true })
      .exactOptional(),
    to: z
      .string()
      .meta({ description: 'The details of the new value.', readOnly: true })
      .exactOptional(),
    toString: z
      .string()
      .meta({ description: 'The details of the new value as a string.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A change item.' })
  .meta({ ref: 'ChangeDetails' })

export type ChangeDetails = z.infer<typeof ChangeDetailsSchema>

export const ChangelogSchema = z
  .strictObject({
    author: UserDetailsSchema.meta({
      description: 'The user who made the change.',
      readOnly: true,
    }).exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date on which the change took place.', readOnly: true })
      .exactOptional(),
    historyMetadata: HistoryMetadataSchema.meta({
      description: 'The history metadata associated with the changed.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the changelog.', readOnly: true })
      .exactOptional(),
    items: z
      .array(ChangeDetailsSchema)
      .meta({ description: 'The list of items changed.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  })
  .meta({ ref: 'Changelog' })

export type Changelog = z.infer<typeof ChangelogSchema>

export const IssueChangeLogSchema = z
  .strictObject({
    changeHistories: z
      .array(ChangelogSchema)
      .meta({ description: 'List of changelogs that belongs to given issueId.', readOnly: true })
      .exactOptional(),
    issueId: z
      .string()
      .meta({ description: 'The ID of the issue.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of changelogs that belong to single issue' })
  .meta({ ref: 'IssueChangeLog' })

export type IssueChangeLog = z.infer<typeof IssueChangeLogSchema>

export const BulkChangelogResponseBeanSchema = z
  .strictObject({
    issueChangeLogs: z
      .array(IssueChangeLogSchema)
      .meta({ description: 'The list of issues changelogs.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page, this token will be null.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A page of changelogs which is designed to handle multiple issues' })
  .meta({ ref: 'BulkChangelogResponseBean' })

export type BulkChangelogResponseBean = z.infer<typeof BulkChangelogResponseBeanSchema>

export const BulkContextualConfigurationSchema = z
  .strictObject({
    configuration: z.any().meta({ description: 'The field configuration.' }).exactOptional(),
    customFieldId: z.string().meta({ description: 'The ID of the custom field.' }),
    fieldContextId: z
      .string()
      .meta({
        description: 'The ID of the field context the configuration is associated with.',
        readOnly: true,
      }),
    id: z.string().meta({ description: 'The ID of the configuration.' }),
    schema: z.any().meta({ description: 'The field value schema.' }).exactOptional(),
  })
  .meta({ description: 'Details of the contextual configuration for a custom field.' })
  .meta({ ref: 'BulkContextualConfiguration' })

export type BulkContextualConfiguration = z.infer<typeof BulkContextualConfigurationSchema>

export const CustomFieldOptionCreateSchema = z
  .strictObject({
    disabled: z.boolean().meta({ description: 'Whether the option is disabled.' }).exactOptional(),
    optionId: z
      .string()
      .meta({ description: 'For cascading options, the ID of a parent option.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the custom field option.' }),
  })
  .meta({ description: 'Details of a custom field option to create.' })
  .meta({ ref: 'CustomFieldOptionCreate' })

export type CustomFieldOptionCreate = z.infer<typeof CustomFieldOptionCreateSchema>

export const BulkCustomFieldOptionCreateRequestSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionCreateSchema)
      .meta({ description: 'Details of options to create.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the options to create for a custom field.', writeOnly: true })
  .meta({ ref: 'BulkCustomFieldOptionCreateRequest' })

export type BulkCustomFieldOptionCreateRequest = z.infer<
  typeof BulkCustomFieldOptionCreateRequestSchema
>

export const CustomFieldOptionUpdateSchema = z
  .strictObject({
    disabled: z.boolean().meta({ description: 'Whether the option is disabled.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the custom field option.' }),
    value: z
      .string()
      .meta({ description: 'The value of the custom field option.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a custom field option for a context.' })
  .meta({ ref: 'CustomFieldOptionUpdate' })

export type CustomFieldOptionUpdate = z.infer<typeof CustomFieldOptionUpdateSchema>

export const BulkCustomFieldOptionUpdateRequestSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionUpdateSchema)
      .meta({ description: 'Details of the options to update.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the options to update for a custom field.', writeOnly: true })
  .meta({ ref: 'BulkCustomFieldOptionUpdateRequest' })

export type BulkCustomFieldOptionUpdateRequest = z.infer<
  typeof BulkCustomFieldOptionUpdateRequestSchema
>

export const BulkEditActionErrorSchema = z
  .strictObject({
    errorMessages: z.array(z.string()).meta({ description: 'The error messages.' }),
    errors: z.record(z.string(), z.string()).meta({ description: 'The errors.' }),
  })
  .meta({ description: 'Errors of bulk edit action.' })
  .meta({ ref: 'BulkEditActionError' })

export type BulkEditActionError = z.infer<typeof BulkEditActionErrorSchema>

export const IssueBulkOperationsFieldOptionSchema = z
  .strictObject({})
  .meta({ ref: 'IssueBulkOperationsFieldOption' })

export type IssueBulkOperationsFieldOption = z.infer<typeof IssueBulkOperationsFieldOptionSchema>

export const IssueBulkEditFieldSchema = z
  .strictObject({
    description: z.string().meta({ description: 'Description of the field.' }).exactOptional(),
    fieldOptions: z
      .array(IssueBulkOperationsFieldOptionSchema)
      .meta({
        description:
          'A list of options related to the field, applicable in contexts where multiple selections are allowed.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of the field.' }).exactOptional(),
    isRequired: z
      .boolean()
      .meta({ description: 'Indicates whether the field is mandatory for the operation.' })
      .exactOptional(),
    multiSelectFieldOptions: z
      .array(z.enum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL']))
      .meta({
        description:
          'Specifies supported actions (like add, replace, remove) on multi-select fields via an enum.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The display name of the field.' }).exactOptional(),
    searchUrl: z
      .string()
      .meta({ description: 'A URL to fetch additional data for the field' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the field.' }).exactOptional(),
    unavailableMessage: z
      .string()
      .meta({ description: 'A message indicating why the field is unavailable for editing.' })
      .exactOptional(),
  })
  .meta({ ref: 'IssueBulkEditField' })

export type IssueBulkEditField = z.infer<typeof IssueBulkEditFieldSchema>

export const BulkEditGetFieldsSchema = z
  .strictObject({
    endingBefore: z
      .string()
      .meta({ description: 'The end cursor for use in pagination.', readOnly: true })
      .exactOptional(),
    fields: z
      .array(IssueBulkEditFieldSchema)
      .meta({ description: 'List of all the fields', readOnly: true })
      .exactOptional(),
    startingAfter: z
      .string()
      .meta({ description: 'The start cursor for use in pagination.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Bulk Edit Get Fields Response.' })
  .meta({ ref: 'BulkEditGetFields' })

export type BulkEditGetFields = z.infer<typeof BulkEditGetFieldsSchema>

export const ProjectComponentSchema = z
  .strictObject({
    ari: z
      .string()
      .meta({
        description:
          "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      })
      .exactOptional(),
    assignee: UserSchema.meta({
      description:
        'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
      readOnly: true,
    }).exactOptional(),
    assigneeType: z
      .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description:
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the component. Optional when creating or updating a component.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the component.', readOnly: true })
      .exactOptional(),
    isAssigneeTypeValid: z
      .boolean()
      .meta({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      })
      .exactOptional(),
    lead: UserSchema.meta({
      description: "The user details for the component's lead user.",
      readOnly: true,
    }).exactOptional(),
    leadAccountId: z
      .string()
      .max(128)
      .meta({
        description:
          "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
        writeOnly: true,
      })
      .exactOptional(),
    leadUserName: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({
        description:
          "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
      })
      .exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project the component is assigned to.', readOnly: true })
      .exactOptional(),
    realAssignee: UserSchema.meta({
      description:
        'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
      readOnly: true,
    }).exactOptional(),
    realAssigneeType: z
      .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description:
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the component.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project component.' })
  .meta({ ref: 'ProjectComponent' })

export type ProjectComponent = z.infer<typeof ProjectComponentSchema>

export const ProjectInsightSchema = z
  .strictObject({
    lastIssueUpdateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last issue update time.', readOnly: true })
      .exactOptional(),
    totalIssueCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total issue count.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Additional details about a project.' })
  .meta({ ref: 'ProjectInsight' })

export type ProjectInsight = z.infer<typeof ProjectInsightSchema>

export const SimplifiedHierarchyLevelSchema = z
  .strictObject({
    aboveLevelId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the level above this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
    belowLevelId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the level below this one in the hierarchy. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
    externalUuid: z
      .uuid()
      .meta({
        description:
          'The external UUID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
    hierarchyLevelNumber: z.int32().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
    issueTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The issue types available in this hierarchy level.' })
      .exactOptional(),
    level: z
      .int32()
      .meta({ description: 'The level of this item in the hierarchy.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of this hierarchy level.' }).exactOptional(),
    projectConfigurationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the project configuration. This property is deprecated, see [Change oticen: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedHierarchyLevel' })

export type SimplifiedHierarchyLevel = z.infer<typeof SimplifiedHierarchyLevelSchema>

export const HierarchySchema = z
  .strictObject({
    baseLevelId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the base level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
      })
      .exactOptional(),
    levels: z
      .array(SimplifiedHierarchyLevelSchema)
      .meta({ description: 'Details about the hierarchy level.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The project issue type hierarchy.' })
  .meta({ ref: 'Hierarchy' })

export type Hierarchy = z.infer<typeof HierarchySchema>

export const UpdatedProjectCategorySchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The name of the project category.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the project category.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The description of the project category.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the project category.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A project category.' })
  .meta({ ref: 'UpdatedProjectCategory' })

export type UpdatedProjectCategory = z.infer<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = z
  .strictObject({
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: "The URLs of the project's avatars.",
      readOnly: true,
    }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the project.', readOnly: true })
      .exactOptional(),
    projectCategory: UpdatedProjectCategorySchema.meta({
      description: 'The category the project belongs to.',
      readOnly: true,
    }).exactOptional(),
    projectTypeKey: z
      .enum(['software', 'service_desk', 'business', 'product_discovery'])
      .meta({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the project details.', readOnly: true })
      .exactOptional(),
    simplified: z
      .boolean()
      .meta({ description: 'Whether or not the project is simplified.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project.' })
  .meta({ ref: 'ProjectDetails' })

export type ProjectDetails = z.infer<typeof ProjectDetailsSchema>

export const ScopeSchema = z
  .looseObject({
    project: ProjectDetailsSchema.meta({
      description: 'The project the item has scope in.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['PROJECT', 'TEMPLATE'])
      .meta({ description: 'The type of scope.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  })
  .meta({ ref: 'Scope' })

export type Scope = z.infer<typeof ScopeSchema>

export const IssueTypeDetailsSchema = z
  .strictObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The ID of the issue type's avatar.", readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue type.', readOnly: true })
      .exactOptional(),
    entityId: z
      .uuid()
      .meta({ description: 'Unique ID for next-gen projects.', readOnly: true })
      .exactOptional(),
    hierarchyLevel: z
      .int32()
      .meta({ description: 'Hierarchy level of the issue type.', readOnly: true })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: "The URL of the issue type's avatar.", readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the issue type.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue type.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'Details of the next-gen projects the issue type is available in.',
      readOnly: true,
    }).exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of these issue type details.', readOnly: true })
      .exactOptional(),
    subtask: z
      .boolean()
      .meta({ description: 'Whether this issue type is used to create subtasks.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about an issue type.' })
  .meta({ ref: 'IssueTypeDetails' })

export type IssueTypeDetails = z.infer<typeof IssueTypeDetailsSchema>

export const ProjectLandingPageInfoSchema = z
  .strictObject({
    attributes: z.record(z.string(), z.string()).exactOptional(),
    boardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    boardName: z.string().exactOptional(),
    projectKey: z.string().exactOptional(),
    projectType: z.string().exactOptional(),
    queueCategory: z.string().exactOptional(),
    queueId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    queueName: z.string().exactOptional(),
    simpleBoard: z.boolean().exactOptional(),
    simplified: z.boolean().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'ProjectLandingPageInfo' })

export type ProjectLandingPageInfo = z.infer<typeof ProjectLandingPageInfoSchema>

export const ProjectPermissionsSchema = z
  .strictObject({
    canEdit: z
      .boolean()
      .meta({ description: 'Whether the logged user can edit the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Permissions which a user has on a project.' })
  .meta({ ref: 'ProjectPermissions' })

export type ProjectPermissions = z.infer<typeof ProjectPermissionsSchema>

export const ProjectCategorySchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the project category.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the project category.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the project category. Required on create, optional on update.',
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the project category.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A project category.' })
  .meta({ ref: 'ProjectCategory' })

export type ProjectCategory = z.infer<typeof ProjectCategorySchema>

export const VersionApproverSchema = z
  .looseObject({
    accountId: z
      .string()
      .meta({ description: 'The Atlassian account ID of the approver.', readOnly: true })
      .exactOptional(),
    declineReason: z
      .string()
      .meta({
        description: 'A description of why the user is declining the approval.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description of what the user is approving within the specified version.',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the approval, which can be *PENDING*, *APPROVED*, or *DECLINED*',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a version approver.' })
  .meta({ ref: 'VersionApprover' })

export type VersionApprover = z.infer<typeof VersionApproverSchema>

export const VersionIssuesStatusSchema = z
  .looseObject({
    done: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of issues with status *done*.', readOnly: true })
      .exactOptional(),
    inProgress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of issues with status *in progress*.', readOnly: true })
      .exactOptional(),
    toDo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of issues with status *to do*.', readOnly: true })
      .exactOptional(),
    unmapped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Count of issues with a status other than *to do*, *in progress*, and *done*.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Counts of the number of issues in various statuses.' })
  .meta({ ref: 'VersionIssuesStatus' })

export type VersionIssuesStatus = z.infer<typeof VersionIssuesStatusSchema>

export const SimpleLinkSchema = z
  .strictObject({
    href: z.string().exactOptional(),
    iconClass: z.string().exactOptional(),
    id: z.string().exactOptional(),
    label: z.string().exactOptional(),
    styleClass: z.string().exactOptional(),
    title: z.string().exactOptional(),
    weight: z.int32().exactOptional(),
  })
  .meta({ description: 'Details about the operations available in this version.' })
  .meta({ ref: 'SimpleLink' })

export type SimpleLink = z.infer<typeof SimpleLinkSchema>

export const VersionSchema = z
  .strictObject({
    approvers: z
      .array(VersionApproverSchema)
      .meta({
        description:
          'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
        readOnly: true,
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Indicates that the version is archived. Optional when creating or updating a version.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
      })
      .exactOptional(),
    driver: z
      .string()
      .meta({
        description:
          'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
      })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the version.', readOnly: true }).exactOptional(),
    issuesStatusForFixVersion: VersionIssuesStatusSchema.meta({
      description:
        'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
      readOnly: true,
    }).exactOptional(),
    moveUnfixedIssuesTo: z
      .url()
      .meta({
        description:
          'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
      })
      .exactOptional(),
    operations: z
      .array(SimpleLinkSchema)
      .meta({
        description:
          'If the expand option `operations` is used, returns the list of operations available for this version.',
        readOnly: true,
      })
      .exactOptional(),
    overdue: z
      .boolean()
      .meta({ description: 'Indicates that the version is overdue.', readOnly: true })
      .exactOptional(),
    project: z.string().meta({ description: 'Deprecated. Use `projectId`.' }).exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
      })
      .exactOptional(),
    releaseDate: z.iso
      .date()
      .meta({
        description:
          'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      })
      .exactOptional(),
    released: z
      .boolean()
      .meta({
        description:
          'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the version.', readOnly: true }).exactOptional(),
    startDate: z.iso
      .date()
      .meta({
        description:
          'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
      })
      .exactOptional(),
    userReleaseDate: z
      .string()
      .meta({
        description:
          "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      })
      .exactOptional(),
    userStartDate: z
      .string()
      .meta({
        description:
          "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project version.' })
  .meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>

export const ProjectSchema = z
  .strictObject({
    archived: z
      .boolean()
      .meta({ description: 'Whether the project is archived.', readOnly: true })
      .exactOptional(),
    archivedBy: UserSchema.meta({
      description: 'The user who archived the project.',
      readOnly: true,
    }).exactOptional(),
    archivedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the project was archived.', readOnly: true })
      .exactOptional(),
    assigneeType: z
      .enum(['PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description: 'The default assignee when creating issues for this project.',
        readOnly: true,
      })
      .exactOptional(),
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: "The URLs of the project's avatars.",
      readOnly: true,
    }).exactOptional(),
    components: z
      .array(ProjectComponentSchema)
      .meta({ description: 'List of the components contained in the project.', readOnly: true })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the project is marked as deleted.', readOnly: true })
      .exactOptional(),
    deletedBy: UserSchema.meta({
      description: 'The user who marked the project as deleted.',
      readOnly: true,
    }).exactOptional(),
    deletedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the project was marked as deleted.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the project.', readOnly: true })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'An email address associated with the project.' })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    favourite: z
      .boolean()
      .meta({ description: 'Whether the project is selected as a favorite.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    insight: ProjectInsightSchema.meta({
      description: 'Insights about the project.',
      readOnly: true,
    }).exactOptional(),
    isPrivate: z
      .boolean()
      .meta({
        description:
          "Whether the project is private from the user's perspective. This means the user can't see the project or any associated issues.",
        readOnly: true,
      })
      .exactOptional(),
    issueTypeHierarchy: HierarchySchema.meta({
      description: 'The issue type hierarchy for the project.',
      readOnly: true,
    }).exactOptional(),
    issueTypes: z
      .array(IssueTypeDetailsSchema)
      .meta({ description: 'List of the issue types available in the project.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project.', readOnly: true })
      .exactOptional(),
    landingPageInfo: ProjectLandingPageInfoSchema.meta({
      description: 'The project landing page info.',
      readOnly: true,
    }).exactOptional(),
    lead: UserSchema.meta({
      description: 'The username of the project lead.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the project.', readOnly: true })
      .exactOptional(),
    permissions: ProjectPermissionsSchema.meta({
      description: 'User permissions on the project',
      readOnly: true,
    }).exactOptional(),
    projectCategory: ProjectCategorySchema.meta({
      description: 'The category the project belongs to.',
      readOnly: true,
    }).exactOptional(),
    projectTypeKey: z
      .enum(['software', 'service_desk', 'business', 'product_discovery'])
      .meta({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description:
          "Map of project properties. Only the properties named in the request's properties query parameter are returned, so this is an empty object when that parameter is omitted.",
        readOnly: true,
      })
      .exactOptional(),
    retentionTillDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the project is deleted permanently.', readOnly: true })
      .exactOptional(),
    roles: z
      .record(z.string(), z.url().meta({ readOnly: true }))
      .meta({
        description:
          'The name and self URL for each role defined in the project. For more information, see [Create project role](#api-rest-api-3-role-post).',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the project details.', readOnly: true })
      .exactOptional(),
    simplified: z
      .boolean()
      .meta({ description: 'Whether the project is simplified.', readOnly: true })
      .exactOptional(),
    style: z
      .enum(['classic', 'next-gen'])
      .meta({ description: 'The type of the project.', readOnly: true })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A link to information about this project, such as project documentation.',
        readOnly: true,
      })
      .exactOptional(),
    uuid: z
      .uuid()
      .meta({ description: 'Unique ID for next-gen projects.', readOnly: true })
      .exactOptional(),
    versions: z
      .array(VersionSchema)
      .meta({
        description:
          'The versions defined in the project. For more information, see [Create version](#api-rest-api-3-version-post).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project.' })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectRoleGroupSchema = z
  .strictObject({
    displayName: z.string().meta({ description: 'The display name of the group.' }).exactOptional(),
    groupId: z.string().meta({ description: 'The ID of the group.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the group. As a group's name can change, use of `groupId` is recommended to identify the group.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the group associated with the role.' })
  .meta({ ref: 'ProjectRoleGroup' })

export type ProjectRoleGroup = z.infer<typeof ProjectRoleGroupSchema>

export const ProjectRoleUserSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the user associated with the role.' })
  .meta({ ref: 'ProjectRoleUser' })

export type ProjectRoleUser = z.infer<typeof ProjectRoleUserSchema>

export const RoleActorSchema = z
  .strictObject({
    actorGroup: ProjectRoleGroupSchema.meta({ readOnly: true }).exactOptional(),
    actorUser: ProjectRoleUserSchema.meta({ readOnly: true }).exactOptional(),
    avatarUrl: z
      .url()
      .meta({ description: 'The avatar of the role actor.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          "The display name of the role actor. For users, depending on the user’s privacy setting, this may return an alternative value for the user's name.",
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the role actor.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['atlassian-group-role-actor', 'atlassian-user-role-actor'])
      .meta({ description: 'The type of role actor.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a user assigned to a project role.' })
  .meta({ ref: 'RoleActor' })

export type RoleActor = z.infer<typeof RoleActorSchema>

export const ProjectRoleSchema = z
  .strictObject({
    actors: z
      .array(RoleActorSchema)
      .meta({ description: 'The list of users who act in this role.', readOnly: true })
      .exactOptional(),
    admin: z
      .boolean()
      .meta({ description: 'Whether this role is the admin role for the project.', readOnly: true })
      .exactOptional(),
    currentUserRole: z
      .boolean()
      .meta({ description: 'Whether the calling user is part of this role.' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({
        description: 'Whether this role is the default role for the project',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the project role.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project role.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project role.' }).exactOptional(),
    roleConfigurable: z
      .boolean()
      .meta({ description: 'Whether the roles are configurable for this project.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description:
        'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
      readOnly: true,
    }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL the project role details.', readOnly: true })
      .exactOptional(),
    translatedName: z
      .string()
      .meta({ description: 'The translated name of the project role.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the roles in a project.' })
  .meta({ ref: 'ProjectRole' })

export type ProjectRole = z.infer<typeof ProjectRoleSchema>

export const UserBeanAvatarUrlsSchema = z
  .strictObject({
    '16x16': z
      .url()
      .meta({ description: "The URL of the user's 16x16 pixel avatar." })
      .exactOptional(),
    '24x24': z
      .url()
      .meta({ description: "The URL of the user's 24x24 pixel avatar." })
      .exactOptional(),
    '32x32': z
      .url()
      .meta({ description: "The URL of the user's 32x32 pixel avatar." })
      .exactOptional(),
    '48x48': z
      .url()
      .meta({ description: "The URL of the user's 48x48 pixel avatar." })
      .exactOptional(),
  })
  .meta({ ref: 'UserBeanAvatarUrls' })

export type UserBeanAvatarUrls = z.infer<typeof UserBeanAvatarUrlsSchema>

export const UserBeanSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    active: z.boolean().meta({ description: 'Whether the user is active.' }).exactOptional(),
    avatarUrls: UserBeanAvatarUrlsSchema.meta({
      description: 'The avatars of the user.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe key of the user.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is deprecated in favor of `accountId` because of privacy changes. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.  \nThe username of the user.',
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the user.' }).exactOptional(),
  })
  .meta({ ref: 'UserBean' })

export type UserBean = z.infer<typeof UserBeanSchema>

export const SharePermissionSchema = z
  .strictObject({
    group: GroupNameSchema.meta({
      description:
        "The group that the filter is shared with. For a request, specify the `groupId` or `name` property for the group. As a group's name can change, use of `groupId` is recommended.",
    }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the share permission.', readOnly: true })
      .exactOptional(),
    project: ProjectSchema.meta({
      description:
        'The project that the filter is shared with. This is similar to the project object returned by [Get project](#api-rest-api-3-project-projectIdOrKey-get) but it contains a subset of the properties, which are: `self`, `id`, `key`, `assigneeType`, `name`, `roles`, `avatarUrls`, `projectType`, `simplified`.  \nFor a request, specify the `id` for the project.',
    }).exactOptional(),
    role: ProjectRoleSchema.meta({
      description:
        'The project role that the filter is shared with.  \nFor a request, specify the `id` for the role. You must also specify the `project` object and `id` for the project that the role is in.',
    }).exactOptional(),
    type: z
      .enum([
        'user',
        'group',
        'project',
        'projectRole',
        'global',
        'loggedin',
        'authenticated',
        'project-unknown',
      ])
      .meta({
        description:
          'The type of share permission:\n\n *  `user` Shared with a user.\n *  `group` Shared with a group. If set in a request, then specify `sharePermission.group` as well.\n *  `project` Shared with a project. If set in a request, then specify `sharePermission.project` as well.\n *  `projectRole` Share with a project role in a project. This value is not returned in responses. It is used in requests, where it needs to be specify with `projectId` and `projectRoleId`.\n *  `global` Shared globally. If set in a request, no other `sharePermission` properties need to be specified.\n *  `loggedin` Shared with all logged-in users. Note: This value is set in a request by specifying `authenticated` as the `type`.\n *  `project-unknown` Shared with a project that the user does not have access to. Cannot be set in a request.',
      }),
    user: UserBeanSchema.meta({
      description:
        'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a share permission for the filter.' })
  .meta({ ref: 'SharePermission' })

export type SharePermission = z.infer<typeof SharePermissionSchema>

export const PermissionDetailsSchema = z
  .strictObject({
    editPermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The edit permissions for the shareable entities.' }),
    sharePermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The share permissions for the shareable entities.' }),
  })
  .meta({ description: 'Details for permissions of shareable entities' })
  .meta({ ref: 'PermissionDetails' })

export type PermissionDetails = z.infer<typeof PermissionDetailsSchema>

export const BulkEditShareableEntityRequestSchema = z
  .strictObject({
    action: z
      .enum(['changeOwner', 'changePermission', 'addPermission', 'removePermission'])
      .meta({ description: 'Allowed action for bulk edit shareable entity' }),
    changeOwnerDetails: BulkChangeOwnerDetailsSchema.meta({
      description: 'The details of change owner action.',
    }).exactOptional(),
    entityIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The id list of shareable entities to be changed.' }),
    extendAdminPermissions: z
      .boolean()
      .meta({
        description:
          'Whether the actions are executed by users with Administer Jira global permission.',
      })
      .exactOptional(),
    permissionDetails: PermissionDetailsSchema.meta({
      description: 'The permission details to be changed.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a request to bulk edit shareable entity.' })
  .meta({ ref: 'BulkEditShareableEntityRequest' })

export type BulkEditShareableEntityRequest = z.infer<typeof BulkEditShareableEntityRequestSchema>

export const BulkEditShareableEntityResponseSchema = z
  .strictObject({
    action: z
      .enum(['changeOwner', 'changePermission', 'addPermission', 'removePermission'])
      .meta({ description: 'Allowed action for bulk edit shareable entity' }),
    entityErrors: z
      .record(z.string(), BulkEditActionErrorSchema)
      .meta({ description: 'The mapping dashboard id to errors if any.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a request to bulk edit shareable entity.' })
  .meta({ ref: 'BulkEditShareableEntityResponse' })

export type BulkEditShareableEntityResponse = z.infer<typeof BulkEditShareableEntityResponseSchema>

export const BulkFetchIssueRequestBeanSchema = z
  .strictObject({
    expand: z
      .array(z.string())
      .meta({
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent. This returns a maximum of 40 changelogs. If you require more, please refer to [Bulk fetch changelogs](#api-rest-api-3-changelog-bulkfetch-post).\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.\n\nTo request up to 1000 issues in a single call, do not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations` in `expand`. Requests that include any of these can include at most 100 issues; larger requests are rejected with a 400 error.",
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.\n\nTo request up to 1000 issues in a single call, explicitly list the fields you need: at least one field must be a positive include (a request containing only exclusions is not eligible), the `*all` and `*navigable` wildcards and the default navigable field set are not eligible for the higher limit, no more than 100 fields may be listed, and none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`). Requests that do not meet these conditions can include at most 100 issues; larger requests are rejected with a 400 error.',
      })
      .exactOptional(),
    fieldsByKeys: z
      .boolean()
      .meta({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      })
      .exactOptional(),
    issueIdsOrKeys: z
      .array(z.string())
      .meta({
        description:
          'An array of issue IDs or issue keys to fetch. You can mix issue IDs and keys in the same query. You can request up to 100 issues per call. Requests can include up to 1000 issues per call when they meet all of the conditions described for the `fields` and `expand` parameters. Requests that exceed the applicable limit are rejected with a 400 error.',
      }),
    properties: z
      .array(z.string())
      .meta({
        description:
          'A list of issue property keys of issue properties to be included in the results. A maximum of 5 issue property keys can be specified.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BulkFetchIssueRequestBean' })

export type BulkFetchIssueRequestBean = z.infer<typeof BulkFetchIssueRequestBeanSchema>

export const BulkIssueIsWatchingSchema = z
  .strictObject({
    issuesIsWatching: z
      .record(z.string(), z.boolean().meta({ readOnly: true }))
      .meta({ description: 'The map of issue ID to boolean watch status.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A container for the watch status of a list of issues.' })
  .meta({ ref: 'BulkIssueIsWatching' })

export type BulkIssueIsWatching = z.infer<typeof BulkIssueIsWatchingSchema>

export const IssueFilterForBulkPropertySetSchema = z
  .strictObject({
    currentValue: z
      .any()
      .meta({ description: 'The value of properties to perform the bulk operation on.' })
      .exactOptional(),
    entityIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of issues to perform the bulk operation on.' })
      .exactOptional(),
    hasProperty: z
      .boolean()
      .meta({
        description:
          'Whether the bulk operation occurs only when the property is present on or absent from an issue.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Bulk operation filter details.' })
  .meta({ ref: 'IssueFilterForBulkPropertySet' })

export type IssueFilterForBulkPropertySet = z.infer<typeof IssueFilterForBulkPropertySetSchema>

export const BulkIssuePropertyUpdateRequestSchema = z
  .strictObject({
    expression: z
      .string()
      .meta({
        description:
          'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
      })
      .exactOptional(),
    filter: IssueFilterForBulkPropertySetSchema.meta({
      description: 'The bulk operation filter.',
    }).exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Bulk issue property update request details.' })
  .meta({ ref: 'BulkIssuePropertyUpdateRequest' })

export type BulkIssuePropertyUpdateRequest = z.infer<typeof BulkIssuePropertyUpdateRequestSchema>

export const IssueErrorSchema = z
  .strictObject({
    errorMessage: z
      .string()
      .meta({ description: 'The error that occurred when fetching this issue.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue.', readOnly: true }).exactOptional(),
  })
  .meta({
    description: 'Describes the error that occurred when retrieving data for a particular issue.',
  })
  .meta({ ref: 'IssueError' })

export type IssueError = z.infer<typeof IssueErrorSchema>

export const PageOfChangelogsSchema = z
  .strictObject({
    histories: z
      .array(ChangelogSchema)
      .meta({ description: 'The list of changelogs.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The number of results on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of changelogs.' })
  .meta({ ref: 'PageOfChangelogs' })

export type PageOfChangelogs = z.infer<typeof PageOfChangelogsSchema>

export const JsonTypeBeanSchema = z
  .strictObject({
    configuration: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      })
      .exactOptional(),
    custom: z
      .string()
      .meta({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      })
      .exactOptional(),
    customId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      })
      .exactOptional(),
    items: z
      .string()
      .meta({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      })
      .exactOptional(),
    system: z
      .string()
      .meta({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The data type of the field.', readOnly: true }),
  })
  .meta({ description: 'The schema of a field.' })
  .meta({ ref: 'JsonTypeBean' })

export type JsonTypeBean = z.infer<typeof JsonTypeBeanSchema>

export const FieldMetadataSchema = z
  .strictObject({
    allowedValues: z
      .array(z.any().meta({ readOnly: true }))
      .meta({ description: 'The list of values allowed in the field.', readOnly: true })
      .exactOptional(),
    autoCompleteUrl: z
      .string()
      .meta({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      })
      .exactOptional(),
    configuration: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({ description: 'The configuration properties.', readOnly: true })
      .exactOptional(),
    defaultValue: z
      .any()
      .meta({ description: 'The default value of the field.', readOnly: true })
      .exactOptional(),
    hasDefaultValue: z
      .boolean()
      .meta({ description: 'Whether the field has a default value.', readOnly: true })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the field.', readOnly: true }),
    name: z.string().meta({ description: 'The name of the field.', readOnly: true }),
    operations: z
      .array(z.string().meta({ readOnly: true }))
      .meta({
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    required: z.boolean().meta({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema.meta({ description: 'The data type of the field.', readOnly: true }),
  })
  .meta({ description: 'The metadata describing an issue field.' })
  .meta({ ref: 'FieldMetadata' })

export type FieldMetadata = z.infer<typeof FieldMetadataSchema>

export const IssueUpdateMetadataSchema = z
  .object({
    fields: z.record(z.string(), FieldMetadataSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A list of editable field details.' })
  .meta({ ref: 'IssueUpdateMetadata' })

export type IssueUpdateMetadata = z.infer<typeof IssueUpdateMetadataSchema>

export const IncludedFieldsSchema = z
  .strictObject({
    actuallyIncluded: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    excluded: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    included: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'IncludedFields' })

export type IncludedFields = z.infer<typeof IncludedFieldsSchema>

type LinkGroupType = {
  groups?: LinkGroupType[]
  header?: z.infer<typeof SimpleLinkSchema>
  id?: string
  links?: z.infer<typeof SimpleLinkSchema>[]
  styleClass?: string
  weight?: number
}

export const LinkGroupSchema: z.ZodType<LinkGroupType> = z
  .strictObject({
    groups: z.array(z.lazy(() => LinkGroupSchema)).exactOptional(),
    header: SimpleLinkSchema.exactOptional(),
    id: z.string().exactOptional(),
    links: z.array(SimpleLinkSchema).exactOptional(),
    styleClass: z.string().exactOptional(),
    weight: z.int32().exactOptional(),
  })
  .meta({ description: 'Details a link group, which defines issue operations.' })
  .meta({ ref: 'LinkGroup' })

export type LinkGroup = z.infer<typeof LinkGroupSchema>

export const OperationsSchema = z
  .looseObject({
    linkGroups: z
      .array(LinkGroupSchema)
      .meta({
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the operations that can be performed on the issue.' })
  .meta({ ref: 'Operations' })

export type Operations = z.infer<typeof OperationsSchema>

export const StatusCategorySchema = z
  .looseObject({
    colorName: z
      .string()
      .meta({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the status category.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the status category.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the status category.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the status category.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A status category.' })
  .meta({ ref: 'StatusCategory' })

export type StatusCategory = z.infer<typeof StatusCategorySchema>

export const StatusDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .meta({ description: 'The description of the status.', readOnly: true })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: 'The URL of the icon used to represent the status.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.', readOnly: true }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the status.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'The scope of the field.',
      readOnly: true,
    }).exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the status.', readOnly: true })
      .exactOptional(),
    statusCategory: StatusCategorySchema.meta({
      description: 'The category assigned to the status.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A status.' })
  .meta({ ref: 'StatusDetails' })

export type StatusDetails = z.infer<typeof StatusDetailsSchema>

export const IssueTransitionSchema = z
  .looseObject({
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    fields: z
      .record(z.string(), FieldMetadataSchema)
      .meta({
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      })
      .exactOptional(),
    hasScreen: z
      .boolean()
      .meta({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      })
      .exactOptional(),
    isAvailable: z
      .boolean()
      .meta({ description: 'Whether the transition is available to be performed.', readOnly: true })
      .exactOptional(),
    isConditional: z
      .boolean()
      .meta({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      })
      .exactOptional(),
    isGlobal: z
      .boolean()
      .meta({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      })
      .exactOptional(),
    isInitial: z
      .boolean()
      .meta({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      })
      .exactOptional(),
    looped: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue transition.', readOnly: true })
      .exactOptional(),
    to: StatusDetailsSchema.meta({
      description: 'Details of the issue status after the transition.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details of an issue transition.' })
  .meta({ ref: 'IssueTransition' })

export type IssueTransition = z.infer<typeof IssueTransitionSchema>

export const IssueBeanSchema = z
  .strictObject({
    changelog: PageOfChangelogsSchema.meta({
      description: 'Details of changelogs associated with the issue.',
      readOnly: true,
    }).exactOptional(),
    editmeta: IssueUpdateMetadataSchema.meta({
      description: 'The metadata for the fields on the issue that can be amended.',
      readOnly: true,
    }).exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    fields: z.record(z.string(), z.any()).exactOptional(),
    fieldsToInclude: IncludedFieldsSchema.exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue.', readOnly: true }).exactOptional(),
    key: z.string().meta({ description: 'The key of the issue.', readOnly: true }).exactOptional(),
    names: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ description: 'The ID and name of each field present on the issue.', readOnly: true })
      .exactOptional(),
    operations: OperationsSchema.meta({
      description: 'The operations that can be performed on the issue.',
      readOnly: true,
    }).exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      })
      .exactOptional(),
    renderedFields: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      })
      .exactOptional(),
    schema: z
      .record(z.string(), JsonTypeBeanSchema)
      .meta({
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the issue details.', readOnly: true })
      .exactOptional(),
    transitions: z
      .array(IssueTransitionSchema)
      .meta({ description: 'The transitions that can be performed on the issue.', readOnly: true })
      .exactOptional(),
    versionedRepresentations: z
      .record(
        z.string(),
        z.record(z.string(), z.any().meta({ readOnly: true })).meta({ readOnly: true }),
      )
      .meta({ description: 'The versions of each field on the issue.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about an issue.' })
  .meta({ ref: 'IssueBean' })

export type IssueBean = z.infer<typeof IssueBeanSchema>

export const BulkIssueResultsSchema = z
  .strictObject({
    issueErrors: z
      .array(IssueErrorSchema)
      .meta({
        description:
          "When Jira can't return an issue enumerated in a request due to a retriable error or payload constraint, we'll return the respective issue ID with a corresponding error message. This list is empty when there are no errors Issues which aren't found or that the user doesn't have permission to view won't be returned in this list.",
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(IssueBeanSchema)
      .meta({ description: 'The list of issues.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The list of requested issues & fields.' })
  .meta({ ref: 'BulkIssueResults' })

export type BulkIssueResults = z.infer<typeof BulkIssueResultsSchema>

export const ErrorMessageSchema = z
  .strictObject({ message: z.string().exactOptional() })
  .meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BulkOperationErrorResponseSchema = z
  .strictObject({ errors: z.array(ErrorMessageSchema).exactOptional() })
  .meta({ ref: 'BulkOperationErrorResponse' })

export type BulkOperationErrorResponse = z.infer<typeof BulkOperationErrorResponseSchema>

export const ErrorCollectionSchema = z
  .strictObject({
    errorMessages: z
      .array(z.string())
      .meta({
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      })
      .exactOptional(),
    errors: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      })
      .exactOptional(),
    status: z.int32().exactOptional(),
  })
  .meta({ description: 'Error messages from an operation.' })
  .meta({ ref: 'ErrorCollection' })

export type ErrorCollection = z.infer<typeof ErrorCollectionSchema>

export const BulkOperationErrorResultSchema = z
  .strictObject({
    elementErrors: ErrorCollectionSchema.exactOptional(),
    failedElementNumber: z.int32().exactOptional(),
    status: z.int32().exactOptional(),
  })
  .meta({ ref: 'BulkOperationErrorResult' })

export type BulkOperationErrorResult = z.infer<typeof BulkOperationErrorResultSchema>

export const BulkOperationProgressSchema = z
  .strictObject({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when the task was submitted.' })
      .exactOptional(),
    failedAccessibleIssues: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'Map of issue IDs for which the operation failed and that the user has permission to view, to their one or more reasons for failure. These reasons are open-ended text descriptions of the error and are not selected from a predefined list of standard reasons.',
      })
      .exactOptional(),
    invalidOrInaccessibleIssueCount: z
      .int32()
      .meta({
        description:
          "The number of issues that are either invalid or issues that the user doesn't have permission to view, regardless of the success or failure of the operation.",
      })
      .exactOptional(),
    processedAccessibleIssues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'List of issue IDs for which the operation was successful and that the user has permission to view.',
      })
      .exactOptional(),
    progressPercent: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Progress of the task as a percentage.' })
      .exactOptional(),
    started: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when the task was started.' })
      .exactOptional(),
    status: z
      .enum(['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'])
      .meta({ description: 'The status of the task.' })
      .exactOptional(),
    submittedBy: UserSchema.exactOptional(),
    taskId: z.string().meta({ description: 'The ID of the task.', readOnly: true }).exactOptional(),
    totalIssueCount: z
      .int32()
      .meta({ description: 'The number of issues that the bulk operation was attempted on.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp of when the task progress was last updated.' })
      .exactOptional(),
  })
  .meta({ ref: 'BulkOperationProgress' })

export type BulkOperationProgress = z.infer<typeof BulkOperationProgressSchema>

export const BulkProjectPermissionGrantsSchema = z
  .strictObject({
    issues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of the issues the user has the permission for.' }),
    permission: z.string().meta({ description: 'A project permission,' }),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IDs of the projects the user has the permission for.' }),
  })
  .meta({
    description:
      'List of project permissions and the projects and issues those permissions grant access to.',
  })
  .meta({ ref: 'BulkProjectPermissionGrants' })

export type BulkProjectPermissionGrants = z.infer<typeof BulkProjectPermissionGrantsSchema>

export const BulkPermissionGrantsSchema = z
  .strictObject({
    globalPermissions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of permissions granted to the user.' }),
    projectPermissions: z
      .array(BulkProjectPermissionGrantsSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'List of project permissions and the projects and issues those permissions provide access to.',
      }),
  })
  .meta({ description: 'Details of global and project permissions granted to the user.' })
  .meta({ ref: 'BulkPermissionGrants' })

export type BulkPermissionGrants = z.infer<typeof BulkPermissionGrantsSchema>

export const BulkProjectPermissionsSchema = z
  .strictObject({
    issues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of issue IDs.' })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of project permissions.' }),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of project IDs.' })
      .exactOptional(),
  })
  .meta({
    description: 'Details of project permissions and associated issues and projects to look up.',
  })
  .meta({ ref: 'BulkProjectPermissions' })

export type BulkProjectPermissions = z.infer<typeof BulkProjectPermissionsSchema>

export const BulkPermissionsRequestBeanSchema = z
  .strictObject({
    accountId: z.string().meta({ description: 'The account ID of a user.' }).exactOptional(),
    globalPermissions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Global permissions to look up.' })
      .exactOptional(),
    projectPermissions: z
      .array(BulkProjectPermissionsSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Project permissions with associated projects and issues to look up.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of global permissions to look up and project permissions with associated projects and issues to look up.',
  })
  .meta({ ref: 'BulkPermissionsRequestBean' })

export type BulkPermissionsRequestBean = z.infer<typeof BulkPermissionsRequestBeanSchema>

export const PolicyApplicationViolationSchema = z
  .strictObject({
    entityId: z.string().exactOptional(),
    entityName: z.string().exactOptional(),
    entityType: z.string().exactOptional(),
    remediationHint: z.string().exactOptional(),
    ruleTypeId: z.string().exactOptional(),
  })
  .meta({ ref: 'PolicyApplicationViolation' })

export type PolicyApplicationViolation = z.infer<typeof PolicyApplicationViolationSchema>

export const ProjectResultSchema = z
  .strictObject({
    errors: z.array(PolicyApplicationViolationSchema).exactOptional(),
    message: z.string().exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ProjectResult' })

export type ProjectResult = z.infer<typeof ProjectResultSchema>

export const BulkPolicyOperationResponseSchema = z
  .strictObject({
    failed: z.array(ProjectResultSchema).exactOptional(),
    successful: z.array(ProjectResultSchema).exactOptional(),
  })
  .meta({ ref: 'BulkPolicyOperationResponse' })

export type BulkPolicyOperationResponse = z.infer<typeof BulkPolicyOperationResponseSchema>

export const BulkProjectPolicyRequestSchema = z
  .strictObject({
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BulkProjectPolicyRequest' })

export type BulkProjectPolicyRequest = z.infer<typeof BulkProjectPolicyRequestSchema>

export const ContentItemSchema = z
  .strictObject({
    entityId: z
      .string()
      .meta({
        description:
          'The ID of the content entity.\n\n *  For redacting an issue field, this will be the field ID (e.g., summary, customfield\\_10000).\n *  For redacting a comment, this will be the comment ID.\n *  For redacting a worklog, this will be the worklog ID.',
        examples: ['summary'],
      }),
    entityType: z
      .enum(['issuefieldvalue', 'issue-comment', 'issue-worklog'])
      .meta({
        description:
          'The type of the entity to redact; It will be one of the following:\n\n *  **issuefieldvalue** \\- To redact in issue fields\n *  **issue-comment** \\- To redact in issue comments.\n *  **issue-worklog** \\- To redact in issue worklogs',
      }),
    id: z.string().meta({ description: 'This would be the issue ID', examples: ['10000'] }),
  })
  .meta({ description: 'Represents the content to redact' })
  .meta({ ref: 'ContentItem' })

export type ContentItem = z.infer<typeof ContentItemSchema>

export const RedactionPositionSchema = z
  .strictObject({
    adfPointer: z
      .string()
      .meta({
        description:
          'The ADF pointer indicating the position of the text to be redacted. This is only required when redacting from rich text(ADF) fields. For plain text fields, this field can be omitted.',
        examples: ['/content/0/content/0/text'],
      })
      .exactOptional(),
    expectedText: z
      .string()
      .meta({
        description: 'The text which will be redacted, encoded using SHA256 hash and Base64 digest',
        examples: [
          'ODFiNjM3ZDhmY2QyYzZkYTYzNTllNjk2MzExM2ExMTcwZGU3OTVlNGI3MjViODRkMWUwYjRjZmQ5ZWM1OGNlOQ==',
        ],
      }),
    from: z
      .int32()
      .meta({
        description: 'The start index(inclusive) for the redaction in specified content',
        examples: [14],
      }),
    to: z
      .int32()
      .meta({
        description: 'The ending index(exclusive) for the redaction in specified content',
        examples: [20],
      }),
  })
  .meta({ description: 'Represents the position of the redaction' })
  .meta({ ref: 'RedactionPosition' })

export type RedactionPosition = z.infer<typeof RedactionPositionSchema>

export const SingleRedactionRequestSchema = z
  .strictObject({
    contentItem: ContentItemSchema,
    externalId: z
      .uuid()
      .meta({
        description: 'Unique id for the redaction request; ID format should be of UUID',
        examples: ['51101de6-d001-429d-a095-b2b96dd57fcb'],
      }),
    reason: z
      .string()
      .meta({
        description: 'The reason why the content is being redacted',
        examples: ['PII data'],
      }),
    redactionPosition: RedactionPositionSchema,
  })
  .meta({ ref: 'SingleRedactionRequest' })

export type SingleRedactionRequest = z.infer<typeof SingleRedactionRequestSchema>

export const BulkRedactionRequestSchema = z
  .strictObject({
    redactions: z
      .array(SingleRedactionRequestSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'BulkRedactionRequest' })

export type BulkRedactionRequest = z.infer<typeof BulkRedactionRequestSchema>

export const SingleRedactionResponseSchema = z
  .strictObject({
    externalId: z.uuid().meta({ description: 'An unique id for the redaction request' }),
    successful: z.boolean().meta({ description: 'Indicates if redaction was success/failure' }),
  })
  .meta({ description: 'Result for requested redactions' })
  .meta({ ref: 'SingleRedactionResponse' })

export type SingleRedactionResponse = z.infer<typeof SingleRedactionResponseSchema>

export const BulkRedactionResponseSchema = z
  .strictObject({
    results: z
      .array(SingleRedactionResponseSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Result for requested redactions' }),
  })
  .meta({ ref: 'BulkRedactionResponse' })

export type BulkRedactionResponse = z.infer<typeof BulkRedactionResponseSchema>

export const BulkStartAgentSessionsBatchRequestSchema = z
  .strictObject({
    clientMutationId: z.uuid().meta({ description: 'Caller-supplied UUID' }),
    invocations: z
      .array(BulkAgentSessionInvocationSchema)
      .meta({
        description: 'Between 1 and 50 invocations. Request IDs must be unique within the request.',
      }),
  })
  .meta({ description: 'A batch of agent-session invocations.' })
  .meta({ ref: 'BulkStartAgentSessionsBatchRequest' })

export type BulkStartAgentSessionsBatchRequest = z.infer<
  typeof BulkStartAgentSessionsBatchRequestSchema
>

export const BulkStartUniformAgentSessionsRequestSchema = z
  .strictObject({
    agentId: z
      .string()
      .meta({ description: 'Rovo agent ID.', examples: ['0010fa86-cd74-46eb-a2ee-229a98250b9c'] }),
    clientMutationId: z.uuid().meta({ description: 'Caller-supplied UUID.' }),
    issueIds: z
      .array(
        z
          .string()
          .meta({ description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.' }),
      )
      .meta({ description: 'Between 1 and 50 numeric issue-ID strings. IDs must be unique.' }),
    userPrompt: z
      .string()
      .nullable()
      .meta({ description: 'Optional prompt applied to every issue.' })
      .exactOptional(),
  })
  .meta({ description: 'Start one agent across multiple issues with a shared optional prompt.' })
  .meta({ ref: 'BulkStartUniformAgentSessionsRequest' })

export type BulkStartUniformAgentSessionsRequest = z.infer<
  typeof BulkStartUniformAgentSessionsRequestSchema
>

export const IssueTransitionStatusSchema = z
  .strictObject({
    statusId: z
      .int32()
      .meta({ description: 'The unique ID of the status.', readOnly: true })
      .exactOptional(),
    statusName: z
      .string()
      .meta({ description: 'The name of the status.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'IssueTransitionStatus' })

export type IssueTransitionStatus = z.infer<typeof IssueTransitionStatusSchema>

export const SimplifiedIssueTransitionSchema = z
  .strictObject({
    to: IssueTransitionStatusSchema.meta({
      description: 'The issue status change of the transition.',
      readOnly: true,
    }).exactOptional(),
    transitionId: z
      .int32()
      .meta({ description: 'The unique ID of the transition.', readOnly: true })
      .exactOptional(),
    transitionName: z
      .string()
      .meta({ description: 'The name of the transition.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedIssueTransition' })

export type SimplifiedIssueTransition = z.infer<typeof SimplifiedIssueTransitionSchema>

export const IssueBulkTransitionForWorkflowSchema = z
  .strictObject({
    isTransitionsFiltered: z
      .boolean()
      .meta({
        description:
          'Indicates whether all the transitions of this workflow are available in the transitions list or not.',
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(z.string().meta({ readOnly: true }))
      .meta({
        description: 'List of issue keys from the request which are associated with this workflow.',
        readOnly: true,
      })
      .exactOptional(),
    transitions: z
      .array(SimplifiedIssueTransitionSchema)
      .meta({
        description:
          'List of transitions available for issues from the request which are associated with this workflow.\n\n **This list includes only those transitions that are common across the issues in this workflow and do not involve any additional field updates.** ',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'IssueBulkTransitionForWorkflow' })

export type IssueBulkTransitionForWorkflow = z.infer<typeof IssueBulkTransitionForWorkflowSchema>

export const BulkTransitionGetAvailableTransitionsSchema = z
  .strictObject({
    availableTransitions: z
      .array(IssueBulkTransitionForWorkflowSchema)
      .meta({
        description:
          'List of available transitions for bulk transition operation for requested issues grouped by workflow',
        readOnly: true,
      })
      .exactOptional(),
    endingBefore: z
      .string()
      .meta({ description: 'The end cursor for use in pagination.', readOnly: true })
      .exactOptional(),
    startingAfter: z
      .string()
      .meta({ description: 'The start cursor for use in pagination.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Bulk Transition Get Available Transitions Response.' })
  .meta({ ref: 'BulkTransitionGetAvailableTransitions' })

export type BulkTransitionGetAvailableTransitions = z.infer<
  typeof BulkTransitionGetAvailableTransitionsSchema
>

export const BulkTransitionSubmitInputSchema = z
  .strictObject({
    selectedIssueIdsOrKeys: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description: 'List of all the issue IDs or keys that are to be bulk transitioned.',
        writeOnly: true,
      }),
    transitionId: z
      .string()
      .meta({
        description: 'The ID of the transition that is to be performed on the issues.',
        writeOnly: true,
      }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'BulkTransitionSubmitInput' })

export type BulkTransitionSubmitInput = z.infer<typeof BulkTransitionSubmitInputSchema>

export const WorklogCompositeKeySchema = z
  .strictObject({
    issueId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The issue ID.' })
      .exactOptional(),
    worklogId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The worklog ID.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorklogCompositeKey' })

export type WorklogCompositeKey = z.infer<typeof WorklogCompositeKeySchema>

export const BulkWorklogKeyRequestBeanSchema = z
  .strictObject({
    requests: z
      .array(WorklogCompositeKeySchema)
      .meta({ description: 'A list of issue and worklog ID pairs.' })
      .exactOptional(),
  })
  .meta({ ref: 'BulkWorklogKeyRequestBean' })

export type BulkWorklogKeyRequestBean = z.infer<typeof BulkWorklogKeyRequestBeanSchema>

export const WorklogKeyResultSchema = z
  .strictObject({
    issueId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The issue ID.' })
      .exactOptional(),
    worklogId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The worklog ID.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorklogKeyResult' })

export type WorklogKeyResult = z.infer<typeof WorklogKeyResultSchema>

export const BulkWorklogKeyResponseBeanSchema = z
  .strictObject({
    worklogs: z
      .array(WorklogKeyResultSchema)
      .meta({
        description: 'A list of successfully retrieved worklogs with their issue and worklog IDs.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BulkWorklogKeyResponseBean' })

export type BulkWorklogKeyResponseBean = z.infer<typeof BulkWorklogKeyResponseBeanSchema>

export const ChangeFilterOwnerSchema = z
  .strictObject({ accountId: z.string().meta({ description: 'The account ID of the new owner.' }) })
  .meta({ description: 'The account ID of the new owner.', writeOnly: true })
  .meta({ ref: 'ChangeFilterOwner' })

export type ChangeFilterOwner = z.infer<typeof ChangeFilterOwnerSchema>

export const EntityPropertySchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key of the property. Required on create and update.' })
      .exactOptional(),
    value: z
      .any()
      .meta({ description: 'The value of the property. Required on create and update.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  })
  .meta({ ref: 'EntityProperty' })

export type EntityProperty = z.infer<typeof EntityPropertySchema>

export const ChangedWorklogSchema = z
  .strictObject({
    properties: z
      .array(EntityPropertySchema)
      .meta({ description: 'Details of properties associated with the change.', readOnly: true })
      .exactOptional(),
    updatedTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The datetime of the change.', readOnly: true })
      .exactOptional(),
    worklogId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the worklog.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a changed worklog.' })
  .meta({ ref: 'ChangedWorklog' })

export type ChangedWorklog = z.infer<typeof ChangedWorklogSchema>

export const ChangedWorklogsSchema = z
  .strictObject({
    lastPage: z.boolean().exactOptional(),
    nextPage: z
      .url()
      .meta({ description: 'The URL of the next list of changed worklogs.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of this changed worklogs list.', readOnly: true })
      .exactOptional(),
    since: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The datetime of the first worklog item in the list.', readOnly: true })
      .exactOptional(),
    until: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The datetime of the last worklog item in the list.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ChangedWorklogSchema)
      .meta({ description: 'Changed worklog list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of changed worklogs.' })
  .meta({ ref: 'ChangedWorklogs' })

export type ChangedWorklogs = z.infer<typeof ChangedWorklogsSchema>

export const ColumnItemSchema = z
  .strictObject({
    label: z.string().meta({ description: 'The issue navigator column label.' }).exactOptional(),
    value: z.string().meta({ description: 'The issue navigator column value.' }).exactOptional(),
  })
  .meta({ description: 'Details of an issue navigator column item.' })
  .meta({ ref: 'ColumnItem' })

export type ColumnItem = z.infer<typeof ColumnItemSchema>

export const ColumnRequestBodySchema = z
  .strictObject({ columns: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ColumnRequestBody' })

export type ColumnRequestBody = z.infer<typeof ColumnRequestBodySchema>

export const VisibilitySchema = z
  .looseObject({
    identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the group or the name of the role that visibility of this item is restricted to.',
      })
      .exactOptional(),
    type: z
      .enum(['group', 'role'])
      .meta({ description: 'Whether visibility of this item is restricted to a group or role.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The name of the group or role that visibility of this item is restricted to. Please note that the name of a group is mutable, to reliably identify a group use `identifier`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The group or role to which this item is visible.' })
  .meta({ ref: 'Visibility' })

export type Visibility = z.infer<typeof VisibilitySchema>

export const CommentSchema = z
  .looseObject({
    author: UserDetailsSchema.meta({
      description: 'The ID of the user who created the comment.',
      readOnly: true,
    }).exactOptional(),
    body: z
      .any()
      .meta({
        description:
          'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time at which the comment was created.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the comment.', readOnly: true }).exactOptional(),
    jsdAuthorCanSeeRequest: z
      .boolean()
      .meta({
        description:
          'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
        readOnly: true,
      })
      .exactOptional(),
    jsdPublic: z
      .boolean()
      .meta({
        description:
          "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
        readOnly: true,
      })
      .exactOptional(),
    properties: z
      .array(EntityPropertySchema)
      .meta({ description: 'A list of comment properties. Optional on create and update.' })
      .exactOptional(),
    renderedBody: z
      .string()
      .meta({ description: 'The rendered version of the comment.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the comment.', readOnly: true })
      .exactOptional(),
    updateAuthor: UserDetailsSchema.meta({
      description: 'The ID of the user who updated the comment last.',
      readOnly: true,
    }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time at which the comment was updated last.',
        readOnly: true,
      })
      .exactOptional(),
    visibility: VisibilitySchema.meta({
      description:
        'The group or role to which this comment is visible. Optional on create and update.',
    }).exactOptional(),
  })
  .meta({ description: 'A comment.' })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const ComponentIssuesCountSchema = z
  .strictObject({
    issueCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The count of issues assigned to a component.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL for this count of issues for a component.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Count of issues assigned to a component.' })
  .meta({ ref: 'ComponentIssuesCount' })

export type ComponentIssuesCount = z.infer<typeof ComponentIssuesCountSchema>

export const ComponentJsonBeanSchema = z
  .looseObject({
    ari: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    metadata: z.record(z.string(), z.string()).exactOptional(),
    name: z.string().exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({ ref: 'ComponentJsonBean' })

export type ComponentJsonBean = z.infer<typeof ComponentJsonBeanSchema>

export const ComponentWithIssueCountSchema = z
  .strictObject({
    assignee: UserSchema.meta({
      description:
        'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
    }).exactOptional(),
    assigneeType: z
      .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description:
          'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Takes the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for the component.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the component.', readOnly: true })
      .exactOptional(),
    isAssigneeTypeValid: z
      .boolean()
      .meta({
        description:
          'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
        readOnly: true,
      })
      .exactOptional(),
    issueCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of issues for the component.', readOnly: true })
      .exactOptional(),
    lead: UserSchema.meta({
      description: "The user details for the component's lead user.",
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name for the component.', readOnly: true })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'The key of the project to which the component is assigned.',
        readOnly: true,
      })
      .exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Not used.', readOnly: true })
      .exactOptional(),
    realAssignee: UserSchema.meta({
      description:
        'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
    }).exactOptional(),
    realAssigneeType: z
      .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description:
          'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({
        description: 'The URL for this count of the issues contained in the component.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a component with a count of the issues it contains.' })
  .meta({ ref: 'ComponentWithIssueCount' })

export type ComponentWithIssueCount = z.infer<typeof ComponentWithIssueCountSchema>

export const JqlQueryFieldEntityPropertySchema = z
  .object({
    entity: z
      .string()
      .meta({ description: 'The object on which the property is set.', examples: ['issue'] }),
    key: z.string().meta({ description: 'The key of the property.', examples: ['stats'] }),
    path: z
      .string()
      .meta({
        description: 'The path in the property value to query.',
        examples: ['comments.count'],
      }),
    type: z
      .enum(['number', 'string', 'text', 'date', 'user'])
      .meta({
        description:
          'The type of the property value extraction. Not available if the extraction for the property is not registered on the instance with the [Entity property](https://developer.atlassian.com/cloud/jira/platform/modules/entity-property/) module.',
        examples: ['number'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an entity property.' })
  .meta({ ref: 'JqlQueryFieldEntityProperty' })

export type JqlQueryFieldEntityProperty = z.infer<typeof JqlQueryFieldEntityPropertySchema>

export const JqlQueryFieldSchema = z
  .strictObject({
    encodedName: z
      .string()
      .meta({
        description: 'The encoded name of the field, which can be used directly in a JQL query.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the field.' }),
    property: z
      .array(JqlQueryFieldEntityPropertySchema)
      .meta({
        description:
          'When the field refers to a value in an entity property, details of the entity property value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A field used in a JQL query. See [Advanced searching - fields reference](https://confluence.atlassian.com/x/dAiiLQ) for more information about fields in JQL queries.',
  })
  .meta({ ref: 'JqlQueryField' })

export type JqlQueryField = z.infer<typeof JqlQueryFieldSchema>

export const ValueOperandSchema = z
  .object({
    encodedValue: z
      .string()
      .meta({ description: 'Encoded value, which can be used directly in a JQL query.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The operand value.' }),
  })
  .meta({ description: 'An operand that is a user-provided value.' })
  .meta({ ref: 'ValueOperand' })

export type ValueOperand = z.infer<typeof ValueOperandSchema>

export const FunctionOperandSchema = z
  .object({
    arguments: z.array(z.string()).meta({ description: 'The list of function arguments.' }),
    encodedOperand: z
      .string()
      .meta({ description: 'Encoded operand, which can be used directly in a JQL query.' })
      .exactOptional(),
    function: z.string().meta({ description: 'The name of the function.' }),
  })
  .meta({
    description:
      'An operand that is a function. See [Advanced searching - functions reference](https://confluence.atlassian.com/x/dwiiLQ) for more information about JQL functions.',
  })
  .meta({ ref: 'FunctionOperand' })

export type FunctionOperand = z.infer<typeof FunctionOperandSchema>

export const KeywordOperandSchema = z
  .object({
    keyword: z.literal('empty').meta({ description: 'The keyword that is the operand value.' }),
  })
  .meta({
    description:
      'An operand that is a JQL keyword. See [Advanced searching - keywords reference](https://confluence.atlassian.com/jiracorecloud/advanced-searching-keywords-reference-765593717.html#Advancedsearching-keywordsreference-EMPTYEMPTY) for more information about operand keywords.',
  })
  .meta({ ref: 'KeywordOperand' })

export type KeywordOperand = z.infer<typeof KeywordOperandSchema>

export const JqlQueryUnitaryOperandSchema = z
  .union([ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema])
  .meta({ description: 'An operand that can be part of a list operand.' })
  .meta({ ref: 'JqlQueryUnitaryOperand' })

export type JqlQueryUnitaryOperand = z.infer<typeof JqlQueryUnitaryOperandSchema>

export const ListOperandSchema = z
  .object({
    encodedOperand: z
      .string()
      .meta({ description: 'Encoded operand, which can be used directly in a JQL query.' })
      .exactOptional(),
    values: z
      .array(JqlQueryUnitaryOperandSchema)
      .meta({ description: 'The list of operand values.' }),
  })
  .meta({ description: 'An operand that is a list of values.' })
  .meta({ ref: 'ListOperand' })

export type ListOperand = z.infer<typeof ListOperandSchema>

export const JqlQueryClauseOperandSchema = z
  .union([ListOperandSchema, ValueOperandSchema, FunctionOperandSchema, KeywordOperandSchema])
  .meta({ description: 'Details of an operand in a JQL clause.' })
  .meta({ ref: 'JqlQueryClauseOperand' })

export type JqlQueryClauseOperand = z.infer<typeof JqlQueryClauseOperandSchema>

export const FieldValueClauseSchema = z
  .object({
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: z
      .enum(['=', '!=', '>', '<', '>=', '<=', 'in', 'not in', '~', '~=', 'is', 'is not'])
      .meta({ description: 'The operator between the field and operand.' }),
  })
  .meta({
    description:
      'A clause that asserts the current value of a field. For example, `summary ~ test`.',
  })
  .meta({ ref: 'FieldValueClause' })

export type FieldValueClause = z.infer<typeof FieldValueClauseSchema>

export const JqlQueryClauseTimePredicateSchema = z
  .object({
    operand: JqlQueryClauseOperandSchema,
    operator: z
      .enum(['before', 'after', 'from', 'to', 'on', 'during', 'by'])
      .meta({ description: 'The operator between the field and the operand.' }),
  })
  .meta({ description: 'A time predicate for a temporal JQL clause.' })
  .meta({ ref: 'JqlQueryClauseTimePredicate' })

export type JqlQueryClauseTimePredicate = z.infer<typeof JqlQueryClauseTimePredicateSchema>

export const FieldWasClauseSchema = z
  .object({
    field: JqlQueryFieldSchema,
    operand: JqlQueryClauseOperandSchema,
    operator: z
      .enum(['was', 'was in', 'was not in', 'was not'])
      .meta({ description: 'The operator between the field and operand.' }),
    predicates: z
      .array(JqlQueryClauseTimePredicateSchema)
      .meta({ description: 'The list of time predicates.' }),
  })
  .meta({
    description:
      'A clause that asserts a previous value of a field. For example, `status WAS "Resolved" BY currentUser() BEFORE "2019/02/02"`. See [WAS](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-WASWAS) for more information about the WAS operator.',
  })
  .meta({ ref: 'FieldWasClause' })

export type FieldWasClause = z.infer<typeof FieldWasClauseSchema>

export const FieldChangedClauseSchema = z
  .object({
    field: JqlQueryFieldSchema,
    operator: z.literal('changed').meta({ description: 'The operator applied to the field.' }),
    predicates: z
      .array(JqlQueryClauseTimePredicateSchema)
      .meta({ description: 'The list of time predicates.' }),
  })
  .meta({
    description:
      'A clause that asserts whether a field was changed. For example, `status CHANGED AFTER startOfMonth(-1M)`.See [CHANGED](https://confluence.atlassian.com/x/dgiiLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for more information about the CHANGED operator.',
  })
  .meta({ ref: 'FieldChangedClause' })

export type FieldChangedClause = z.infer<typeof FieldChangedClauseSchema>

type CompoundClauseType = {
  clauses: z.infer<typeof JqlQueryClauseSchema>[]
  operator: 'and' | 'or' | 'not'
}

export const CompoundClauseSchema: z.ZodType<CompoundClauseType> = z
  .object({
    clauses: z
      .array(z.lazy(() => JqlQueryClauseSchema))
      .meta({ description: 'The list of nested clauses.' }),
    operator: z
      .enum(['and', 'or', 'not'])
      .meta({ description: 'The operator between the clauses.' }),
  })
  .meta({
    description:
      'A JQL query clause that consists of nested clauses. For example, `(labels in (urgent, blocker) OR lastCommentedBy = currentUser()). Note that, where nesting is not defined, the parser nests JQL clauses based on the operator precedence. For example, "A OR B AND C" is parsed as "(A OR B) AND C". See Setting the precedence of operators for more information about precedence in JQL queries.`',
  })
  .meta({ ref: 'CompoundClause' })

export type CompoundClause = z.infer<typeof CompoundClauseSchema>

type JqlQueryClauseType =
  | z.infer<typeof CompoundClauseSchema>
  | z.infer<typeof FieldValueClauseSchema>
  | z.infer<typeof FieldWasClauseSchema>
  | z.infer<typeof FieldChangedClauseSchema>

export const JqlQueryClauseSchema: z.ZodType<JqlQueryClauseType> = z
  .union([
    z.lazy(() => CompoundClauseSchema),
    FieldValueClauseSchema,
    FieldWasClauseSchema,
    FieldChangedClauseSchema,
  ])
  .meta({ description: 'A JQL query clause.' })
  .meta({ ref: 'JqlQueryClause' })

export type JqlQueryClause = z.infer<typeof JqlQueryClauseSchema>

export const WorkflowRuleConfigurationSchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'The ID of the rule.' }).exactOptional(),
    parameters: z
      .record(z.string(), z.string().meta({ description: 'The parameters related to the rule.' }))
      .meta({ description: 'The parameters related to the rule.' })
      .exactOptional(),
    ruleKey: z.string().meta({ description: 'The rule key of the rule.' }),
  })
  .nullable()
  .meta({ description: 'The configuration of the rule.' })
  .meta({ ref: 'WorkflowRuleConfiguration' })

export type WorkflowRuleConfiguration = z.infer<typeof WorkflowRuleConfigurationSchema>

type ConditionGroupConfigurationType = {
  conditionGroups?: ConditionGroupConfigurationType[]
  conditions?: z.infer<typeof WorkflowRuleConfigurationSchema>[]
  operation?: 'ANY' | 'ALL'
} | null

export const ConditionGroupConfigurationSchema: z.ZodType<ConditionGroupConfigurationType> = z
  .strictObject({
    conditionGroups: z
      .array(z.lazy(() => ConditionGroupConfigurationSchema))
      .meta({ description: 'The nested conditions of the condition group.' })
      .exactOptional(),
    conditions: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The rules for this condition.' })
      .exactOptional(),
    operation: z
      .enum(['ANY', 'ALL'])
      .meta({
        description:
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The conditions group associated with the transition.' })
  .meta({ ref: 'ConditionGroupConfiguration' })

export type ConditionGroupConfiguration = z.infer<typeof ConditionGroupConfigurationSchema>

export const RulePayloadSchema = z
  .strictObject({
    parameters: z
      .record(z.string(), z.string().meta({ description: 'The parameters of the rule' }))
      .meta({ description: 'The parameters of the rule' })
      .exactOptional(),
    ruleKey: z
      .string()
      .meta({
        description:
          'The key of the rule. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-capabilities-get',
        examples: ['system:update-field'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The payload for creating rules in a workflow' })
  .meta({ ref: 'RulePayload' })

export type RulePayload = z.infer<typeof RulePayloadSchema>

type ConditionGroupPayloadType = {
  conditionGroup?: ConditionGroupPayloadType[]
  conditions?: z.infer<typeof RulePayloadSchema>[]
  operation?: 'ANY' | 'ALL'
}

export const ConditionGroupPayloadSchema: z.ZodType<ConditionGroupPayloadType> = z
  .strictObject({
    conditionGroup: z
      .array(z.lazy(() => ConditionGroupPayloadSchema))
      .meta({ description: 'The nested conditions of the condition group.' })
      .exactOptional(),
    conditions: z
      .array(RulePayloadSchema)
      .meta({ description: 'The rules for this condition.' })
      .exactOptional(),
    operation: z
      .enum(['ANY', 'ALL'])
      .meta({
        description:
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The payload for creating a condition group in a workflow' })
  .meta({ ref: 'ConditionGroupPayload' })

export type ConditionGroupPayload = z.infer<typeof ConditionGroupPayloadSchema>

type ConditionGroupUpdateType = {
  conditionGroups?: ConditionGroupUpdateType[]
  conditions?: z.infer<typeof WorkflowRuleConfigurationSchema>[]
  operation: 'ANY' | 'ALL'
} | null

export const ConditionGroupUpdateSchema: z.ZodType<ConditionGroupUpdateType> = z
  .strictObject({
    conditionGroups: z
      .array(z.lazy(() => ConditionGroupUpdateSchema))
      .meta({ description: 'The nested conditions of the condition group.' })
      .exactOptional(),
    conditions: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The rules for this condition.' })
      .exactOptional(),
    operation: z
      .enum(['ANY', 'ALL'])
      .meta({
        description:
          'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
      }),
  })
  .nullable()
  .meta({ description: 'The conditions group associated with the transition.' })
  .meta({ ref: 'ConditionGroupUpdate' })

export type ConditionGroupUpdate = z.infer<typeof ConditionGroupUpdateSchema>

export const TimeTrackingConfigurationSchema = z
  .strictObject({
    defaultUnit: z
      .enum(['minute', 'hour', 'day', 'week'])
      .meta({ description: 'The default unit of time applied to logged time.' }),
    timeFormat: z
      .enum(['pretty', 'days', 'hours'])
      .meta({ description: "The format that will appear on an issue's *Time Spent* field." }),
    workingDaysPerWeek: z.number().meta({ description: 'The number of days in a working week.' }),
    workingHoursPerDay: z.number().meta({ description: 'The number of hours in a working day.' }),
  })
  .meta({ description: 'Details of the time tracking configuration.' })
  .meta({ ref: 'TimeTrackingConfiguration' })

export type TimeTrackingConfiguration = z.infer<typeof TimeTrackingConfigurationSchema>

export const ConfigurationSchema = z
  .strictObject({
    attachmentsEnabled: z
      .boolean()
      .meta({
        description: 'Whether the ability to add attachments to issues is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    issueLinkingEnabled: z
      .boolean()
      .meta({ description: 'Whether the ability to link issues is enabled.', readOnly: true })
      .exactOptional(),
    subTasksEnabled: z
      .boolean()
      .meta({
        description: 'Whether the ability to create subtasks for issues is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    timeTrackingConfiguration: TimeTrackingConfigurationSchema.meta({
      description: 'The configuration of time tracking.',
      readOnly: true,
    }).exactOptional(),
    timeTrackingEnabled: z
      .boolean()
      .meta({
        description: 'Whether the ability to track time is enabled. This property is deprecated.',
        readOnly: true,
      })
      .exactOptional(),
    unassignedIssuesAllowed: z
      .boolean()
      .meta({
        description:
          'Whether the ability to create unassigned issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      })
      .exactOptional(),
    votingEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the ability for users to vote on issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      })
      .exactOptional(),
    watchingEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the ability for users to watch issues is enabled. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the configuration of Jira.' })
  .meta({ ref: 'Configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ConfigurationsListParametersSchema = z
  .strictObject({
    fieldIdsOrKeys: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
      }),
  })
  .meta({
    description: 'List of custom fields identifiers which will be used to filter configurations',
    writeOnly: true,
  })
  .meta({ ref: 'ConfigurationsListParameters' })

export type ConfigurationsListParameters = z.infer<typeof ConfigurationsListParametersSchema>

export const ConnectCustomFieldValueSchema = z
  .object({
    _type: z
      .enum([
        'StringIssueField',
        'NumberIssueField',
        'RichTextIssueField',
        'SingleSelectIssueField',
        'MultiSelectIssueField',
        'TextIssueField',
      ])
      .meta({ description: 'The type of custom field.', writeOnly: true }),
    fieldID: z.int().meta({ description: 'The custom field ID.', writeOnly: true }),
    issueID: z.int().meta({ description: 'The issue ID.', writeOnly: true }),
    number: z
      .number()
      .meta({
        description: 'The value of number type custom field when `_type` is `NumberIssueField`.',
      })
      .exactOptional(),
    optionID: z
      .string()
      .meta({
        description:
          'The value of single select and multiselect custom field type when `_type` is `SingleSelectIssueField` or `MultiSelectIssueField`.',
      })
      .exactOptional(),
    richText: z
      .string()
      .meta({
        description:
          'The value of richText type custom field when `_type` is `RichTextIssueField`.',
      })
      .exactOptional(),
    string: z
      .string()
      .meta({
        description: 'The value of string type custom field when `_type` is `StringIssueField`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'The value of of text custom field type when `_type` is `TextIssueField`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of custom field details.', writeOnly: true })
  .meta({ ref: 'ConnectCustomFieldValue' })

export type ConnectCustomFieldValue = z.infer<typeof ConnectCustomFieldValueSchema>

export const ConnectCustomFieldValuesSchema = z
  .strictObject({
    updateValueList: z
      .array(ConnectCustomFieldValueSchema)
      .meta({ description: 'The list of custom field update details.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of updates for a custom field.', writeOnly: true })
  .meta({ ref: 'ConnectCustomFieldValues' })

export type ConnectCustomFieldValues = z.infer<typeof ConnectCustomFieldValuesSchema>

export const ConnectModuleSchema = z
  .object({})
  .meta({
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
  })
  .meta({ ref: 'ConnectModule' })

export type ConnectModule = z.infer<typeof ConnectModuleSchema>

export const ConnectModulesSchema = z
  .object({
    modules: z
      .array(ConnectModuleSchema)
      .meta({
        description:
          'A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'ConnectModules' })

export type ConnectModules = z.infer<typeof ConnectModulesSchema>

export const ConnectWorkflowTransitionRuleSchema = z
  .object({
    configuration: RuleConfigurationSchema,
    id: z.string().meta({ description: 'The ID of the transition rule.', examples: ['123'] }),
    key: z
      .string()
      .meta({
        description: 'The key of the rule, as defined in the Connect app descriptor.',
        examples: ['WorkflowKey'],
      }),
    transition: WorkflowTransitionSchema.exactOptional(),
  })
  .meta({ description: 'A workflow transition rule.' })
  .meta({ ref: 'ConnectWorkflowTransitionRule' })

export type ConnectWorkflowTransitionRule = z.infer<typeof ConnectWorkflowTransitionRuleSchema>

export const ProjectFeatureSchema = z
  .strictObject({
    feature: z.string().meta({ description: 'The key of the feature.' }).exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'URI for the image representing the feature.' })
      .exactOptional(),
    localisedDescription: z
      .string()
      .meta({ description: 'Localized display description for the feature.' })
      .exactOptional(),
    localisedName: z
      .string()
      .meta({ description: 'Localized display name for the feature.' })
      .exactOptional(),
    prerequisites: z
      .array(z.string())
      .meta({ description: 'List of keys of the features required to enable the feature.' })
      .exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project.' })
      .exactOptional(),
    state: z
      .enum(['ENABLED', 'DISABLED', 'COMING_SOON'])
      .meta({
        description:
          'The state of the feature. When updating the state of a feature, only ENABLED and DISABLED are supported. Responses can contain all values',
      })
      .exactOptional(),
    toggleLocked: z
      .boolean()
      .meta({ description: 'Whether the state of the feature can be updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a project feature.' })
  .meta({ ref: 'ProjectFeature' })

export type ProjectFeature = z.infer<typeof ProjectFeatureSchema>

export const ContainerForProjectFeaturesSchema = z
  .strictObject({
    features: z
      .array(ProjectFeatureSchema)
      .meta({ description: 'The project features.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of features on a project.' })
  .meta({ ref: 'ContainerForProjectFeatures' })

export type ContainerForProjectFeatures = z.infer<typeof ContainerForProjectFeaturesSchema>

export const RegisteredWebhookSchema = z
  .strictObject({
    createdWebhookId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the webhook. Returned if the webhook is created.' })
      .exactOptional(),
    errors: z
      .array(
        z
          .string()
          .meta({ description: 'Error messages specifying why the webhook creation failed.' }),
      )
      .meta({ description: 'Error messages specifying why the webhook creation failed.' })
      .exactOptional(),
  })
  .meta({
    description:
      "ID of a registered webhook or error messages explaining why a webhook wasn't registered.",
  })
  .meta({ ref: 'RegisteredWebhook' })

export type RegisteredWebhook = z.infer<typeof RegisteredWebhookSchema>

export const ContainerForRegisteredWebhooksSchema = z
  .strictObject({
    webhookRegistrationResult: z
      .array(RegisteredWebhookSchema)
      .meta({ description: 'A list of registered webhooks.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Container for a list of registered webhooks. Webhook details are returned in the same order as the request.',
  })
  .meta({ ref: 'ContainerForRegisteredWebhooks' })

export type ContainerForRegisteredWebhooks = z.infer<typeof ContainerForRegisteredWebhooksSchema>

export const ContainerForWebhookIDsSchema = z
  .strictObject({
    webhookIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A list of webhook IDs.' }),
      )
      .meta({ description: 'A list of webhook IDs.' }),
  })
  .meta({ description: 'Container for a list of webhook IDs.' })
  .meta({ ref: 'ContainerForWebhookIDs' })

export type ContainerForWebhookIDs = z.infer<typeof ContainerForWebhookIDsSchema>

export const WorkflowSchemeSchema = z
  .strictObject({
    defaultWorkflow: z
      .string()
      .meta({
        description:
          'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the workflow scheme.' })
      .exactOptional(),
    draft: z
      .boolean()
      .meta({ description: 'Whether the workflow scheme is a draft or not.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the workflow scheme.', readOnly: true })
      .exactOptional(),
    issueTypeMappings: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
      })
      .exactOptional(),
    issueTypes: z
      .record(z.string(), IssueTypeDetailsSchema)
      .meta({ description: 'The issue types available in Jira.', readOnly: true })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description:
          'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedUser: UserSchema.meta({
      description:
        'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
      })
      .exactOptional(),
    originalDefaultWorkflow: z
      .string()
      .meta({
        description:
          'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
        readOnly: true,
      })
      .exactOptional(),
    originalIssueTypeMappings: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({
        description:
          'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ readOnly: true }).exactOptional(),
    updateDraftIfNeeded: z
      .boolean()
      .meta({
        description:
          'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a workflow scheme.' })
  .meta({ ref: 'WorkflowScheme' })

export type WorkflowScheme = z.infer<typeof WorkflowSchemeSchema>

export const WorkflowSchemeAssociationsSchema = z
  .strictObject({
    projectIds: z
      .array(z.string())
      .meta({ description: 'The list of projects that use the workflow scheme.' }),
    workflowScheme: WorkflowSchemeSchema.meta({ description: 'The workflow scheme.' }),
  })
  .meta({ description: 'A workflow scheme along with a list of projects that use it.' })
  .meta({ ref: 'WorkflowSchemeAssociations' })

export type WorkflowSchemeAssociations = z.infer<typeof WorkflowSchemeAssociationsSchema>

export const ContainerOfWorkflowSchemeAssociationsSchema = z
  .strictObject({
    values: z
      .array(WorkflowSchemeAssociationsSchema)
      .meta({
        description: 'A list of workflow schemes together with projects they are associated with.',
      }),
  })
  .meta({
    description:
      'A container for a list of workflow schemes together with the projects they are associated with.',
  })
  .meta({ ref: 'ContainerOfWorkflowSchemeAssociations' })

export type ContainerOfWorkflowSchemeAssociations = z.infer<
  typeof ContainerOfWorkflowSchemeAssociationsSchema
>

export const ContextSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the context.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the context.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({ description: 'The scope of the context.' }).exactOptional(),
  })
  .meta({ description: 'A context.' })
  .meta({ ref: 'Context' })

export type Context = z.infer<typeof ContextSchema>

export const CustomFieldContextDefaultValueCascadingOptionSchema = z
  .object({
    cascadingOptionId: z
      .string()
      .meta({ description: 'The ID of the default cascading option.' })
      .exactOptional(),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    optionId: z.string().meta({ description: 'The ID of the default option.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a cascading select custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueCascadingOption' })

export type CustomFieldContextDefaultValueCascadingOption = z.infer<
  typeof CustomFieldContextDefaultValueCascadingOptionSchema
>

export const CustomFieldContextDefaultValueMultipleOptionSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    optionIds: z
      .array(z.string().meta({ description: 'The list of IDs of the default options.' }))
      .meta({ description: 'The list of IDs of the default options.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a multi-select custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueMultipleOption' })

export type CustomFieldContextDefaultValueMultipleOption = z.infer<
  typeof CustomFieldContextDefaultValueMultipleOptionSchema
>

export const CustomFieldContextDefaultValueSingleOptionSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    optionId: z.string().meta({ description: 'The ID of the default option.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a single select custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueSingleOption' })

export type CustomFieldContextDefaultValueSingleOption = z.infer<
  typeof CustomFieldContextDefaultValueSingleOptionSchema
>

export const UserFilterSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Whether the filter is enabled.' }),
    groups: z
      .array(
        z
          .string()
          .meta({
            description:
              'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'User groups autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 groups can be provided.',
      })
      .exactOptional(),
    roleIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Roles that autocomplete suggestion users must belong to. If not provided, the default values are used. A maximum of 10 roles can be provided.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Filter for a User Picker (single) custom field.' })
  .meta({ ref: 'UserFilter' })

export type UserFilter = z.infer<typeof UserFilterSchema>

export const CustomFieldContextSingleUserPickerDefaultsSchema = z
  .object({
    accountId: z.string().meta({ description: 'The ID of the default user.' }),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    userFilter: UserFilterSchema,
  })
  .meta({ description: 'Defaults for a User Picker (single) custom field.' })
  .meta({ ref: 'CustomFieldContextSingleUserPickerDefaults' })

export type CustomFieldContextSingleUserPickerDefaults = z.infer<
  typeof CustomFieldContextSingleUserPickerDefaultsSchema
>

export const CustomFieldContextDefaultValueMultiUserPickerSchema = z
  .object({
    accountIds: z
      .array(z.string().meta({ description: 'The IDs of the default users.' }))
      .meta({ description: 'The IDs of the default users.' }),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a User Picker (multiple) custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueMultiUserPicker' })

export type CustomFieldContextDefaultValueMultiUserPicker = z.infer<
  typeof CustomFieldContextDefaultValueMultiUserPickerSchema
>

export const CustomFieldContextDefaultValueSingleGroupPickerSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    groupId: z.string().meta({ description: 'The ID of the the default group.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a group picker custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueSingleGroupPicker' })

export type CustomFieldContextDefaultValueSingleGroupPicker = z.infer<
  typeof CustomFieldContextDefaultValueSingleGroupPickerSchema
>

export const CustomFieldContextDefaultValueMultipleGroupPickerSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    groupIds: z
      .array(z.string().meta({ description: 'The IDs of the default groups.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the default groups.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a multiple group picker custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueMultipleGroupPicker' })

export type CustomFieldContextDefaultValueMultipleGroupPicker = z.infer<
  typeof CustomFieldContextDefaultValueMultipleGroupPickerSchema
>

export const CustomFieldContextDefaultValueDateSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    date: z
      .string()
      .meta({ description: 'The default date in ISO format. Ignored if `useCurrent` is true.' })
      .exactOptional(),
    type: z.string(),
    useCurrent: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to use the current date.' })
      .exactOptional(),
  })
  .meta({ description: 'The default value for a Date custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueDate' })

export type CustomFieldContextDefaultValueDate = z.infer<
  typeof CustomFieldContextDefaultValueDateSchema
>

export const CustomFieldContextDefaultValueDateTimeSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    dateTime: z
      .string()
      .meta({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      })
      .exactOptional(),
    type: z.string(),
    useCurrent: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to use the current date.' })
      .exactOptional(),
  })
  .meta({ description: 'The default value for a date time custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueDateTime' })

export type CustomFieldContextDefaultValueDateTime = z.infer<
  typeof CustomFieldContextDefaultValueDateTimeSchema
>

export const CustomFieldContextDefaultValueURLSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    url: z.string().meta({ description: 'The default URL.' }),
  })
  .meta({ description: 'The default value for a URL custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueURL' })

export type CustomFieldContextDefaultValueURL = z.infer<
  typeof CustomFieldContextDefaultValueURLSchema
>

export const CustomFieldContextDefaultValueProjectSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    projectId: z.string().meta({ description: 'The ID of the default project.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a project custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueProject' })

export type CustomFieldContextDefaultValueProject = z.infer<
  typeof CustomFieldContextDefaultValueProjectSchema
>

export const CustomFieldContextDefaultValueFloatSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    number: z.number().meta({ description: 'The default floating-point number.' }),
    type: z.string(),
  })
  .meta({ description: 'Default value for a float (number) custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueFloat' })

export type CustomFieldContextDefaultValueFloat = z.infer<
  typeof CustomFieldContextDefaultValueFloatSchema
>

export const CustomFieldContextDefaultValueLabelsSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    labels: z
      .array(z.string().meta({ description: 'The default labels value.' }))
      .meta({ description: 'The default labels value.' }),
    type: z.string(),
  })
  .meta({ description: 'Default value for a labels custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueLabels' })

export type CustomFieldContextDefaultValueLabels = z.infer<
  typeof CustomFieldContextDefaultValueLabelsSchema
>

export const CustomFieldContextDefaultValueTextFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 254 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a text custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueTextField' })

export type CustomFieldContextDefaultValueTextField = z.infer<
  typeof CustomFieldContextDefaultValueTextFieldSchema
>

export const CustomFieldContextDefaultValueTextAreaSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    text: z
      .string()
      .meta({
        description:
          "The default text. The maximum length is the instance's text field character limit.",
      })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a text area custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueTextArea' })

export type CustomFieldContextDefaultValueTextArea = z.infer<
  typeof CustomFieldContextDefaultValueTextAreaSchema
>

export const CustomFieldContextDefaultValueLongTextSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    text: z
      .string()
      .meta({
        description:
          "The default text. Line breaks are preserved. The maximum length is the instance's text field character limit.",
      })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a plain text paragraph custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueLongText' })

export type CustomFieldContextDefaultValueLongText = z.infer<
  typeof CustomFieldContextDefaultValueLongTextSchema
>

export const CustomFieldContextDefaultValueReadOnlySchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 255 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a read only custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueReadOnly' })

export type CustomFieldContextDefaultValueReadOnly = z.infer<
  typeof CustomFieldContextDefaultValueReadOnlySchema
>

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    versionId: z.string().meta({ description: 'The ID of the default version.' }),
    versionOrder: z
      .string()
      .meta({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The default value for a version picker custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueSingleVersionPicker' })

export type CustomFieldContextDefaultValueSingleVersionPicker = z.infer<
  typeof CustomFieldContextDefaultValueSingleVersionPickerSchema
>

export const CustomFieldContextDefaultValueMultipleVersionPickerSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    versionIds: z
      .array(z.string().meta({ description: 'The IDs of the default versions.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the default versions.' }),
    versionOrder: z
      .string()
      .meta({
        description:
          'The order the pickable versions are displayed in. If not provided, the released-first order is used. Available version orders are `"releasedFirst"` and `"unreleasedFirst"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The default value for a multiple version picker custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueMultipleVersionPicker' })

export type CustomFieldContextDefaultValueMultipleVersionPicker = z.infer<
  typeof CustomFieldContextDefaultValueMultipleVersionPickerSchema
>

export const CustomFieldContextDefaultValueForgeStringFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    text: z
      .string()
      .meta({ description: 'The default text. The maximum length is 254 characters.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default text for a Forge string custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeStringField' })

export type CustomFieldContextDefaultValueForgeStringField = z.infer<
  typeof CustomFieldContextDefaultValueForgeStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiStringFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    values: z
      .array(
        z
          .string()
          .meta({
            description: 'List of string values. The maximum length for a value is 254 characters.',
          }),
      )
      .meta({
        description: 'List of string values. The maximum length for a value is 254 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The default text for a Forge collection of strings custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeMultiStringField' })

export type CustomFieldContextDefaultValueForgeMultiStringField = z.infer<
  typeof CustomFieldContextDefaultValueForgeMultiStringFieldSchema
>

export const CustomFieldContextDefaultValueForgeObjectFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    object: z.object({}).meta({ description: 'The default JSON object.' }).exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The default value for a Forge object custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeObjectField' })

export type CustomFieldContextDefaultValueForgeObjectField = z.infer<
  typeof CustomFieldContextDefaultValueForgeObjectFieldSchema
>

export const CustomFieldContextDefaultValueForgeDateTimeFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    dateTime: z
      .string()
      .meta({
        description: 'The default date-time in ISO format. Ignored if `useCurrent` is true.',
      })
      .exactOptional(),
    type: z.string(),
    useCurrent: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to use the current date.' })
      .exactOptional(),
  })
  .meta({ description: 'The default value for a Forge date time custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeDateTimeField' })

export type CustomFieldContextDefaultValueForgeDateTimeField = z.infer<
  typeof CustomFieldContextDefaultValueForgeDateTimeFieldSchema
>

export const CustomFieldContextDefaultValueForgeGroupFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    groupId: z.string().meta({ description: 'The ID of the the default group.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a Forge group custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeGroupField' })

export type CustomFieldContextDefaultValueForgeGroupField = z.infer<
  typeof CustomFieldContextDefaultValueForgeGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiGroupFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    groupIds: z
      .array(z.string().meta({ description: 'The IDs of the default groups.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the default groups.' }),
    type: z.string(),
  })
  .meta({ description: 'The default value for a Forge collection of groups custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeMultiGroupField' })

export type CustomFieldContextDefaultValueForgeMultiGroupField = z.infer<
  typeof CustomFieldContextDefaultValueForgeMultiGroupFieldSchema
>

export const CustomFieldContextDefaultValueForgeNumberFieldSchema = z
  .object({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    number: z.number().meta({ description: 'The default floating-point number.' }),
    type: z.string(),
  })
  .meta({ description: 'Default value for a Forge number custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeNumberField' })

export type CustomFieldContextDefaultValueForgeNumberField = z.infer<
  typeof CustomFieldContextDefaultValueForgeNumberFieldSchema
>

export const CustomFieldContextDefaultValueForgeUserFieldSchema = z
  .object({
    accountId: z.string().meta({ description: 'The ID of the default user.' }),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
    userFilter: UserFilterSchema,
  })
  .meta({ description: 'Defaults for a Forge user custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeUserField' })

export type CustomFieldContextDefaultValueForgeUserField = z.infer<
  typeof CustomFieldContextDefaultValueForgeUserFieldSchema
>

export const CustomFieldContextDefaultValueForgeMultiUserFieldSchema = z
  .object({
    accountIds: z
      .array(z.string().meta({ description: 'The IDs of the default users.' }))
      .meta({ description: 'The IDs of the default users.' }),
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    type: z.string(),
  })
  .meta({ description: 'Defaults for a Forge collection of users custom field.' })
  .meta({ ref: 'CustomFieldContextDefaultValueForgeMultiUserField' })

export type CustomFieldContextDefaultValueForgeMultiUserField = z.infer<
  typeof CustomFieldContextDefaultValueForgeMultiUserFieldSchema
>

export const CustomFieldContextDefaultValueSchema = z
  .xor([
    z.intersection(
      CustomFieldContextDefaultValueCascadingOptionSchema,
      z.object({ type: z.literal('option.cascading') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueMultipleOptionSchema,
      z.object({ type: z.literal('option.multiple') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueSingleOptionSchema,
      z.object({ type: z.literal('option.single') }),
    ),
    z.intersection(
      CustomFieldContextSingleUserPickerDefaultsSchema,
      z.object({ type: z.literal('single.user.select') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueMultiUserPickerSchema,
      z.object({ type: z.literal('multi.user.select') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueSingleGroupPickerSchema,
      z.object({ type: z.literal('grouppicker.single') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueMultipleGroupPickerSchema,
      z.object({ type: z.literal('grouppicker.multiple') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueDateSchema,
      z.object({ type: z.literal('datepicker') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueDateTimeSchema,
      z.object({ type: z.literal('datetimepicker') }),
    ),
    z.intersection(CustomFieldContextDefaultValueURLSchema, z.object({ type: z.literal('url') })),
    z.intersection(
      CustomFieldContextDefaultValueProjectSchema,
      z.object({ type: z.literal('project') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueFloatSchema,
      z.object({ type: z.literal('float') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueLabelsSchema,
      z.object({ type: z.literal('labels') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueTextFieldSchema,
      z.object({ type: z.literal('textfield') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueTextAreaSchema,
      z.object({ type: z.literal('textarea') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueLongTextSchema,
      z.object({ type: z.literal('longtext') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueReadOnlySchema,
      z.object({ type: z.literal('readonly') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueSingleVersionPickerSchema,
      z.object({ type: z.literal('version.single') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueMultipleVersionPickerSchema,
      z.object({ type: z.literal('version.multiple') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeStringFieldSchema,
      z.object({ type: z.literal('forge.string') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
      z.object({ type: z.literal('forge.string.list') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeObjectFieldSchema,
      z.object({ type: z.literal('forge.object') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
      z.object({ type: z.literal('forge.datetime') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeGroupFieldSchema,
      z.object({ type: z.literal('forge.group') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
      z.object({ type: z.literal('forge.group.list') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeNumberFieldSchema,
      z.object({ type: z.literal('forge.number') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeUserFieldSchema,
      z.object({ type: z.literal('forge.user') }),
    ),
    z.intersection(
      CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
      z.object({ type: z.literal('forge.user.list') }),
    ),
  ])
  .meta({ ref: 'CustomFieldContextDefaultValue' })

export type CustomFieldContextDefaultValue = z.infer<typeof CustomFieldContextDefaultValueSchema>

export const IssueTypeDefaultValueUpdateSchema = z
  .strictObject({
    isAnyIssueType: z
      .boolean()
      .nullable()
      .meta({
        description:
          'True when targeting the base default, independently of context applicability.',
      })
      .exactOptional(),
    issueTypeId: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the issue type this default value applies to.' })
      .exactOptional(),
    operation: z
      .enum(['set', 'removeOverride'])
      .nullable()
      .default('set')
      .meta({ description: 'The write operation. Defaults to set when omitted or null.' })
      .exactOptional(),
    value: CustomFieldContextDefaultValueSchema.exactOptional(),
  })
  .meta({ description: 'A default value update for one issue-type scope in a context.' })
  .meta({ ref: 'IssueTypeDefaultValueUpdate' })

export type IssueTypeDefaultValueUpdate = z.infer<typeof IssueTypeDefaultValueUpdateSchema>

export const ContextDefaultValueUpdateSchema = z
  .strictObject({
    contextId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the context.' }),
    defaultValues: z
      .array(IssueTypeDefaultValueUpdateSchema)
      .meta({ description: 'The default values to update.' }),
    mode: z
      .enum(['merge', 'replace'])
      .default('merge')
      .meta({ description: 'How to handle omitted defaults.' })
      .exactOptional(),
  })
  .meta({ description: 'Updates for one custom field context.' })
  .meta({ ref: 'ContextDefaultValueUpdate' })

export type ContextDefaultValueUpdate = z.infer<typeof ContextDefaultValueUpdateSchema>

export const IssueTypeDefaultValueSchema = z
  .strictObject({
    isAnyIssueType: z
      .boolean()
      .nullable()
      .meta({
        description:
          'True when this entry is the base default scope, independently of context applicability. Only present when true; omitted otherwise.',
      })
      .exactOptional(),
    issueTypeId: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the issue type this default value applies to. Null when isAnyIssueType is true.',
      })
      .exactOptional(),
    value: CustomFieldContextDefaultValueSchema.exactOptional(),
  })
  .meta({ description: 'A default value associated with an issue type within a context.' })
  .meta({ ref: 'IssueTypeDefaultValue' })

export type IssueTypeDefaultValue = z.infer<typeof IssueTypeDefaultValueSchema>

export const ContextDefaultValuesSchema = z
  .strictObject({
    contextId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the context.' }),
    defaultValues: z
      .array(IssueTypeDefaultValueSchema)
      .meta({
        description:
          'The base default and explicitly stored issue-type overrides for this context. Inherited defaults are not duplicated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Default values grouped by custom field context.' })
  .meta({ ref: 'ContextDefaultValues' })

export type ContextDefaultValues = z.infer<typeof ContextDefaultValuesSchema>

export const ContextForProjectAndIssueTypeSchema = z
  .strictObject({
    contextId: z.string().meta({ description: 'The ID of the custom field context.' }),
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    projectId: z.string().meta({ description: 'The ID of the project.' }),
  })
  .meta({ description: 'The project and issue type mapping with a matching custom field context.' })
  .meta({ ref: 'ContextForProjectAndIssueType' })

export type ContextForProjectAndIssueType = z.infer<typeof ContextForProjectAndIssueTypeSchema>

export const ContextualConfigurationSchema = z
  .strictObject({
    configuration: z.any().meta({ description: 'The field configuration.' }).exactOptional(),
    fieldContextId: z
      .string()
      .meta({
        description: 'The ID of the field context the configuration is associated with.',
        readOnly: true,
      }),
    id: z.string().meta({ description: 'The ID of the configuration.' }),
    schema: z.any().meta({ description: 'The field value schema.' }).exactOptional(),
  })
  .meta({ description: 'Details of the contextual configuration for a custom field.' })
  .meta({ ref: 'ContextualConfiguration' })

export type ContextualConfiguration = z.infer<typeof ContextualConfigurationSchema>

export const JQLQueryWithUnknownUsersSchema = z
  .strictObject({
    convertedQuery: z
      .string()
      .meta({
        description:
          "The converted query, with accountIDs instead of user identifiers, or 'unknown' for users that could not be found",
      })
      .exactOptional(),
    originalQuery: z
      .string()
      .meta({ description: 'The original query, for reference' })
      .exactOptional(),
  })
  .meta({ description: 'JQL queries that contained users that could not be found' })
  .meta({ ref: 'JQLQueryWithUnknownUsers' })

export type JQLQueryWithUnknownUsers = z.infer<typeof JQLQueryWithUnknownUsersSchema>

export const ConvertedJQLQueriesSchema = z
  .strictObject({
    queriesWithUnknownUsers: z
      .array(JQLQueryWithUnknownUsersSchema)
      .meta({
        description:
          'List of queries containing user information that could not be mapped to an existing user',
      })
      .exactOptional(),
    queryStrings: z
      .array(z.string())
      .meta({
        description:
          'The list of converted query strings with account IDs in place of user identifiers.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The converted JQL queries.' })
  .meta({ ref: 'ConvertedJQLQueries' })

export type ConvertedJQLQueries = z.infer<typeof ConvertedJQLQueriesSchema>

export const CreateCrossProjectReleaseRequestSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The cross-project release name.' }),
    releaseIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the releases to include in the cross-project release.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCrossProjectReleaseRequest' })

export type CreateCrossProjectReleaseRequest = z.infer<
  typeof CreateCrossProjectReleaseRequestSchema
>

export const CreateCustomFieldContextSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the context.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the context.', readOnly: true }).exactOptional(),
    issueTypeIds: z
      .array(z.string())
      .meta({
        description:
          'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the context.' }),
    projectIds: z
      .array(z.string())
      .meta({
        description:
          'The list of project IDs associated with the context. If the list is empty, the context is global.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of a created custom field context.' })
  .meta({ ref: 'CreateCustomFieldContext' })

export type CreateCustomFieldContext = z.infer<typeof CreateCustomFieldContextSchema>

export const CreateCustomFieldRequestSchema = z
  .strictObject({
    customFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The custom field ID.' }),
    filter: z
      .boolean()
      .meta({ description: 'Allows filtering issues based on their values for the custom field.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCustomFieldRequest' })

export type CreateCustomFieldRequest = z.infer<typeof CreateCustomFieldRequestSchema>

export const CreateDateFieldRequestSchema = z
  .strictObject({
    dateCustomFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'A date custom field ID. This is required if the type is "DateCustomField".',
      })
      .exactOptional(),
    type: z
      .enum(['DueDate', 'TargetStartDate', 'TargetEndDate', 'DateCustomField'])
      .meta({
        description:
          'The date field type. This must be "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      }),
  })
  .meta({ ref: 'CreateDateFieldRequest' })

export type CreateDateFieldRequest = z.infer<typeof CreateDateFieldRequestSchema>

export const CreateExclusionRulesRequestSchema = z
  .strictObject({
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the issues to exclude from the plan.' })
      .exactOptional(),
    issueTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the issue types to exclude from the plan.' })
      .exactOptional(),
    numberOfDaysToShowCompletedIssues: z
      .int32()
      .meta({
        description: 'Issues completed this number of days ago will be excluded from the plan.',
      })
      .exactOptional(),
    releaseIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the releases to exclude from the plan.' })
      .exactOptional(),
    workStatusCategoryIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the work status categories to exclude from the plan.' })
      .exactOptional(),
    workStatusIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the work statuses to exclude from the plan.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateExclusionRulesRequest' })

export type CreateExclusionRulesRequest = z.infer<typeof CreateExclusionRulesRequestSchema>

export const CreateFieldAssociationSchemeLinksBeanSchema = z
  .strictObject({ associations: z.string().exactOptional(), projects: z.string().exactOptional() })
  .meta({ ref: 'CreateFieldAssociationSchemeLinksBean' })

export type CreateFieldAssociationSchemeLinksBean = z.infer<
  typeof CreateFieldAssociationSchemeLinksBeanSchema
>

export const CreateFieldAssociationSchemeRequestSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'Description of the scheme to be created' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the scheme to be created' }),
  })
  .meta({
    description: 'Request object for creating a new field association scheme.',
    writeOnly: true,
  })
  .meta({ ref: 'CreateFieldAssociationSchemeRequest' })

export type CreateFieldAssociationSchemeRequest = z.infer<
  typeof CreateFieldAssociationSchemeRequestSchema
>

export const CreateFieldAssociationSchemeResponseSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    links: CreateFieldAssociationSchemeLinksBeanSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description: 'Response object after successfully creating a new field association scheme.',
  })
  .meta({ ref: 'CreateFieldAssociationSchemeResponse' })

export type CreateFieldAssociationSchemeResponse = z.infer<
  typeof CreateFieldAssociationSchemeResponseSchema
>

export const CreateIssueSecuritySchemeDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the issue security scheme.', writeOnly: true })
      .exactOptional(),
    levels: z
      .array(SecuritySchemeLevelBeanSchema)
      .meta({
        description: 'The list of scheme levels which should be added to the security scheme.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({
        description: 'The name of the issue security scheme. Must be unique (case-insensitive).',
        writeOnly: true,
      }),
  })
  .meta({ description: "Issue security scheme and it's details" })
  .meta({ ref: 'CreateIssueSecuritySchemeDetails' })

export type CreateIssueSecuritySchemeDetails = z.infer<
  typeof CreateIssueSecuritySchemeDetailsSchema
>

export const CreateIssueSourceRequestSchema = z
  .strictObject({
    type: z
      .enum(['Board', 'Project', 'Filter'])
      .meta({ description: 'The issue source type. This must be "Board", "Project" or "Filter".' }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The issue source value. This must be a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
      }),
  })
  .meta({ ref: 'CreateIssueSourceRequest' })

export type CreateIssueSourceRequest = z.infer<typeof CreateIssueSourceRequestSchema>

export const CreateNotificationSchemeDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(4000)
      .meta({ description: 'The description of the notification scheme.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the notification scheme. Must be unique (case-insensitive).',
        writeOnly: true,
      }),
    notificationSchemeEvents: z
      .array(NotificationSchemeEventDetailsSchema)
      .meta({
        description: 'The list of notifications which should be added to the notification scheme.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an notification scheme.' })
  .meta({ ref: 'CreateNotificationSchemeDetails' })

export type CreateNotificationSchemeDetails = z.infer<typeof CreateNotificationSchemeDetailsSchema>

export const CreatePermissionHolderRequestSchema = z
  .strictObject({
    type: z
      .enum(['Group', 'AccountId'])
      .meta({ description: 'The permission holder type. This must be "Group" or "AccountId".' }),
    value: z
      .string()
      .meta({
        description:
          'The permission holder value. This must be a group name if the type is "Group" or an account ID if the type is "AccountId".',
      }),
  })
  .meta({ ref: 'CreatePermissionHolderRequest' })

export type CreatePermissionHolderRequest = z.infer<typeof CreatePermissionHolderRequestSchema>

export const CreatePermissionRequestSchema = z
  .strictObject({
    holder: CreatePermissionHolderRequestSchema.meta({ description: 'The permission holder.' }),
    type: z
      .enum(['View', 'Edit'])
      .meta({ description: 'The permission type. This must be "View" or "Edit".' }),
  })
  .meta({ ref: 'CreatePermissionRequest' })

export type CreatePermissionRequest = z.infer<typeof CreatePermissionRequestSchema>

export const CreatePlanOnlyTeamRequestSchema = z
  .strictObject({
    capacity: z
      .number()
      .meta({ description: 'The capacity for the plan-only team.' })
      .exactOptional(),
    issueSourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue source for the plan-only team.' })
      .exactOptional(),
    memberAccountIds: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The account IDs of the plan-only team members.' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'The plan-only team name.' }),
    planningStyle: z
      .enum(['Scrum', 'Kanban'])
      .meta({
        description: 'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
      }),
    sprintLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The sprint length for the plan-only team.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreatePlanOnlyTeamRequest' })

export type CreatePlanOnlyTeamRequest = z.infer<typeof CreatePlanOnlyTeamRequestSchema>

export const CreateSchedulingRequestSchema = z
  .strictObject({
    dependencies: z
      .enum(['Sequential', 'Concurrent'])
      .meta({
        description: 'The dependencies for the plan. This must be "Sequential" or "Concurrent".',
      })
      .exactOptional(),
    endDate: CreateDateFieldRequestSchema.meta({
      description: 'The end date field for the plan.',
    }).exactOptional(),
    estimation: z
      .enum(['StoryPoints', 'Days', 'Hours'])
      .meta({
        description:
          'The estimation unit for the plan. This must be "StoryPoints", "Days" or "Hours".',
      }),
    inferredDates: z
      .enum(['None', 'SprintDates', 'ReleaseDates', 'AnySprintDates'])
      .meta({
        description:
          'The inferred dates for the plan. This must be "None", "SprintDates" or "ReleaseDates".',
      })
      .exactOptional(),
    startDate: CreateDateFieldRequestSchema.meta({
      description: 'The start date field for the plan.',
    }).exactOptional(),
  })
  .meta({ ref: 'CreateSchedulingRequest' })

export type CreateSchedulingRequest = z.infer<typeof CreateSchedulingRequestSchema>

export const CreatePlanRequestSchema = z
  .strictObject({
    crossProjectReleases: z
      .array(CreateCrossProjectReleaseRequestSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The cross-project releases to include in the plan.' })
      .exactOptional(),
    customFields: z
      .array(CreateCustomFieldRequestSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The custom fields for the plan.' })
      .exactOptional(),
    exclusionRules: CreateExclusionRulesRequestSchema.meta({
      description: 'The exclusion rules for the plan.',
    }).exactOptional(),
    issueSources: z
      .array(CreateIssueSourceRequestSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The issue sources to include in the plan.' }),
    leadAccountId: z
      .string()
      .meta({ description: 'The account ID of the plan lead.' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'The plan name.' }),
    permissions: z
      .array(CreatePermissionRequestSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The permissions for the plan.' })
      .exactOptional(),
    scheduling: CreateSchedulingRequestSchema.meta({
      description: 'The scheduling settings for the plan.',
    }),
  })
  .meta({ ref: 'CreatePlanRequest' })

export type CreatePlanRequest = z.infer<typeof CreatePlanRequestSchema>

export const CreatePriorityDetailsSchema = z
  .looseObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID for the avatar for the priority. Either the iconUrl or avatarId must be defined, but not both. This parameter is nullable and will become mandatory once the iconUrl parameter is deprecated.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The description of the priority.', writeOnly: true })
      .exactOptional(),
    iconUrl: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Either the iconUrl or avatarId must be defined, but not both.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({ description: 'The name of the priority. Must be unique.', writeOnly: true }),
    statusColor: z
      .string()
      .meta({
        description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of an issue priority.' })
  .meta({ ref: 'CreatePriorityDetails' })

export type CreatePriorityDetails = z.infer<typeof CreatePriorityDetailsSchema>

export const PriorityMappingSchema = z
  .strictObject({
    in: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({
        description:
          'The mapping of priorities for issues being migrated **into** this priority scheme. Key is the old priority ID, value is the new priority ID (must exist in this priority scheme).\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10000` are being migrated into this priority scheme will need mapping to new priorities. The `in` mapping would be `{"10000": 10001}`.',
        writeOnly: true,
      })
      .exactOptional(),
    out: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({
        description:
          'The mapping of priorities for issues being migrated **out of** this priority scheme. Key is the old priority ID (must exist in this priority scheme), value is the new priority ID (must exist in the default priority scheme). Required for updating an existing priority scheme. Not used when creating a new priority scheme.\n\nE.g. The current priority scheme has priority ID `10001`. Issues with priority ID `10001` are being migrated out of this priority scheme will need mapping to new priorities. The `out` mapping would be `{"10001": 10000}`.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Mapping of issue priorities for changes in priority schemes.',
    writeOnly: true,
  })
  .meta({ ref: 'PriorityMapping' })

export type PriorityMapping = z.infer<typeof PriorityMappingSchema>

export const CreatePrioritySchemeDetailsSchema = z
  .strictObject({
    defaultPriorityId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the default priority for the priority scheme.',
        writeOnly: true,
      }),
    description: z
      .string()
      .max(4000)
      .meta({ description: 'The description of the priority scheme.', writeOnly: true })
      .exactOptional(),
    mappings: PriorityMappingSchema.meta({
      description:
        "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the new priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the new priority scheme, no mapping needs to be provided as the removed priorities are not used by any issues.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, no mapping needs to be provided as the removed projects are not using the priorities of the new priority scheme.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
    }).exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({ description: 'The name of the priority scheme. Must be unique.', writeOnly: true }),
    priorityIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({ description: 'The IDs of priorities in the scheme.', writeOnly: true }),
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'The IDs of projects that will use the priority scheme.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a new priority scheme' })
  .meta({ ref: 'CreatePrioritySchemeDetails' })

export type CreatePrioritySchemeDetails = z.infer<typeof CreatePrioritySchemeDetailsSchema>

export const CreateProjectDetailsSchema = z
  .strictObject({
    assigneeType: z
      .enum(['PROJECT_LEAD', 'UNASSIGNED'])
      .meta({ description: 'The default assignee when creating issues for this project.' })
      .exactOptional(),
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "An integer value for the project's avatar." })
      .exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the project.' })
      .exactOptional(),
    fieldConfigurationScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Deprecated use [fieldScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead. The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
        deprecated: true,
      })
      .exactOptional(),
    fieldScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the field scheme for the project. Use the [Get field schemes](#api-rest-api-3-config-fieldschemes-get) operation to get a list of field scheme IDs. If you specify the field scheme you cannot specify the project template key.',
      })
      .exactOptional(),
    issueSecurityScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      })
      .exactOptional(),
    issueTypeScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.',
      })
      .exactOptional(),
    issueTypeScreenScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      }),
    lead: z
      .string()
      .meta({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.',
      })
      .exactOptional(),
    leadAccountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project.' }),
    notificationScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      })
      .exactOptional(),
    permissionScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      })
      .exactOptional(),
    projectTemplateKey: z
      .enum([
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
      ])
      .meta({
        description:
          'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
      })
      .exactOptional(),
    projectTypeKey: z
      .enum(['software', 'service_desk', 'business', 'customer_service'])
      .meta({
        description:
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A link to information about this project, such as project documentation',
      })
      .exactOptional(),
    workflowScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the project.' })
  .meta({ ref: 'CreateProjectDetails' })

export type CreateProjectDetails = z.infer<typeof CreateProjectDetailsSchema>

export const CreateResolutionDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the resolution.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({
        description: 'The name of the resolution. Must be unique (case-insensitive).',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of an issue resolution.' })
  .meta({ ref: 'CreateResolutionDetails' })

export type CreateResolutionDetails = z.infer<typeof CreateResolutionDetailsSchema>

export const UiModificationContextDetailsSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the UI modification context.', readOnly: true })
      .exactOptional(),
    isAvailable: z
      .boolean()
      .meta({
        description:
          'Whether a context is available. For example, when a project is deleted the context becomes unavailable.',
        readOnly: true,
      })
      .exactOptional(),
    issueTypeId: z
      .string()
      .meta({
        description:
          'The issue type ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all issue types. Each UI modification context can have a maximum of one wildcard.',
      })
      .exactOptional(),
    portalId: z
      .string()
      .meta({
        description:
          'The portal ID of the context. Only required for Jira Service Management request create portal view (`JSMRequestCreate`).',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'The project ID of the context. Null is treated as a wildcard, meaning the UI modification will be applied to all projects. Each UI modification context can have a maximum of one wildcard.',
      })
      .exactOptional(),
    requestTypeId: z
      .string()
      .meta({
        description:
          'The request type ID of the context. Required for Jira Service Management request create portal view (`JSMRequestCreate`). Optional for Agent view types (`GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`): when set on an agent view context, the UI modification applies only to issues with that request type. Omitting `requestTypeId` does not create a wildcard — it means the context is not scoped to any specific request type.',
      })
      .exactOptional(),
    viewType: z
      .enum([
        'GIC',
        'IssueView',
        'IssueTransition',
        'JSMRequestCreate',
        'GICAgentView',
        'IssueViewAgentView',
        'IssueTransitionAgentView',
      ])
      .meta({
        description:
          'The view type of the context.  \nSupported values:\n\n *  `GIC` \\- Jira global issue create\n *  `IssueView` \\- Jira issue view\n *  `IssueTransition` \\- Jira issue transition\n *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  `GICAgentView` \\- Agent view variant of Jira global issue create\n *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\nFor Jira and Agent view types (`GIC`, `IssueView`, `IssueTransition`, `GICAgentView`, `IssueViewAgentView`, `IssueTransitionAgentView`), null is treated as a wildcard, meaning the UI modification will be applied to all view types. Each Jira or Agent context can have a maximum of one wildcard.  \n  \nAgent view contexts use `projectId` and `issueTypeId` like Jira contexts, and may optionally also set `requestTypeId`. Agent view contexts must not set `portalId`.  \n  \nWildcards are not applicable for JSM contexts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The details of a UI modification's context, which define where to activate the UI modification.",
    writeOnly: true,
  })
  .meta({ ref: 'UiModificationContextDetails' })

export type UiModificationContextDetails = z.infer<typeof UiModificationContextDetailsSchema>

export const CreateUiModificationDetailsSchema = z
  .strictObject({
    contexts: z
      .array(UiModificationContextDetailsSchema)
      .meta({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        writeOnly: true,
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The details of a UI modification.' })
  .meta({ ref: 'CreateUiModificationDetails' })

export type CreateUiModificationDetails = z.infer<typeof CreateUiModificationDetailsSchema>

export const CreateUpdateRoleRequestBeanSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateUpdateRoleRequestBean' })

export type CreateUpdateRoleRequestBean = z.infer<typeof CreateUpdateRoleRequestBeanSchema>

export const WarningCollectionSchema = z
  .strictObject({ warnings: z.array(z.string()).exactOptional() })
  .meta({ ref: 'WarningCollection' })

export type WarningCollection = z.infer<typeof WarningCollectionSchema>

export const NestedResponseSchema = z
  .strictObject({
    errorCollection: ErrorCollectionSchema.exactOptional(),
    status: z.int32().exactOptional(),
    warningCollection: WarningCollectionSchema.exactOptional(),
  })
  .meta({ ref: 'NestedResponse' })

export type NestedResponse = z.infer<typeof NestedResponseSchema>

export const CreatedIssueSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the created issue or subtask.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the created issue or subtask.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the created issue or subtask.', readOnly: true })
      .exactOptional(),
    transition: NestedResponseSchema.meta({
      description: 'The response code and messages related to any requested transition.',
      readOnly: true,
    }).exactOptional(),
    watchers: NestedResponseSchema.meta({
      description: 'The response code and messages related to any requested watchers.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details about a created issue or subtask.' })
  .meta({ ref: 'CreatedIssue' })

export type CreatedIssue = z.infer<typeof CreatedIssueSchema>

export const CreatedIssuesSchema = z
  .strictObject({
    errors: z
      .array(BulkOperationErrorResultSchema)
      .meta({ description: 'Error details for failed issue creation requests.', readOnly: true })
      .exactOptional(),
    issues: z
      .array(CreatedIssueSchema)
      .meta({ description: 'Details of the issues created.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'Details about the issues created and the errors for requests that failed.',
  })
  .meta({ ref: 'CreatedIssues' })

export type CreatedIssues = z.infer<typeof CreatedIssuesSchema>

export const UserContextVariableSchema = z
  .object({
    accountId: z.string().meta({ description: 'The account ID of the user.' }),
    type: z.string().meta({ description: 'Type of custom context variable.' }),
  })
  .meta({
    description:
      'A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.',
  })
  .meta({ ref: 'UserContextVariable' })

export type UserContextVariable = z.infer<typeof UserContextVariableSchema>

export const IssueContextVariableSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The issue ID.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The issue key.' }).exactOptional(),
    type: z.string().meta({ description: 'Type of custom context variable.' }),
  })
  .meta({
    description:
      'An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.',
  })
  .meta({ ref: 'IssueContextVariable' })

export type IssueContextVariable = z.infer<typeof IssueContextVariableSchema>

export const JsonContextVariableSchema = z
  .object({
    type: z.string().meta({ description: 'Type of custom context variable.' }),
    value: z
      .object({})
      .meta({ description: 'A JSON object containing custom content.' })
      .exactOptional(),
  })
  .meta({ description: 'A JSON object with custom content.' })
  .meta({ ref: 'JsonContextVariable' })

export type JsonContextVariable = z.infer<typeof JsonContextVariableSchema>

export const CustomContextVariableSchema = z
  .xor([
    z.intersection(UserContextVariableSchema, z.object({ type: z.literal('user') })),
    z.intersection(IssueContextVariableSchema, z.object({ type: z.literal('issue') })),
    z.intersection(JsonContextVariableSchema, z.object({ type: z.literal('json') })),
  ])
  .meta({ ref: 'CustomContextVariable' })

export type CustomContextVariable = z.infer<typeof CustomContextVariableSchema>

export const CustomFieldConfigurationsSchema = z
  .strictObject({
    configurations: z
      .array(ContextualConfigurationSchema)
      .min(1)
      .max(1000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of custom field configuration details.' }),
  })
  .meta({ description: 'Details of configurations for a custom field.', writeOnly: true })
  .meta({ ref: 'CustomFieldConfigurations' })

export type CustomFieldConfigurations = z.infer<typeof CustomFieldConfigurationsSchema>

export const CustomFieldContextSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the context.' }),
    id: z.string().meta({ description: 'The ID of the context.' }),
    isAnyIssueType: z
      .boolean()
      .meta({ description: 'Whether the context apply to all issue types.' }),
    isGlobalContext: z.boolean().meta({ description: 'Whether the context is global.' }),
    name: z.string().meta({ description: 'The name of the context.' }),
  })
  .meta({ description: 'The details of a custom field context.' })
  .meta({ ref: 'CustomFieldContext' })

export type CustomFieldContext = z.infer<typeof CustomFieldContextSchema>

export const CustomFieldContextDefaultValueUpdateSchema = z
  .strictObject({ defaultValues: z.array(CustomFieldContextDefaultValueSchema).exactOptional() })
  .meta({ description: 'Default values to update.' })
  .meta({ ref: 'CustomFieldContextDefaultValueUpdate' })

export type CustomFieldContextDefaultValueUpdate = z.infer<
  typeof CustomFieldContextDefaultValueUpdateSchema
>

export const CustomFieldContextDefaultValuesUpdateSchema = z
  .strictObject({
    contexts: z
      .array(ContextDefaultValueUpdateSchema)
      .meta({ description: 'The contexts to update.' }),
  })
  .meta({ description: 'Default value updates grouped by context and issue type.' })
  .meta({ ref: 'CustomFieldContextDefaultValuesUpdate' })

export type CustomFieldContextDefaultValuesUpdate = z.infer<
  typeof CustomFieldContextDefaultValuesUpdateSchema
>

export const CustomFieldContextOptionSchema = z
  .strictObject({
    disabled: z.boolean().meta({ description: 'Whether the option is disabled.' }),
    id: z.string().meta({ description: 'The ID of the custom field option.' }),
    optionId: z
      .string()
      .meta({
        description:
          'For cascading options, the ID of the custom field option containing the cascading option.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the custom field option.' }),
  })
  .meta({ description: 'Details of the custom field options for a context.' })
  .meta({ ref: 'CustomFieldContextOption' })

export type CustomFieldContextOption = z.infer<typeof CustomFieldContextOptionSchema>

export const CustomFieldContextProjectMappingSchema = z
  .strictObject({
    contextId: z.string().meta({ description: 'The ID of the context.', readOnly: true }),
    isGlobalContext: z
      .boolean()
      .meta({ description: 'Whether context is global.', readOnly: true })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The ID of the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a context to project association.' })
  .meta({ ref: 'CustomFieldContextProjectMapping' })

export type CustomFieldContextProjectMapping = z.infer<
  typeof CustomFieldContextProjectMappingSchema
>

export const CustomFieldContextUpdateDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'The description of the custom field context. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a custom field context.' })
  .meta({ ref: 'CustomFieldContextUpdateDetails' })

export type CustomFieldContextUpdateDetails = z.infer<typeof CustomFieldContextUpdateDetailsSchema>

export const CustomFieldCreatedContextOptionsListSchema = z
  .strictObject({
    options: z
      .array(CustomFieldContextOptionSchema)
      .meta({ description: 'The created custom field options.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of custom field options for a context.' })
  .meta({ ref: 'CustomFieldCreatedContextOptionsList' })

export type CustomFieldCreatedContextOptionsList = z.infer<
  typeof CustomFieldCreatedContextOptionsListSchema
>

export const CustomFieldDefinitionJsonBeanSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the custom field, which is displayed in Jira.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the custom field, which is displayed in Jira. This is not the unique identifier.',
      }),
    searcherKey: z
      .enum([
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
      ])
      .meta({
        description:
          "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.',
      }),
  })
  .meta({ ref: 'CustomFieldDefinitionJsonBean' })

export type CustomFieldDefinitionJsonBean = z.infer<typeof CustomFieldDefinitionJsonBeanSchema>

export const CustomFieldOptionSchema = z
  .strictObject({
    self: z
      .url()
      .meta({ description: 'The URL of these custom field option details.', readOnly: true })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the custom field option.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a custom option for a field.' })
  .meta({ ref: 'CustomFieldOption' })

export type CustomFieldOption = z.infer<typeof CustomFieldOptionSchema>

export const CustomFieldPayloadSchema = z
  .strictObject({
    cfType: z
      .string()
      .meta({
        description: 'The type of the custom field',
        examples: [
          'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `type` for values',
        ],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the custom field',
        examples: ['This is a custom field'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the custom field', examples: ['My Custom Field'] })
      .exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description:
          'The strategy to use when there is a conflict with an existing custom field. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    scope: z
      .enum(['GLOBAL', 'TEMPLATE', 'PROJECT'])
      .meta({
        description:
          "Allows an overwrite to declare the new Custom Field to be created as a GLOBAL-scoped field. Leave this as empty or null to use the project's default scope.",
      })
      .exactOptional(),
    searcherKey: z
      .string()
      .meta({
        description: 'The searcher key of the custom field',
        examples: [
          'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/#api-rest-api-3-field-post `searcherKey` for values',
        ],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
  })
  .meta({ ref: 'CustomFieldPayload' })

export type CustomFieldPayload = z.infer<typeof CustomFieldPayloadSchema>

export const CustomFieldReplacementSchema = z
  .strictObject({
    customFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the custom field in which to replace the version number.' })
      .exactOptional(),
    moveTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version number to use as a replacement for the deleted version.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the replacement for a deleted version.' })
  .meta({ ref: 'CustomFieldReplacement' })

export type CustomFieldReplacement = z.infer<typeof CustomFieldReplacementSchema>

export const CustomFieldUpdatedContextOptionsListSchema = z
  .strictObject({
    options: z
      .array(CustomFieldOptionUpdateSchema)
      .meta({ description: 'The updated custom field options.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of custom field options for a context.' })
  .meta({ ref: 'CustomFieldUpdatedContextOptionsList' })

export type CustomFieldUpdatedContextOptionsList = z.infer<
  typeof CustomFieldUpdatedContextOptionsListSchema
>

export const CustomFieldValueUpdateSchema = z
  .strictObject({
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({ description: 'The list of issue IDs.', writeOnly: true }),
    value: z
      .any()
      .meta({
        description:
          'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
      }),
  })
  .meta({
    description: 'A list of issue IDs and the value to update a custom field to.',
    writeOnly: true,
  })
  .meta({ ref: 'CustomFieldValueUpdate' })

export type CustomFieldValueUpdate = z.infer<typeof CustomFieldValueUpdateSchema>

export const CustomFieldValueUpdateDetailsSchema = z
  .strictObject({
    updates: z
      .array(CustomFieldValueUpdateSchema)
      .meta({ description: 'The list of custom field update details.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of updates for a custom field.', writeOnly: true })
  .meta({ ref: 'CustomFieldValueUpdateDetails' })

export type CustomFieldValueUpdateDetails = z.infer<typeof CustomFieldValueUpdateDetailsSchema>

export const CustomTemplateOptionsSchema = z
  .strictObject({
    enableScreenDelegatedAdminSupport: z
      .boolean()
      .meta({
        description:
          'Enable screen delegated admin support for the template. This means screen and associated schemes will be copied rather than referenced.',
      })
      .exactOptional(),
    enableWorkflowDelegatedAdminSupport: z
      .boolean()
      .meta({
        description:
          'Enable workflow delegated admin support for the template. This means workflows and workflow schemes will be copied rather than referenced.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CustomTemplateOptions' })

export type CustomTemplateOptions = z.infer<typeof CustomTemplateOptionsSchema>

export const FieldLayoutSchemePayloadSchema = z
  .strictObject({
    defaultFieldLayout: ProjectCreateResourceIdentifierSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the field layout scheme',
        examples: ['This is a field layout scheme'],
      })
      .exactOptional(),
    explicitMappings: z
      .record(z.string(), ProjectCreateResourceIdentifierSchema)
      .meta({
        description:
          'There is a default configuration "fieldlayout" that is applied to all issue types using this scheme that don\'t have an explicit mapping users can create (or re-use existing) configurations for other issue types and map them to this scheme',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the field layout scheme',
        examples: ['My Field Layout Scheme'],
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Deprecated use [fieldAssociationScheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) instead Defines the payload for the field layout schemes. See [ Field configuration scheme](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/#api-rest-api-3-fieldconfigurationscheme-post).\n\n[ How to configure a field configuration scheme](https://support.atlassian.com/jira-cloud-administration/docs/configure-a-field-configuration-scheme/).',
    deprecated: true,
  })
  .meta({ ref: 'FieldLayoutSchemePayload' })

export type FieldLayoutSchemePayload = z.infer<typeof FieldLayoutSchemePayloadSchema>

export const FieldLayoutConfigurationSchema = z
  .strictObject({
    field: z.boolean().meta({ description: 'Whether to show the field' }).exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    required: z.boolean().meta({ description: 'Whether the field is required' }).exactOptional(),
  })
  .meta({
    description:
      'Defines the payload for the field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
  })
  .meta({ ref: 'FieldLayoutConfiguration' })

export type FieldLayoutConfiguration = z.infer<typeof FieldLayoutConfigurationSchema>

export const FieldLayoutPayloadSchema = z
  .strictObject({
    configuration: z
      .array(FieldLayoutConfigurationSchema)
      .meta({
        description:
          'The field layout configuration. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-rest-api-3-fieldconfiguration-post',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the field layout',
        examples: ['This is a field layout'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the field layout', examples: ['My Field Layout'] })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the field layouts. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-field-configurations/\\#api-group-issue-field-configurations" + fieldlayout is what users would see as "Field Configuration" in Jira\'s UI - https://support.atlassian.com/jira-cloud-administration/docs/manage-issue-field-configurations/',
    deprecated: true,
  })
  .meta({ ref: 'FieldLayoutPayload' })

export type FieldLayoutPayload = z.infer<typeof FieldLayoutPayloadSchema>

export const FieldAssociationItemPayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the field association item',
        examples: ['The description of the field association item'],
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    qualifierId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    qualifierType: ProjectCreateResourceIdentifierSchema.exactOptional(),
    rendererType: z
      .string()
      .meta({ description: 'The renderer type of the field', examples: ['jira-text-renderer'] })
      .exactOptional(),
    required: z.boolean().meta({ description: 'Whether the field is required' }).exactOptional(),
  })
  .meta({ description: 'Defines the payload for the field association scheme.' })
  .meta({ ref: 'FieldAssociationItemPayload' })

export type FieldAssociationItemPayload = z.infer<typeof FieldAssociationItemPayloadSchema>

export const FieldSchemePayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the field scheme',
        examples: ['This is a field scheme'],
      })
      .exactOptional(),
    items: z
      .array(FieldAssociationItemPayloadSchema)
      .meta({ description: 'The field association items for this field scheme.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the field scheme', examples: ['My Field Scheme'] })
      .exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description:
          'The strategy to use when there is a conflict with an existing field scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload to configure the field scheme for a project. See [Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes).',
  })
  .meta({ ref: 'FieldSchemePayload' })

export type FieldSchemePayload = z.infer<typeof FieldSchemePayloadSchema>

export const IssueLayoutItemPayloadSchema = z
  .strictObject({
    itemKey: ProjectCreateResourceIdentifierSchema.exactOptional(),
    properties: z
      .record(
        z.string(),
        z
          .any()
          .meta({
            description:
              'Additional properties for this item. This field is only used when the type is FIELD.',
          }),
      )
      .meta({
        description:
          'Additional properties for this item. This field is only used when the type is FIELD.',
      })
      .exactOptional(),
    sectionType: z
      .enum(['content', 'primaryContext', 'secondaryContext'])
      .meta({ description: 'The item section type' })
      .exactOptional(),
    type: z
      .literal('FIELD')
      .meta({ description: 'The item type. Currently only support FIELD' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the payload to configure the issue layout item for a project.' })
  .meta({ ref: 'IssueLayoutItemPayload' })

export type IssueLayoutItemPayload = z.infer<typeof IssueLayoutItemPayloadSchema>

export const IssueLayoutPayloadSchema = z
  .strictObject({
    containerId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    issueLayoutType: z
      .enum(['ISSUE_VIEW', 'ISSUE_CREATE', 'REQUEST_FORM'])
      .meta({ description: 'The issue layout type' })
      .exactOptional(),
    items: z
      .array(IssueLayoutItemPayloadSchema)
      .meta({ description: 'The configuration of items in the issue layout' })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Defines the payload to configure the issue layouts for a project.' })
  .meta({ ref: 'IssueLayoutPayload' })

export type IssueLayoutPayload = z.infer<typeof IssueLayoutPayloadSchema>

export const IssueTypeScreenSchemePayloadSchema = z
  .strictObject({
    defaultScreenScheme: ProjectCreateResourceIdentifierSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the issue type screen scheme',
        examples: ['This is an issue type screen scheme'],
      })
      .exactOptional(),
    explicitMappings: z
      .record(z.string(), ProjectCreateResourceIdentifierSchema)
      .meta({
        description:
          'The IDs of the screen schemes for the issue type IDs and default. A default entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the issue type screen scheme',
        examples: ['My Issue Type Screen Scheme'],
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the issue type screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-screen-schemes/\\#api-rest-api-3-issuetypescreenscheme-post',
  })
  .meta({ ref: 'IssueTypeScreenSchemePayload' })

export type IssueTypeScreenSchemePayload = z.infer<typeof IssueTypeScreenSchemePayloadSchema>

export const ScreenSchemePayloadSchema = z
  .strictObject({
    defaultScreen: ProjectCreateResourceIdentifierSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the screen scheme',
        examples: ['This is a screen scheme'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the screen scheme', examples: ['My Screen Scheme'] })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    screens: z
      .record(z.string(), ProjectCreateResourceIdentifierSchema)
      .meta({
        description:
          "Similar to the field layout scheme those mappings allow users to set different screens for different operations: default - always there, applied to all operations that don't have an explicit mapping `create`, `view`, `edit` - specific operations that are available and users can assign a different screen for each one of them https://support.atlassian.com/jira-cloud-administration/docs/manage-screen-schemes/\\#Associating-a-screen-with-an-issue-operation",
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the screen schemes. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
  })
  .meta({ ref: 'ScreenSchemePayload' })

export type ScreenSchemePayload = z.infer<typeof ScreenSchemePayloadSchema>

export const TabPayloadSchema = z
  .strictObject({
    fields: z
      .array(ProjectCreateResourceIdentifierSchema)
      .meta({
        description:
          'The list of resource identifier of the field associated to the tab. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the tab' }).exactOptional(),
  })
  .meta({
    description:
      'Defines the payload for the tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
  })
  .meta({ ref: 'TabPayload' })

export type TabPayload = z.infer<typeof TabPayloadSchema>

export const ScreenPayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the screen', examples: ['This is a screen'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the screen', examples: ['My Screen'] })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    tabs: z
      .array(TabPayloadSchema)
      .meta({
        description:
          'The tabs of the screen. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-tab-fields/\\#api-rest-api-3-screens-screenid-tabs-tabid-fields-post',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the field screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
  })
  .meta({ ref: 'ScreenPayload' })

export type ScreenPayload = z.infer<typeof ScreenPayloadSchema>

export const FieldCapabilityPayloadSchema = z
  .strictObject({
    customFieldDefinitions: z
      .array(CustomFieldPayloadSchema)
      .nullable()
      .meta({
        description:
          'The custom field definitions. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-fields/\\#api-rest-api-3-field-post',
      })
      .exactOptional(),
    fieldLayoutScheme: FieldLayoutSchemePayloadSchema.exactOptional(),
    fieldLayouts: z
      .array(FieldLayoutPayloadSchema)
      .nullable()
      .meta({ description: 'The field layouts configuration.', deprecated: true })
      .exactOptional(),
    fieldScheme: FieldSchemePayloadSchema.exactOptional(),
    issueLayouts: z
      .array(IssueLayoutPayloadSchema)
      .nullable()
      .meta({ description: 'The issue layouts configuration' })
      .exactOptional(),
    issueTypeScreenScheme: IssueTypeScreenSchemePayloadSchema.exactOptional(),
    screenScheme: z
      .array(ScreenSchemePayloadSchema)
      .nullable()
      .meta({
        description:
          'The screen schemes See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screen-schemes/\\#api-rest-api-3-screenscheme-post',
      })
      .exactOptional(),
    screens: z
      .array(ScreenPayloadSchema)
      .nullable()
      .meta({
        description:
          'The screens. See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-screens/\\#api-rest-api-3-screens-post',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Defines the payload for the fields, screens, screen schemes, issue type screen schemes, field layouts, and field layout schemes',
  })
  .meta({ ref: 'FieldCapabilityPayload' })

export type FieldCapabilityPayload = z.infer<typeof FieldCapabilityPayloadSchema>

export const IssueTypeHierarchyPayloadSchema = z
  .strictObject({
    hierarchyLevel: z
      .int32()
      .meta({
        description:
          'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue type' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description:
          'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'The payload for creating an issue type hierarchy' })
  .meta({ ref: 'IssueTypeHierarchyPayload' })

export type IssueTypeHierarchyPayload = z.infer<typeof IssueTypeHierarchyPayloadSchema>

export const IssueTypeSchemePayloadSchema = z
  .strictObject({
    defaultIssueTypeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the issue type scheme' })
      .exactOptional(),
    issueTypeIds: z
      .array(ProjectCreateResourceIdentifierSchema)
      .meta({
        description: 'The issue type IDs for the issue type scheme',
        examples: ['pcri:issueType:id:10001'],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue type scheme' }).exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .meta({ description: 'The payload for creating issue type schemes' })
  .meta({ ref: 'IssueTypeSchemePayload' })

export type IssueTypeSchemePayload = z.infer<typeof IssueTypeSchemePayloadSchema>

export const IssueTypePayloadSchema = z
  .strictObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'The avatar ID of the issue type. Go to https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/\\#api-rest-api-3-avatar-type-system-get to choose an avatarId existing in Jira',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the issue type' })
      .exactOptional(),
    hierarchyLevel: z
      .int32()
      .meta({
        description:
          'The hierarchy level of the issue type. 0, 1, 2, 3 .. n; Negative values for subtasks',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue type' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description:
          'The conflict strategy to use when the issue type already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'The payload for creating an issue type' })
  .meta({ ref: 'IssueTypePayload' })

export type IssueTypePayload = z.infer<typeof IssueTypePayloadSchema>

export const IssueTypeProjectCreatePayloadSchema = z
  .strictObject({
    issueTypeHierarchy: z
      .array(IssueTypeHierarchyPayloadSchema)
      .nullable()
      .meta({
        description:
          "Defines the issue type hierarhy to be created and used during this project creation. This will only add new levels if there isn't an existing level",
      })
      .exactOptional(),
    issueTypeScheme: IssueTypeSchemePayloadSchema.exactOptional(),
    issueTypes: z
      .array(IssueTypePayloadSchema)
      .nullable()
      .meta({
        description:
          'Only needed if you want to create issue types, you can otherwise use the ids of issue types in the scheme configuration',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The payload for creating issue types in a project' })
  .meta({ ref: 'IssueTypeProjectCreatePayload' })

export type IssueTypeProjectCreatePayload = z.infer<typeof IssueTypeProjectCreatePayloadSchema>

export const NotificationSchemeEventIDPayloadSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The event ID to use for reference in the payload', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'The event ID to use for reference in the payload' })
  .meta({ ref: 'NotificationSchemeEventIDPayload' })

export type NotificationSchemeEventIDPayload = z.infer<
  typeof NotificationSchemeEventIDPayloadSchema
>

export const NotificationSchemeNotificationDetailsPayloadSchema = z
  .strictObject({
    notificationType: z.string().meta({ description: 'The type of notification.' }).exactOptional(),
    parameter: z
      .string()
      .meta({
        description:
          'The parameter of the notification, should be eiither null if not required, or PCRI.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for notification recipents' })
  .meta({ ref: 'NotificationSchemeNotificationDetailsPayload' })

export type NotificationSchemeNotificationDetailsPayload = z.infer<
  typeof NotificationSchemeNotificationDetailsPayloadSchema
>

export const NotificationSchemeEventPayloadSchema = z
  .strictObject({
    event: NotificationSchemeEventIDPayloadSchema.exactOptional(),
    notifications: z
      .array(NotificationSchemeNotificationDetailsPayloadSchema)
      .meta({ description: 'The configuration for notification recipents' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload for creating a notification scheme event. Defines which notifications should be sent for a specific event',
  })
  .meta({ ref: 'NotificationSchemeEventPayload' })

export type NotificationSchemeEventPayload = z.infer<typeof NotificationSchemeEventPayloadSchema>

export const NotificationSchemePayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the notification scheme' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the notification scheme' }).exactOptional(),
    notificationSchemeEvents: z
      .array(NotificationSchemeEventPayloadSchema)
      .meta({ description: 'The events and notifications for the notification scheme' })
      .exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({ description: 'The strategy to use when there is a conflict with an existing entity' })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "The payload for creating a notification scheme. The user has to supply the ID for the default notification scheme. For CMP this is provided in the project payload and should be left empty, for TMP it's provided using this payload",
    examples: [
      'CMP:  "project": {\n                 "pcri": "pcri:project:ref:new-project1",\n                 "notificationSchemeId": "pcri:notificationScheme:id:10000",\n                 ...\n              }\nTMP: "notification": {\n       "pcri": "pcri:notificationScheme:ref:notification1",\n       "name": "Simplified Notification Scheme",\n       "notificationSchemeEvents": [\n         {\n           "event": {\n             "id": "1"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },\n         {\n           "event": {\n             "id": "2"\n           },\n           "notifications": [\n             {\n               "notificationType": "CurrentAssignee"\n             },\n             {\n               "notificationType": "Reporter"\n             },\n             {\n               "notificationType": "AllWatchers"\n             }\n           ]\n         },...\n       ]\n     }\n',
    ],
  })
  .meta({ ref: 'NotificationSchemePayload' })

export type NotificationSchemePayload = z.infer<typeof NotificationSchemePayloadSchema>

export const PermissionGrantDTOSchema = z
  .strictObject({
    applicationAccess: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    groupCustomFields: z
      .array(ProjectCreateResourceIdentifierSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    groups: z
      .array(ProjectCreateResourceIdentifierSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    permissionKeys: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    projectRoles: z
      .array(ProjectCreateResourceIdentifierSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    specialGrants: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    userCustomFields: z
      .array(ProjectCreateResourceIdentifierSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    users: z
      .array(ProjectCreateResourceIdentifierSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'List of permission grants' })
  .meta({ ref: 'PermissionGrantDTO' })

export type PermissionGrantDTO = z.infer<typeof PermissionGrantDTOSchema>

export const PermissionPayloadDTOSchema = z
  .strictObject({
    addAddonRole: z
      .boolean()
      .meta({
        description:
          'Configuration to generate addon role. Default is false if null. Only applies to GLOBAL-scoped permission scheme',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the permission scheme' })
      .exactOptional(),
    grants: z
      .array(PermissionGrantDTOSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of permission grants' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the permission scheme' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .default('FAIL')
      .meta({
        description:
          'The strategy to use when there is a conflict with an existing permission scheme. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - If the entity exist, try and create a new one with a different name',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'The payload to create a permission scheme' })
  .meta({ ref: 'PermissionPayloadDTO' })

export type PermissionPayloadDTO = z.infer<typeof PermissionPayloadDTOSchema>

export const ProjectPayloadSchema = z
  .strictObject({
    fieldLayoutSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    issueSecuritySchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    issueTypeSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    issueTypeScreenSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    notificationSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    permissionSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
    projectTypeKey: z
      .enum(['software', 'business', 'service_desk', 'product_discovery'])
      .meta({
        description:
          "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
        examples: ['software'],
      })
      .exactOptional(),
    workflowSchemeId: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .meta({ description: 'The payload for creating a project' })
  .meta({ ref: 'ProjectPayload' })

export type ProjectPayload = z.infer<typeof ProjectPayloadSchema>

export const RolePayloadSchema = z
  .strictObject({
    defaultActors: z
      .array(ProjectCreateResourceIdentifierSchema)
      .meta({
        description:
          'The default actors for the role. By adding default actors, the role will be added to any future projects created',
        examples: ['[pcri:user:id:1234]'],
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the role' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the role' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .default('USE')
      .meta({
        description:
          'The strategy to use when there is a conflict with an existing project role. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    type: z
      .enum(['HIDDEN', 'VIEWABLE', 'AI_AGENT', 'EDITABLE', 'GUEST'])
      .meta({
        description: 'The type of the role. Only used by project-scoped project',
        examples: ['EDITABLE'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload used to create a project role. It is optional for CMP projects, as a default role actor will be provided. TMP will add new role actors to the table.',
  })
  .meta({ ref: 'RolePayload' })

export type RolePayload = z.infer<typeof RolePayloadSchema>

export const RolesCapabilityPayloadSchema = z
  .strictObject({
    roleToProjectActors: z
      .record(
        z.string(),
        z
          .array(ProjectCreateResourceIdentifierSchema)
          .meta({
            description:
              'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
          }),
      )
      .meta({
        description:
          'A map of role PCRI (can be ID or REF) to a list of user or group PCRI IDs to associate with the role and project.',
      })
      .exactOptional(),
    roles: z
      .array(RolePayloadSchema)
      .meta({ description: 'The list of roles to create.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ ref: 'RolesCapabilityPayload' })

export type RolesCapabilityPayload = z.infer<typeof RolesCapabilityPayloadSchema>

export const ScopePayloadSchema = z
  .strictObject({
    type: z
      .enum(['GLOBAL', 'PROJECT'])
      .meta({
        description:
          'The type of the scope. Use `GLOBAL` or empty for company-managed project, and `PROJECT` for team-managed project',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The payload for creating a scope. Defines if a project is team-managed project or company-managed project',
  })
  .meta({ ref: 'ScopePayload' })

export type ScopePayload = z.infer<typeof ScopePayloadSchema>

export const SecurityLevelMemberPayloadSchema = z
  .strictObject({
    parameter: z
      .string()
      .meta({
        description:
          'Defines the value associated with the type. For reporter this would be \\{"null"\\}; for users this would be the names of specific users); for group this would be group names like \\{"administrators", "jira-administrators", "jira-users"\\}',
      })
      .exactOptional(),
    type: z
      .enum(['group', 'reporter', 'users'])
      .meta({ description: 'The type of the security level member' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload for creating a security level member. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  })
  .meta({ ref: 'SecurityLevelMemberPayload' })

export type SecurityLevelMemberPayload = z.infer<typeof SecurityLevelMemberPayloadSchema>

export const SecurityLevelPayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the security level',
        examples: ['Newly created issue security level'],
      })
      .exactOptional(),
    isDefault: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Whether the security level is default for the security scheme' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the security level', examples: ['New Security Level'] })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    securityLevelMembers: z
      .array(SecurityLevelMemberPayloadSchema)
      .meta({ description: 'The members of the security level' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload for creating a security level. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  })
  .meta({ ref: 'SecurityLevelPayload' })

export type SecurityLevelPayload = z.infer<typeof SecurityLevelPayloadSchema>

export const SecuritySchemePayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the security scheme',
        examples: ['Newly created issue security scheme'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the security scheme', examples: ['New Security Scheme'] })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    securityLevels: z
      .array(SecurityLevelPayloadSchema)
      .meta({ description: 'The security levels for the security scheme' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The payload for creating a security scheme. See https://support.atlassian.com/jira-cloud-administration/docs/configure-issue-security-schemes/',
  })
  .meta({ ref: 'SecuritySchemePayload' })

export type SecuritySchemePayload = z.infer<typeof SecuritySchemePayloadSchema>

export const StatusPayloadSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the status' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description:
          'The conflict strategy for the status already exists. FAIL - Fail execution, this always needs to be unique; USE - Use the existing entity and ignore new entity parameters; NEW - Create a new entity',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    scope: z
      .literal('GLOBAL')
      .meta({
        description:
          'The scope of the status. Set to GLOBAL to make the status shared across projects. Leave null for the default (project-scoped) behaviour.',
      })
      .exactOptional(),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The status category of the status. The value is case-sensitive.' })
      .exactOptional(),
  })
  .meta({ description: 'The payload for creating a status' })
  .meta({ ref: 'StatusPayload' })

export type StatusPayload = z.infer<typeof StatusPayloadSchema>

export const WorkflowSchemePayloadSchema = z
  .strictObject({
    defaultWorkflow: ProjectCreateResourceIdentifierSchema.exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the workflow scheme' })
      .exactOptional(),
    explicitMappings: z
      .record(z.string(), ProjectCreateResourceIdentifierSchema)
      .meta({ description: 'Association between issuetypes and workflows' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow scheme' }).exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .meta({
        description: 'The strategy to use if there is a conflict with another workflow scheme',
      })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .meta({
    description:
      'The payload for creating a workflow scheme. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow-scheme',
  })
  .meta({ ref: 'WorkflowSchemePayload' })

export type WorkflowSchemePayload = z.infer<typeof WorkflowSchemePayloadSchema>

export const WorkflowStatusLayoutPayloadSchema = z
  .strictObject({
    x: z
      .number()
      .meta({ description: 'The x coordinate of the status.', examples: [1] })
      .exactOptional(),
    y: z
      .number()
      .meta({ description: 'The y coordinate of the status.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'The layout of the workflow status.' })
  .meta({ ref: 'WorkflowStatusLayoutPayload' })

export type WorkflowStatusLayoutPayload = z.infer<typeof WorkflowStatusLayoutPayloadSchema>

export const WorkflowStatusPayloadSchema = z
  .strictObject({
    layout: WorkflowStatusLayoutPayloadSchema.exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    properties: z
      .record(
        z.string(),
        z.string().meta({ description: 'The properties of the workflow status.' }),
      )
      .meta({ description: 'The properties of the workflow status.' })
      .exactOptional(),
  })
  .meta({ description: 'The statuses to be used in the workflow' })
  .meta({ ref: 'WorkflowStatusPayload' })

export type WorkflowStatusPayload = z.infer<typeof WorkflowStatusPayloadSchema>

export const FromLayoutPayloadSchema = z
  .strictObject({
    fromPort: z
      .int32()
      .meta({ description: 'The port that the transition can be made from' })
      .exactOptional(),
    status: ProjectCreateResourceIdentifierSchema.exactOptional(),
    toPortOverride: z
      .int32()
      .meta({ description: 'The port that the transition goes to' })
      .exactOptional(),
  })
  .meta({ description: 'The payload for the layout details for the start end of a transition' })
  .meta({ ref: 'FromLayoutPayload' })

export type FromLayoutPayload = z.infer<typeof FromLayoutPayloadSchema>

export const ToLayoutPayloadSchema = z
  .strictObject({
    port: z
      .int32()
      .meta({
        description:
          'Defines where the transition line will be connected to a status. Port 0 to 7 are acceptable values.',
        examples: [1],
      })
      .exactOptional(),
    status: ProjectCreateResourceIdentifierSchema.exactOptional(),
  })
  .meta({
    description: 'The payload for the layout details for the destination end of a transition',
  })
  .meta({ ref: 'ToLayoutPayload' })

export type ToLayoutPayload = z.infer<typeof ToLayoutPayloadSchema>

export const TransitionPayloadSchema = z
  .strictObject({
    actions: z
      .array(RulePayloadSchema)
      .meta({ description: 'The actions that are performed when the transition is made' })
      .exactOptional(),
    conditions: ConditionGroupPayloadSchema.exactOptional(),
    customIssueEventId: z
      .string()
      .meta({
        description:
          "Mechanism in Jira for triggering certain actions, like notifications, automations, etc. Unless a custom notification scheme is configure, it's better not to provide any value here",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the transition' })
      .exactOptional(),
    from: z
      .array(FromLayoutPayloadSchema)
      .meta({ description: 'The statuses that the transition can be made from' })
      .exactOptional(),
    id: z.int32().meta({ description: 'The id of the transition' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the transition' }).exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ description: 'The properties of the transition' }))
      .meta({ description: 'The properties of the transition' })
      .exactOptional(),
    to: ToLayoutPayloadSchema.exactOptional(),
    transitionScreen: RulePayloadSchema.exactOptional(),
    triggers: z
      .array(RulePayloadSchema)
      .meta({ description: 'The triggers that are performed when the transition is made' })
      .exactOptional(),
    type: z
      .enum(['global', 'initial', 'directed'])
      .meta({ description: 'The type of the transition' })
      .exactOptional(),
    validators: z
      .array(RulePayloadSchema)
      .meta({ description: 'The validators that are performed when the transition is made' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload for creating a transition in a workflow. Can be DIRECTED, GLOBAL, SELF-LOOPED, GLOBAL LOOPED',
  })
  .meta({ ref: 'TransitionPayload' })

export type TransitionPayload = z.infer<typeof TransitionPayloadSchema>

export const WorkflowPayloadSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the workflow', examples: ['a software workflow'] })
      .exactOptional(),
    loopedTransitionContainerLayout: WorkflowStatusLayoutPayloadSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the workflow', examples: ['Software Simplified Workflow'] })
      .exactOptional(),
    onConflict: z
      .enum(['FAIL', 'USE', 'NEW'])
      .default('NEW')
      .meta({ description: 'The strategy to use if there is a conflict with another workflow' })
      .exactOptional(),
    pcri: ProjectCreateResourceIdentifierSchema.exactOptional(),
    startPointLayout: WorkflowStatusLayoutPayloadSchema.exactOptional(),
    statuses: z
      .array(WorkflowStatusPayloadSchema)
      .meta({ description: 'The statuses to be used in the workflow' })
      .exactOptional(),
    transitions: z
      .array(TransitionPayloadSchema)
      .meta({ description: 'The transitions for the workflow' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload for creating workflow, see https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflows/\\#api-rest-api-3-workflows-create-post',
  })
  .meta({ ref: 'WorkflowPayload' })

export type WorkflowPayload = z.infer<typeof WorkflowPayloadSchema>

export const WorkflowCapabilityPayloadSchema = z
  .strictObject({
    statuses: z
      .array(StatusPayloadSchema)
      .meta({ description: 'The statuses for the workflow' })
      .exactOptional(),
    workflowScheme: WorkflowSchemePayloadSchema.exactOptional(),
    workflows: z
      .array(WorkflowPayloadSchema)
      .meta({ description: 'The transitions for the workflow' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The payload for creating a workflows. See https://www.atlassian.com/software/jira/guides/workflows/overview\\#what-is-a-jira-workflow',
  })
  .meta({ ref: 'WorkflowCapabilityPayload' })

export type WorkflowCapabilityPayload = z.infer<typeof WorkflowCapabilityPayloadSchema>

export const CustomTemplateRequestDTOSchema = z
  .strictObject({
    boardFeatures: BoardFeaturesPayloadSchema.exactOptional(),
    boards: BoardsPayloadSchema.exactOptional(),
    field: FieldCapabilityPayloadSchema.exactOptional(),
    issueType: IssueTypeProjectCreatePayloadSchema.exactOptional(),
    notification: NotificationSchemePayloadSchema.exactOptional(),
    permissionScheme: PermissionPayloadDTOSchema.exactOptional(),
    project: ProjectPayloadSchema.exactOptional(),
    role: RolesCapabilityPayloadSchema.exactOptional(),
    scope: ScopePayloadSchema.exactOptional(),
    security: SecuritySchemePayloadSchema.exactOptional(),
    workflow: WorkflowCapabilityPayloadSchema.exactOptional(),
  })
  .meta({ description: 'The specific request object for creating a project with template.' })
  .meta({ ref: 'CustomTemplateRequestDTO' })

export type CustomTemplateRequestDTO = z.infer<typeof CustomTemplateRequestDTOSchema>

export const CustomTemplatesProjectDetailsSchema = z
  .strictObject({
    accessLevel: z
      .enum(['open', 'limited', 'private', 'free'])
      .meta({
        description: 'The access level of the project. Only used by team-managed project',
        examples: ['private'],
      })
      .exactOptional(),
    additionalProperties: z
      .record(z.string(), z.string().meta({ description: 'Additional properties of the project' }))
      .meta({ description: 'Additional properties of the project' })
      .exactOptional(),
    assigneeType: z
      .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
      .meta({
        description: 'The default assignee when creating issues in the project',
        examples: ['PROJECT_LEAD'],
      })
      .exactOptional(),
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of the project's avatar. Use the \\[Get project avatars\\](\\#api-rest-api-3-project-projectIdOrKey-avatar-get) operation to list the available avatars in a project.",
        examples: [10200],
      })
      .exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Brief description of the project',
        examples: ['This is a project for Foo Bar'],
      })
      .exactOptional(),
    enableComponents: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether components are enabled for the project. Only used by company-managed project',
        examples: [false],
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
        examples: ['PRJ'],
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'The default language for the project', examples: ['en'] })
      .exactOptional(),
    leadAccountId: z
      .string()
      .meta({
        description:
          'The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.',
        examples: ['1234567890'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the project', examples: ['Project Foo Bar'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A link to information about this project, such as project documentation',
        examples: ['https://www.example.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Project Details' })
  .meta({ ref: 'CustomTemplatesProjectDetails' })

export type CustomTemplatesProjectDetails = z.infer<typeof CustomTemplatesProjectDetailsSchema>

export const DashboardSchema = z
  .strictObject({
    automaticRefreshMs: z
      .int32()
      .meta({
        description: 'The automatic refresh interval for the dashboard in milliseconds.',
        readOnly: true,
      })
      .exactOptional(),
    description: z.string().exactOptional(),
    editPermissions: z
      .array(SharePermissionSchema)
      .meta({
        description: 'The details of any edit share permissions for the dashboard.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the dashboard.', readOnly: true })
      .exactOptional(),
    isFavourite: z
      .boolean()
      .meta({
        description: 'Whether the dashboard is selected as a favorite by the user.',
        readOnly: true,
      })
      .exactOptional(),
    isWritable: z
      .boolean()
      .meta({
        description: 'Whether the current user has permission to edit the dashboard.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the dashboard.', readOnly: true })
      .exactOptional(),
    owner: UserBeanSchema.meta({
      description: 'The owner of the dashboard.',
      readOnly: true,
    }).exactOptional(),
    popularity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The number of users who have this dashboard as a favorite.',
        readOnly: true,
      })
      .exactOptional(),
    rank: z
      .int32()
      .meta({ description: 'The rank of this dashboard.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of these dashboard details.', readOnly: true })
      .exactOptional(),
    sharePermissions: z
      .array(SharePermissionSchema)
      .meta({
        description: 'The details of any view share permissions for the dashboard.',
        readOnly: true,
      })
      .exactOptional(),
    systemDashboard: z
      .boolean()
      .meta({ description: 'Whether the current dashboard is system dashboard.', readOnly: true })
      .exactOptional(),
    view: z
      .string()
      .meta({ description: 'The URL of the dashboard.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a dashboard.' })
  .meta({ ref: 'Dashboard' })

export type Dashboard = z.infer<typeof DashboardSchema>

export const DashboardDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the dashboard.' })
      .exactOptional(),
    editPermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The edit permissions for the dashboard.' }),
    name: z.string().meta({ description: 'The name of the dashboard.' }),
    sharePermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The share permissions for the dashboard.' }),
  })
  .meta({ description: 'Details of a dashboard.' })
  .meta({ ref: 'DashboardDetails' })

export type DashboardDetails = z.infer<typeof DashboardDetailsSchema>

export const DashboardGadgetPositionSchema = z
  .strictObject({
    'The column position of the gadget.': z.int32(),
    'The row position of the gadget.': z.int32(),
  })
  .meta({ description: 'Details of a gadget position.', writeOnly: true })
  .meta({ ref: 'DashboardGadgetPosition' })

export type DashboardGadgetPosition = z.infer<typeof DashboardGadgetPositionSchema>

export const DashboardGadgetSchema = z
  .strictObject({
    color: z
      .enum(['blue', 'red', 'yellow', 'green', 'cyan', 'purple', 'gray', 'white'])
      .meta({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        readOnly: true,
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the gadget instance.', readOnly: true }),
    moduleKey: z
      .string()
      .meta({ description: 'The module key of the gadget type.', readOnly: true })
      .exactOptional(),
    position: DashboardGadgetPositionSchema.meta({
      description: 'The position of the gadget.',
      readOnly: true,
    }),
    title: z.string().meta({ description: 'The title of the gadget.', readOnly: true }),
    uri: z
      .string()
      .meta({ description: 'The URI of the gadget type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a gadget.' })
  .meta({ ref: 'DashboardGadget' })

export type DashboardGadget = z.infer<typeof DashboardGadgetSchema>

export const DashboardGadgetResponseSchema = z
  .strictObject({
    gadgets: z
      .array(DashboardGadgetSchema)
      .meta({ description: 'The list of gadgets.', readOnly: true }),
  })
  .meta({ description: 'The list of gadgets on the dashboard.' })
  .meta({ ref: 'DashboardGadgetResponse' })

export type DashboardGadgetResponse = z.infer<typeof DashboardGadgetResponseSchema>

export const DashboardGadgetSettingsSchema = z
  .strictObject({
    color: z
      .string()
      .meta({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      })
      .exactOptional(),
    ignoreUriAndModuleKeyValidation: z
      .boolean()
      .meta({
        description:
          "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
        writeOnly: true,
      })
      .exactOptional(),
    moduleKey: z
      .string()
      .meta({
        description: "The module key of the gadget type. Can't be provided with `uri`.",
        writeOnly: true,
      })
      .exactOptional(),
    position: DashboardGadgetPositionSchema.meta({
      description:
        'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the gadget.', writeOnly: true })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the settings for a dashboard gadget.' })
  .meta({ ref: 'DashboardGadgetSettings' })

export type DashboardGadgetSettings = z.infer<typeof DashboardGadgetSettingsSchema>

export const DashboardGadgetUpdateRequestSchema = z
  .strictObject({
    color: z
      .string()
      .meta({
        description:
          'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
        writeOnly: true,
      })
      .exactOptional(),
    position: DashboardGadgetPositionSchema.meta({
      description: 'The position of the gadget.',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the gadget.', writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of the gadget to update.' })
  .meta({ ref: 'DashboardGadgetUpdateRequest' })

export type DashboardGadgetUpdateRequest = z.infer<typeof DashboardGadgetUpdateRequestSchema>

export const DataClassificationTagBeanSchema = z
  .strictObject({
    color: z
      .string()
      .meta({ description: 'The color of the data classification object.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the data classification object.' })
      .exactOptional(),
    guideline: z
      .string()
      .meta({ description: 'The guideline of the data classification object.' })
      .exactOptional(),
    guidelineADF: z
      .string()
      .meta({
        description: 'The guideline in ADF (Atlassian Document Format) for rich text rendering.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the data classification object.' }),
    name: z
      .string()
      .meta({ description: 'The name of the data classification object.' })
      .exactOptional(),
    rank: z
      .int32()
      .meta({ description: 'The rank of the data classification object.' })
      .exactOptional(),
    status: z.string().meta({ description: 'The status of the data classification object.' }),
  })
  .meta({ description: 'The data classification.' })
  .meta({ ref: 'DataClassificationTagBean' })

export type DataClassificationTagBean = z.infer<typeof DataClassificationTagBeanSchema>

export const DataClassificationLevelsBeanSchema = z
  .strictObject({
    classifications: z
      .array(DataClassificationTagBeanSchema)
      .meta({ description: 'The data classifications.' })
      .exactOptional(),
  })
  .meta({ description: 'The data classification.' })
  .meta({ ref: 'DataClassificationLevelsBean' })

export type DataClassificationLevelsBean = z.infer<typeof DataClassificationLevelsBeanSchema>

export const DefaultLevelValueSchema = z
  .looseObject({
    defaultLevelId: z
      .string()
      .meta({
        description:
          'The ID of the issue security level to set as default for the specified scheme. Providing null will reset the default level.',
        writeOnly: true,
      }),
    issueSecuritySchemeId: z
      .string()
      .meta({
        description: 'The ID of the issue security scheme to set default level for.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of scheme and new default level.', writeOnly: true })
  .meta({ ref: 'DefaultLevelValue' })

export type DefaultLevelValue = z.infer<typeof DefaultLevelValueSchema>

export const DefaultShareScopeSchema = z
  .strictObject({
    scope: z
      .enum(['GLOBAL', 'AUTHENTICATED', 'PRIVATE'])
      .meta({
        description:
          'The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.',
      }),
  })
  .meta({
    description: 'Details of the scope of the default sharing for new filters and dashboards.',
  })
  .meta({ ref: 'DefaultShareScope' })

export type DefaultShareScope = z.infer<typeof DefaultShareScopeSchema>

export const DefaultWorkflowSchema = z
  .strictObject({
    updateDraftIfNeeded: z
      .boolean()
      .meta({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
      })
      .exactOptional(),
    workflow: z
      .string()
      .meta({ description: 'The name of the workflow to set as the default workflow.' }),
  })
  .meta({ description: 'Details about the default workflow.' })
  .meta({ ref: 'DefaultWorkflow' })

export type DefaultWorkflow = z.infer<typeof DefaultWorkflowSchema>

export const DefaultWorkflowEditorResponseSchema = z
  .strictObject({ value: z.enum(['NEW', 'LEGACY']).exactOptional() })
  .meta({ ref: 'DefaultWorkflowEditorResponse' })

export type DefaultWorkflowEditorResponse = z.infer<typeof DefaultWorkflowEditorResponseSchema>

export const DeleteAndReplaceVersionBeanSchema = z
  .strictObject({
    customFieldReplacementList: z
      .array(CustomFieldReplacementSchema)
      .meta({
        description:
          'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
      })
      .exactOptional(),
    moveAffectedIssuesTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
      })
      .exactOptional(),
    moveFixIssuesTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeleteAndReplaceVersionBean' })

export type DeleteAndReplaceVersionBean = z.infer<typeof DeleteAndReplaceVersionBeanSchema>

export const DeleteFieldAssociationSchemeResponseSchema = z
  .strictObject({ deleted: z.boolean().exactOptional(), id: z.string().exactOptional() })
  .meta({ description: 'Response object after successfully deleting a field association scheme.' })
  .meta({ ref: 'DeleteFieldAssociationSchemeResponse' })

export type DeleteFieldAssociationSchemeResponse = z.infer<
  typeof DeleteFieldAssociationSchemeResponseSchema
>

export const DetailedErrorCollectionSchema = z
  .strictObject({
    details: z
      .record(z.string(), z.any())
      .meta({ description: 'Map of objects representing additional details for an error' })
      .exactOptional(),
    errorMessages: z
      .array(z.string())
      .meta({
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      })
      .exactOptional(),
    errors: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DetailedErrorCollection' })

export type DetailedErrorCollection = z.infer<typeof DetailedErrorCollectionSchema>

export const DocumentVersionSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The version UUID.' }).exactOptional(),
    versionNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version number.' })
      .exactOptional(),
  })
  .meta({ description: 'The current version details of this workflow scheme.' })
  .meta({ ref: 'DocumentVersion' })

export type DocumentVersion = z.infer<typeof DocumentVersionSchema>

export const DuplicatePlanRequestSchema = z
  .strictObject({ name: z.string().meta({ description: 'The plan name.' }) })
  .meta({ ref: 'DuplicatePlanRequest' })

export type DuplicatePlanRequest = z.infer<typeof DuplicatePlanRequestSchema>

export const EditTemplateRequestSchema = z
  .strictObject({
    templateDescription: z
      .string()
      .max(150)
      .meta({ description: 'The description of the template' })
      .exactOptional(),
    templateGenerationOptions: CustomTemplateOptionsSchema.exactOptional(),
    templateKey: z
      .string()
      .meta({ description: 'The unique identifier of the template' })
      .exactOptional(),
    templateName: z
      .string()
      .max(50)
      .meta({ description: 'The name of the template' })
      .exactOptional(),
  })
  .meta({ description: 'Request to edit a custom template' })
  .meta({ ref: 'EditTemplateRequest' })

export type EditTemplateRequest = z.infer<typeof EditTemplateRequestSchema>

export const EntityPropertyDetailsSchema = z
  .object({
    entityId: z.number().meta({ description: 'The entity property ID.', examples: [123] }),
    key: z.string().meta({ description: 'The entity property key.', examples: ['mykey'] }),
    value: z
      .string()
      .meta({ description: 'The new value of the entity property.', examples: ['newValue'] }),
  })
  .meta({ ref: 'EntityPropertyDetails' })

export type EntityPropertyDetails = z.infer<typeof EntityPropertyDetailsSchema>

export const ErrorSchema = z
  .strictObject({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    issueIdsOrKeys: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorCollectionsSchema = z.strictObject({}).meta({ ref: 'ErrorCollections' })

export type ErrorCollections = z.infer<typeof ErrorCollectionsSchema>

export const ErrorResponseSchema = z
  .strictObject({
    errorMessages: z.array(z.string()).exactOptional(),
    errors: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ErrorsSchema = z
  .strictObject({
    issueIsSubtask: ErrorSchema.exactOptional(),
    issuesInArchivedProjects: ErrorSchema.exactOptional(),
    issuesInUnlicensedProjects: ErrorSchema.exactOptional(),
    issuesNotFound: ErrorSchema.exactOptional(),
    userDoesNotHavePermission: ErrorSchema.exactOptional(),
  })
  .meta({ ref: 'Errors' })

export type Errors = z.infer<typeof ErrorsSchema>

export const FieldDetailsSchema = z
  .strictObject({
    clauseNames: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The names that can be used to reference the field in an advanced search. For more information, see [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ).',
      })
      .exactOptional(),
    custom: z
      .boolean()
      .meta({ description: 'Whether the field is a custom field.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the field.' }).exactOptional(),
    key: z.string().meta({ description: 'The key of the field.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the field.' }).exactOptional(),
    navigable: z
      .boolean()
      .meta({ description: 'Whether the field can be used as a column on the issue navigator.' })
      .exactOptional(),
    orderable: z
      .boolean()
      .meta({ description: 'Whether the content of the field can be used to order lists.' })
      .exactOptional(),
    schema: JsonTypeBeanSchema.meta({
      description: 'The data schema for the field.',
    }).exactOptional(),
    scope: ScopeSchema.meta({ description: 'The scope of the field.' }).exactOptional(),
    searchable: z
      .boolean()
      .meta({ description: 'Whether the content of the field can be searched.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a field.' })
  .meta({ ref: 'FieldDetails' })

export type FieldDetails = z.infer<typeof FieldDetailsSchema>

export const EventNotificationSchema = z
  .strictObject({
    emailAddress: z.string().meta({ description: 'The email address.' }).exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional event notification details in the response.',
      })
      .exactOptional(),
    field: FieldDetailsSchema.meta({
      description: 'The custom user or group field.',
    }).exactOptional(),
    group: GroupNameSchema.meta({ description: 'The specified group.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the notification.' })
      .exactOptional(),
    notificationType: z
      .enum([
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
      ])
      .meta({ description: 'Identifies the recipients of the notification.' })
      .exactOptional(),
    parameter: z
      .string()
      .meta({
        description:
          "As a group's name can change, use of `recipient` is recommended. The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by `notificationType` value. So, when `notificationType` is:\n\n *  `User` The `parameter` is the user account ID.\n *  `Group` The `parameter` is the group name.\n *  `ProjectRole` The `parameter` is the project role ID.\n *  `UserCustomField` The `parameter` is the ID of the custom field.\n *  `GroupCustomField` The `parameter` is the ID of the custom field.",
      })
      .exactOptional(),
    projectRole: ProjectRoleSchema.meta({
      description: 'The specified project role.',
    }).exactOptional(),
    recipient: z
      .string()
      .meta({
        description:
          "The identifier associated with the `notificationType` value that defines the receiver of the notification, where the receiver isn't implied by the `notificationType` value. So, when `notificationType` is:\n\n *  `User`, `recipient` is the user account ID.\n *  `Group`, `recipient` is the group ID.\n *  `ProjectRole`, `recipient` is the project role ID.\n *  `UserCustomField`, `recipient` is the ID of the custom field.\n *  `GroupCustomField`, `recipient` is the ID of the custom field.",
      })
      .exactOptional(),
    user: UserDetailsSchema.meta({ description: 'The specified user.' }).exactOptional(),
  })
  .meta({ description: 'Details about a notification associated with an event.' })
  .meta({ ref: 'EventNotification' })

export type EventNotification = z.infer<typeof EventNotificationSchema>

export const ExpandPrioritySchemeBeanSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the priority scheme.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the priority scheme.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the priority scheme.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'A priority scheme with less fields to be used in for an API expand response.',
  })
  .meta({ ref: 'ExpandPrioritySchemeBean' })

export type ExpandPrioritySchemeBean = z.infer<typeof ExpandPrioritySchemeBeanSchema>

export const ExpandPrioritySchemePageSchema = z
  .looseObject({
    maxResults: z.int32().exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ExpandPrioritySchemePage' })

export type ExpandPrioritySchemePage = z.infer<typeof ExpandPrioritySchemePageSchema>

export const ExportArchivedIssuesTaskProgressResponseSchema = z
  .strictObject({
    fileUrl: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    status: z.string().exactOptional(),
    submittedTime: z.iso.datetime({ offset: true }).exactOptional(),
    taskId: z.string().exactOptional(),
  })
  .meta({ description: 'The response for status request for a running/completed export task.' })
  .meta({ ref: 'ExportArchivedIssuesTaskProgressResponse' })

export type ExportArchivedIssuesTaskProgressResponse = z.infer<
  typeof ExportArchivedIssuesTaskProgressResponseSchema
>

export const FailedWebhookSchema = z
  .strictObject({
    body: z.string().meta({ description: 'The webhook body.' }).exactOptional(),
    failureTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The time the webhook was added to the list of failed webhooks (that is, the time of the last failed retry).',
      }),
    id: z
      .string()
      .meta({
        description:
          'The webhook ID, as sent in the `X-Atlassian-Webhook-Identifier` header with the webhook.',
      }),
    url: z.string().meta({ description: 'The original webhook destination.' }),
  })
  .meta({ description: 'Details about a failed webhook.' })
  .meta({ ref: 'FailedWebhook' })

export type FailedWebhook = z.infer<typeof FailedWebhookSchema>

export const FailedWebhooksSchema = z
  .strictObject({
    maxResults: z
      .int32()
      .meta({
        description:
          'The maximum number of items on the page. If the list of values is shorter than this number, then there are no more pages.',
      }),
    next: z
      .url()
      .meta({
        description:
          'The URL to the next page of results. Present only if the request returned at least one result.The next page may be empty at the time of receiving the response, but new failed webhooks may appear in time. You can save the URL to the next page and query for new results periodically (for example, every hour).',
      })
      .exactOptional(),
    values: z.array(FailedWebhookSchema).meta({ description: 'The list of webhooks.' }),
  })
  .meta({ description: 'A page of failed webhooks.' })
  .meta({ ref: 'FailedWebhooks' })

export type FailedWebhooks = z.infer<typeof FailedWebhooksSchema>

export const FieldLastUsedSchema = z
  .strictObject({
    type: z
      .enum(['TRACKED', 'NOT_TRACKED', 'NO_INFORMATION'])
      .meta({
        description:
          'Last used value type:\n\n *  *TRACKED*: field is tracked and a last used date is available.\n *  *NOT\\_TRACKED*: field is not tracked, last used date is not available.\n *  *NO\\_INFORMATION*: field is tracked, but no last used date is available.',
      })
      .exactOptional(),
    value: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the value of the field last changed.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the most recent use of a field.' })
  .meta({ ref: 'FieldLastUsed' })

export type FieldLastUsed = z.infer<typeof FieldLastUsedSchema>

export const FieldSchema = z
  .strictObject({
    contextsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of contexts where the field is used.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the field.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the field.' }),
    isLocked: z.boolean().meta({ description: 'Whether the field is locked.' }).exactOptional(),
    isUnscreenable: z
      .boolean()
      .meta({ description: 'Whether the field is shown on screen or not.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the field.' }).exactOptional(),
    lastUsed: FieldLastUsedSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the field.' }),
    projectsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of projects where the field is used.' })
      .exactOptional(),
    schema: JsonTypeBeanSchema,
    screensCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of screens where the field is used.' })
      .exactOptional(),
    searcherKey: z
      .string()
      .meta({ description: 'The searcher key of the field. Returned for custom fields.' })
      .exactOptional(),
    stableId: z.string().meta({ description: 'The stable ID of the field.' }).exactOptional(),
    translatedDescription: z
      .string()
      .meta({
        description:
          'The translated (i18n) description of the field for the current locale. Returned for custom fields.',
      })
      .exactOptional(),
    translatedName: z
      .string()
      .meta({
        description:
          'The translated (i18n) name of the field for the current locale. Returned for custom fields.',
      })
      .exactOptional(),
    typeDisplayName: z
      .string()
      .meta({ description: 'The display name of the field type' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a field.' })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const FieldAssociationParametersSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    isRequired: z.boolean(),
    rendererType: z.string().exactOptional(),
  })
  .meta({ ref: 'FieldAssociationParameters' })

export type FieldAssociationParameters = z.infer<typeof FieldAssociationParametersSchema>

export const SearchResultFieldParametersSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    isRequired: z.boolean().exactOptional(),
    rendererType: z.string().exactOptional(),
  })
  .meta({ ref: 'SearchResultFieldParameters' })

export type SearchResultFieldParameters = z.infer<typeof SearchResultFieldParametersSchema>

export const SearchResultWorkTypeParametersSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    isRequired: z.boolean().exactOptional(),
    rendererType: z.string().exactOptional(),
    workTypeId: z.string().exactOptional(),
  })
  .meta({ ref: 'SearchResultWorkTypeParameters' })

export type SearchResultWorkTypeParameters = z.infer<typeof SearchResultWorkTypeParametersSchema>

export const FieldAssociationSchemeFieldSearchResultSchema = z
  .strictObject({
    allowedOperations: z.array(z.string()).exactOptional(),
    fieldId: z.string().exactOptional(),
    parameters: SearchResultFieldParametersSchema.exactOptional(),
    restrictedToWorkTypes: z.array(z.string()).exactOptional(),
    workTypeParameters: z.array(SearchResultWorkTypeParametersSchema).exactOptional(),
  })
  .meta({ description: 'Field association scheme field search results.' })
  .meta({ ref: 'FieldAssociationSchemeFieldSearchResult' })

export type FieldAssociationSchemeFieldSearchResult = z.infer<
  typeof FieldAssociationSchemeFieldSearchResultSchema
>

export const FieldAssociationSchemeLinksSchema = z
  .strictObject({ associations: z.string().exactOptional(), projects: z.string().exactOptional() })
  .meta({ ref: 'FieldAssociationSchemeLinks' })

export type FieldAssociationSchemeLinks = z.infer<typeof FieldAssociationSchemeLinksSchema>

export const FieldAssociationSchemeLinksBeanSchema = z
  .strictObject({ associations: z.string().exactOptional(), projects: z.string().exactOptional() })
  .meta({ ref: 'FieldAssociationSchemeLinksBean' })

export type FieldAssociationSchemeLinksBean = z.infer<typeof FieldAssociationSchemeLinksBeanSchema>

export const FieldAssociationSchemeMatchedFiltersSchema = z
  .strictObject({
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    query: z.string().exactOptional(),
  })
  .meta({ description: 'Matched filters for field association scheme search.' })
  .meta({ ref: 'FieldAssociationSchemeMatchedFilters' })

export type FieldAssociationSchemeMatchedFilters = z.infer<
  typeof FieldAssociationSchemeMatchedFiltersSchema
>

export const FieldAssociationSchemeProjectSearchResultSchema = z
  .strictObject({
    avatarUrls: z.record(z.string(), z.string()).exactOptional(),
    deleted: z.boolean().exactOptional(),
    id: z.string().exactOptional(),
    key: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Project search results for field association scheme.' })
  .meta({ ref: 'FieldAssociationSchemeProjectSearchResult' })

export type FieldAssociationSchemeProjectSearchResult = z.infer<
  typeof FieldAssociationSchemeProjectSearchResultSchema
>

export const FieldIdentifierObjectSchema = z
  .strictObject({ identifier: z.object({}).exactOptional(), type: z.string() })
  .meta({ description: 'Identifier for a field for example FIELD\\_ID.', writeOnly: true })
  .meta({ ref: 'FieldIdentifierObject' })

export type FieldIdentifierObject = z.infer<typeof FieldIdentifierObjectSchema>

export const FieldAssociationsRequestSchema = z
  .strictObject({
    associationContexts: z
      .array(AssociationContextObjectSchema)
      .meta({ description: 'Contexts to associate/unassociate the fields with.', writeOnly: true }),
    fields: z
      .array(FieldIdentifierObjectSchema)
      .meta({ description: 'Fields to associate/unassociate with projects.', writeOnly: true }),
  })
  .meta({ description: 'Details of field associations with projects.' })
  .meta({ ref: 'FieldAssociationsRequest' })

export type FieldAssociationsRequest = z.infer<typeof FieldAssociationsRequestSchema>

export const FieldConfigurationSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the field configuration.' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the field configuration.' }),
    isDefault: z
      .boolean()
      .meta({ description: 'Whether the field configuration is the default.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the field configuration.' }),
  })
  .meta({ description: 'Details of a field configuration.' })
  .meta({ ref: 'FieldConfiguration' })

export type FieldConfiguration = z.infer<typeof FieldConfigurationSchema>

export const FieldConfigurationDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the field configuration.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the field configuration. Must be unique.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of a field configuration.' })
  .meta({ ref: 'FieldConfigurationDetails' })

export type FieldConfigurationDetails = z.infer<typeof FieldConfigurationDetailsSchema>

export const FieldConfigurationIssueTypeItemSchema = z
  .strictObject({
    fieldConfigurationId: z.string().meta({ description: 'The ID of the field configuration.' }),
    fieldConfigurationSchemeId: z
      .string()
      .meta({ description: 'The ID of the field configuration scheme.' }),
    issueTypeId: z
      .string()
      .meta({
        description:
          'The ID of the issue type or *default*. When set to *default* this field configuration issue type item applies to all issue types without a field configuration.',
      }),
  })
  .meta({ description: 'The field configuration for an issue type.' })
  .meta({ ref: 'FieldConfigurationIssueTypeItem' })

export type FieldConfigurationIssueTypeItem = z.infer<typeof FieldConfigurationIssueTypeItemSchema>

export const FieldConfigurationItemSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the field within the field configuration.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the field within the field configuration.' }),
    isHidden: z
      .boolean()
      .meta({ description: 'Whether the field is hidden in the field configuration.' })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({ description: 'Whether the field is required in the field configuration.' })
      .exactOptional(),
    renderer: z
      .string()
      .meta({ description: 'The renderer type for the field within the field configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'A field within a field configuration.' })
  .meta({ ref: 'FieldConfigurationItem' })

export type FieldConfigurationItem = z.infer<typeof FieldConfigurationItemSchema>

export const FieldConfigurationItemsDetailsSchema = z
  .strictObject({
    fieldConfigurationItems: z
      .array(FieldConfigurationItemSchema)
      .meta({ description: 'Details of fields in a field configuration.', writeOnly: true }),
  })
  .meta({ description: 'Details of field configuration items.' })
  .meta({ ref: 'FieldConfigurationItemsDetails' })

export type FieldConfigurationItemsDetails = z.infer<typeof FieldConfigurationItemsDetailsSchema>

export const FieldConfigurationSchemeSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the field configuration scheme.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the field configuration scheme.' }),
    name: z.string().meta({ description: 'The name of the field configuration scheme.' }),
  })
  .meta({ description: 'Details of a field configuration scheme.' })
  .meta({ ref: 'FieldConfigurationScheme' })

export type FieldConfigurationScheme = z.infer<typeof FieldConfigurationSchemeSchema>

export const FieldConfigurationSchemeProjectAssociationSchema = z
  .strictObject({
    fieldConfigurationSchemeId: z
      .string()
      .meta({
        description:
          'The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.',
        writeOnly: true,
      })
      .exactOptional(),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
  })
  .meta({ description: 'Associated field configuration scheme and project.' })
  .meta({ ref: 'FieldConfigurationSchemeProjectAssociation' })

export type FieldConfigurationSchemeProjectAssociation = z.infer<
  typeof FieldConfigurationSchemeProjectAssociationSchema
>

export const FieldConfigurationSchemeProjectsSchema = z
  .strictObject({
    fieldConfigurationScheme: FieldConfigurationSchemeSchema.exactOptional(),
    projectIds: z
      .array(
        z
          .string()
          .meta({ description: 'The IDs of projects using the field configuration scheme.' }),
      )
      .meta({ description: 'The IDs of projects using the field configuration scheme.' }),
  })
  .meta({ description: 'Project list with assigned field configuration schema.' })
  .meta({ ref: 'FieldConfigurationSchemeProjects' })

export type FieldConfigurationSchemeProjects = z.infer<
  typeof FieldConfigurationSchemeProjectsSchema
>

export const FieldCreateMetadataSchema = z
  .strictObject({
    allowedValues: z
      .array(z.any().meta({ readOnly: true }))
      .meta({ description: 'The list of values allowed in the field.', readOnly: true })
      .exactOptional(),
    autoCompleteUrl: z
      .string()
      .meta({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      })
      .exactOptional(),
    configuration: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({ description: 'The configuration properties.', readOnly: true })
      .exactOptional(),
    defaultValue: z
      .any()
      .meta({ description: 'The default value of the field.', readOnly: true })
      .exactOptional(),
    fieldId: z.string().meta({ description: 'The field id.', readOnly: true }),
    hasDefaultValue: z
      .boolean()
      .meta({ description: 'Whether the field has a default value.', readOnly: true })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the field.', readOnly: true }),
    name: z.string().meta({ description: 'The name of the field.', readOnly: true }),
    operations: z
      .array(z.string().meta({ readOnly: true }))
      .meta({
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    required: z.boolean().meta({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema.meta({ description: 'The data type of the field.', readOnly: true }),
  })
  .meta({ description: 'The metadata describing an issue field for createmeta.' })
  .meta({ ref: 'FieldCreateMetadata' })

export type FieldCreateMetadata = z.infer<typeof FieldCreateMetadataSchema>

export const FieldIdIdentifierSchema = z
  .intersection(FieldIdentifierObjectSchema, z.object({ identifier: z.string().exactOptional() }))
  .meta({ ref: 'FieldIdIdentifier' })

export type FieldIdIdentifier = z.infer<typeof FieldIdIdentifierSchema>

export const FieldProjectAssociationSchema = z
  .strictObject({ projectId: z.string().exactOptional() })
  .meta({ description: 'List of project associations.' })
  .meta({ ref: 'FieldProjectAssociation' })

export type FieldProjectAssociation = z.infer<typeof FieldProjectAssociationSchema>

export const FieldReferenceDataSchema = z
  .strictObject({
    auto: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether the field provide auto-complete suggestions.' })
      .exactOptional(),
    cfid: z
      .string()
      .meta({ description: 'If the item is a custom field, the ID of the custom field.' })
      .exactOptional(),
    deprecated: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether this field has been deprecated.' })
      .exactOptional(),
    deprecatedSearcherKey: z
      .string()
      .meta({
        description: 'The searcher key of the field, only passed when the field is deprecated.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name contains the following:\n\n *  for system fields, the field name. For example, `Summary`.\n *  for collapsed custom fields, the field name followed by a hyphen and then the field name and field type. For example, `Component - Component[Dropdown]`.\n *  for other custom fields, the field name followed by a hyphen and then the custom field ID. For example, `Component - cf[10061]`.',
      })
      .exactOptional(),
    operators: z
      .array(z.string())
      .meta({ description: 'The valid search operators for the field.' })
      .exactOptional(),
    orderable: z
      .enum(['true', 'false'])
      .meta({ description: "Whether the field can be used in a query's `ORDER BY` clause." })
      .exactOptional(),
    searchable: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether the content of this field can be searched.' })
      .exactOptional(),
    types: z
      .array(z.string())
      .meta({ description: 'The data types of items in the field.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The field identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details of a field that can be used in advanced searches.' })
  .meta({ ref: 'FieldReferenceData' })

export type FieldReferenceData = z.infer<typeof FieldReferenceDataSchema>

export const FieldSchemeToFieldsPartialFailureSchema = z
  .strictObject({
    error: z.string().exactOptional(),
    fieldId: z.string(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    success: z.boolean(),
    workTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({
    description: 'Partial failure result when updating field scheme to fields associations.',
  })
  .meta({ ref: 'FieldSchemeToFieldsPartialFailure' })

export type FieldSchemeToFieldsPartialFailure = z.infer<
  typeof FieldSchemeToFieldsPartialFailureSchema
>

export const FieldSchemeToFieldsResponseSchema = z
  .strictObject({
    results: z
      .array(FieldSchemeToFieldsPartialFailureSchema)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Response for updating field associations.' })
  .meta({ ref: 'FieldSchemeToFieldsResponse' })

export type FieldSchemeToFieldsResponse = z.infer<typeof FieldSchemeToFieldsResponseSchema>

export const FieldSchemeToProjectsPartialFailureSchema = z
  .strictObject({
    error: z.string().exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    success: z.boolean(),
  })
  .meta({
    description: 'Partial failure result when updating field scheme to projects associations.',
  })
  .meta({ ref: 'FieldSchemeToProjectsPartialFailure' })

export type FieldSchemeToProjectsPartialFailure = z.infer<
  typeof FieldSchemeToProjectsPartialFailureSchema
>

export const FieldSchemeToProjectsRequestSchema = z
  .strictObject({
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'List of project IDs to associate with field schemes' }),
      )
      .meta({ description: 'List of project IDs to associate with field schemes' }),
  })
  .meta({ description: 'Request for associating field schemes to projects.', writeOnly: true })
  .meta({ ref: 'FieldSchemeToProjectsRequest' })

export type FieldSchemeToProjectsRequest = z.infer<typeof FieldSchemeToProjectsRequestSchema>

export const FieldSchemeToProjectsResponseSchema = z
  .strictObject({
    results: z
      .array(FieldSchemeToProjectsPartialFailureSchema)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Response for updating field scheme to projects associations.' })
  .meta({ ref: 'FieldSchemeToProjectsResponse' })

export type FieldSchemeToProjectsResponse = z.infer<typeof FieldSchemeToProjectsResponseSchema>

export const FieldUpdateOperationSchema = z
  .strictObject({
    add: z
      .any()
      .meta({ description: 'The value to add to the field.', examples: ['triaged'] })
      .exactOptional(),
    copy: z
      .any()
      .meta({
        description: 'The field value to copy from another issue.',
        examples: [{ issuelinks: { sourceIssues: [{ key: 'FP-5' }] } }],
      })
      .exactOptional(),
    edit: z
      .any()
      .meta({
        description: 'The value to edit in the field.',
        examples: [{ originalEstimate: '1w 1d', remainingEstimate: '4d' }],
      })
      .exactOptional(),
    remove: z
      .any()
      .meta({ description: 'The value to removed from the field.', examples: ['blocker'] })
      .exactOptional(),
    set: z
      .any()
      .meta({ description: 'The value to set in the field.', examples: ['A new summary'] })
      .exactOptional(),
  })
  .meta({ description: 'Details of an operation to perform on a field.' })
  .meta({ ref: 'FieldUpdateOperation' })

export type FieldUpdateOperation = z.infer<typeof FieldUpdateOperationSchema>

export const PrioritySchema = z
  .looseObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The avatarId of the avatar for the issue priority. This parameter is nullable and when set, this avatar references the universal avatar APIs.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue priority.' })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: 'The URL of the icon for the issue priority.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue priority.' }).exactOptional(),
    isDefault: z
      .boolean()
      .meta({ description: 'Whether this priority is the default.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue priority.' }).exactOptional(),
    schemes: ExpandPrioritySchemePageSchema.meta({
      description: 'Priority schemes associated with the issue priority.',
    }).exactOptional(),
    self: z.string().meta({ description: 'The URL of the issue priority.' }).exactOptional(),
    statusColor: z
      .string()
      .meta({ description: 'The color used to indicate the issue priority.' })
      .exactOptional(),
  })
  .meta({ description: 'An issue priority.' })
  .meta({ ref: 'Priority' })

export type Priority = z.infer<typeof PrioritySchema>

export const TimeTrackingDetailsSchema = z
  .strictObject({
    originalEstimate: z
      .string()
      .meta({
        description: 'The original estimate of time needed for this issue in readable format.',
        readOnly: true,
      })
      .exactOptional(),
    originalEstimateSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The original estimate of time needed for this issue in seconds.',
        readOnly: true,
      })
      .exactOptional(),
    remainingEstimate: z
      .string()
      .meta({
        description: 'The remaining estimate of time needed for this issue in readable format.',
        readOnly: true,
      })
      .exactOptional(),
    remainingEstimateSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The remaining estimate of time needed for this issue in seconds.',
        readOnly: true,
      })
      .exactOptional(),
    timeSpent: z
      .string()
      .meta({ description: 'Time worked on this issue in readable format.', readOnly: true })
      .exactOptional(),
    timeSpentSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Time worked on this issue in seconds.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Time tracking details.' })
  .meta({ ref: 'TimeTrackingDetails' })

export type TimeTrackingDetails = z.infer<typeof TimeTrackingDetailsSchema>

export const FieldsSchema = z
  .strictObject({
    assignee: UserDetailsSchema.meta({
      description: 'The assignee of the linked issue.',
      readOnly: true,
    }).exactOptional(),
    issueType: IssueTypeDetailsSchema.meta({
      description: 'The type of the linked issue.',
      readOnly: true,
    }).exactOptional(),
    issuetype: IssueTypeDetailsSchema.meta({
      description: 'The type of the linked issue.',
    }).exactOptional(),
    priority: PrioritySchema.meta({
      description: 'The priority of the linked issue.',
      readOnly: true,
    }).exactOptional(),
    status: StatusDetailsSchema.meta({
      description: 'The status of the linked issue.',
      readOnly: true,
    }).exactOptional(),
    summary: z
      .string()
      .meta({ description: 'The summary description of the linked issue.', readOnly: true })
      .exactOptional(),
    timetracking: TimeTrackingDetailsSchema.meta({
      description: 'The time tracking of the linked issue.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Key fields from the linked issue.' })
  .meta({ ref: 'Fields' })

export type Fields = z.infer<typeof FieldsSchema>

export const FieldsSchemeItemParameterSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The custom description for the field, null to preserve current description',
      })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({
        description: 'Whether the field is required, null to preserve current requirement setting',
      })
      .exactOptional(),
    rendererType: z
      .enum(['jira-text-renderer', 'atlassian-wiki-renderer'])
      .meta({
        description: 'The renderer type for the field, null to preserve current renderer type',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The default parameters to apply to the field across all work types in the specified schemes, may be null if only work type-specific updates are needed',
  })
  .meta({ ref: 'FieldsSchemeItemParameter' })

export type FieldsSchemeItemParameter = z.infer<typeof FieldsSchemeItemParameterSchema>

export const FieldsSchemeItemWorkTypeParameterSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'The custom description for the field for this work type, null to use default or preserve current',
      })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({
        description:
          'Whether the field is required for this work type, null to use default or preserve current',
      })
      .exactOptional(),
    rendererType: z
      .enum(['jira-text-renderer', 'atlassian-wiki-renderer'])
      .meta({
        description:
          'The renderer type for the field for this work type, null to use default or preserve current',
      })
      .exactOptional(),
    workTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the work type (issue type) for which these parameters apply',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
  })
  .meta({ ref: 'FieldsSchemeItemWorkTypeParameter' })

export type FieldsSchemeItemWorkTypeParameter = z.infer<
  typeof FieldsSchemeItemWorkTypeParameterSchema
>

export const UserListSchema = z
  .strictObject({
    'end-index': z
      .int32()
      .meta({ description: 'The index of the last item returned on the page.', readOnly: true })
      .exactOptional(),
    items: z
      .array(UserSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
    'max-results': z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'The number of items on the page.', readOnly: true })
      .exactOptional(),
    'start-index': z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
  })
  .meta({ ref: 'UserList' })

export type UserList = z.infer<typeof UserListSchema>

export const FilterSubscriptionSchema = z
  .strictObject({
    group: GroupNameSchema.meta({
      description: 'The group subscribing to filter.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the filter subscription.', readOnly: true })
      .exactOptional(),
    user: UserSchema.meta({
      description: 'The user subscribing to filter.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details of a user or group subscribing to a filter.' })
  .meta({ ref: 'FilterSubscription' })

export type FilterSubscription = z.infer<typeof FilterSubscriptionSchema>

export const FilterSubscriptionsListSchema = z
  .strictObject({
    'end-index': z
      .int32()
      .meta({ description: 'The index of the last item returned on the page.', readOnly: true })
      .exactOptional(),
    items: z
      .array(FilterSubscriptionSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
    'max-results': z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'The number of items on the page.', readOnly: true })
      .exactOptional(),
    'start-index': z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of subscriptions to a filter.' })
  .meta({ ref: 'FilterSubscriptionsList' })

export type FilterSubscriptionsList = z.infer<typeof FilterSubscriptionsListSchema>

export const FilterSchema = z
  .strictObject({
    approximateLastUsed: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      })
      .exactOptional(),
    description: z.string().meta({ description: 'A description of the filter.' }).exactOptional(),
    editPermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The groups and projects that can edit the filter.' })
      .exactOptional(),
    favourite: z
      .boolean()
      .meta({ description: 'Whether the filter is selected as a favorite.' })
      .exactOptional(),
    favouritedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the filter.', readOnly: true })
      .exactOptional(),
    jql: z
      .string()
      .meta({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the filter. Must be unique.' }),
    owner: UserSchema.meta({
      description:
        'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
      readOnly: true,
    }).exactOptional(),
    searchUrl: z
      .url()
      .meta({
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the filter.', readOnly: true }).exactOptional(),
    sharePermissions: z
      .array(SharePermissionSchema)
      .meta({ description: 'The groups and projects that the filter is shared with.' })
      .exactOptional(),
    sharedUsers: UserListSchema.meta({
      description:
        'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
      readOnly: true,
    }).exactOptional(),
    subscriptions: FilterSubscriptionsListSchema.meta({
      description: 'A paginated list of the users that are subscribed to the filter.',
      readOnly: true,
    }).exactOptional(),
    viewUrl: z
      .url()
      .meta({
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a filter.' })
  .meta({ ref: 'Filter' })

export type Filter = z.infer<typeof FilterSchema>

export const FilterDetailsSchema = z
  .strictObject({
    approximateLastUsed: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
        readOnly: true,
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the filter.' }).exactOptional(),
    editPermissions: z
      .array(SharePermissionSchema)
      .meta({
        description:
          'The groups and projects that can edit the filter. This can be specified when updating a filter, but not when creating a filter.',
      })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional filter details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    favourite: z
      .boolean()
      .meta({
        description:
          'Whether the filter is selected as a favorite by any users, not including the filter owner.',
        readOnly: true,
      })
      .exactOptional(),
    favouritedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The count of how many users have selected this filter as a favorite, including the filter owner.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the filter.', readOnly: true })
      .exactOptional(),
    jql: z
      .string()
      .meta({
        description:
          'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the filter.' }),
    owner: UserSchema.meta({
      description:
        'The user who owns the filter. Defaults to the creator of the filter, however, Jira administrators can change the owner of a shared filter in the admin settings.',
      readOnly: true,
    }).exactOptional(),
    searchUrl: z
      .url()
      .meta({
        description:
          "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the filter.', readOnly: true }).exactOptional(),
    sharePermissions: z
      .array(SharePermissionSchema)
      .meta({
        description:
          'The groups and projects that the filter is shared with. This can be specified when updating a filter, but not when creating a filter.',
      })
      .exactOptional(),
    subscriptions: z
      .array(FilterSubscriptionSchema)
      .meta({ description: 'The users that are subscribed to the filter.', readOnly: true })
      .exactOptional(),
    viewUrl: z
      .url()
      .meta({
        description:
          'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a filter.' })
  .meta({ ref: 'FilterDetails' })

export type FilterDetails = z.infer<typeof FilterDetailsSchema>

export const ForgePanelProjectPinAsyncResponseSchema = z
  .strictObject({ taskId: z.string().exactOptional() })
  .meta({ ref: 'ForgePanelProjectPinAsyncResponse' })

export type ForgePanelProjectPinAsyncResponse = z.infer<
  typeof ForgePanelProjectPinAsyncResponseSchema
>

export const ProjectPinActionSchema = z
  .strictObject({
    action: z.enum(['PIN', 'UNPIN']).meta({ description: 'The action to perform: PIN or UNPIN.' }),
    projectIdOrKey: z.string().meta({ description: 'The project ID or key.' }),
  })
  .meta({ description: 'The list of projects to pin or unpin the issue panel to or from.' })
  .meta({ ref: 'ProjectPinAction' })

export type ProjectPinAction = z.infer<typeof ProjectPinActionSchema>

export const ForgePanelProjectPinRequestSchema = z
  .strictObject({
    moduleId: z
      .string()
      .meta({
        description:
          'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
      }),
    projectList: z
      .array(ProjectPinActionSchema)
      .min(0)
      .max(1000)
      .meta({ description: 'The list of projects to pin or unpin the issue panel to or from.' }),
  })
  .meta({ ref: 'ForgePanelProjectPinRequest' })

export type ForgePanelProjectPinRequest = z.infer<typeof ForgePanelProjectPinRequestSchema>

export const ForgePanelProjectPinStatusSchema = z
  .strictObject({
    error: z
      .string()
      .meta({
        description:
          'The reason the pin status could not be read for the project. Null if the pin status was read successfully.',
      })
      .exactOptional(),
    pinned: z
      .boolean()
      .meta({ description: 'Whether the issue panel is currently pinned to the project.' })
      .exactOptional(),
    pinnedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time the issue panel was pinned to the project, in epoch milliseconds.',
      })
      .exactOptional(),
    projectIdOrKey: z
      .string()
      .meta({ description: 'The project ID or key supplied in the request.' })
      .exactOptional(),
  })
  .meta({
    description: 'The pin status of an issue panel (added by a Forge app) for a single project.',
  })
  .meta({ ref: 'ForgePanelProjectPinStatus' })

export type ForgePanelProjectPinStatus = z.infer<typeof ForgePanelProjectPinStatusSchema>

export const ForgePanelProjectPinStatusRequestSchema = z
  .strictObject({
    moduleId: z
      .string()
      .meta({
        description:
          'The moduleId of the Forge panel in the format `ari:cloud:ecosystem::extension/{app-id}/{environment-id}/static/{module-key}`',
      }),
    projectList: z
      .array(
        z
          .string()
          .meta({
            description: 'The IDs or keys of the projects to check the issue panel pin status for.',
          }),
      )
      .min(0)
      .max(1000)
      .meta({
        description: 'The IDs or keys of the projects to check the issue panel pin status for.',
      }),
  })
  .meta({ ref: 'ForgePanelProjectPinStatusRequest' })

export type ForgePanelProjectPinStatusRequest = z.infer<
  typeof ForgePanelProjectPinStatusRequestSchema
>

export const ForgePanelProjectPinStatusResponseSchema = z
  .strictObject({
    moduleId: z
      .string()
      .meta({ description: 'The moduleId of the Forge panel that was requested.' })
      .exactOptional(),
    statuses: z
      .array(ForgePanelProjectPinStatusSchema)
      .meta({
        description: 'The pin status of the issue panel, with one entry per requested project.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ForgePanelProjectPinStatusResponse' })

export type ForgePanelProjectPinStatusResponse = z.infer<
  typeof ForgePanelProjectPinStatusResponseSchema
>

export const GroupLabelSchema = z
  .strictObject({
    text: z.string().meta({ description: 'The group label name.' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the group label.' }).exactOptional(),
    type: z
      .enum(['ADMIN', 'SINGLE', 'MULTIPLE'])
      .meta({ description: 'The type of the group label.' })
      .exactOptional(),
  })
  .meta({ description: 'A group label.' })
  .meta({ ref: 'GroupLabel' })

export type GroupLabel = z.infer<typeof GroupLabelSchema>

export const FoundGroupSchema = z
  .strictObject({
    avatarUrl: z
      .string()
      .meta({ description: 'Avatar url for the group/team if present.' })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'The group name with the matched query string highlighted with the HTML bold tag.',
      })
      .exactOptional(),
    labels: z.array(GroupLabelSchema).exactOptional(),
    managedBy: z
      .enum(['EXTERNAL', 'ADMINS', 'TEAM_MEMBERS', 'OPEN'])
      .meta({
        description:
          'Describes who/how the team is managed. The possible values are  \n\\* external - when team is synced from an external directory like SCIM or HRIS, and team members cannot be modified.  \n\\* admins - when a team is managed by an admin (team members can only be modified by admins).  \n\\* team-members - managed by existing team members, new members need to be invited to join.  \n\\* open - anyone can join or modify this team.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
      })
      .exactOptional(),
    usageType: z
      .enum(['USERBASE_GROUP', 'TEAM_COLLABORATION', 'ADMIN_OVERSIGHT'])
      .meta({
        description:
          'Describes the type of group. The possible values are  \n\\* team-collaboration - A platform team managed in people directory.  \n\\* userbase-group - a group of users created in adminhub.  \n\\* admin-oversight - currently unused.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A group found in a search.' })
  .meta({ ref: 'FoundGroup' })

export type FoundGroup = z.infer<typeof FoundGroupSchema>

export const FoundGroupsSchema = z
  .strictObject({
    groups: z.array(FoundGroupSchema).exactOptional(),
    header: z
      .string()
      .meta({
        description:
          'Header text indicating the number of groups in the response and the total number of groups found in the search.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of groups found in the search.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The list of groups found in a search, including header text (Showing X of Y matching groups) and total of matched groups.',
  })
  .meta({ ref: 'FoundGroups' })

export type FoundGroups = z.infer<typeof FoundGroupsSchema>

export const UserPickerUserSchema = z
  .strictObject({
    accountId: z
      .string()
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    accountType: z
      .enum(['atlassian', 'app', 'customer', 'unknown'])
      .meta({
        description:
          'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
      })
      .exactOptional(),
    avatarUrl: z.url().meta({ description: 'The avatar URL of the user.' }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the user. Depending on the user’s privacy setting, this may be returned as null.',
      })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'The display name, email address, and key of the user with the matched query string highlighted with the HTML bold tag.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available . See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A user found in a search.' })
  .meta({ ref: 'UserPickerUser' })

export type UserPickerUser = z.infer<typeof UserPickerUserSchema>

export const FoundUsersSchema = z
  .strictObject({
    header: z
      .string()
      .meta({
        description:
          'Header text indicating the number of users in the response and the total number of users found in the search.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of users found in the search.' })
      .exactOptional(),
    users: z.array(UserPickerUserSchema).exactOptional(),
  })
  .meta({
    description:
      'The list of users found in a search, including header text (Showing X of Y matching users) and total of matched users.',
  })
  .meta({ ref: 'FoundUsers' })

export type FoundUsers = z.infer<typeof FoundUsersSchema>

export const FoundUsersAndGroupsSchema = z
  .strictObject({
    groups: FoundGroupsSchema.exactOptional(),
    users: FoundUsersSchema.exactOptional(),
  })
  .meta({ description: 'List of users and groups found in a search.' })
  .meta({ ref: 'FoundUsersAndGroups' })

export type FoundUsersAndGroups = z.infer<typeof FoundUsersAndGroupsSchema>

export const FunctionReferenceDataSchema = z
  .strictObject({
    displayName: z
      .string()
      .meta({ description: 'The display name of the function.' })
      .exactOptional(),
    isList: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether the function can take a list of arguments.' })
      .exactOptional(),
    supportsListAndSingleValueOperators: z
      .enum(['true', 'false'])
      .meta({ description: 'Whether the function supports both single and list value operators.' })
      .exactOptional(),
    types: z
      .array(z.string())
      .meta({ description: 'The data types returned by the function.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The function identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details of functions that can be used in advanced searches.' })
  .meta({ ref: 'FunctionReferenceData' })

export type FunctionReferenceData = z.infer<typeof FunctionReferenceDataSchema>

export const GetAtlassianTeamResponseSchema = z
  .strictObject({
    capacity: z
      .number()
      .meta({ description: 'The capacity for the Atlassian team.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The Atlassian team ID.' }),
    issueSourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue source for the Atlassian team.' })
      .exactOptional(),
    planningStyle: z
      .enum(['Scrum', 'Kanban'])
      .meta({
        description: 'The planning style for the Atlassian team. This is "Scrum" or "Kanban".',
      }),
    sprintLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The sprint length for the Atlassian team.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetAtlassianTeamResponse' })

export type GetAtlassianTeamResponse = z.infer<typeof GetAtlassianTeamResponseSchema>

export const GetCrossProjectReleaseResponseSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The cross-project release name.' }).exactOptional(),
    releaseIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the releases included in the cross-project release.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetCrossProjectReleaseResponse' })

export type GetCrossProjectReleaseResponse = z.infer<typeof GetCrossProjectReleaseResponseSchema>

export const GetCustomFieldResponseSchema = z
  .strictObject({
    customFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The custom field ID.' }),
    filter: z
      .boolean()
      .meta({ description: 'Allows filtering issues based on their values for the custom field.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetCustomFieldResponse' })

export type GetCustomFieldResponse = z.infer<typeof GetCustomFieldResponseSchema>

export const GetDateFieldResponseSchema = z
  .strictObject({
    dateCustomFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'A date custom field ID. This is returned if the type is "DateCustomField".',
      })
      .exactOptional(),
    type: z
      .enum(['DueDate', 'TargetStartDate', 'TargetEndDate', 'DateCustomField'])
      .meta({
        description:
          'The date field type. This is "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField".',
      }),
  })
  .meta({ ref: 'GetDateFieldResponse' })

export type GetDateFieldResponse = z.infer<typeof GetDateFieldResponseSchema>

export const GetExclusionRulesResponseSchema = z
  .strictObject({
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the issues excluded from the plan.' })
      .exactOptional(),
    issueTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the issue types excluded from the plan.' })
      .exactOptional(),
    numberOfDaysToShowCompletedIssues: z
      .int32()
      .meta({
        description: 'Issues completed this number of days ago are excluded from the plan.',
      }),
    releaseIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the releases excluded from the plan.' })
      .exactOptional(),
    workStatusCategoryIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the work status categories excluded from the plan.' })
      .exactOptional(),
    workStatusIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The IDs of the work statuses excluded from the plan.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetExclusionRulesResponse' })

export type GetExclusionRulesResponse = z.infer<typeof GetExclusionRulesResponseSchema>

export const WorkTypeParametersSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    isRequired: z.boolean(),
    rendererType: z.string().exactOptional(),
    workTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'WorkTypeParameters' })

export type WorkTypeParameters = z.infer<typeof WorkTypeParametersSchema>

export const GetFieldAssociationParametersResponseSchema = z
  .strictObject({
    fieldId: z.string(),
    parameters: FieldAssociationParametersSchema.exactOptional(),
    workTypeParameters: z.array(WorkTypeParametersSchema).exactOptional(),
  })
  .meta({ description: 'Response object for getting field association parameters.' })
  .meta({ ref: 'GetFieldAssociationParametersResponse' })

export type GetFieldAssociationParametersResponse = z.infer<
  typeof GetFieldAssociationParametersResponseSchema
>

export const GetFieldAssociationSchemeByIdResponseSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    fieldsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    id: z.string().exactOptional(),
    isDefault: z.boolean().exactOptional(),
    links: FieldAssociationSchemeLinksSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Response object for getting a field association scheme by ID.' })
  .meta({ ref: 'GetFieldAssociationSchemeByIdResponse' })

export type GetFieldAssociationSchemeByIdResponse = z.infer<
  typeof GetFieldAssociationSchemeByIdResponseSchema
>

export const GetFieldAssociationSchemeResponseSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    fieldsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isDefault: z.boolean().exactOptional(),
    links: FieldAssociationSchemeLinksBeanSchema.exactOptional(),
    matchedFilters: FieldAssociationSchemeMatchedFiltersSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'Response object for getting a field association scheme.' })
  .meta({ ref: 'GetFieldAssociationSchemeResponse' })

export type GetFieldAssociationSchemeResponse = z.infer<
  typeof GetFieldAssociationSchemeResponseSchema
>

export const GetIssueSourceResponseSchema = z
  .strictObject({
    type: z
      .enum(['Board', 'Project', 'Filter', 'Custom'])
      .meta({ description: 'The issue source type. This is "Board", "Project" or "Filter".' }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The issue source value. This is a board ID if the type is "Board", a project ID if the type is "Project" or a filter ID if the type is "Filter".',
      }),
  })
  .meta({ ref: 'GetIssueSourceResponse' })

export type GetIssueSourceResponse = z.infer<typeof GetIssueSourceResponseSchema>

export const GetPermissionHolderResponseSchema = z
  .strictObject({
    type: z
      .enum(['Group', 'AccountId'])
      .meta({ description: 'The permission holder type. This is "Group" or "AccountId".' }),
    value: z
      .string()
      .meta({
        description:
          'The permission holder value. This is a group name if the type is "Group" or an account ID if the type is "AccountId".',
      }),
  })
  .meta({ ref: 'GetPermissionHolderResponse' })

export type GetPermissionHolderResponse = z.infer<typeof GetPermissionHolderResponseSchema>

export const GetPermissionResponseSchema = z
  .strictObject({
    holder: GetPermissionHolderResponseSchema.meta({ description: 'The permission holder.' }),
    type: z
      .enum(['View', 'Edit'])
      .meta({ description: 'The permission type. This is "View" or "Edit".' }),
  })
  .meta({ ref: 'GetPermissionResponse' })

export type GetPermissionResponse = z.infer<typeof GetPermissionResponseSchema>

export const GetPlanOnlyTeamResponseSchema = z
  .strictObject({
    capacity: z
      .number()
      .meta({ description: 'The capacity for the plan-only team.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The plan-only team ID.' }),
    issueSourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue source for the plan-only team.' })
      .exactOptional(),
    memberAccountIds: z
      .array(z.string())
      .meta({ description: 'The account IDs of the plan-only team members.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The plan-only team name.' }),
    planningStyle: z
      .enum(['Scrum', 'Kanban'])
      .meta({
        description: 'The planning style for the plan-only team. This is "Scrum" or "Kanban".',
      }),
    sprintLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The sprint length for the plan-only team.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetPlanOnlyTeamResponse' })

export type GetPlanOnlyTeamResponse = z.infer<typeof GetPlanOnlyTeamResponseSchema>

export const GetSchedulingResponseSchema = z
  .strictObject({
    dependencies: z
      .enum(['Sequential', 'Concurrent'])
      .meta({
        description: 'The dependencies for the plan. This is "Sequential" or "Concurrent".',
      }),
    endDate: GetDateFieldResponseSchema.meta({ description: 'The end date field for the plan.' }),
    estimation: z
      .enum(['StoryPoints', 'Days', 'Hours'])
      .meta({
        description: 'The estimation unit for the plan. This is "StoryPoints", "Days" or "Hours".',
      }),
    inferredDates: z
      .enum(['None', 'SprintDates', 'ReleaseDates', 'AnySprintDates'])
      .meta({
        description:
          'The inferred dates for the plan. This is "None", "SprintDates" or "ReleaseDates".',
      }),
    startDate: GetDateFieldResponseSchema.meta({
      description: 'The start date field for the plan.',
    }),
  })
  .meta({ ref: 'GetSchedulingResponse' })

export type GetSchedulingResponse = z.infer<typeof GetSchedulingResponseSchema>

export const GetPlanResponseSchema = z
  .strictObject({
    crossProjectReleases: z
      .array(GetCrossProjectReleaseResponseSchema)
      .meta({ description: 'The cross-project releases included in the plan.' })
      .exactOptional(),
    customFields: z
      .array(GetCustomFieldResponseSchema)
      .meta({ description: 'The custom fields for the plan.' })
      .exactOptional(),
    exclusionRules: GetExclusionRulesResponseSchema.meta({
      description: 'The exclusion rules for the plan.',
    }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The plan ID.' }),
    issueSources: z
      .array(GetIssueSourceResponseSchema)
      .meta({ description: 'The issue sources included in the plan.' })
      .exactOptional(),
    lastSaved: z
      .string()
      .meta({ description: 'The date when the plan was last saved in UTC.' })
      .exactOptional(),
    leadAccountId: z
      .string()
      .meta({ description: 'The account ID of the plan lead.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The plan name.' }).exactOptional(),
    permissions: z
      .array(GetPermissionResponseSchema)
      .meta({ description: 'The permissions for the plan.' })
      .exactOptional(),
    scheduling: GetSchedulingResponseSchema.meta({
      description: 'The scheduling settings for the plan.',
    }),
    status: z
      .enum(['Active', 'Trashed', 'Archived'])
      .meta({ description: 'The plan status. This is "Active", "Trashed" or "Archived".' }),
  })
  .meta({ ref: 'GetPlanResponse' })

export type GetPlanResponse = z.infer<typeof GetPlanResponseSchema>

export const GetPlanResponseForPageSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The plan ID.' }),
    issueSources: z
      .array(GetIssueSourceResponseSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The issue sources included in the plan.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The plan name.' }),
    scenarioId: z.string().meta({ description: 'Default scenario ID.' }),
    status: z
      .enum(['Active', 'Trashed', 'Archived'])
      .meta({ description: 'The plan status. This is "Active", "Trashed" or "Archived".' }),
  })
  .meta({ ref: 'GetPlanResponseForPage' })

export type GetPlanResponseForPage = z.infer<typeof GetPlanResponseForPageSchema>

export const GetProjectsWithFieldSchemesResponseSchema = z
  .strictObject({
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'Response item returned from get projects with field schemes.' })
  .meta({ ref: 'GetProjectsWithFieldSchemesResponse' })

export type GetProjectsWithFieldSchemesResponse = z.infer<
  typeof GetProjectsWithFieldSchemesResponseSchema
>

export const GetTeamResponseForPageSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The team ID.' }),
    name: z
      .string()
      .meta({ description: 'The team name. This is returned if the type is "PlanOnly".' })
      .exactOptional(),
    type: z
      .enum(['PlanOnly', 'Atlassian'])
      .meta({ description: 'The team type. This is "PlanOnly" or "Atlassian".' }),
  })
  .meta({ ref: 'GetTeamResponseForPage' })

export type GetTeamResponseForPage = z.infer<typeof GetTeamResponseForPageSchema>

export const GlobalScopeBeanSchema = z
  .strictObject({
    attributes: z
      .array(z.enum(['notSelectable', 'defaultValue']))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "Defines the behavior of the option in the global context.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'GlobalScopeBean' })

export type GlobalScopeBean = z.infer<typeof GlobalScopeBeanSchema>

export const PagedListUserDetailsApplicationUserSchema = z
  .strictObject({
    'end-index': z
      .int32()
      .meta({ description: 'The index of the last item returned on the page.', readOnly: true })
      .exactOptional(),
    items: z
      .array(UserDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
    'max-results': z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'The number of items on the page.', readOnly: true })
      .exactOptional(),
    'start-index': z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A paged list. To access additional details append `[start-index:end-index]` to the expand request. For example, `?expand=sharedUsers[10:40]` returns a list starting at item 10 and finishing at item 40.',
  })
  .meta({ ref: 'PagedListUserDetailsApplicationUser' })

export type PagedListUserDetailsApplicationUser = z.infer<
  typeof PagedListUserDetailsApplicationUserSchema
>

export const GroupSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional group details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    groupId: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of group.' }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL for these group details.', readOnly: true })
      .exactOptional(),
    users: PagedListUserDetailsApplicationUserSchema.meta({
      description:
        'A paginated list of the users that are members of the group. A maximum of 50 users is returned in the list, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 50 users, use`?expand=users[51:100]`.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupDetailsSchema = z
  .strictObject({
    groupId: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products. For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the group.' }).exactOptional(),
  })
  .meta({ description: 'Details about a group.' })
  .meta({ ref: 'GroupDetails' })

export type GroupDetails = z.infer<typeof GroupDetailsSchema>

export const HealthCheckResultSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the Jira health check item.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the Jira health check item.' })
      .exactOptional(),
    passed: z
      .boolean()
      .meta({ description: 'Whether the Jira health check item passed or failed.' })
      .exactOptional(),
  })
  .meta({ description: 'Jira instance health check results. Deprecated and no longer returned.' })
  .meta({ ref: 'HealthCheckResult' })

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>

export const IconSchema = z
  .looseObject({
    link: z
      .string()
      .meta({
        description:
          'The URL of the tooltip, used only for a status icon. If not set, the status icon in Jira is not clickable.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the icon. This is used as follows:\n\n *  For a status icon it is used as a tooltip on the icon. If not set, the status icon doesn\'t display a tooltip in Jira.\n *  For the remote object icon it is used in conjunction with the application name to display a tooltip for the link\'s icon. The tooltip takes the format "\\[application name\\] icon title". Blank itemsare excluded from the tooltip title. If both items are blank, the icon tooltop displays as "Web Link".',
      })
      .exactOptional(),
    url16x16: z
      .string()
      .meta({ description: 'The URL of an icon that displays at 16x16 pixel in Jira.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An icon. If no icon is defined:\n\n *  for a status icon, no status icon displays in Jira.\n *  for the remote object icon, the default link icon displays in Jira.',
  })
  .meta({ ref: 'Icon' })

export type Icon = z.infer<typeof IconSchema>

export const IconBeanSchema = z
  .strictObject({
    link: z
      .string()
      .meta({ description: 'The URL of the tooltip, used only for a status icon.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the icon, for use as a tooltip on the icon.' })
      .exactOptional(),
    url16x16: z.string().meta({ description: 'The URL of a 16x16 pixel icon.' }).exactOptional(),
  })
  .meta({ description: 'An icon.' })
  .meta({ ref: 'IconBean' })

export type IconBean = z.infer<typeof IconBeanSchema>

export const IdBeanSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
      }),
  })
  .meta({ ref: 'IdBean' })

export type IdBean = z.infer<typeof IdBeanSchema>

export const IdOrKeyBeanSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the referenced item.' })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the referenced item.' }).exactOptional(),
  })
  .meta({ ref: 'IdOrKeyBean' })

export type IdOrKeyBean = z.infer<typeof IdOrKeyBeanSchema>

export const InputStreamSourceSchema = z
  .strictObject({ inputStream: z.object({}).exactOptional() })
  .meta({ ref: 'InputStreamSource' })

export type InputStreamSource = z.infer<typeof InputStreamSourceSchema>

export const IssueArchivalSyncRequestSchema = z
  .strictObject({ issueIdsOrKeys: z.array(z.string()).exactOptional() })
  .meta({ description: 'List of Issue Ids Or Keys that are to be archived or unarchived' })
  .meta({ ref: 'IssueArchivalSyncRequest' })

export type IssueArchivalSyncRequest = z.infer<typeof IssueArchivalSyncRequestSchema>

export const IssueArchivalSyncResponseSchema = z
  .strictObject({
    errors: ErrorsSchema.exactOptional(),
    numberOfIssuesUpdated: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'Number of archived/unarchived issues and list of errors that occurred during the action, if any.',
  })
  .meta({ ref: 'IssueArchivalSyncResponse' })

export type IssueArchivalSyncResponse = z.infer<typeof IssueArchivalSyncResponseSchema>

export const IssueBulkDeletePayloadSchema = z
  .strictObject({
    selectedIssueIdsOrKeys: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'List of issue IDs or keys which are to be bulk deleted. These IDs or keys can be from different projects and issue types.',
        writeOnly: true,
      }),
    sendBulkNotification: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'A boolean value that indicates whether to send a bulk change notification when the issues are being deleted.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Issue Bulk Delete Payload' })
  .meta({ ref: 'IssueBulkDeletePayload' })

export type IssueBulkDeletePayload = z.infer<typeof IssueBulkDeletePayloadSchema>

export const JiraSelectedOptionFieldSchema = z
  .strictObject({
    optionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'JiraSelectedOptionField' })

export type JiraSelectedOptionField = z.infer<typeof JiraSelectedOptionFieldSchema>

export const JiraCascadingSelectFieldSchema = z
  .strictObject({
    childOptionValue: JiraSelectedOptionFieldSchema.exactOptional(),
    fieldId: z.string(),
    parentOptionValue: JiraSelectedOptionFieldSchema,
  })
  .meta({ ref: 'JiraCascadingSelectField' })

export type JiraCascadingSelectField = z.infer<typeof JiraCascadingSelectFieldSchema>

export const JiraNumberFieldSchema = z
  .strictObject({ fieldId: z.string(), value: z.number().exactOptional() })
  .meta({ ref: 'JiraNumberField' })

export type JiraNumberField = z.infer<typeof JiraNumberFieldSchema>

export const JiraColorInputSchema = z
  .strictObject({ name: z.string() })
  .meta({ ref: 'JiraColorInput' })

export type JiraColorInput = z.infer<typeof JiraColorInputSchema>

export const JiraColorFieldSchema = z
  .strictObject({ color: JiraColorInputSchema, fieldId: z.string() })
  .meta({ ref: 'JiraColorField' })

export type JiraColorField = z.infer<typeof JiraColorFieldSchema>

export const JiraDateInputSchema = z
  .strictObject({ formattedDate: z.string() })
  .meta({ ref: 'JiraDateInput' })

export type JiraDateInput = z.infer<typeof JiraDateInputSchema>

export const JiraDateFieldSchema = z
  .strictObject({ date: JiraDateInputSchema.exactOptional(), fieldId: z.string() })
  .meta({ ref: 'JiraDateField' })

export type JiraDateField = z.infer<typeof JiraDateFieldSchema>

export const JiraDateTimeInputSchema = z
  .strictObject({ formattedDateTime: z.string() })
  .meta({ ref: 'JiraDateTimeInput' })

export type JiraDateTimeInput = z.infer<typeof JiraDateTimeInputSchema>

export const JiraDateTimeFieldSchema = z
  .strictObject({ dateTime: JiraDateTimeInputSchema, fieldId: z.string() })
  .meta({ ref: 'JiraDateTimeField' })

export type JiraDateTimeField = z.infer<typeof JiraDateTimeFieldSchema>

export const JiraIssueTypeFieldSchema = z
  .strictObject({ issueTypeId: z.string() })
  .meta({ ref: 'JiraIssueTypeField' })

export type JiraIssueTypeField = z.infer<typeof JiraIssueTypeFieldSchema>

export const JiraLabelPropertiesInputJackson1Schema = z
  .strictObject({
    color: z
      .enum([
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
      ])
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'JiraLabelPropertiesInputJackson1' })

export type JiraLabelPropertiesInputJackson1 = z.infer<
  typeof JiraLabelPropertiesInputJackson1Schema
>

export const JiraLabelsInputSchema = z
  .strictObject({ name: z.string() })
  .meta({ ref: 'JiraLabelsInput' })

export type JiraLabelsInput = z.infer<typeof JiraLabelsInputSchema>

export const JiraLabelsFieldSchema = z
  .strictObject({
    bulkEditMultiSelectFieldOption: z.enum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL']),
    fieldId: z.string(),
    labelProperties: z.array(JiraLabelPropertiesInputJackson1Schema).exactOptional(),
    labels: z.array(JiraLabelsInputSchema),
  })
  .meta({ ref: 'JiraLabelsField' })

export type JiraLabelsField = z.infer<typeof JiraLabelsFieldSchema>

export const JiraGroupInputSchema = z
  .strictObject({ groupName: z.string() })
  .meta({ ref: 'JiraGroupInput' })

export type JiraGroupInput = z.infer<typeof JiraGroupInputSchema>

export const JiraMultipleGroupPickerFieldSchema = z
  .strictObject({ fieldId: z.string(), groups: z.array(JiraGroupInputSchema) })
  .meta({ ref: 'JiraMultipleGroupPickerField' })

export type JiraMultipleGroupPickerField = z.infer<typeof JiraMultipleGroupPickerFieldSchema>

export const JiraUserFieldSchema = z
  .strictObject({ accountId: z.string() })
  .meta({ ref: 'JiraUserField' })

export type JiraUserField = z.infer<typeof JiraUserFieldSchema>

export const JiraMultipleSelectUserPickerFieldSchema = z
  .strictObject({ fieldId: z.string(), users: z.array(JiraUserFieldSchema).exactOptional() })
  .meta({ ref: 'JiraMultipleSelectUserPickerField' })

export type JiraMultipleSelectUserPickerField = z.infer<
  typeof JiraMultipleSelectUserPickerFieldSchema
>

export const JiraMultipleSelectFieldSchema = z
  .strictObject({ fieldId: z.string(), options: z.array(JiraSelectedOptionFieldSchema) })
  .meta({ ref: 'JiraMultipleSelectField' })

export type JiraMultipleSelectField = z.infer<typeof JiraMultipleSelectFieldSchema>

export const JiraVersionFieldSchema = z
  .strictObject({ versionId: z.string().exactOptional() })
  .meta({ ref: 'JiraVersionField' })

export type JiraVersionField = z.infer<typeof JiraVersionFieldSchema>

export const JiraMultipleVersionPickerFieldSchema = z
  .strictObject({
    bulkEditMultiSelectFieldOption: z.enum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL']),
    fieldId: z.string(),
    versions: z.array(JiraVersionFieldSchema),
  })
  .meta({ ref: 'JiraMultipleVersionPickerField' })

export type JiraMultipleVersionPickerField = z.infer<typeof JiraMultipleVersionPickerFieldSchema>

export const JiraComponentFieldSchema = z
  .strictObject({
    componentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'JiraComponentField' })

export type JiraComponentField = z.infer<typeof JiraComponentFieldSchema>

export const JiraMultiSelectComponentFieldSchema = z
  .strictObject({
    bulkEditMultiSelectFieldOption: z.enum(['ADD', 'REMOVE', 'REPLACE', 'REMOVE_ALL']),
    components: z.array(JiraComponentFieldSchema),
    fieldId: z.string(),
  })
  .meta({ ref: 'JiraMultiSelectComponentField' })

export type JiraMultiSelectComponentField = z.infer<typeof JiraMultiSelectComponentFieldSchema>

export const JiraDurationFieldSchema = z
  .strictObject({ originalEstimateField: z.string() })
  .meta({ ref: 'JiraDurationField' })

export type JiraDurationField = z.infer<typeof JiraDurationFieldSchema>

export const JiraPriorityFieldSchema = z
  .strictObject({ priorityId: z.string() })
  .meta({ ref: 'JiraPriorityField' })

export type JiraPriorityField = z.infer<typeof JiraPriorityFieldSchema>

export const JiraRichTextInputSchema = z
  .strictObject({ adfValue: z.record(z.string(), z.any()).exactOptional() })
  .meta({ ref: 'JiraRichTextInput' })

export type JiraRichTextInput = z.infer<typeof JiraRichTextInputSchema>

export const JiraRichTextFieldSchema = z
  .strictObject({ fieldId: z.string(), richText: JiraRichTextInputSchema })
  .meta({ ref: 'JiraRichTextField' })

export type JiraRichTextField = z.infer<typeof JiraRichTextFieldSchema>

export const JiraSingleGroupPickerFieldSchema = z
  .strictObject({ fieldId: z.string(), group: JiraGroupInputSchema })
  .meta({ ref: 'JiraSingleGroupPickerField' })

export type JiraSingleGroupPickerField = z.infer<typeof JiraSingleGroupPickerFieldSchema>

export const JiraSingleLineTextFieldSchema = z
  .strictObject({ fieldId: z.string(), text: z.string() })
  .meta({ ref: 'JiraSingleLineTextField' })

export type JiraSingleLineTextField = z.infer<typeof JiraSingleLineTextFieldSchema>

export const JiraSingleSelectUserPickerFieldSchema = z
  .strictObject({ fieldId: z.string(), user: JiraUserFieldSchema.exactOptional() })
  .meta({ ref: 'JiraSingleSelectUserPickerField' })

export type JiraSingleSelectUserPickerField = z.infer<typeof JiraSingleSelectUserPickerFieldSchema>

export const JiraSingleSelectFieldSchema = z
  .strictObject({ fieldId: z.string(), option: JiraSelectedOptionFieldSchema })
  .meta({
    description:
      'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
  })
  .meta({ ref: 'JiraSingleSelectField' })

export type JiraSingleSelectField = z.infer<typeof JiraSingleSelectFieldSchema>

export const JiraSingleVersionPickerFieldSchema = z
  .strictObject({ fieldId: z.string(), version: JiraVersionFieldSchema })
  .meta({ ref: 'JiraSingleVersionPickerField' })

export type JiraSingleVersionPickerField = z.infer<typeof JiraSingleVersionPickerFieldSchema>

export const JiraStatusInputSchema = z
  .strictObject({ statusId: z.string() })
  .meta({ ref: 'JiraStatusInput' })

export type JiraStatusInput = z.infer<typeof JiraStatusInputSchema>

export const JiraTimeTrackingFieldSchema = z
  .strictObject({ timeRemaining: z.string() })
  .meta({ ref: 'JiraTimeTrackingField' })

export type JiraTimeTrackingField = z.infer<typeof JiraTimeTrackingFieldSchema>

export const JiraUrlFieldSchema = z
  .strictObject({ fieldId: z.string(), url: z.string() })
  .meta({ ref: 'JiraUrlField' })

export type JiraUrlField = z.infer<typeof JiraUrlFieldSchema>

export const JiraIssueFieldsSchema = z
  .strictObject({
    cascadingSelectFields: z
      .array(JiraCascadingSelectFieldSchema)
      .meta({
        description:
          "Add or clear a cascading select field:\n\n *  To add, specify `optionId` for both parent and child.\n *  To clear the child, set its `optionId` to null.\n *  To clear both, set the parent's `optionId` to null.",
      })
      .exactOptional(),
    clearableNumberFields: z
      .array(JiraNumberFieldSchema)
      .meta({
        description:
          'Add or clear a number field:\n\n *  To add, specify a numeric `value`.\n *  To clear, set `value` to `null`.',
      })
      .exactOptional(),
    colorFields: z
      .array(JiraColorFieldSchema)
      .meta({
        description:
          'Add or clear a color field:\n\n *  To add, specify the color `name`. Available colors are: `purple`, `blue`, `green`, `teal`, `yellow`, `orange`, `grey`, `dark purple`, `dark blue`, `dark green`, `dark teal`, `dark yellow`, `dark orange`, `dark grey`.\n *  To clear, set the color `name` to an empty string.',
      })
      .exactOptional(),
    datePickerFields: z
      .array(JiraDateFieldSchema)
      .meta({
        description:
          'Add or clear a date picker field:\n\n *  To add, specify the date in `d/mmm/yy` format or ISO format `dd-mm-yyyy`.\n *  To clear, set `formattedDate` to an empty string.',
      })
      .exactOptional(),
    dateTimePickerFields: z
      .array(JiraDateTimeFieldSchema)
      .meta({
        description:
          'Add or clear the planned start date and time:\n\n *  To add, specify the date and time in ISO format for `formattedDateTime`.\n *  To clear, provide an empty string for `formattedDateTime`.',
      })
      .exactOptional(),
    issueType: JiraIssueTypeFieldSchema.meta({
      description: 'Set the issue type field by providing an `issueTypeId`.',
    }).exactOptional(),
    labelsFields: z
      .array(JiraLabelsFieldSchema)
      .meta({
        description:
          'Edit a labels field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear labels, use the `REMOVE_ALL` option with an empty `labels` array.',
      })
      .exactOptional(),
    multipleGroupPickerFields: z
      .array(JiraMultipleGroupPickerFieldSchema)
      .meta({
        description:
          'Add or clear a multi-group picker field:\n\n *  To add groups, provide an array of groups with `groupName`s.\n *  To clear all groups, use an empty `groups` array.',
      })
      .exactOptional(),
    multipleSelectClearableUserPickerFields: z
      .array(JiraMultipleSelectUserPickerFieldSchema)
      .meta({
        description:
          'Assign or unassign multiple users to/from a field:\n\n *  To assign, provide an array of user `accountId`s.\n *  To clear, set `users` to `null`.',
      })
      .exactOptional(),
    multipleSelectFields: z
      .array(JiraMultipleSelectFieldSchema)
      .meta({
        description:
          'Add or clear a multi-select field:\n\n *  To add, provide an array of options with `optionId`s.\n *  To clear, use an empty `options` array.',
      })
      .exactOptional(),
    multipleVersionPickerFields: z
      .array(JiraMultipleVersionPickerFieldSchema)
      .meta({
        description:
          'Edit a multi-version picker field like Fix Versions/Affects Versions:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear the field, use the `REMOVE_ALL` option with an empty `versions` array.',
      })
      .exactOptional(),
    multiselectComponents: JiraMultiSelectComponentFieldSchema.meta({
      description:
        'Edit a multi select components field:\n\n *  Options include `ADD`, `REPLACE`, `REMOVE`, or `REMOVE_ALL` for bulk edits.\n *  To clear, use the `REMOVE_ALL` option with an empty `components` array.',
    }).exactOptional(),
    originalEstimateField: JiraDurationFieldSchema.meta({
      description: 'Edit the original estimate field.',
    }).exactOptional(),
    priority: JiraPriorityFieldSchema.meta({
      description: 'Set the priority of an issue by specifying a `priorityId`.',
    }).exactOptional(),
    richTextFields: z
      .array(JiraRichTextFieldSchema)
      .meta({
        description:
          'Add or clear a rich text field:\n\n *  To add, provide `adfValue`. Note that rich text fields only support ADF values.\n *  To clear, use an empty `richText` object.\n\nFor ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure).',
      })
      .exactOptional(),
    singleGroupPickerFields: z
      .array(JiraSingleGroupPickerFieldSchema)
      .meta({
        description:
          'Add or clear a single group picker field:\n\n *  To add, specify the group with `groupName`.\n *  To clear, set `groupName` to an empty string.',
      })
      .exactOptional(),
    singleLineTextFields: z
      .array(JiraSingleLineTextFieldSchema)
      .meta({
        description:
          'Add or clear a single line text field:\n\n *  To add, provide the `text` value.\n *  To clear, set `text` to an empty string.',
      })
      .exactOptional(),
    singleSelectClearableUserPickerFields: z
      .array(JiraSingleSelectUserPickerFieldSchema)
      .meta({
        description:
          "Edit assignment for single select user picker fields like Assignee/Reporter:\n\n *  To assign an issue, specify the user's `accountId`.\n *  To unassign an issue, set `user` to `null`.\n *  For automatic assignment, set `accountId` to `-1`.",
      })
      .exactOptional(),
    singleSelectFields: z
      .array(JiraSingleSelectFieldSchema)
      .meta({
        description:
          'Add or clear a single select field:\n\n *  To add, specify the option with an `optionId`.\n *  To clear, pass an option with `optionId` as `-1`.',
      })
      .exactOptional(),
    singleVersionPickerFields: z
      .array(JiraSingleVersionPickerFieldSchema)
      .meta({
        description:
          'Add or clear a single version picker field:\n\n *  To add, specify the version with a `versionId`.\n *  To clear, set `versionId` to `-1`.',
      })
      .exactOptional(),
    status: JiraStatusInputSchema.exactOptional(),
    timeTrackingField: JiraTimeTrackingFieldSchema.meta({
      description: 'Edit the time tracking field.',
    }).exactOptional(),
    urlFields: z
      .array(JiraUrlFieldSchema)
      .meta({
        description:
          'Add or clear a URL field:\n\n *  To add, provide the `url` with the desired URL value.\n *  To clear, set `url` to an empty string.',
      })
      .exactOptional(),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'JiraIssueFields' })

export type JiraIssueFields = z.infer<typeof JiraIssueFieldsSchema>

export const IssueBulkEditPayloadSchema = z
  .strictObject({
    editedFieldsInput: JiraIssueFieldsSchema.meta({
      description:
        'An object that defines the values to be updated in specified fields of an issue. The structure and content of this parameter vary depending on the type of field being edited. Although the order is not significant, ensure that field IDs align with those in selectedActions.',
    }),
    selectedActions: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'List of all the field IDs that are to be bulk edited. Each field ID in this list corresponds to a specific attribute of an issue that is set to be modified in the bulk edit operation. The relevant field ID can be obtained by calling the Bulk Edit Get Fields REST API (documentation available on this page itself).',
        writeOnly: true,
      }),
    selectedIssueIdsOrKeys: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'List of issue IDs or keys which are to be bulk edited. These IDs or keys can be from different projects and issue types.',
        writeOnly: true,
      }),
    sendBulkNotification: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'A boolean value that indicates whether to send a bulk change notification when the issues are being edited.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Issue Bulk Edit Payload' })
  .meta({ ref: 'IssueBulkEditPayload' })

export type IssueBulkEditPayload = z.infer<typeof IssueBulkEditPayloadSchema>

export const TargetClassificationSchema = z
  .strictObject({
    classifications: z
      .record(z.string(), z.array(z.string().meta({ writeOnly: true })).meta({ writeOnly: true }))
      .meta({
        description:
          'An object with the key as the ID of the target classification and value with the list of the IDs of the current source classifications.',
        writeOnly: true,
      }),
    issueType: z
      .string()
      .meta({
        description:
          'ID of the source issueType to which issues present in `issueIdOrKeys` belongs.',
        writeOnly: true,
      })
      .exactOptional(),
    projectKeyOrId: z
      .string()
      .meta({
        description:
          'ID or key of the source project to which issues present in `issueIdOrKeys` belongs.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Classification mapping for classifications in source issues to respective target classification.',
    writeOnly: true,
  })
  .meta({ ref: 'targetClassification' })

export type TargetClassification = z.infer<typeof TargetClassificationSchema>

export const MandatoryFieldValueSchema = z
  .object({
    retain: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description: 'If `true`, will try to retain original non-null issue field values on move.',
        writeOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['adf', 'raw'])
      .nullable()
      .default('raw')
      .meta({
        description: 'Will treat as `MandatoryFieldValue` if type is `raw` or `empty`',
        writeOnly: true,
      })
      .exactOptional(),
    value: z
      .array(
        z
          .string()
          .meta({
            description:
              'Value for each field. Provide a <code>list of strings</code> for non-ADF fields.',
            writeOnly: true,
          }),
      )
      .meta({
        description: 'Value for each field. Provide a `list of strings` for non-ADF fields.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'List of string of inputs' })
  .meta({ ref: 'MandatoryFieldValue' })

export type MandatoryFieldValue = z.infer<typeof MandatoryFieldValueSchema>

export const MandatoryFieldValueForADFSchema = z
  .object({
    retain: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description: 'If `true`, will try to retain original non-null issue field values on move.',
        writeOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['adf', 'raw'])
      .default('raw')
      .meta({
        description: 'Will treat as `MandatoryFieldValueForADF` if type is `adf`',
        writeOnly: true,
      }),
    value: z
      .object({})
      .meta({
        description:
          'Value for each field. Accepts Atlassian Document Format (ADF) for rich text fields like `description`, `environments`. For ADF format details, refer to: [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure)',
        writeOnly: true,
      }),
  })
  .meta({ description: 'An object notation input' })
  .meta({ ref: 'MandatoryFieldValueForADF' })

export type MandatoryFieldValueForADF = z.infer<typeof MandatoryFieldValueForADFSchema>

export const Fields2Schema = z
  .union([MandatoryFieldValueSchema, MandatoryFieldValueForADFSchema])
  .meta({
    description: 'Can contain multiple field values of following types depending on `type` key',
    writeOnly: true,
  })
  .meta({ ref: 'fields' })

export type Fields2 = z.infer<typeof Fields2Schema>

export const TargetMandatoryFieldsSchema = z
  .strictObject({
    fields: z
      .record(z.string(), Fields2Schema)
      .meta({ description: 'Contains the value of mandatory fields', writeOnly: true }),
  })
  .nullable()
  .meta({ description: 'Field mapping for mandatory fields in target', writeOnly: true })
  .meta({ ref: 'targetMandatoryFields' })

export type TargetMandatoryFields = z.infer<typeof TargetMandatoryFieldsSchema>

export const TargetStatusSchema = z
  .strictObject({
    statuses: z
      .record(z.string(), z.array(z.string().meta({ writeOnly: true })).meta({ writeOnly: true }))
      .meta({
        description:
          'An object with the key as the ID of the target status and value with the list of the IDs of the current source statuses.',
        writeOnly: true,
      }),
  })
  .nullable()
  .meta({
    description:
      'Status mapping for statuses in source workflow to respective target status in target workflow.',
    writeOnly: true,
  })
  .meta({ ref: 'targetStatus' })

export type TargetStatus = z.infer<typeof TargetStatusSchema>

export const TargetToSourcesMappingSchema = z
  .strictObject({
    inferClassificationDefaults: z
      .boolean()
      .meta({
        description:
          "If `true`, when issues are moved into this target group, they will adopt the target project's default classification, if they don't have a classification already. If they do have a classification, it will be kept the same even after the move. Leave `targetClassification` empty when using this.\n\nIf `false`, you must provide a `targetClassification` mapping for each classification associated with the selected issues.\n\n[Benefit from data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/)",
        writeOnly: true,
      }),
    inferFieldDefaults: z
      .boolean()
      .meta({
        description:
          "If `true`, values from the source issues will be retained for the mandatory fields in the field configuration of the destination project. The `targetMandatoryFields` property shouldn't be defined.\n\nIf `false`, the user is required to set values for mandatory fields present in the field configuration of the destination project. Provide input by defining the `targetMandatoryFields` property",
        writeOnly: true,
      }),
    inferStatusDefaults: z
      .boolean()
      .meta({
        description:
          'If `true`, the statuses of issues being moved in this target group that are not present in the target workflow will be changed to the default status of the target workflow (see below). Leave `targetStatus` empty when using this.\n\nIf `false`, you must provide a `targetStatus` for each status not present in the target workflow.\n\nThe default status in a workflow is referred to as the "initial status". Each workflow has its own unique initial status. When an issue is created, it is automatically assigned to this initial status. Read more about configuring initial statuses: [Configure the initial status | Atlassian Support.](https://support.atlassian.com/jira-cloud-administration/docs/configure-the-initial-status/)',
        writeOnly: true,
      }),
    inferSubtaskTypeDefault: z
      .boolean()
      .meta({
        description:
          'When an issue is moved, its subtasks (if there are any) need to be moved with it. `inferSubtaskTypeDefault` helps with moving the subtasks by picking a random subtask type in the target project.\n\nIf `true`, subtasks will automatically move to the same project as their parent.\n\nWhen they move:\n\n *  Their `issueType` will be set to the default for subtasks in the target project.\n *  Values for mandatory fields will be retained from the source issues\n *  Specifying separate mapping for implicit subtasks won’t be allowed.\n\nIf `false`, you must manually move the subtasks. They will retain the parent which they had in the current project after being moved.',
        writeOnly: true,
      }),
    issueIdsOrKeys: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ description: 'List of issue IDs or keys to be moved.', writeOnly: true })
      .exactOptional(),
    targetClassification: z
      .array(TargetClassificationSchema)
      .nullable()
      .meta({
        description:
          'List of the objects containing classifications in the source issues and their new values which need to be set during the bulk move operation.\n\nIt is mandatory to provide source classification to target classification mapping when the source classification is invalid for the target project and issue type.\n\n *  **You should only define this property when `inferClassificationDefaults` is `false`.**\n *  **In order to provide mapping for issues which don\'t have a classification, use `"-1"`.**',
        writeOnly: true,
      })
      .exactOptional(),
    targetMandatoryFields: z
      .array(TargetMandatoryFieldsSchema)
      .nullable()
      .meta({
        description:
          'List of objects containing mandatory fields in the target field configuration and new values that need to be set during the bulk move operation.\n\nThe new values will only be applied if the field is mandatory in the target project and at least one issue from the source has that field empty, or if the field context is different in the target project (e.g. project-scoped version fields).\n\n**You should only define this property when `inferFieldDefaults` is `false`.**',
        writeOnly: true,
      })
      .exactOptional(),
    targetStatus: z
      .array(TargetStatusSchema)
      .nullable()
      .meta({
        description:
          'List of the objects containing statuses in the source workflow and their new values which need to be set during the bulk move operation.\n\nThe new values will only be applied if the source status is invalid for the target project and issue type.\n\nIt is mandatory to provide source status to target status mapping when the source status is invalid for the target project and issue type.\n\n**You should only define this property when `inferStatusDefaults` is `false`.**',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .refine((val) => ['issueIdOrKeys'].every((key) => key in val))
  .meta({
    description:
      'An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.',
  })
  .meta({ ref: 'targetToSourcesMapping' })

export type TargetToSourcesMapping = z.infer<typeof TargetToSourcesMappingSchema>

export const IssueBulkMovePayloadSchema = z
  .strictObject({
    sendBulkNotification: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'A boolean value that indicates whether to send a bulk change notification when the issues are being moved.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
        writeOnly: true,
      })
      .exactOptional(),
    targetToSourcesMapping: z
      .record(z.string(), TargetToSourcesMappingSchema)
      .meta({
        description:
          "An object representing the mapping of issues and data related to destination entities, like fields and statuses, that are required during a bulk move.\n\nThe key is a string that is created by concatenating the following three entities in order, separated by commas. The format is `<project ID or key>,<issueType ID>,<parent ID or key>`. It should be unique across mappings provided in the payload. If you provide multiple mappings for the same key, only one will be processed. However, the operation won't fail, so the error may be hard to track down.\n\n *  ***Destination project*** (Required): ID or key of the project to which the issues are being moved.\n *  ***Destination issueType*** (Required): ID of the issueType to which the issues are being moved.\n *  ***Destination parent ID or key*** (Optional): ID or key of the issue which will become the parent of the issues being moved. Only required when the destination issueType is a subtask.",
      })
      .exactOptional(),
  })
  .refine((val) => ['targetToMultipleSourceMapping'].every((key) => key in val))
  .meta({ description: 'Issue Bulk Move Payload' })
  .meta({ ref: 'IssueBulkMovePayload' })

export type IssueBulkMovePayload = z.infer<typeof IssueBulkMovePayloadSchema>

export const IssueBulkTransitionPayloadSchema = z
  .strictObject({
    bulkTransitionInputs: z
      .array(BulkTransitionSubmitInputSchema)
      .meta({
        description:
          'List of objects and each object has two properties:\n\n *  Issues that will be bulk transitioned.\n *  TransitionId that corresponds to a specific transition of issues that share the same workflow.',
        writeOnly: true,
      }),
    sendBulkNotification: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'A boolean value that indicates whether to send a bulk change notification when the issues are being transitioned.\n\nIf `true`, dispatches a bulk notification email to users about the updates.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Issue Bulk Transition Payload' })
  .meta({ ref: 'IssueBulkTransitionPayload' })

export type IssueBulkTransitionPayload = z.infer<typeof IssueBulkTransitionPayloadSchema>

export const IssueBulkWatchOrUnwatchPayloadSchema = z
  .strictObject({
    selectedIssueIdsOrKeys: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'List of issue IDs or keys which are to be bulk watched or unwatched. These IDs or keys can be from different projects and issue types.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Issue Bulk Watch Or Unwatch Payload' })
  .meta({ ref: 'IssueBulkWatchOrUnwatchPayload' })

export type IssueBulkWatchOrUnwatchPayload = z.infer<typeof IssueBulkWatchOrUnwatchPayloadSchema>

export const IssueChangelogIdsSchema = z
  .strictObject({
    changelogIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of changelog IDs.' }),
  })
  .meta({ description: 'A list of changelog IDs.' })
  .meta({ ref: 'IssueChangelogIds' })

export type IssueChangelogIds = z.infer<typeof IssueChangelogIdsSchema>

export const IssueCommentListRequestBeanSchema = z
  .strictObject({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.' }),
  })
  .meta({ ref: 'IssueCommentListRequestBean' })

export type IssueCommentListRequestBean = z.infer<typeof IssueCommentListRequestBeanSchema>

export const IssueTypeIssueCreateMetadataSchema = z
  .strictObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The ID of the issue type's avatar.", readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue type.', readOnly: true })
      .exactOptional(),
    entityId: z
      .uuid()
      .meta({ description: 'Unique ID for next-gen projects.', readOnly: true })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional issue type metadata details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    fields: z
      .record(z.string(), FieldMetadataSchema)
      .meta({
        description: 'List of the fields available when creating an issue for the issue type.',
        readOnly: true,
      })
      .exactOptional(),
    hierarchyLevel: z
      .int32()
      .meta({ description: 'Hierarchy level of the issue type.', readOnly: true })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: "The URL of the issue type's avatar.", readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the issue type.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue type.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'Details of the next-gen projects the issue type is available in.',
      readOnly: true,
    }).exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of these issue type details.', readOnly: true })
      .exactOptional(),
    subtask: z
      .boolean()
      .meta({ description: 'Whether this issue type is used to create subtasks.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of the issue creation metadata for an issue type.' })
  .meta({ ref: 'IssueTypeIssueCreateMetadata' })

export type IssueTypeIssueCreateMetadata = z.infer<typeof IssueTypeIssueCreateMetadataSchema>

export const ProjectIssueCreateMetadataSchema = z
  .strictObject({
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: "List of the project's avatars, returning the avatar size and associated URL.",
      readOnly: true,
    }).exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional project issue create metadata details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the project.', readOnly: true }).exactOptional(),
    issuetypes: z
      .array(IssueTypeIssueCreateMetadataSchema)
      .meta({ description: 'List of the issue types supported by the project.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the project.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of the issue creation metadata for a project.' })
  .meta({ ref: 'ProjectIssueCreateMetadata' })

export type ProjectIssueCreateMetadata = z.infer<typeof ProjectIssueCreateMetadataSchema>

export const IssueCreateMetadataSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional project details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    projects: z
      .array(ProjectIssueCreateMetadataSchema)
      .meta({ description: 'List of projects and their issue creation metadata.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The wrapper for the issue creation metadata for a list of projects.' })
  .meta({ ref: 'IssueCreateMetadata' })

export type IssueCreateMetadata = z.infer<typeof IssueCreateMetadataSchema>

export const JsonNodeSchema = z
  .strictObject({
    array: z.boolean().exactOptional(),
    bigDecimal: z.boolean().exactOptional(),
    bigInteger: z.boolean().exactOptional(),
    bigIntegerValue: z.int().exactOptional(),
    binary: z.boolean().exactOptional(),
    binaryValue: z.array(z.string()).exactOptional(),
    boolean: z.boolean().exactOptional(),
    booleanValue: z.boolean().exactOptional(),
    containerNode: z.boolean().exactOptional(),
    decimalValue: z.number().exactOptional(),
    double: z.boolean().exactOptional(),
    doubleValue: z.number().exactOptional(),
    elements: z.object({}).exactOptional(),
    fieldNames: z.object({}).exactOptional(),
    fields: z.object({}).exactOptional(),
    floatingPointNumber: z.boolean().exactOptional(),
    int: z.boolean().exactOptional(),
    intValue: z.int32().exactOptional(),
    integralNumber: z.boolean().exactOptional(),
    long: z.boolean().exactOptional(),
    longValue: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    missingNode: z.boolean().exactOptional(),
    null: z.boolean().exactOptional(),
    number: z.boolean().exactOptional(),
    numberType: z
      .enum(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL'])
      .exactOptional(),
    numberValue: z.number().exactOptional(),
    object: z.boolean().exactOptional(),
    pojo: z.boolean().exactOptional(),
    textValue: z.string().exactOptional(),
    textual: z.boolean().exactOptional(),
    valueAsBoolean: z.boolean().exactOptional(),
    valueAsDouble: z.number().exactOptional(),
    valueAsInt: z.int32().exactOptional(),
    valueAsLong: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    valueAsText: z.string().exactOptional(),
    valueNode: z.boolean().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .refine((val) => Object.keys(val).length <= 10)
  .meta({ ref: 'JsonNode' })

export type JsonNode = z.infer<typeof JsonNodeSchema>

export const IssueEntityPropertiesSchema = z
  .strictObject({
    entitiesIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .min(1)
      .max(10000)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of entity property IDs.' })
      .exactOptional(),
    properties: z
      .record(z.string(), JsonNodeSchema)
      .meta({ description: 'A list of entity property keys and values.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Lists of issues and entity properties. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .meta({ ref: 'IssueEntityProperties' })

export type IssueEntityProperties = z.infer<typeof IssueEntityPropertiesSchema>

export const IssueEntityPropertiesForMultiUpdateSchema = z
  .strictObject({
    issueID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue.' })
      .exactOptional(),
    properties: z
      .record(z.string(), JsonNodeSchema)
      .meta({
        description:
          'Entity properties to set on the issue. The maximum length of an issue property value is 32768 characters.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .refine((val) => Object.keys(val).length <= 100)
  .meta({
    description:
      'An issue ID with entity property values. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .meta({ ref: 'IssueEntityPropertiesForMultiUpdate' })

export type IssueEntityPropertiesForMultiUpdate = z.infer<
  typeof IssueEntityPropertiesForMultiUpdateSchema
>

export const IssueEventSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the event.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the event.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about an issue event.' })
  .meta({ ref: 'IssueEvent' })

export type IssueEvent = z.infer<typeof IssueEventSchema>

export const ProjectScopeBeanSchema = z
  .strictObject({
    attributes: z
      .array(z.enum(['notSelectable', 'defaultValue']))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          "Defines the behavior of the option in the project.If notSelectable is set, the option cannot be set as the field's value. This is useful for archiving an option that has previously been selected but shouldn't be used anymore.If defaultValue is set, the option is selected by default.",
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The ID of the project that the option's behavior applies to." })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectScopeBean' })

export type ProjectScopeBean = z.infer<typeof ProjectScopeBeanSchema>

export const IssueFieldOptionScopeBeanSchema = z
  .strictObject({
    global: GlobalScopeBeanSchema.meta({
      description:
        'Defines the behavior of the option within the global context. If this property is set, even if set to an empty object, then the option is available in all projects.',
    }).exactOptional(),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'DEPRECATED' })
      .exactOptional(),
    projects2: z
      .array(ProjectScopeBeanSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Defines the projects in which the option is available and the behavior of the option within each project. Specify one object per project. The behavior of the option in a project context overrides the behavior in the global context.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'IssueFieldOptionScopeBean' })

export type IssueFieldOptionScopeBean = z.infer<typeof IssueFieldOptionScopeBeanSchema>

export const IssueFieldOptionConfigurationSchema = z
  .strictObject({
    attributes: z
      .array(z.enum(['notSelectable', 'defaultValue']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'DEPRECATED' })
      .exactOptional(),
    scope: IssueFieldOptionScopeBeanSchema.meta({
      description:
        'Defines the projects that the option is available in. If the scope is not defined, then the option is available in all projects.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of the projects the option is available in.' })
  .meta({ ref: 'IssueFieldOptionConfiguration' })

export type IssueFieldOptionConfiguration = z.infer<typeof IssueFieldOptionConfigurationSchema>

export const IssueFieldOptionSchema = z
  .strictObject({
    config: IssueFieldOptionConfigurationSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The unique identifier for the option. This is only unique within the select field's set of options.",
      }),
    properties: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
      })
      .exactOptional(),
    value: z.string().meta({ description: "The option's name, which is displayed in Jira." }),
  })
  .meta({ description: 'Details of the options for a select list issue field.' })
  .meta({ ref: 'IssueFieldOption' })

export type IssueFieldOption = z.infer<typeof IssueFieldOptionSchema>

export const IssueFieldOptionCreateBeanSchema = z
  .looseObject({
    config: IssueFieldOptionConfigurationSchema.exactOptional(),
    properties: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
      })
      .exactOptional(),
    value: z.string().meta({ description: "The option's name, which is displayed in Jira." }),
  })
  .meta({ ref: 'IssueFieldOptionCreateBean' })

export type IssueFieldOptionCreateBean = z.infer<typeof IssueFieldOptionCreateBeanSchema>

export const IssueFilterForBulkPropertyDeleteSchema = z
  .strictObject({
    currentValue: z
      .any()
      .meta({ description: 'The value of properties to perform the bulk operation on.' })
      .exactOptional(),
    entityIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of issues to perform the bulk delete operation on.' })
      .exactOptional(),
  })
  .meta({ description: 'Bulk operation filter details.' })
  .meta({ ref: 'IssueFilterForBulkPropertyDelete' })

export type IssueFilterForBulkPropertyDelete = z.infer<
  typeof IssueFilterForBulkPropertyDeleteSchema
>

export const IssueLimitReportResponseBeanSchema = z
  .strictObject({
    entitiesBreachingLimit: z
      .record(
        z.string(),
        z.record(
          z.string(),
          z.array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ),
        ),
      )
      .meta({
        description:
          'For each field, the ids of the individual entities breaching the limit, grouped by the id or key of the issue they belong to. Fields that hold a single value, such as description and environment, map to an empty list because the issue itself identifies the breaching content',
      })
      .exactOptional(),
    issuesApproachingLimit: z
      .record(
        z.string(),
        z.record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      )
      .meta({ description: 'A list of ids of issues approaching the limit and their field count' })
      .exactOptional(),
    issuesBreachingLimit: z
      .record(
        z.string(),
        z.record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      )
      .meta({ description: 'A list of ids of issues breaching the limit and their field count' })
      .exactOptional(),
    limits: z
      .record(z.string(), z.int32())
      .meta({ description: 'The fields and their defined limits' })
      .exactOptional(),
  })
  .meta({ ref: 'IssueLimitReportResponseBean' })

export type IssueLimitReportResponseBean = z.infer<typeof IssueLimitReportResponseBeanSchema>

export const LinkedIssueSchema = z
  .strictObject({
    fields: FieldsSchema.meta({
      description: 'The fields associated with the issue.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: "The ID of an issue. Required if `key` isn't provided." })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: "The key of an issue. Required if `id` isn't provided." })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the issue.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The ID or key of a linked issue.' })
  .meta({ ref: 'LinkedIssue' })

export type LinkedIssue = z.infer<typeof LinkedIssueSchema>

export const IssueLinkTypeSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
      })
      .exactOptional(),
    inward: z
      .string()
      .meta({
        description:
          'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
      })
      .exactOptional(),
    outward: z
      .string()
      .meta({
        description:
          'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the issue link type. Read only.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.',
  })
  .meta({ ref: 'IssueLinkType' })

export type IssueLinkType = z.infer<typeof IssueLinkTypeSchema>

export const IssueLinkSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the issue link.', readOnly: true })
      .exactOptional(),
    inwardIssue: LinkedIssueSchema.meta({
      description:
        'Provides details about the linked issue. If presenting this link in a user interface, use the `inward` field of the issue link type to label the link.',
    }),
    outwardIssue: LinkedIssueSchema.meta({
      description:
        'Provides details about the linked issue. If presenting this link in a user interface, use the `outward` field of the issue link type to label the link.',
    }),
    self: z
      .url()
      .meta({ description: 'The URL of the issue link.', readOnly: true })
      .exactOptional(),
    type: IssueLinkTypeSchema.meta({ description: 'The type of link between the issues.' }),
  })
  .meta({ description: 'Details of a link between issues.' })
  .meta({ ref: 'IssueLink' })

export type IssueLink = z.infer<typeof IssueLinkSchema>

export const IssueLinkTypesSchema = z
  .strictObject({
    issueLinkTypes: z
      .array(IssueLinkTypeSchema)
      .meta({ description: 'The issue link type bean.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list of issue link type beans.' })
  .meta({ ref: 'IssueLinkTypes' })

export type IssueLinkTypes = z.infer<typeof IssueLinkTypesSchema>

export const IssueListSchema = z
  .strictObject({ issueIds: z.array(z.string()).meta({ description: 'The list of issue IDs.' }) })
  .meta({ description: 'A list of issue IDs.' })
  .meta({ ref: 'IssueList' })

export type IssueList = z.infer<typeof IssueListSchema>

export const IssueMatchesForJQLSchema = z
  .strictObject({
    errors: z
      .array(z.string().meta({ description: 'A list of errors.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of errors.' }),
    matchedIssues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A list of issue IDs.' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of issue IDs.' }),
  })
  .meta({
    description:
      'A list of the issues matched to a JQL query or details of errors encountered during matching.',
  })
  .meta({ ref: 'IssueMatchesForJQL' })

export type IssueMatchesForJQL = z.infer<typeof IssueMatchesForJQLSchema>

export const IssueMatchesSchema = z
  .strictObject({ matches: z.array(IssueMatchesForJQLSchema) })
  .meta({
    description:
      'A list of matched issues or errors for each JQL query, in the order the JQL queries were passed.',
  })
  .meta({ ref: 'IssueMatches' })

export type IssueMatches = z.infer<typeof IssueMatchesSchema>

export const SuggestedIssueSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue.', readOnly: true })
      .exactOptional(),
    img: z
      .string()
      .meta({ description: "The URL of the issue type's avatar.", readOnly: true })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the issue.', readOnly: true }).exactOptional(),
    keyHtml: z
      .string()
      .meta({ description: 'The key of the issue in HTML format.', readOnly: true })
      .exactOptional(),
    summary: z
      .string()
      .meta({
        description:
          'The phrase containing the query string in HTML format, with the string highlighted with HTML bold tags.',
        readOnly: true,
      })
      .exactOptional(),
    summaryText: z
      .string()
      .meta({
        description: 'The phrase containing the query string, as plain text.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An issue suggested for use in the issue picker auto-completion.' })
  .meta({ ref: 'SuggestedIssue' })

export type SuggestedIssue = z.infer<typeof SuggestedIssueSchema>

export const IssuePickerSuggestionsIssueTypeSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'The ID of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(SuggestedIssueSchema)
      .meta({
        description: 'A list of issues suggested for use in auto-completion.',
        readOnly: true,
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'The label of the type of issues suggested for use in auto-completion.',
        readOnly: true,
      })
      .exactOptional(),
    msg: z
      .string()
      .meta({
        description:
          'If no issue suggestions are found, returns a message indicating no suggestions were found,',
        readOnly: true,
      })
      .exactOptional(),
    sub: z
      .string()
      .meta({
        description:
          'If issue suggestions are found, returns a message indicating the number of issues suggestions found and returned.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A type of issue suggested for use in auto-completion.' })
  .meta({ ref: 'IssuePickerSuggestionsIssueType' })

export type IssuePickerSuggestionsIssueType = z.infer<typeof IssuePickerSuggestionsIssueTypeSchema>

export const IssuePickerSuggestionsSchema = z
  .strictObject({
    sections: z
      .array(IssuePickerSuggestionsIssueTypeSchema)
      .meta({
        description: 'A list of issues for an issue type suggested for use in auto-completion.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of issues suggested for use in auto-completion.' })
  .meta({ ref: 'IssuePickerSuggestions' })

export type IssuePickerSuggestions = z.infer<typeof IssuePickerSuggestionsSchema>

export const PermissionHolderSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional permission holder details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    parameter: z
      .string()
      .meta({
        description:
          "As a group's name can change, use of `value` is recommended. The identifier associated withthe `type` value that defines the holder of the permission.",
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of permission holder.' }),
    value: z
      .string()
      .meta({
        description:
          'The identifier associated with the `type` value that defines the holder of the permission.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of a user, group, field, or project role that holds a permission. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
  })
  .meta({ ref: 'PermissionHolder' })

export type PermissionHolder = z.infer<typeof PermissionHolderSchema>

export const IssueSecurityLevelMemberSchema = z
  .strictObject({
    holder: PermissionHolderSchema.meta({
      description:
        'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
    }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue security level member.' }),
    issueSecurityLevelId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue security level.' }),
  })
  .meta({ description: 'Issue security level member.' })
  .meta({ ref: 'IssueSecurityLevelMember' })

export type IssueSecurityLevelMember = z.infer<typeof IssueSecurityLevelMemberSchema>

export const IssueSecuritySchemeToProjectMappingSchema = z
  .looseObject({
    issueSecuritySchemeId: z.string().meta({ readOnly: true }).exactOptional(),
    projectId: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Details about an project using security scheme mapping.' })
  .meta({ ref: 'IssueSecuritySchemeToProjectMapping' })

export type IssueSecuritySchemeToProjectMapping = z.infer<
  typeof IssueSecuritySchemeToProjectMappingSchema
>

export const IssueTypeCreateBeanSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the issue type.' })
      .exactOptional(),
    hierarchyLevel: z
      .int32()
      .meta({
        description:
          'The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The unique name for the issue type. The maximum length is 60 characters.',
      }),
    type: z
      .enum(['subtask', 'standard'])
      .meta({
        description:
          'Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'IssueTypeCreateBean' })

export type IssueTypeCreateBean = z.infer<typeof IssueTypeCreateBeanSchema>

export const IssueTypeIdsSchema = z
  .strictObject({
    issueTypeIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ description: 'The list of issue type IDs.', writeOnly: true }),
  })
  .meta({ description: 'The list of issue type IDs.' })
  .meta({ ref: 'IssueTypeIds' })

export type IssueTypeIds = z.infer<typeof IssueTypeIdsSchema>

export const IssueTypeIdsToRemoveSchema = z
  .strictObject({
    issueTypeIds: z
      .array(z.string())
      .meta({
        description:
          'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
      }),
  })
  .meta({
    description: 'The list of issue type IDs to be removed from the field configuration scheme.',
  })
  .meta({ ref: 'IssueTypeIdsToRemove' })

export type IssueTypeIdsToRemove = z.infer<typeof IssueTypeIdsToRemoveSchema>

export const IssueTypeInfoSchema = z
  .strictObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The avatar of the issue type.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue type.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue type.' })
  .meta({ ref: 'IssueTypeInfo' })

export type IssueTypeInfo = z.infer<typeof IssueTypeInfoSchema>

export const IssueTypeSchemeSchema = z
  .strictObject({
    defaultIssueTypeId: z
      .string()
      .meta({ description: 'The ID of the default issue type of the issue type scheme.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue type scheme.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue type scheme.' }),
    isDefault: z
      .boolean()
      .meta({ description: 'Whether the issue type scheme is the default.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue type scheme.' }),
  })
  .meta({ description: 'Details of an issue type scheme.' })
  .meta({ ref: 'IssueTypeScheme' })

export type IssueTypeScheme = z.infer<typeof IssueTypeSchemeSchema>

export const IssueTypeSchemeDetailsSchema = z
  .strictObject({
    defaultIssueTypeId: z
      .string()
      .meta({
        description:
          'The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    issueTypeIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.',
        writeOnly: true,
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of an issue type scheme and its associated issue types.' })
  .meta({ ref: 'IssueTypeSchemeDetails' })

export type IssueTypeSchemeDetails = z.infer<typeof IssueTypeSchemeDetailsSchema>

export const IssueTypeSchemeIDSchema = z
  .strictObject({
    issueTypeSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue type scheme.' })
  .meta({ ref: 'IssueTypeSchemeID' })

export type IssueTypeSchemeID = z.infer<typeof IssueTypeSchemeIDSchema>

export const IssueTypeSchemeMappingSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    issueTypeSchemeId: z.string().meta({ description: 'The ID of the issue type scheme.' }),
  })
  .meta({ description: 'Issue type scheme item.' })
  .meta({ ref: 'IssueTypeSchemeMapping' })

export type IssueTypeSchemeMapping = z.infer<typeof IssueTypeSchemeMappingSchema>

export const IssueTypeSchemeProjectAssociationSchema = z
  .strictObject({
    issueTypeSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type scheme.', writeOnly: true }),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
  })
  .meta({ description: 'Details of the association between an issue type scheme and project.' })
  .meta({ ref: 'IssueTypeSchemeProjectAssociation' })

export type IssueTypeSchemeProjectAssociation = z.infer<
  typeof IssueTypeSchemeProjectAssociationSchema
>

export const IssueTypeSchemeProjectsSchema = z
  .strictObject({
    issueTypeScheme: IssueTypeSchemeSchema.meta({
      description: 'Details of an issue type scheme.',
    }),
    projectIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the projects using the issue type scheme.' }),
  })
  .meta({ description: 'Issue type scheme with a list of the projects that use it.' })
  .meta({ ref: 'IssueTypeSchemeProjects' })

export type IssueTypeSchemeProjects = z.infer<typeof IssueTypeSchemeProjectsSchema>

export const IssueTypeSchemeUpdateDetailsSchema = z
  .strictObject({
    defaultIssueTypeId: z
      .string()
      .meta({
        description: 'The ID of the default issue type of the issue type scheme.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the issue type scheme. The maximum length is 4000 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of the name, description, and default issue type for an issue type scheme.',
  })
  .meta({ ref: 'IssueTypeSchemeUpdateDetails' })

export type IssueTypeSchemeUpdateDetails = z.infer<typeof IssueTypeSchemeUpdateDetailsSchema>

export const IssueTypeScreenSchemeSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the issue type screen scheme.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue type screen scheme.' }),
    name: z.string().meta({ description: 'The name of the issue type screen scheme.' }),
  })
  .meta({ description: 'Details of an issue type screen scheme.' })
  .meta({ ref: 'IssueTypeScreenScheme' })

export type IssueTypeScreenScheme = z.infer<typeof IssueTypeScreenSchemeSchema>

export const IssueTypeScreenSchemeMappingSchema = z
  .strictObject({
    issueTypeId: z
      .string()
      .meta({
        description:
          'The ID of the issue type or *default*. Only issue types used in classic projects are accepted. An entry for *default* must be provided and defines the mapping for all issue types without a screen scheme.',
        writeOnly: true,
      }),
    screenSchemeId: z
      .string()
      .meta({
        description:
          'The ID of the screen scheme. Only screen schemes used in classic projects are accepted.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The IDs of the screen schemes for the issue type IDs.', writeOnly: true })
  .meta({ ref: 'IssueTypeScreenSchemeMapping' })

export type IssueTypeScreenSchemeMapping = z.infer<typeof IssueTypeScreenSchemeMappingSchema>

export const IssueTypeScreenSchemeDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    issueTypeMappings: z
      .array(IssueTypeScreenSchemeMappingSchema)
      .meta({
        description:
          'The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.',
        writeOnly: true,
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The details of an issue type screen scheme.' })
  .meta({ ref: 'IssueTypeScreenSchemeDetails' })

export type IssueTypeScreenSchemeDetails = z.infer<typeof IssueTypeScreenSchemeDetailsSchema>

export const IssueTypeScreenSchemeIdSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the issue type screen scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue type screen scheme.' })
  .meta({ ref: 'IssueTypeScreenSchemeId' })

export type IssueTypeScreenSchemeId = z.infer<typeof IssueTypeScreenSchemeIdSchema>

export const IssueTypeScreenSchemeItemSchema = z
  .strictObject({
    issueTypeId: z
      .string()
      .meta({
        description:
          "The ID of the issue type or *default*. Only issue types used in classic projects are accepted. When creating an issue screen scheme, an entry for *default* must be provided and defines the mapping for all issue types without a screen scheme. Otherwise, a *default* entry can't be provided.",
      }),
    issueTypeScreenSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type screen scheme.' }),
    screenSchemeId: z.string().meta({ description: 'The ID of the screen scheme.' }),
  })
  .meta({ description: 'The screen scheme for an issue type.' })
  .meta({ ref: 'IssueTypeScreenSchemeItem' })

export type IssueTypeScreenSchemeItem = z.infer<typeof IssueTypeScreenSchemeItemSchema>

export const IssueTypeScreenSchemeMappingDetailsSchema = z
  .strictObject({
    issueTypeMappings: z
      .array(IssueTypeScreenSchemeMappingSchema)
      .meta({
        description:
          'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'A list of issue type screen scheme mappings.' })
  .meta({ ref: 'IssueTypeScreenSchemeMappingDetails' })

export type IssueTypeScreenSchemeMappingDetails = z.infer<
  typeof IssueTypeScreenSchemeMappingDetailsSchema
>

export const IssueTypeScreenSchemeProjectAssociationSchema = z
  .strictObject({
    issueTypeScreenSchemeId: z
      .string()
      .meta({ description: 'The ID of the issue type screen scheme.', writeOnly: true })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The ID of the project.', writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Associated issue type screen scheme and project.' })
  .meta({ ref: 'IssueTypeScreenSchemeProjectAssociation' })

export type IssueTypeScreenSchemeProjectAssociation = z.infer<
  typeof IssueTypeScreenSchemeProjectAssociationSchema
>

export const IssueTypeScreenSchemeUpdateDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description:
          'The description of the issue type screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue type screen scheme.' })
  .meta({ ref: 'IssueTypeScreenSchemeUpdateDetails' })

export type IssueTypeScreenSchemeUpdateDetails = z.infer<
  typeof IssueTypeScreenSchemeUpdateDetailsSchema
>

export const IssueTypeScreenSchemesProjectsSchema = z
  .strictObject({
    issueTypeScreenScheme: IssueTypeScreenSchemeSchema.meta({
      description: 'Details of an issue type screen scheme.',
    }),
    projectIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the projects using the issue type screen scheme.' }),
  })
  .meta({ description: 'Issue type screen scheme with a list of the projects that use it.' })
  .meta({ ref: 'IssueTypeScreenSchemesProjects' })

export type IssueTypeScreenSchemesProjects = z.infer<typeof IssueTypeScreenSchemesProjectsSchema>

export const IssueTypeToContextMappingSchema = z
  .strictObject({
    contextId: z.string().meta({ description: 'The ID of the context.' }),
    isAnyIssueType: z
      .boolean()
      .meta({ description: 'Whether the context is mapped to any issue type.' })
      .exactOptional(),
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }).exactOptional(),
  })
  .meta({ description: 'Mapping of an issue type to a context.' })
  .meta({ ref: 'IssueTypeToContextMapping' })

export type IssueTypeToContextMapping = z.infer<typeof IssueTypeToContextMappingSchema>

export const IssueTypeUpdateBeanSchema = z
  .strictObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue type.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The unique name for the issue type. The maximum length is 60 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'IssueTypeUpdateBean' })

export type IssueTypeUpdateBean = z.infer<typeof IssueTypeUpdateBeanSchema>

export const IssueTypeWithStatusSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the issue type.', readOnly: true }),
    name: z.string().meta({ description: 'The name of the issue type.', readOnly: true }),
    self: z
      .string()
      .meta({ description: "The URL of the issue type's status details.", readOnly: true }),
    statuses: z
      .array(StatusDetailsSchema)
      .meta({ description: 'List of status details for the issue type.', readOnly: true }),
    subtask: z
      .boolean()
      .meta({ description: 'Whether this issue type represents subtasks.', readOnly: true }),
  })
  .meta({ description: 'Status details for an issue type.' })
  .meta({ ref: 'IssueTypeWithStatus' })

export type IssueTypeWithStatus = z.infer<typeof IssueTypeWithStatusSchema>

export const IssueTypeWorkflowMappingSchema = z
  .strictObject({
    issueType: z
      .string()
      .meta({
        description:
          'The ID of the issue type. Not required if updating the issue type-workflow mapping.',
      })
      .exactOptional(),
    updateDraftIfNeeded: z
      .boolean()
      .meta({
        description:
          'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
      })
      .exactOptional(),
    workflow: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
  })
  .meta({ description: 'Details about the mapping between an issue type and a workflow.' })
  .meta({ ref: 'IssueTypeWorkflowMapping' })

export type IssueTypeWorkflowMapping = z.infer<typeof IssueTypeWorkflowMappingSchema>

export const IssueTypesWorkflowMappingSchema = z
  .strictObject({
    defaultMapping: z
      .boolean()
      .meta({
        description: 'Whether the workflow is the default workflow for the workflow scheme.',
      })
      .exactOptional(),
    issueTypes: z
      .array(z.string())
      .meta({ description: 'The list of issue type IDs.' })
      .exactOptional(),
    updateDraftIfNeeded: z
      .boolean()
      .meta({
        description:
          'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
      })
      .exactOptional(),
    workflow: z
      .string()
      .meta({
        description:
          'The name of the workflow. Optional if updating the workflow-issue types mapping.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the mapping between issue types and a workflow.' })
  .meta({ ref: 'IssueTypesWorkflowMapping' })

export type IssueTypesWorkflowMapping = z.infer<typeof IssueTypesWorkflowMappingSchema>

export const IssueUpdateDetailsSchema = z
  .looseObject({
    fields: z
      .record(z.string(), z.any())
      .meta({
        description:
          'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
      })
      .exactOptional(),
    historyMetadata: HistoryMetadataSchema.meta({
      description: 'Additional issue history details.',
    }).exactOptional(),
    properties: z
      .array(EntityPropertySchema)
      .meta({ description: 'Details of issue properties to be add or update.' })
      .exactOptional(),
    transition: IssueTransitionSchema.meta({
      description:
        'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
    }).exactOptional(),
    update: z
      .record(z.string(), z.array(FieldUpdateOperationSchema))
      .meta({
        description:
          'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue update request.' })
  .meta({ ref: 'IssueUpdateDetails' })

export type IssueUpdateDetails = z.infer<typeof IssueUpdateDetailsSchema>

export const IssuesAndJQLQueriesSchema = z
  .strictObject({
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'A list of up to 50 issue IDs.' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of up to 50 issue IDs.' }),
    jqls: z
      .array(z.string().meta({ description: 'A list of up to 10 JQL queries.' }))
      .meta({ description: 'A list of up to 10 JQL queries.' }),
  })
  .meta({ description: 'List of issues and JQL queries.' })
  .meta({ ref: 'IssuesAndJQLQueries' })

export type IssuesAndJQLQueries = z.infer<typeof IssuesAndJQLQueriesSchema>

export const IssuesJqlMetaDataBeanSchema = z
  .strictObject({
    count: z
      .int32()
      .meta({ description: 'The number of issues that were loaded in this evaluation.' }),
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of issues that could be loaded in this evaluation.',
      }),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first issue.' }),
    totalCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of issues the JQL returned.' }),
    validationWarnings: z
      .array(z.string())
      .meta({
        description:
          'Any warnings related to the JQL query. Present only if the validation mode was set to `warn`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The description of the page of issues loaded by the provided JQL query.' })
  .meta({ ref: 'IssuesJqlMetaDataBean' })

export type IssuesJqlMetaDataBean = z.infer<typeof IssuesJqlMetaDataBeanSchema>

export const IssuesMetaBeanSchema = z
  .strictObject({ jql: IssuesJqlMetaDataBeanSchema.exactOptional() })
  .meta({ description: 'Meta data describing the `issues` context variable.' })
  .meta({ ref: 'IssuesMetaBean' })

export type IssuesMetaBean = z.infer<typeof IssuesMetaBeanSchema>

export const IssuesUpdateBeanSchema = z
  .looseObject({ issueUpdates: z.array(IssueUpdateDetailsSchema).exactOptional() })
  .meta({ ref: 'IssuesUpdateBean' })

export type IssuesUpdateBean = z.infer<typeof IssuesUpdateBeanSchema>

export const JExpEvaluateIssuesJqlMetaDataBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Next Page token for the next page of issues.' }),
  })
  .meta({
    description:
      'The description of the page of issues loaded by the provided JQL query.This bean will be replacing IssuesJqlMetaDataBean bean as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JExpEvaluateIssuesJqlMetaDataBean' })

export type JExpEvaluateIssuesJqlMetaDataBean = z.infer<
  typeof JExpEvaluateIssuesJqlMetaDataBeanSchema
>

export const JExpEvaluateIssuesMetaBeanSchema = z
  .strictObject({ jql: JExpEvaluateIssuesJqlMetaDataBeanSchema.exactOptional() })
  .meta({
    description:
      'Meta data describing the `issues` context variable.This bean will be replacing IssuesMetaBean bean as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JExpEvaluateIssuesMetaBean' })

export type JExpEvaluateIssuesMetaBean = z.infer<typeof JExpEvaluateIssuesMetaBeanSchema>

export const JiraExpressionsComplexityValueBeanSchema = z
  .strictObject({
    limit: z
      .int32()
      .meta({
        description:
          'The maximum allowed complexity. The evaluation will fail if this value is exceeded.',
      }),
    value: z.int32().meta({ description: 'The complexity value of the current expression.' }),
  })
  .meta({ ref: 'JiraExpressionsComplexityValueBean' })

export type JiraExpressionsComplexityValueBean = z.infer<
  typeof JiraExpressionsComplexityValueBeanSchema
>

export const JiraExpressionsComplexityBeanSchema = z
  .strictObject({
    beans: JiraExpressionsComplexityValueBeanSchema.meta({
      description: 'The number of Jira REST API beans returned in the response.',
    }),
    expensiveOperations: JiraExpressionsComplexityValueBeanSchema.meta({
      description:
        'The number of expensive operations executed while evaluating the expression. Expensive operations are those that load additional data, such as entity properties, comments, or custom fields.',
    }),
    primitiveValues: JiraExpressionsComplexityValueBeanSchema.meta({
      description: 'The number of primitive values returned in the response.',
    }),
    steps: JiraExpressionsComplexityValueBeanSchema.meta({
      description:
        'The number of steps it took to evaluate the expression, where a step is a high-level operation performed by the expression. A step is an operation such as arithmetic, accessing a property, accessing a context variable, or calling a function.',
    }),
  })
  .meta({ ref: 'JiraExpressionsComplexityBean' })

export type JiraExpressionsComplexityBean = z.infer<typeof JiraExpressionsComplexityBeanSchema>

export const JExpEvaluateMetaDataBeanSchema = z
  .strictObject({
    complexity: JiraExpressionsComplexityBeanSchema.meta({
      description:
        'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
    }).exactOptional(),
    issues: JExpEvaluateIssuesMetaBeanSchema.meta({
      description:
        'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains information about the expression evaluation. This bean will be replacing `JiraExpressionEvaluationMetaDataBean` bean as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JExpEvaluateMetaDataBean' })

export type JExpEvaluateMetaDataBean = z.infer<typeof JExpEvaluateMetaDataBeanSchema>

export const JExpEvaluateJiraExpressionResultBeanSchema = z
  .strictObject({
    meta: JExpEvaluateMetaDataBeanSchema.meta({
      description: 'Contains various characteristics of the performed expression evaluation.',
    }).exactOptional(),
    value: z
      .any()
      .meta({
        description:
          "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
      }),
  })
  .meta({
    description:
      'The result of evaluating a Jira expression.This bean will be replacing `JiraExpressionResultBean` bean as part of new evaluate endpoint',
  })
  .meta({ ref: 'JExpEvaluateJiraExpressionResultBean' })

export type JExpEvaluateJiraExpressionResultBean = z.infer<
  typeof JExpEvaluateJiraExpressionResultBeanSchema
>

export const JQLCountRequestBeanSchema = z
  .strictObject({
    jql: z
      .string()
      .meta({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'JQLCountRequestBean' })

export type JQLCountRequestBean = z.infer<typeof JQLCountRequestBeanSchema>

export const JQLCountResultsBeanSchema = z
  .strictObject({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of issues matching JQL query.' })
      .exactOptional(),
  })
  .meta({ ref: 'JQLCountResultsBean' })

export type JQLCountResultsBean = z.infer<typeof JQLCountResultsBeanSchema>

export const JQLPersonalDataMigrationRequestSchema = z
  .strictObject({
    queryStrings: z
      .array(z.string())
      .meta({ description: 'A list of queries with user identifiers. Maximum of 100 queries.' })
      .exactOptional(),
  })
  .meta({ description: 'The JQL queries to be converted.' })
  .meta({ ref: 'JQLPersonalDataMigrationRequest' })

export type JQLPersonalDataMigrationRequest = z.infer<typeof JQLPersonalDataMigrationRequestSchema>

export const JQLReferenceDataSchema = z
  .strictObject({
    jqlReservedWords: z
      .array(z.string())
      .meta({ description: 'List of JQL query reserved words.' })
      .exactOptional(),
    visibleFieldNames: z
      .array(FieldReferenceDataSchema)
      .meta({ description: 'List of fields usable in JQL queries.' })
      .exactOptional(),
    visibleFunctionNames: z
      .array(FunctionReferenceDataSchema)
      .meta({ description: 'List of functions usable in JQL queries.' })
      .exactOptional(),
  })
  .meta({ description: 'Lists of JQL reference data.' })
  .meta({ ref: 'JQLReferenceData' })

export type JQLReferenceData = z.infer<typeof JQLReferenceDataSchema>

export const JexpEvaluateCtxJqlIssuesSchema = z
  .strictObject({
    maxResults: z
      .int32()
      .meta({
        description:
          'The maximum number of issues to return from the JQL query. max results value considered may be lower than the number specific here.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The JQL query, required to be bounded. Additionally, `orderBy` clause can contain a maximum of 7 fields',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `nextPageToken` and `maxResults` properties. This bean will be replacing JexpJqlIssues bean as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JexpEvaluateCtxJqlIssues' })

export type JexpEvaluateCtxJqlIssues = z.infer<typeof JexpEvaluateCtxJqlIssuesSchema>

export const JexpEvaluateCtxIssuesSchema = z
  .strictObject({
    jql: JexpEvaluateCtxJqlIssuesSchema.meta({
      description:
        'The JQL query that specifies the set of issues available in the Jira expression.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. This bean will be replacing `JexpIssues` bean as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JexpEvaluateCtxIssues' })

export type JexpEvaluateCtxIssues = z.infer<typeof JexpEvaluateCtxIssuesSchema>

export const JexpJqlIssuesSchema = z
  .strictObject({
    maxResults: z
      .int32()
      .meta({
        description:
          'The maximum number of issues to return from the JQL query. Inspect `meta.issues.jql.maxResults` in the response to ensure the maximum value has not been exceeded.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'The JQL query.' }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first issue to return from the JQL query.' })
      .exactOptional(),
    validation: z
      .enum(['strict', 'warn', 'none'])
      .default('strict')
      .meta({
        description: 'Determines how to validate the JQL query and treat the validation results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable. Not all issues returned by the JQL query are loaded, only those described by the `startAt` and `maxResults` properties. To determine whether it is necessary to iterate to ensure all the issues returned by the JQL query are evaluated, inspect `meta.issues.jql.count` in the response.',
  })
  .meta({ ref: 'JexpJqlIssues' })

export type JexpJqlIssues = z.infer<typeof JexpJqlIssuesSchema>

export const JexpIssuesSchema = z
  .strictObject({
    jql: JexpJqlIssuesSchema.meta({
      description:
        'The JQL query that specifies the set of issues available in the Jira expression.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The JQL specifying the issues available in the evaluated Jira expression under the `issues` context variable.',
  })
  .meta({ ref: 'JexpIssues' })

export type JexpIssues = z.infer<typeof JexpIssuesSchema>

export const JiraExpressionComplexitySchema = z
  .strictObject({
    expensiveOperations: z
      .string()
      .meta({
        description:
          'Information that can be used to determine how many [expensive operations](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#expensive-operations) the evaluation of the expression will perform. This information may be a formula or number. For example:\n\n *  `issues.map(i => i.comments)` performs as many expensive operations as there are issues on the issues list. So this parameter returns `N`, where `N` is the size of issue list.\n *  `new Issue(10010).comments` gets comments for one issue, so its complexity is `2` (`1` to retrieve issue 10010 from the database plus `1` to get its comments).',
      }),
    variables: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Variables used in the formula, mapped to the parts of the expression they refer to.',
          }),
      )
      .meta({
        description:
          'Variables used in the formula, mapped to the parts of the expression they refer to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the complexity of the analysed Jira expression.' })
  .meta({ ref: 'JiraExpressionComplexity' })

export type JiraExpressionComplexity = z.infer<typeof JiraExpressionComplexitySchema>

export const JiraExpressionValidationErrorSchema = z
  .strictObject({
    column: z
      .int32()
      .meta({ description: 'The text column in which the error occurred.' })
      .exactOptional(),
    expression: z
      .string()
      .meta({ description: 'The part of the expression in which the error occurred.' })
      .exactOptional(),
    line: z
      .int32()
      .meta({ description: 'The text line in which the error occurred.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Details about the error.',
        examples: [
          '!, -, typeof, (, IDENTIFIER, null, true, false, NUMBER, STRING, TEMPLATE_LITERAL, new, [ or { expected, > encountered.',
        ],
      }),
    type: z.enum(['syntax', 'type', 'other']).meta({ description: 'The error type.' }),
  })
  .meta({
    description:
      'Details about syntax and type errors. The error details apply to the entire expression, unless the object includes:\n\n *  `line` and `column`\n *  `expression`',
  })
  .meta({ ref: 'JiraExpressionValidationError' })

export type JiraExpressionValidationError = z.infer<typeof JiraExpressionValidationErrorSchema>

export const JiraExpressionAnalysisSchema = z
  .strictObject({
    complexity: JiraExpressionComplexitySchema.exactOptional(),
    errors: z
      .array(JiraExpressionValidationErrorSchema)
      .meta({
        description: 'A list of validation errors. Not included if the expression is valid.',
      })
      .exactOptional(),
    expression: z.string().meta({ description: 'The analysed expression.' }),
    type: z
      .string()
      .meta({ description: 'EXPERIMENTAL. The inferred type of the expression.' })
      .exactOptional(),
    valid: z
      .boolean()
      .meta({
        description:
          'Whether the expression is valid and the interpreter will evaluate it. Note that the expression may fail at runtime (for example, if it executes too many expensive operations).',
      }),
  })
  .meta({ description: 'Details about the analysed Jira expression.' })
  .meta({ ref: 'JiraExpressionAnalysis' })

export type JiraExpressionAnalysis = z.infer<typeof JiraExpressionAnalysisSchema>

export const JiraExpressionEvalContextBeanSchema = z
  .strictObject({
    board: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      })
      .exactOptional(),
    custom: z
      .array(CustomContextVariableSchema)
      .meta({
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      })
      .exactOptional(),
    customerRequest: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      })
      .exactOptional(),
    issue: IdOrKeyBeanSchema.meta({
      description:
        'The issue that is available under the `issue` variable when evaluating the expression.',
    }).exactOptional(),
    issues: JexpIssuesSchema.meta({
      description:
        'The collection of issues that is available under the `issues` variable when evaluating the expression.',
    }).exactOptional(),
    project: IdOrKeyBeanSchema.meta({
      description:
        'The project that is available under the `project` variable when evaluating the expression.',
    }).exactOptional(),
    serviceDesk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      })
      .exactOptional(),
    sprint: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'JiraExpressionEvalContextBean' })

export type JiraExpressionEvalContextBean = z.infer<typeof JiraExpressionEvalContextBeanSchema>

export const JiraExpressionEvalRequestBeanSchema = z
  .strictObject({
    context: JiraExpressionEvalContextBeanSchema.meta({
      description: 'The context in which the Jira expression is evaluated.',
    }).exactOptional(),
    expression: z
      .string()
      .meta({
        description: 'The Jira expression to evaluate.',
        examples: [
          '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
        ],
      }),
  })
  .meta({ ref: 'JiraExpressionEvalRequestBean' })

export type JiraExpressionEvalRequestBean = z.infer<typeof JiraExpressionEvalRequestBeanSchema>

export const JiraExpressionEvaluateContextBeanSchema = z
  .strictObject({
    board: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the board that is available under the `board` variable when evaluating the expression.',
      })
      .exactOptional(),
    custom: z
      .array(CustomContextVariableSchema)
      .meta({
        description:
          'Custom context variables and their types. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.',
      })
      .exactOptional(),
    customerRequest: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the customer request that is available under the `customerRequest` variable when evaluating the expression. This is the same as the ID of the underlying Jira issue, but the customer request context variable will have a different type.',
      })
      .exactOptional(),
    issue: IdOrKeyBeanSchema.meta({
      description:
        'The issue that is available under the `issue` variable when evaluating the expression.',
    }).exactOptional(),
    issues: JexpEvaluateCtxIssuesSchema.meta({
      description:
        'The collection of issues that is available under the `issues` variable when evaluating the expression.',
    }).exactOptional(),
    project: IdOrKeyBeanSchema.meta({
      description:
        'The project that is available under the `project` variable when evaluating the expression.',
    }).exactOptional(),
    serviceDesk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the service desk that is available under the `serviceDesk` variable when evaluating the expression.',
      })
      .exactOptional(),
    sprint: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the sprint that is available under the `sprint` variable when evaluating the expression.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'JiraExpressionEvaluateContextBean' })

export type JiraExpressionEvaluateContextBean = z.infer<
  typeof JiraExpressionEvaluateContextBeanSchema
>

export const JiraExpressionEvaluateRequestBeanSchema = z
  .strictObject({
    context: JiraExpressionEvaluateContextBeanSchema.meta({
      description: 'The context in which the Jira expression is evaluated.',
    }).exactOptional(),
    expression: z
      .string()
      .meta({
        description: 'The Jira expression to evaluate.',
        examples: [
          '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
        ],
      }),
  })
  .meta({
    description:
      'The request to evaluate a Jira expression. This bean will be replacing `JiraExpressionEvaluateRequest` as part of new `evaluate` endpoint',
  })
  .meta({ ref: 'JiraExpressionEvaluateRequestBean' })

export type JiraExpressionEvaluateRequestBean = z.infer<
  typeof JiraExpressionEvaluateRequestBeanSchema
>

export const JiraExpressionEvaluationMetaDataBeanSchema = z
  .strictObject({
    complexity: JiraExpressionsComplexityBeanSchema.meta({
      description:
        'Contains information about the expression complexity. For example, the number of steps it took to evaluate the expression.',
    }).exactOptional(),
    issues: IssuesMetaBeanSchema.meta({
      description:
        'Contains information about the `issues` variable in the context. For example, is the issues were loaded with JQL, information about the page will be included here.',
    }).exactOptional(),
  })
  .meta({ ref: 'JiraExpressionEvaluationMetaDataBean' })

export type JiraExpressionEvaluationMetaDataBean = z.infer<
  typeof JiraExpressionEvaluationMetaDataBeanSchema
>

export const JiraExpressionForAnalysisSchema = z
  .strictObject({
    contextVariables: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
          }),
      )
      .meta({
        description:
          'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
      })
      .exactOptional(),
    expressions: z
      .array(
        z
          .string()
          .meta({
            description: 'The list of Jira expressions to analyse.',
            examples: ["issues.map(issue => issue.properties['property_key'])"],
          }),
      )
      .meta({
        description: 'The list of Jira expressions to analyse.',
        examples: ["issues.map(issue => issue.properties['property_key'])"],
      }),
  })
  .meta({ description: 'Details of Jira expressions for analysis.' })
  .meta({ ref: 'JiraExpressionForAnalysis' })

export type JiraExpressionForAnalysis = z.infer<typeof JiraExpressionForAnalysisSchema>

export const JiraExpressionResultSchema = z
  .strictObject({
    meta: JiraExpressionEvaluationMetaDataBeanSchema.meta({
      description: 'Contains various characteristics of the performed expression evaluation.',
    }).exactOptional(),
    value: z
      .any()
      .meta({
        description:
          "The value of the evaluated expression. It may be a primitive JSON value or a Jira REST API object. (Some expressions do not produce any meaningful results—for example, an expression that returns a lambda function—if that's the case a simple string representation is returned. These string representations should not be relied upon and may change without notice.)",
      }),
  })
  .meta({ description: 'The result of evaluating a Jira expression.' })
  .meta({ ref: 'JiraExpressionResult' })

export type JiraExpressionResult = z.infer<typeof JiraExpressionResultSchema>

export const JiraExpressionsAnalysisSchema = z
  .strictObject({
    results: z
      .array(JiraExpressionAnalysisSchema)
      .meta({ description: 'The results of Jira expressions analysis.' }),
  })
  .meta({ description: 'Details about the analysed Jira expression.' })
  .meta({ ref: 'JiraExpressionsAnalysis' })

export type JiraExpressionsAnalysis = z.infer<typeof JiraExpressionsAnalysisSchema>

export const ProjectIdSchema = z
  .strictObject({ id: z.string().meta({ description: 'The ID of the project.' }) })
  .nullable()
  .meta({ description: 'Project ID details.' })
  .meta({ ref: 'ProjectId' })

export type ProjectId = z.infer<typeof ProjectIdSchema>

export const StatusScopeSchema = z
  .strictObject({
    project: ProjectIdSchema.exactOptional(),
    type: z
      .enum(['PROJECT', 'GLOBAL'])
      .meta({
        description:
          'The scope of the status. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      }),
  })
  .meta({ description: 'The scope of the status.' })
  .meta({ ref: 'StatusScope' })

export type StatusScope = z.infer<typeof StatusScopeSchema>

export const JiraStatusSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the status.' }).exactOptional(),
    scope: StatusScopeSchema.exactOptional(),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a status.' })
  .meta({ ref: 'JiraStatus' })

export type JiraStatus = z.infer<typeof JiraStatusSchema>

export const WorkflowLayoutSchema = z
  .strictObject({
    x: z.number().meta({ description: 'The x axis location.' }).exactOptional(),
    y: z.number().meta({ description: 'The y axis location.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'The starting point for the statuses in the workflow.' })
  .meta({ ref: 'WorkflowLayout' })

export type WorkflowLayout = z.infer<typeof WorkflowLayoutSchema>

export const WorkflowScopeSchema = z
  .strictObject({
    project: ProjectIdSchema.exactOptional(),
    type: z
      .enum(['PROJECT', 'GLOBAL'])
      .meta({
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The scope of the workflow.' })
  .meta({ ref: 'WorkflowScope' })

export type WorkflowScope = z.infer<typeof WorkflowScopeSchema>

export const WorkflowStatusLayoutSchema = z
  .strictObject({
    x: z.number().nullable().meta({ description: 'The x axis location.' }).exactOptional(),
    y: z.number().nullable().meta({ description: 'The y axis location.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'The x and y location of the status in the workflow.' })
  .meta({ ref: 'WorkflowStatusLayout' })

export type WorkflowStatusLayout = z.infer<typeof WorkflowStatusLayoutSchema>

export const WorkflowReferenceStatusSchema = z
  .strictObject({
    approvalConfiguration: ApprovalConfigurationSchema.exactOptional(),
    deprecated: z
      .boolean()
      .meta({ description: 'Indicates if the status is deprecated.' })
      .exactOptional(),
    layout: WorkflowStatusLayoutSchema.exactOptional(),
    properties: z
      .record(
        z.string(),
        z.string().meta({ description: 'The properties associated with the status.' }),
      )
      .meta({ description: 'The properties associated with the status.' })
      .exactOptional(),
    statusReference: z
      .string()
      .meta({ description: 'The reference of the status.' })
      .exactOptional(),
  })
  .meta({ description: 'The statuses referenced in the workflow.' })
  .meta({ ref: 'WorkflowReferenceStatus' })

export type WorkflowReferenceStatus = z.infer<typeof WorkflowReferenceStatusSchema>

export const WorkflowTransitionLinksSchema = z
  .strictObject({
    fromPort: z
      .int32()
      .nullable()
      .meta({ description: 'The port that the transition starts from.' })
      .exactOptional(),
    fromStatusReference: z
      .string()
      .nullable()
      .meta({ description: 'The status that the transition starts from.' })
      .exactOptional(),
    toPort: z
      .int32()
      .nullable()
      .meta({ description: 'The port that the transition goes to.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The statuses the transition can start from, and the mapping of ports between the statuses.',
  })
  .meta({ ref: 'WorkflowTransitionLinks' })

export type WorkflowTransitionLinks = z.infer<typeof WorkflowTransitionLinksSchema>

export const WorkflowTriggerSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the trigger.' }).exactOptional(),
    parameters: z
      .record(z.string(), z.string().meta({ description: 'The parameters of the trigger.' }))
      .meta({ description: 'The parameters of the trigger.' }),
    ruleKey: z.string().meta({ description: 'The rule key of the trigger.' }),
  })
  .meta({ description: 'The trigger configuration associated with a workflow.' })
  .meta({ ref: 'WorkflowTrigger' })

export type WorkflowTrigger = z.infer<typeof WorkflowTriggerSchema>

export const WorkflowTransitionsSchema = z
  .strictObject({
    actions: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The post-functions of the transition.' })
      .exactOptional(),
    conditions: ConditionGroupConfigurationSchema.exactOptional(),
    customIssueEventId: z
      .string()
      .nullable()
      .meta({ description: 'The custom event ID of the transition.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the transition.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the transition.' }).exactOptional(),
    links: z
      .array(WorkflowTransitionLinksSchema)
      .meta({
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the transition.' }).exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ description: 'The properties of the transition.' }))
      .meta({ description: 'The properties of the transition.' })
      .exactOptional(),
    toStatusReference: z
      .string()
      .meta({ description: 'The status the transition goes to.' })
      .exactOptional(),
    transitionScreen: WorkflowRuleConfigurationSchema.exactOptional(),
    triggers: z
      .array(WorkflowTriggerSchema)
      .meta({ description: 'The triggers of the transition.' })
      .exactOptional(),
    type: z
      .enum(['INITIAL', 'GLOBAL', 'DIRECTED'])
      .meta({ description: 'The transition type.' })
      .exactOptional(),
    validators: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The validators of the transition.' })
      .exactOptional(),
  })
  .meta({ description: 'The transitions of the workflow.' })
  .meta({ ref: 'WorkflowTransitions' })

export type WorkflowTransitions = z.infer<typeof WorkflowTransitionsSchema>

export const JiraWorkflowSchema = z
  .strictObject({
    created: z
      .string()
      .nullable()
      .meta({ description: 'The creation date of the workflow.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the workflow.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the workflow.' }).exactOptional(),
    isEditable: z
      .boolean()
      .meta({ description: 'Indicates if the workflow can be edited.' })
      .exactOptional(),
    loopedTransitionContainerLayout: WorkflowLayoutSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
    scope: WorkflowScopeSchema.exactOptional(),
    startPointLayout: WorkflowLayoutSchema.exactOptional(),
    statuses: z
      .array(WorkflowReferenceStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The statuses referenced in this workflow.' })
      .exactOptional(),
    taskId: z
      .string()
      .nullable()
      .meta({
        description:
          'If there is a current [asynchronous task](#async-operations) operation for this workflow.',
      })
      .exactOptional(),
    transitions: z
      .array(WorkflowTransitionsSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The transitions of the workflow.' })
      .exactOptional(),
    updated: z
      .string()
      .nullable()
      .meta({ description: 'The last edited date of the workflow.' })
      .exactOptional(),
    version: DocumentVersionSchema.exactOptional(),
  })
  .meta({ description: 'Details of a workflow.' })
  .meta({ ref: 'JiraWorkflow' })

export type JiraWorkflow = z.infer<typeof JiraWorkflowSchema>

export const WorkflowProjectIdScopeSchema = z
  .strictObject({ id: z.string().meta({ description: 'The ID of the project.' }).exactOptional() })
  .nullable()
  .meta({ description: 'Project ID details.' })
  .meta({ ref: 'WorkflowProjectIdScope' })

export type WorkflowProjectIdScope = z.infer<typeof WorkflowProjectIdScopeSchema>

export const WorkflowPreviewScopeSchema = z
  .strictObject({
    project: WorkflowProjectIdScopeSchema.exactOptional(),
    type: z
      .enum(['PROJECT', 'GLOBAL'])
      .meta({
        description:
          'The scope of the workflow. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The scope of the workflow.' })
  .meta({ ref: 'WorkflowPreviewScope' })

export type WorkflowPreviewScope = z.infer<typeof WorkflowPreviewScopeSchema>

export const JiraWorkflowPreviewStatusSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the status.' }).exactOptional(),
    rawName: z.string().meta({ description: 'The raw name of the status.' }).exactOptional(),
    scope: WorkflowPreviewScopeSchema.exactOptional(),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' })
      .exactOptional(),
    statusReference: z
      .string()
      .meta({
        description:
          'The reference of the status. Unique within this response but not guaranteed to be stable across requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a status.' })
  .meta({ ref: 'JiraWorkflowPreviewStatus' })

export type JiraWorkflowPreviewStatus = z.infer<typeof JiraWorkflowPreviewStatusSchema>

export const JiraWorkflowStatusSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the status.' }).exactOptional(),
    scope: WorkflowScopeSchema.exactOptional(),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' })
      .exactOptional(),
    statusReference: z
      .string()
      .meta({ description: 'The reference of the status.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a status.' })
  .meta({ ref: 'JiraWorkflowStatus' })

export type JiraWorkflowStatus = z.infer<typeof JiraWorkflowStatusSchema>

export const JqlFunctionPrecomputationBeanSchema = z
  .strictObject({
    arguments: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ description: 'The list of arguments function was invoked with.', readOnly: true })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the precomputation creation.', readOnly: true })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'The error message to be displayed to the user.', readOnly: true })
      .exactOptional(),
    field: z
      .string()
      .meta({ description: 'The field the function was executed against.', readOnly: true })
      .exactOptional(),
    functionKey: z
      .string()
      .meta({ description: 'The function key.', readOnly: true })
      .exactOptional(),
    functionName: z
      .string()
      .meta({ description: 'The name of the function.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the precomputation.', readOnly: true })
      .exactOptional(),
    operator: z
      .string()
      .meta({
        description: 'The operator in context of which function was executed.',
        readOnly: true,
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the precomputation last update.', readOnly: true })
      .exactOptional(),
    used: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the precomputation last usage.', readOnly: true })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The JQL fragment stored as the precomputation.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Jql function precomputation.' })
  .meta({ ref: 'JqlFunctionPrecomputationBean' })

export type JqlFunctionPrecomputationBean = z.infer<typeof JqlFunctionPrecomputationBeanSchema>

export const JqlFunctionPrecomputationGetByIdRequestSchema = z
  .strictObject({
    precomputationIDs: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Request to fetch precomputations by ID.', writeOnly: true })
  .meta({ ref: 'JqlFunctionPrecomputationGetByIdRequest' })

export type JqlFunctionPrecomputationGetByIdRequest = z.infer<
  typeof JqlFunctionPrecomputationGetByIdRequestSchema
>

export const JqlFunctionPrecomputationGetByIdResponseSchema = z
  .strictObject({
    notFoundPrecomputationIDs: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ description: 'List of precomputations that were not found.', readOnly: true })
      .exactOptional(),
    precomputations: z
      .array(JqlFunctionPrecomputationBeanSchema)
      .meta({ description: 'The list of precomputations.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Get precomputations by ID response.' })
  .meta({ ref: 'JqlFunctionPrecomputationGetByIdResponse' })

export type JqlFunctionPrecomputationGetByIdResponse = z.infer<
  typeof JqlFunctionPrecomputationGetByIdResponseSchema
>

export const JqlFunctionPrecomputationUpdateBeanSchema = z
  .strictObject({
    error: z
      .string()
      .meta({
        description:
          'The error message to be displayed to the user if the given function clause is no longer valid during recalculation of the precomputation.',
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the precomputation to update.', writeOnly: true }),
    value: z
      .string()
      .meta({ description: 'The new value of the precomputation.', writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Precomputation id and its new value.', writeOnly: true })
  .meta({ ref: 'JqlFunctionPrecomputationUpdateBean' })

export type JqlFunctionPrecomputationUpdateBean = z.infer<
  typeof JqlFunctionPrecomputationUpdateBeanSchema
>

export const JqlFunctionPrecomputationUpdateErrorResponseSchema = z
  .strictObject({
    errorMessages: z
      .array(z.string().meta({ readOnly: true }))
      .meta({
        description: 'The list of error messages produced by this operation.',
        readOnly: true,
      })
      .exactOptional(),
    notFoundPrecomputationIDs: z
      .array(z.string().meta({ readOnly: true }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of precomputations that were not found.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Error response returned updating JQL Function precomputations fails.' })
  .meta({ ref: 'JqlFunctionPrecomputationUpdateErrorResponse' })

export type JqlFunctionPrecomputationUpdateErrorResponse = z.infer<
  typeof JqlFunctionPrecomputationUpdateErrorResponseSchema
>

export const JqlFunctionPrecomputationUpdateRequestBeanSchema = z
  .strictObject({ values: z.array(JqlFunctionPrecomputationUpdateBeanSchema).exactOptional() })
  .meta({
    description: 'List of pairs (id and value) for precomputation updates.',
    writeOnly: true,
  })
  .meta({ ref: 'JqlFunctionPrecomputationUpdateRequestBean' })

export type JqlFunctionPrecomputationUpdateRequestBean = z.infer<
  typeof JqlFunctionPrecomputationUpdateRequestBeanSchema
>

export const JqlFunctionPrecomputationUpdateResponseSchema = z
  .strictObject({
    notFoundPrecomputationIDs: z
      .array(z.string().meta({ readOnly: true }))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'List of precomputations that were not found and skipped. Only returned if the request passed skipNotFoundPrecomputations=true.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of updating JQL Function precomputations.' })
  .meta({ ref: 'JqlFunctionPrecomputationUpdateResponse' })

export type JqlFunctionPrecomputationUpdateResponse = z.infer<
  typeof JqlFunctionPrecomputationUpdateResponseSchema
>

export const JqlQueriesToParseSchema = z
  .strictObject({
    queries: z.array(z.string().min(1)).meta({ description: 'A list of queries to parse.' }),
  })
  .meta({ description: 'A list of JQL queries to parse.', writeOnly: true })
  .meta({ ref: 'JqlQueriesToParse' })

export type JqlQueriesToParse = z.infer<typeof JqlQueriesToParseSchema>

export const JqlQueryToSanitizeSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'The query to sanitize.' }),
  })
  .meta({
    description:
      'The JQL query to sanitize for the account ID. If the account ID is null, sanitizing is performed for an anonymous user.',
    writeOnly: true,
  })
  .meta({ ref: 'JqlQueryToSanitize' })

export type JqlQueryToSanitize = z.infer<typeof JqlQueryToSanitizeSchema>

export const JqlQueriesToSanitizeSchema = z
  .strictObject({
    queries: z
      .array(JqlQueryToSanitizeSchema)
      .meta({
        description:
          'The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.',
      }),
  })
  .meta({
    description: 'The list of JQL queries to sanitize for the given account IDs.',
    writeOnly: true,
  })
  .meta({ ref: 'JqlQueriesToSanitize' })

export type JqlQueriesToSanitize = z.infer<typeof JqlQueriesToSanitizeSchema>

export const JqlQueryOrderByClauseElementSchema = z
  .strictObject({
    direction: z
      .enum(['asc', 'desc'])
      .meta({ description: 'The direction in which to order the results.' })
      .exactOptional(),
    field: JqlQueryFieldSchema,
  })
  .meta({ description: 'An element of the order-by JQL clause.' })
  .meta({ ref: 'JqlQueryOrderByClauseElement' })

export type JqlQueryOrderByClauseElement = z.infer<typeof JqlQueryOrderByClauseElementSchema>

export const JqlQueryOrderByClauseSchema = z
  .strictObject({
    fields: z
      .array(JqlQueryOrderByClauseElementSchema)
      .meta({ description: 'The list of order-by clause fields and their ordering directives.' }),
  })
  .meta({ description: 'Details of the order-by JQL clause.' })
  .meta({ ref: 'JqlQueryOrderByClause' })

export type JqlQueryOrderByClause = z.infer<typeof JqlQueryOrderByClauseSchema>

export const JqlQuerySchema = z
  .strictObject({
    orderBy: JqlQueryOrderByClauseSchema.exactOptional(),
    where: JqlQueryClauseSchema.exactOptional(),
  })
  .meta({ description: 'A parsed JQL query.' })
  .meta({ ref: 'JqlQuery' })

export type JqlQuery = z.infer<typeof JqlQuerySchema>

export const LegacyJackson1ListAttachmentSchema = z
  .array(AttachmentSchema)
  .meta({ ref: 'LegacyJackson1ListAttachment' })

export type LegacyJackson1ListAttachment = z.infer<typeof LegacyJackson1ListAttachmentSchema>

export const LegacyJackson1ListColumnItemSchema = z
  .array(ColumnItemSchema)
  .meta({ ref: 'LegacyJackson1ListColumnItem' })

export type LegacyJackson1ListColumnItem = z.infer<typeof LegacyJackson1ListColumnItemSchema>

export const LegacyJackson1ListIssueEventSchema = z
  .array(IssueEventSchema)
  .meta({ ref: 'LegacyJackson1ListIssueEvent' })

export type LegacyJackson1ListIssueEvent = z.infer<typeof LegacyJackson1ListIssueEventSchema>

export const LegacyJackson1ListIssueTypeWithStatusSchema = z
  .array(IssueTypeWithStatusSchema)
  .meta({ ref: 'LegacyJackson1ListIssueTypeWithStatus' })

export type LegacyJackson1ListIssueTypeWithStatus = z.infer<
  typeof LegacyJackson1ListIssueTypeWithStatusSchema
>

export const LegacyJackson1ListProjectSchema = z
  .array(ProjectSchema)
  .meta({ ref: 'LegacyJackson1ListProject' })

export type LegacyJackson1ListProject = z.infer<typeof LegacyJackson1ListProjectSchema>

export const LegacyJackson1ListProjectComponentSchema = z
  .array(ProjectComponentSchema)
  .meta({ ref: 'LegacyJackson1ListProjectComponent' })

export type LegacyJackson1ListProjectComponent = z.infer<
  typeof LegacyJackson1ListProjectComponentSchema
>

export const ProjectRoleDetailsSchema = z
  .strictObject({
    admin: z
      .boolean()
      .meta({ description: 'Whether this role is the admin role for the project.', readOnly: true })
      .exactOptional(),
    default: z
      .boolean()
      .meta({
        description: 'Whether this role is the default role for the project.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the project role.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project role.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project role.' }).exactOptional(),
    roleConfigurable: z
      .boolean()
      .meta({ description: 'Whether the roles are configurable for this project.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description:
        'The scope of the role. Indicated for roles associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
      readOnly: true,
    }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL the project role details.', readOnly: true })
      .exactOptional(),
    translatedName: z
      .string()
      .meta({ description: 'The translated name of the project role.' })
      .exactOptional(),
    type: z
      .enum(['DEFAULT', 'GUEST_ROLE', 'AI_AGENT_ROLE'])
      .meta({
        description: 'The type of the project role. This is "DEFAULT" or "GUEST\\_ROLE".',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project role.' })
  .meta({ ref: 'ProjectRoleDetails' })

export type ProjectRoleDetails = z.infer<typeof ProjectRoleDetailsSchema>

export const LegacyJackson1ListProjectRoleDetailsSchema = z
  .array(ProjectRoleDetailsSchema)
  .meta({ ref: 'LegacyJackson1ListProjectRoleDetails' })

export type LegacyJackson1ListProjectRoleDetails = z.infer<
  typeof LegacyJackson1ListProjectRoleDetailsSchema
>

export const ProjectTypeSchema = z
  .strictObject({
    color: z
      .string()
      .meta({ description: 'The color of the project type.', readOnly: true })
      .exactOptional(),
    descriptionI18nKey: z
      .string()
      .meta({ description: "The key of the project type's description.", readOnly: true })
      .exactOptional(),
    formattedKey: z
      .string()
      .meta({ description: 'The formatted key of the project type.', readOnly: true })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the project type.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project type.' })
  .meta({ ref: 'ProjectType' })

export type ProjectType = z.infer<typeof ProjectTypeSchema>

export const LegacyJackson1ListProjectTypeSchema = z
  .array(ProjectTypeSchema)
  .meta({ ref: 'LegacyJackson1ListProjectType' })

export type LegacyJackson1ListProjectType = z.infer<typeof LegacyJackson1ListProjectTypeSchema>

export const UserMigrationBeanSchema = z
  .strictObject({
    accountId: z.string().exactOptional(),
    key: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'UserMigrationBean' })

export type UserMigrationBean = z.infer<typeof UserMigrationBeanSchema>

export const LegacyJackson1ListUserMigrationBeanSchema = z
  .array(UserMigrationBeanSchema)
  .meta({ ref: 'LegacyJackson1ListUserMigrationBean' })

export type LegacyJackson1ListUserMigrationBean = z.infer<
  typeof LegacyJackson1ListUserMigrationBeanSchema
>

export const LegacyJackson1ListVersionSchema = z
  .array(VersionSchema)
  .meta({ ref: 'LegacyJackson1ListVersion' })

export type LegacyJackson1ListVersion = z.infer<typeof LegacyJackson1ListVersionSchema>

export const WorklogSchema = z
  .looseObject({
    author: UserDetailsSchema.meta({
      description: 'Details of the user who created the worklog.',
      readOnly: true,
    }).exactOptional(),
    comment: z
      .any()
      .meta({
        description:
          'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime on which the worklog was created.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the worklog record.', readOnly: true })
      .exactOptional(),
    issueId: z
      .string()
      .meta({ description: 'The ID of the issue this worklog is for.', readOnly: true })
      .exactOptional(),
    properties: z
      .array(EntityPropertySchema)
      .meta({
        description:
          'Details of properties for the worklog. Optional when creating or updating a worklog.',
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the worklog item.', readOnly: true })
      .exactOptional(),
    started: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
      })
      .exactOptional(),
    timeSpent: z
      .string()
      .meta({
        description:
          "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
      })
      .exactOptional(),
    timeSpentSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
      })
      .exactOptional(),
    updateAuthor: UserDetailsSchema.meta({
      description: 'Details of the user who last updated the worklog.',
      readOnly: true,
    }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime on which the worklog was last updated.', readOnly: true })
      .exactOptional(),
    visibility: VisibilitySchema.meta({
      description:
        'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a worklog.' })
  .meta({ ref: 'Worklog' })

export type Worklog = z.infer<typeof WorklogSchema>

export const LegacyJackson1ListWorklogSchema = z
  .array(WorklogSchema)
  .meta({ ref: 'LegacyJackson1ListWorklog' })

export type LegacyJackson1ListWorklog = z.infer<typeof LegacyJackson1ListWorklogSchema>

export const LicensedApplicationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the application.', readOnly: true }),
    plan: z
      .enum(['UNLICENSED', 'FREE', 'PAID'])
      .meta({ description: 'The licensing plan.', readOnly: true }),
  })
  .meta({ description: 'Details about a licensed Jira application.' })
  .meta({ ref: 'LicensedApplication' })

export type LicensedApplication = z.infer<typeof LicensedApplicationSchema>

export const LicenseSchema = z
  .strictObject({
    applications: z
      .array(LicensedApplicationSchema)
      .meta({ description: 'The applications under this license.', readOnly: true }),
  })
  .meta({ description: 'Details about a license for the Jira instance.' })
  .meta({ ref: 'License' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseMetricSchema = z
  .strictObject({
    key: z.string().meta({ description: 'The key of a specific license metric.' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The calculated value of a licence metric linked to the key. An example licence metric is the approximate number of user accounts.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A metric that provides insight into the active licence details' })
  .meta({ ref: 'LicenseMetric' })

export type LicenseMetric = z.infer<typeof LicenseMetricSchema>

export const LimitExceededResponseBeanSchema = z
  .strictObject({
    current_count: z.int32().exactOptional(),
    entity_type: z.string().exactOptional(),
    error_code: z.string().exactOptional(),
    limit_type: z.string().exactOptional(),
    max_allowed_limit: z.int32().exactOptional(),
    message: z.string().exactOptional(),
    scope_id: z.string().exactOptional(),
  })
  .meta({ ref: 'LimitExceededResponseBean' })

export type LimitExceededResponseBean = z.infer<typeof LimitExceededResponseBeanSchema>

export const LinkIssueRequestJsonBeanSchema = z
  .strictObject({
    comment: CommentSchema.exactOptional(),
    inwardIssue: LinkedIssueSchema,
    outwardIssue: LinkedIssueSchema,
    type: IssueLinkTypeSchema,
  })
  .meta({ ref: 'LinkIssueRequestJsonBean' })

export type LinkIssueRequestJsonBean = z.infer<typeof LinkIssueRequestJsonBeanSchema>

export const LocaleSchema = z
  .strictObject({
    locale: z
      .string()
      .meta({
        description:
          'The locale code. The Java the locale format is used: a two character language code (ISO 639), an underscore, and two letter country code (ISO 3166). For example, en\\_US represents a locale of English (United States). Required on create.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a locale.' })
  .meta({ ref: 'Locale' })

export type Locale = z.infer<typeof LocaleSchema>

export const WorkflowAssociationStatusMappingSchema = z
  .strictObject({
    newStatusId: z.string().exactOptional(),
    oldStatusId: z.string().exactOptional(),
  })
  .meta({ ref: 'WorkflowAssociationStatusMapping' })

export type WorkflowAssociationStatusMapping = z.infer<
  typeof WorkflowAssociationStatusMappingSchema
>

export const MappingsByIssueTypeOverrideSchema = z
  .strictObject({
    issueTypeId: z.string().exactOptional(),
    statusMappings: z.array(WorkflowAssociationStatusMappingSchema).exactOptional(),
  })
  .meta({
    description:
      "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
  })
  .meta({ ref: 'MappingsByIssueTypeOverride' })

export type MappingsByIssueTypeOverride = z.infer<typeof MappingsByIssueTypeOverrideSchema>

export const MappingsByWorkflowSchema = z
  .strictObject({
    newWorkflowId: z.string().meta({ description: 'The ID of the new workflow.' }),
    oldWorkflowId: z.string().meta({ description: 'The ID of the old workflow.' }),
    statusMappings: z
      .array(WorkflowAssociationStatusMappingSchema)
      .meta({ description: 'The list of status mappings.' }),
  })
  .meta({
    description:
      "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
  })
  .meta({ ref: 'MappingsByWorkflow' })

export type MappingsByWorkflow = z.infer<typeof MappingsByWorkflowSchema>

export const MinimalFieldSchemeToFieldsPartialFailureSchema = z
  .strictObject({
    error: z.string().exactOptional(),
    fieldId: z.string(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    success: z.boolean(),
  })
  .meta({
    description:
      'Minimal partial failure result when updating field scheme to fields associations.',
  })
  .meta({ ref: 'MinimalFieldSchemeToFieldsPartialFailure' })

export type MinimalFieldSchemeToFieldsPartialFailure = z.infer<
  typeof MinimalFieldSchemeToFieldsPartialFailureSchema
>

export const MinimalFieldSchemeToFieldsResponseSchema = z
  .strictObject({
    results: z
      .array(MinimalFieldSchemeToFieldsPartialFailureSchema)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Minimal response for updating field scheme to fields associations.' })
  .meta({ ref: 'MinimalFieldSchemeToFieldsResponse' })

export type MinimalFieldSchemeToFieldsResponse = z.infer<
  typeof MinimalFieldSchemeToFieldsResponseSchema
>

export const MoveFieldBeanSchema = z
  .strictObject({
    after: z
      .url()
      .meta({
        description:
          "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
      })
      .exactOptional(),
    position: z
      .enum(['Earlier', 'Later', 'First', 'Last'])
      .meta({
        description:
          "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'MoveFieldBean' })

export type MoveFieldBean = z.infer<typeof MoveFieldBeanSchema>

export const MultiIssueEntityPropertiesSchema = z
  .strictObject({
    issues: z
      .array(IssueEntityPropertiesForMultiUpdateSchema)
      .meta({ description: 'A list of issue IDs and their respective properties.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of issues and their respective properties to set or update. See [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/) for more information.',
  })
  .meta({ ref: 'MultiIssueEntityProperties' })

export type MultiIssueEntityProperties = z.infer<typeof MultiIssueEntityPropertiesSchema>

export const ResourceSchema = z
  .strictObject({
    contentAsByteArray: z.array(z.string()).exactOptional(),
    description: z.string().exactOptional(),
    file: z.file().exactOptional(),
    filename: z.string().exactOptional(),
    inputStream: z.object({}).exactOptional(),
    open: z.boolean().exactOptional(),
    readable: z.boolean().exactOptional(),
    uri: z.url().exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const MultipartFileSchema = z
  .strictObject({
    bytes: z.array(z.string()).exactOptional(),
    contentType: z.string().exactOptional(),
    empty: z.boolean().exactOptional(),
    inputStream: z.object({}).exactOptional(),
    name: z.string().exactOptional(),
    originalFilename: z.string().exactOptional(),
    resource: ResourceSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'MultipartFile' })

export type MultipartFile = z.infer<typeof MultipartFileSchema>

export const MultipleCustomFieldValuesUpdateSchema = z
  .strictObject({
    customField: z
      .string()
      .meta({
        description: 'The ID or key of the custom field. For example, `customfield_10010`.',
        writeOnly: true,
      }),
    issueIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({ description: 'The list of issue IDs.', writeOnly: true }),
    value: z
      .any()
      .meta({
        description:
          'The value for the custom field. The value must be compatible with the [custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#data-types) as follows:\n\n *  `string` the value must be a string.\n *  `number` the value must be a number.\n *  `datetime` the value must be a string that represents a date in the ISO format or the simplified extended ISO format. For example, `"2023-01-18T12:00:00-03:00"` or `"2023-01-18T12:00:00.000Z"`. However, the milliseconds part is ignored.\n *  `user` the value must be an object that contains the `accountId` field.\n *  `group` the value must be an object that contains the group `name` or `groupId` field. Because group names can change, we recommend using `groupId`.\n\nA list of appropriate values must be provided if the field is of the `list` [collection type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/#collection-types).',
      }),
  })
  .meta({
    description: 'A custom field and its new value with a list of issue to update.',
    writeOnly: true,
  })
  .meta({ ref: 'MultipleCustomFieldValuesUpdate' })

export type MultipleCustomFieldValuesUpdate = z.infer<typeof MultipleCustomFieldValuesUpdateSchema>

export const MultipleCustomFieldValuesUpdateDetailsSchema = z
  .strictObject({ updates: z.array(MultipleCustomFieldValuesUpdateSchema).exactOptional() })
  .meta({ description: 'List of updates for a custom fields.', writeOnly: true })
  .meta({ ref: 'MultipleCustomFieldValuesUpdateDetails' })

export type MultipleCustomFieldValuesUpdateDetails = z.infer<
  typeof MultipleCustomFieldValuesUpdateDetailsSchema
>

export const NewUserDetailsSchema = z
  .looseObject({
    applicationKeys: z
      .array(z.string())
      .meta({ description: 'Deprecated, do not use.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'This property is no longer available. If the user has an Atlassian account, their display name is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      })
      .exactOptional(),
    emailAddress: z.string().meta({ description: 'The email address for the user.' }),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'This property is no longer available. If the user has an Atlassian account, their password is not changed. If the user does not have an Atlassian account, they are sent an email asking them set up an account.',
      })
      .exactOptional(),
    products: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Products the new user has access to. Valid products are: jira-core, jira-servicedesk, jira-product-discovery, jira-software. To create a user without product access, set this field to be an empty array.',
      }),
    self: z.string().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The user details.' })
  .meta({ ref: 'NewUserDetails' })

export type NewUserDetails = z.infer<typeof NewUserDetailsSchema>

export const RestrictedPermissionSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the permission.' })
  .meta({ ref: 'RestrictedPermission' })

export type RestrictedPermission = z.infer<typeof RestrictedPermissionSchema>

export const NotificationRecipientsRestrictionsSchema = z
  .strictObject({
    groupIds: z
      .array(z.string())
      .meta({ description: 'List of groupId memberships required to receive the notification.' })
      .exactOptional(),
    groups: z
      .array(GroupNameSchema)
      .meta({ description: 'List of group memberships required to receive the notification.' })
      .exactOptional(),
    permissions: z
      .array(RestrictedPermissionSchema)
      .meta({ description: 'List of permissions required to receive the notification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of the group membership or permissions needed to receive the notification.',
  })
  .meta({ ref: 'NotificationRecipientsRestrictions' })

export type NotificationRecipientsRestrictions = z.infer<
  typeof NotificationRecipientsRestrictionsSchema
>

export const NotificationRecipientsSchema = z
  .looseObject({
    assignee: z
      .boolean()
      .meta({ description: "Whether the notification should be sent to the issue's assignees." })
      .exactOptional(),
    groupIds: z
      .array(z.string())
      .meta({ description: 'List of groupIds to receive the notification.' })
      .exactOptional(),
    groups: z
      .array(GroupNameSchema)
      .meta({ description: 'List of groups to receive the notification.' })
      .exactOptional(),
    reporter: z
      .boolean()
      .meta({ description: "Whether the notification should be sent to the issue's reporter." })
      .exactOptional(),
    users: z
      .array(UserDetailsSchema)
      .meta({ description: 'List of users to receive the notification.' })
      .exactOptional(),
    voters: z
      .boolean()
      .meta({ description: "Whether the notification should be sent to the issue's voters." })
      .exactOptional(),
    watchers: z
      .boolean()
      .meta({ description: "Whether the notification should be sent to the issue's watchers." })
      .exactOptional(),
  })
  .meta({ description: 'Details of the users and groups to receive the notification.' })
  .meta({ ref: 'NotificationRecipients' })

export type NotificationRecipients = z.infer<typeof NotificationRecipientsSchema>

export const NotificationSchema = z
  .looseObject({
    htmlBody: z
      .string()
      .meta({ description: 'The HTML body of the email notification for the issue.' })
      .exactOptional(),
    restrict: NotificationRecipientsRestrictionsSchema.meta({
      description: 'Restricts the notifications to users with the specified permissions.',
    }).exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
      })
      .exactOptional(),
    textBody: z
      .string()
      .meta({ description: 'The plain text body of the email notification for the issue.' })
      .exactOptional(),
    to: NotificationRecipientsSchema.meta({
      description: 'The recipients of the email notification for the issue.',
    }).exactOptional(),
  })
  .meta({ description: 'Details about a notification.' })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

type NotificationEventType = {
  description?: string
  id?: number
  name?: string
  templateEvent?: NotificationEventType
}

export const NotificationEventSchema: z.ZodType<NotificationEventType> = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the event.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the event. The event can be a [Jira system event](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or a [custom event](https://confluence.atlassian.com/x/AIlKLg).',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the event.' }).exactOptional(),
    templateEvent: z
      .lazy(() => NotificationEventSchema)
      .meta({
        description:
          'The template of the event. Only custom events configured by Jira administrators have template.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about a notification event.' })
  .meta({ ref: 'NotificationEvent' })

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationSchemeEventSchema = z
  .strictObject({
    event: NotificationEventSchema.exactOptional(),
    notifications: z.array(EventNotificationSchema).exactOptional(),
  })
  .meta({ description: 'Details about a notification scheme event.' })
  .meta({ ref: 'NotificationSchemeEvent' })

export type NotificationSchemeEvent = z.infer<typeof NotificationSchemeEventSchema>

export const NotificationSchemeSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the notification scheme.' })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional notification scheme details in the response.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the notification scheme.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the notification scheme.' }).exactOptional(),
    notificationSchemeEvents: z
      .array(NotificationSchemeEventSchema)
      .meta({ description: 'The notification events and associated recipients.' })
      .exactOptional(),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The list of project IDs associated with the notification scheme.' })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'The scope of the notification scheme.',
    }).exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({ description: 'Details about a notification scheme.' })
  .meta({ ref: 'NotificationScheme' })

export type NotificationScheme = z.infer<typeof NotificationSchemeSchema>

export const NotificationSchemeAndProjectMappingJsonBeanSchema = z
  .strictObject({
    notificationSchemeId: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
  })
  .meta({ ref: 'NotificationSchemeAndProjectMappingJsonBean' })

export type NotificationSchemeAndProjectMappingJsonBean = z.infer<
  typeof NotificationSchemeAndProjectMappingJsonBeanSchema
>

export const NotificationSchemeIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of a notification scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of a notification scheme.' })
  .meta({ ref: 'NotificationSchemeId' })

export type NotificationSchemeId = z.infer<typeof NotificationSchemeIdSchema>

export const OperationMessageSchema = z
  .strictObject({
    message: z
      .string()
      .meta({ description: 'The human-readable message that describes the result.' }),
    statusCode: z.int().meta({ description: 'The status code of the response.' }),
  })
  .meta({ examples: [{ message: 'An example message.', statusCode: 200 }] })
  .meta({ ref: 'OperationMessage' })

export type OperationMessage = z.infer<typeof OperationMessageSchema>

export const OrderOfCustomFieldOptionsSchema = z
  .strictObject({
    after: z
      .string()
      .meta({
        description:
          "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
    customFieldOptionIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
        writeOnly: true,
      }),
    position: z
      .enum(['First', 'Last'])
      .meta({
        description:
          "The position the custom field options should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ordered list of custom field option IDs and information on where to move them.',
  })
  .meta({ ref: 'OrderOfCustomFieldOptions' })

export type OrderOfCustomFieldOptions = z.infer<typeof OrderOfCustomFieldOptionsSchema>

export const OrderOfIssueTypesSchema = z
  .strictObject({
    after: z
      .string()
      .meta({
        description:
          "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
    issueTypeIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
        writeOnly: true,
      }),
    position: z
      .enum(['First', 'Last'])
      .meta({
        description:
          "The position the issue types should be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'An ordered list of issue type IDs and information about where to move them.',
  })
  .meta({ ref: 'OrderOfIssueTypes' })

export type OrderOfIssueTypes = z.infer<typeof OrderOfIssueTypesSchema>

export const PageBean2ComponentJsonBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ComponentJsonBeanSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2ComponentJsonBean' })

export type PageBean2ComponentJsonBean = z.infer<typeof PageBean2ComponentJsonBeanSchema>

export const PageBean2FieldAssociationSchemeFieldSearchResultSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldAssociationSchemeFieldSearchResultSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2FieldAssociationSchemeFieldSearchResult' })

export type PageBean2FieldAssociationSchemeFieldSearchResult = z.infer<
  typeof PageBean2FieldAssociationSchemeFieldSearchResultSchema
>

export const PageBean2FieldAssociationSchemeProjectSearchResultSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldAssociationSchemeProjectSearchResultSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2FieldAssociationSchemeProjectSearchResult' })

export type PageBean2FieldAssociationSchemeProjectSearchResult = z.infer<
  typeof PageBean2FieldAssociationSchemeProjectSearchResultSchema
>

export const PageBean2GetFieldAssociationSchemeResponseSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(GetFieldAssociationSchemeResponseSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2GetFieldAssociationSchemeResponse' })

export type PageBean2GetFieldAssociationSchemeResponse = z.infer<
  typeof PageBean2GetFieldAssociationSchemeResponseSchema
>

export const PageBean2GetProjectsWithFieldSchemesResponseSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(GetProjectsWithFieldSchemesResponseSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2GetProjectsWithFieldSchemesResponse' })

export type PageBean2GetProjectsWithFieldSchemesResponse = z.infer<
  typeof PageBean2GetProjectsWithFieldSchemesResponseSchema
>

export const PageBean2JqlFunctionPrecomputationBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(JqlFunctionPrecomputationBeanSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2JqlFunctionPrecomputationBean' })

export type PageBean2JqlFunctionPrecomputationBean = z.infer<
  typeof PageBean2JqlFunctionPrecomputationBeanSchema
>

export const ProjectFieldBeanSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    fieldId: z.string().exactOptional(),
    isRequired: z.boolean().exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    workTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ProjectFieldBean' })

export type ProjectFieldBean = z.infer<typeof ProjectFieldBeanSchema>

export const PageBean2ProjectFieldBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ProjectFieldBeanSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBean2ProjectFieldBean' })

export type PageBean2ProjectFieldBean = z.infer<typeof PageBean2ProjectFieldBeanSchema>

export const PageBeanBulkContextualConfigurationSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(BulkContextualConfigurationSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanBulkContextualConfiguration' })

export type PageBeanBulkContextualConfiguration = z.infer<
  typeof PageBeanBulkContextualConfigurationSchema
>

export const PageBeanChangelogSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ChangelogSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanChangelog' })

export type PageBeanChangelog = z.infer<typeof PageBeanChangelogSchema>

export const PageBeanCommentSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(CommentSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanComment' })

export type PageBeanComment = z.infer<typeof PageBeanCommentSchema>

export const PageBeanComponentWithIssueCountSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ComponentWithIssueCountSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanComponentWithIssueCount' })

export type PageBeanComponentWithIssueCount = z.infer<typeof PageBeanComponentWithIssueCountSchema>

export const PageBeanContextSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ContextSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanContext' })

export type PageBeanContext = z.infer<typeof PageBeanContextSchema>

export const PageBeanContextDefaultValuesSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ContextDefaultValuesSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanContextDefaultValues' })

export type PageBeanContextDefaultValues = z.infer<typeof PageBeanContextDefaultValuesSchema>

export const PageBeanContextForProjectAndIssueTypeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ContextForProjectAndIssueTypeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanContextForProjectAndIssueType' })

export type PageBeanContextForProjectAndIssueType = z.infer<
  typeof PageBeanContextForProjectAndIssueTypeSchema
>

export const PageBeanContextualConfigurationSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ContextualConfigurationSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanContextualConfiguration' })

export type PageBeanContextualConfiguration = z.infer<typeof PageBeanContextualConfigurationSchema>

export const PageBeanCustomFieldContextSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(CustomFieldContextSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanCustomFieldContext' })

export type PageBeanCustomFieldContext = z.infer<typeof PageBeanCustomFieldContextSchema>

export const PageBeanCustomFieldContextDefaultValueSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(CustomFieldContextDefaultValueSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanCustomFieldContextDefaultValue' })

export type PageBeanCustomFieldContextDefaultValue = z.infer<
  typeof PageBeanCustomFieldContextDefaultValueSchema
>

export const PageBeanCustomFieldContextOptionSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(CustomFieldContextOptionSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanCustomFieldContextOption' })

export type PageBeanCustomFieldContextOption = z.infer<
  typeof PageBeanCustomFieldContextOptionSchema
>

export const PageBeanCustomFieldContextProjectMappingSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(CustomFieldContextProjectMappingSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanCustomFieldContextProjectMapping' })

export type PageBeanCustomFieldContextProjectMapping = z.infer<
  typeof PageBeanCustomFieldContextProjectMappingSchema
>

export const PageBeanDashboardSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(DashboardSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanDashboard' })

export type PageBeanDashboard = z.infer<typeof PageBeanDashboardSchema>

export const PageBeanFieldSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanField' })

export type PageBeanField = z.infer<typeof PageBeanFieldSchema>

export const PageBeanFieldConfigurationDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldConfigurationDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldConfigurationDetails' })

export type PageBeanFieldConfigurationDetails = z.infer<
  typeof PageBeanFieldConfigurationDetailsSchema
>

export const PageBeanFieldConfigurationIssueTypeItemSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldConfigurationIssueTypeItemSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldConfigurationIssueTypeItem' })

export type PageBeanFieldConfigurationIssueTypeItem = z.infer<
  typeof PageBeanFieldConfigurationIssueTypeItemSchema
>

export const PageBeanFieldConfigurationItemSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldConfigurationItemSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldConfigurationItem' })

export type PageBeanFieldConfigurationItem = z.infer<typeof PageBeanFieldConfigurationItemSchema>

export const PageBeanFieldConfigurationSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldConfigurationSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldConfigurationScheme' })

export type PageBeanFieldConfigurationScheme = z.infer<
  typeof PageBeanFieldConfigurationSchemeSchema
>

export const PageBeanFieldConfigurationSchemeProjectsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldConfigurationSchemeProjectsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldConfigurationSchemeProjects' })

export type PageBeanFieldConfigurationSchemeProjects = z.infer<
  typeof PageBeanFieldConfigurationSchemeProjectsSchema
>

export const PageBeanFieldProjectAssociationSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FieldProjectAssociationSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFieldProjectAssociation' })

export type PageBeanFieldProjectAssociation = z.infer<typeof PageBeanFieldProjectAssociationSchema>

export const PageBeanFilterDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(FilterDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanFilterDetails' })

export type PageBeanFilterDetails = z.infer<typeof PageBeanFilterDetailsSchema>

export const PageBeanGroupDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(GroupDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanGroupDetails' })

export type PageBeanGroupDetails = z.infer<typeof PageBeanGroupDetailsSchema>

export const PageBeanIssueFieldOptionSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueFieldOptionSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueFieldOption' })

export type PageBeanIssueFieldOption = z.infer<typeof PageBeanIssueFieldOptionSchema>

export const PageBeanIssueSecurityLevelMemberSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueSecurityLevelMemberSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueSecurityLevelMember' })

export type PageBeanIssueSecurityLevelMember = z.infer<
  typeof PageBeanIssueSecurityLevelMemberSchema
>

export const PageBeanIssueSecuritySchemeToProjectMappingSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueSecuritySchemeToProjectMappingSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueSecuritySchemeToProjectMapping' })

export type PageBeanIssueSecuritySchemeToProjectMapping = z.infer<
  typeof PageBeanIssueSecuritySchemeToProjectMappingSchema
>

export const PageBeanIssueTypeSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeScheme' })

export type PageBeanIssueTypeScheme = z.infer<typeof PageBeanIssueTypeSchemeSchema>

export const PageBeanIssueTypeSchemeMappingSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeSchemeMappingSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeSchemeMapping' })

export type PageBeanIssueTypeSchemeMapping = z.infer<typeof PageBeanIssueTypeSchemeMappingSchema>

export const PageBeanIssueTypeSchemeProjectsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeSchemeProjectsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeSchemeProjects' })

export type PageBeanIssueTypeSchemeProjects = z.infer<typeof PageBeanIssueTypeSchemeProjectsSchema>

export const PageBeanIssueTypeScreenSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeScreenSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeScreenScheme' })

export type PageBeanIssueTypeScreenScheme = z.infer<typeof PageBeanIssueTypeScreenSchemeSchema>

export const PageBeanIssueTypeScreenSchemeItemSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeScreenSchemeItemSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeScreenSchemeItem' })

export type PageBeanIssueTypeScreenSchemeItem = z.infer<
  typeof PageBeanIssueTypeScreenSchemeItemSchema
>

export const PageBeanIssueTypeScreenSchemesProjectsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeScreenSchemesProjectsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeScreenSchemesProjects' })

export type PageBeanIssueTypeScreenSchemesProjects = z.infer<
  typeof PageBeanIssueTypeScreenSchemesProjectsSchema
>

export const PageBeanIssueTypeToContextMappingSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(IssueTypeToContextMappingSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanIssueTypeToContextMapping' })

export type PageBeanIssueTypeToContextMapping = z.infer<
  typeof PageBeanIssueTypeToContextMappingSchema
>

export const PageBeanNotificationSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(NotificationSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanNotificationScheme' })

export type PageBeanNotificationScheme = z.infer<typeof PageBeanNotificationSchemeSchema>

export const PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(NotificationSchemeAndProjectMappingJsonBeanSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanNotificationSchemeAndProjectMappingJsonBean' })

export type PageBeanNotificationSchemeAndProjectMappingJsonBean = z.infer<
  typeof PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema
>

export const PageBeanPrioritySchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(PrioritySchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanPriority' })

export type PageBeanPriority = z.infer<typeof PageBeanPrioritySchema>

export const PriorityWithSequenceSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the issue priority.' })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: 'The URL of the icon for the issue priority.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue priority.' }).exactOptional(),
    isDefault: z
      .boolean()
      .meta({ description: 'Whether this priority is the default.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the issue priority.' }).exactOptional(),
    self: z.string().meta({ description: 'The URL of the issue priority.' }).exactOptional(),
    sequence: z
      .string()
      .meta({ description: 'The sequence of the issue priority.' })
      .exactOptional(),
    statusColor: z
      .string()
      .meta({ description: 'The color used to indicate the issue priority.' })
      .exactOptional(),
  })
  .meta({ description: 'An issue priority with sequence information.' })
  .meta({ ref: 'PriorityWithSequence' })

export type PriorityWithSequence = z.infer<typeof PriorityWithSequenceSchema>

export const PageBeanPriorityWithSequenceSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(PriorityWithSequenceSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanPriorityWithSequence' })

export type PageBeanPriorityWithSequence = z.infer<typeof PageBeanPriorityWithSequenceSchema>

export const PageBeanProjectDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ProjectDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanProjectDetails' })

export type PageBeanProjectDetails = z.infer<typeof PageBeanProjectDetailsSchema>

export const PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = z
  .looseObject({
    default: z.boolean().exactOptional(),
    defaultPriorityId: z
      .string()
      .meta({ description: 'The ID of the default issue priority.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the priority scheme' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the priority scheme.' }),
    isDefault: z.boolean().meta({ writeOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the priority scheme' }),
    priorities: PageBeanPriorityWithSequenceSchema.meta({
      description: 'The paginated list of priorities.',
    }).exactOptional(),
    projects: PageBeanProjectDetailsSchema.meta({
      description: 'The paginated list of projects.',
    }).exactOptional(),
    self: z.string().meta({ description: 'The URL of the priority scheme.' }).exactOptional(),
  })
  .meta({ description: 'A priority scheme with paginated priorities and projects.' })
  .meta({ ref: 'PrioritySchemeWithPaginatedPrioritiesAndProjects' })

export type PrioritySchemeWithPaginatedPrioritiesAndProjects = z.infer<
  typeof PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema
>

export const PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects' })

export type PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects = z.infer<
  typeof PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema
>

export const PageBeanProjectSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ProjectSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanProject' })

export type PageBeanProject = z.infer<typeof PageBeanProjectSchema>

export const ResolutionJsonBeanSchema = z
  .strictObject({
    default: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    iconUrl: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    self: z.string().exactOptional(),
  })
  .meta({ ref: 'ResolutionJsonBean' })

export type ResolutionJsonBean = z.infer<typeof ResolutionJsonBeanSchema>

export const PageBeanResolutionJsonBeanSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ResolutionJsonBeanSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanResolutionJsonBean' })

export type PageBeanResolutionJsonBean = z.infer<typeof PageBeanResolutionJsonBeanSchema>

export const ScreenSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the screen.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the screen.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the screen.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({ description: 'The scope of the screen.' }).exactOptional(),
  })
  .meta({ description: 'A screen.' })
  .meta({ ref: 'Screen' })

export type Screen = z.infer<typeof ScreenSchema>

export const PageBeanScreenSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ScreenSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanScreen' })

export type PageBeanScreen = z.infer<typeof PageBeanScreenSchema>

export const ScreenTypesSchema = z
  .strictObject({
    create: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the create screen.' })
      .exactOptional(),
    default: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the default screen. Required when creating a screen scheme.',
      }),
    edit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the edit screen.' })
      .exactOptional(),
    view: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the view screen.' })
      .exactOptional(),
  })
  .meta({
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  })
  .meta({ ref: 'ScreenTypes' })

export type ScreenTypes = z.infer<typeof ScreenTypesSchema>

export const ScreenSchemeSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the screen scheme.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the screen scheme.' })
      .exactOptional(),
    issueTypeScreenSchemes: PageBeanIssueTypeScreenSchemeSchema.meta({
      description: 'Details of the issue type screen schemes associated with the screen scheme.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The name of the screen scheme.' }).exactOptional(),
    screens: ScreenTypesSchema.meta({
      description: 'The IDs of the screens for the screen types of the screen scheme.',
    }).exactOptional(),
  })
  .meta({ description: 'A screen scheme.' })
  .meta({ ref: 'ScreenScheme' })

export type ScreenScheme = z.infer<typeof ScreenSchemeSchema>

export const PageBeanScreenSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ScreenSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanScreenScheme' })

export type PageBeanScreenScheme = z.infer<typeof PageBeanScreenSchemeSchema>

export const ScreenableTabSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the screen tab.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the screen tab. The maximum length is 255 characters.' }),
  })
  .meta({ description: 'A screen tab.' })
  .meta({ ref: 'ScreenableTab' })

export type ScreenableTab = z.infer<typeof ScreenableTabSchema>

export const ScreenWithTabSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the screen.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the screen.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the screen.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({ description: 'The scope of the screen.' }).exactOptional(),
    tab: ScreenableTabSchema.meta({ description: 'The tab for the screen.' }).exactOptional(),
  })
  .meta({ description: 'A screen with tab details.' })
  .meta({ ref: 'ScreenWithTab' })

export type ScreenWithTab = z.infer<typeof ScreenWithTabSchema>

export const PageBeanScreenWithTabSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(ScreenWithTabSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanScreenWithTab' })

export type PageBeanScreenWithTab = z.infer<typeof PageBeanScreenWithTabSchema>

export const SecurityLevelSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the issue level security item.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the issue level security item.', readOnly: true })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description: 'Whether the issue level security item is the default.',
        readOnly: true,
      })
      .exactOptional(),
    issueSecuritySchemeId: z
      .string()
      .meta({ description: 'The ID of the issue level security scheme.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue level security item.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the issue level security item.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue level security item.' })
  .meta({ ref: 'SecurityLevel' })

export type SecurityLevel = z.infer<typeof SecurityLevelSchema>

export const PageBeanSecurityLevelSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(SecurityLevelSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanSecurityLevel' })

export type PageBeanSecurityLevel = z.infer<typeof PageBeanSecurityLevelSchema>

export const SecurityLevelMemberSchema = z
  .looseObject({
    holder: PermissionHolderSchema.meta({
      description:
        'The user or group being granted the permission. It consists of a `type` and a type-dependent `parameter`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
      readOnly: true,
    }),
    id: z
      .string()
      .meta({ description: 'The ID of the issue security level member.', readOnly: true }),
    issueSecurityLevelId: z
      .string()
      .meta({ description: 'The ID of the issue security level.', readOnly: true }),
    issueSecuritySchemeId: z
      .string()
      .meta({ description: 'The ID of the issue security scheme.', readOnly: true }),
    managed: z.boolean().meta({ writeOnly: true }).exactOptional(),
  })
  .meta({ description: 'Issue security level member.' })
  .meta({ ref: 'SecurityLevelMember' })

export type SecurityLevelMember = z.infer<typeof SecurityLevelMemberSchema>

export const PageBeanSecurityLevelMemberSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(SecurityLevelMemberSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanSecurityLevelMember' })

export type PageBeanSecurityLevelMember = z.infer<typeof PageBeanSecurityLevelMemberSchema>

export const SecuritySchemeWithProjectsSchema = z
  .looseObject({
    defaultLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The default level ID of the issue security scheme.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue security scheme.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue security scheme.', readOnly: true }),
    name: z
      .string()
      .meta({ description: 'The name of the issue security scheme.', readOnly: true }),
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ readOnly: true }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'The list of project IDs associated with the issue security scheme.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.string().meta({ description: 'The URL of the issue security scheme.', readOnly: true }),
  })
  .meta({ description: 'Details about an issue security scheme.' })
  .meta({ ref: 'SecuritySchemeWithProjects' })

export type SecuritySchemeWithProjects = z.infer<typeof SecuritySchemeWithProjectsSchema>

export const PageBeanSecuritySchemeWithProjectsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(SecuritySchemeWithProjectsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanSecuritySchemeWithProjects' })

export type PageBeanSecuritySchemeWithProjects = z.infer<
  typeof PageBeanSecuritySchemeWithProjectsSchema
>

export const PageBeanStringSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanString' })

export type PageBeanString = z.infer<typeof PageBeanStringSchema>

export const UiModificationDetailsSchema = z
  .strictObject({
    contexts: z
      .array(UiModificationContextDetailsSchema)
      .meta({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000.',
        readOnly: true,
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the UI modification.', readOnly: true }),
    name: z
      .string()
      .meta({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        readOnly: true,
      }),
    self: z.string().meta({ description: 'The URL of the UI modification.', readOnly: true }),
  })
  .meta({ description: 'The details of a UI modification.' })
  .meta({ ref: 'UiModificationDetails' })

export type UiModificationDetails = z.infer<typeof UiModificationDetailsSchema>

export const PageBeanUiModificationDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(UiModificationDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanUiModificationDetails' })

export type PageBeanUiModificationDetails = z.infer<typeof PageBeanUiModificationDetailsSchema>

export const PageBeanUserSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(UserSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanUser' })

export type PageBeanUser = z.infer<typeof PageBeanUserSchema>

export const PageBeanUserDetailsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(UserDetailsSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanUserDetails' })

export type PageBeanUserDetails = z.infer<typeof PageBeanUserDetailsSchema>

export const UserKeySchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Returns *unknown* if the record is deleted and corrupted, for example, as the result of a server import.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of user account IDs.' })
  .meta({ ref: 'UserKey' })

export type UserKey = z.infer<typeof UserKeySchema>

export const PageBeanUserKeySchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(UserKeySchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanUserKey' })

export type PageBeanUserKey = z.infer<typeof PageBeanUserKeySchema>

export const PageBeanVersionSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(VersionSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanVersion' })

export type PageBeanVersion = z.infer<typeof PageBeanVersionSchema>

export const WebhookSchema = z
  .strictObject({
    events: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({ description: 'The Jira events that trigger the webhook.' }),
    expirationDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The date after which the webhook is no longer sent. Use [Extend webhook life](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-webhooks/#api-rest-api-3-webhook-refresh-put) to extend the date.',
        readOnly: true,
      })
      .exactOptional(),
    fieldIdsFilter: z
      .array(
        z
          .string()
          .meta({
            description:
              'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
          }),
      )
      .meta({
        description:
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the webhook.' }),
    issuePropertyKeysFilter: z
      .array(
        z
          .string()
          .meta({
            description:
              'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
          }),
      )
      .meta({
        description:
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
      })
      .exactOptional(),
    jqlFilter: z
      .string()
      .meta({ description: 'The JQL filter that specifies which issues the webhook is sent for.' }),
    url: z.string().meta({ description: 'The URL that specifies where the webhooks are sent.' }),
  })
  .meta({ description: 'A webhook.' })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const PageBeanWebhookSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(WebhookSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanWebhook' })

export type PageBeanWebhook = z.infer<typeof PageBeanWebhookSchema>

export const PublishedWorkflowIdSchema = z
  .strictObject({
    entityId: z.string().meta({ description: 'The entity ID of the workflow.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }),
  })
  .meta({ description: 'Properties that identify a published workflow.' })
  .meta({ ref: 'PublishedWorkflowId' })

export type PublishedWorkflowId = z.infer<typeof PublishedWorkflowIdSchema>

export const WorkflowOperationsSchema = z
  .strictObject({
    canDelete: z.boolean().meta({ description: 'Whether the workflow can be deleted.' }),
    canEdit: z.boolean().meta({ description: 'Whether the workflow can be updated.' }),
  })
  .meta({ description: 'Operations allowed on a workflow' })
  .meta({ ref: 'WorkflowOperations' })

export type WorkflowOperations = z.infer<typeof WorkflowOperationsSchema>

export const WorkflowSchemeIdNameSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the workflow scheme.' }),
    name: z.string().meta({ description: 'The name of the workflow scheme.' }),
  })
  .meta({ description: 'The ID and the name of the workflow scheme.' })
  .meta({ ref: 'WorkflowSchemeIdName' })

export type WorkflowSchemeIdName = z.infer<typeof WorkflowSchemeIdNameSchema>

export const WorkflowStatusSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the issue status.' }),
    name: z.string().meta({ description: 'The name of the status in the workflow.' }),
    properties: z
      .record(
        z.string(),
        z
          .any()
          .meta({
            description:
              'Additional properties that modify the behavior of issues in this status. Supports the properties <code>jira.issue.editable</code> and <code>issueEditable</code> (deprecated) that indicate whether issues are editable.',
          }),
      )
      .meta({
        description:
          'Additional properties that modify the behavior of issues in this status. Supports the properties `jira.issue.editable` and `issueEditable` (deprecated) that indicate whether issues are editable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a workflow status.' })
  .meta({ ref: 'WorkflowStatus' })

export type WorkflowStatus = z.infer<typeof WorkflowStatusSchema>

export const WorkflowSimpleConditionSchema = z
  .object({
    configuration: z
      .object({})
      .meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' })
      .exactOptional(),
    nodeType: z.string(),
    type: z.string().meta({ description: 'The type of the transition rule.' }),
  })
  .meta({
    description:
      'A workflow transition rule condition. This object returns `nodeType` as `simple`.',
  })
  .meta({ ref: 'WorkflowSimpleCondition' })

export type WorkflowSimpleCondition = z.infer<typeof WorkflowSimpleConditionSchema>

type WorkflowConditionType =
  | z.infer<typeof WorkflowSimpleConditionSchema>
  | z.infer<typeof WorkflowCompoundConditionSchema>

export const WorkflowConditionSchema: z.ZodType<WorkflowConditionType> = z
  .xor([
    z.intersection(WorkflowSimpleConditionSchema, z.object({ nodeType: z.literal('simple') })),
    z.intersection(
      z.lazy(() => WorkflowCompoundConditionSchema),
      z.object({ nodeType: z.literal('compound') }),
    ),
  ])
  .meta({ description: 'The workflow transition rule conditions tree.' })
  .meta({ ref: 'WorkflowCondition' })

export type WorkflowCondition = z.infer<typeof WorkflowConditionSchema>

type WorkflowCompoundConditionType = {
  conditions: z.infer<typeof WorkflowConditionSchema>[]
  nodeType: string
  operator: 'AND' | 'OR'
}

export const WorkflowCompoundConditionSchema: z.ZodType<WorkflowCompoundConditionType> = z
  .object({
    conditions: z
      .array(z.lazy(() => WorkflowConditionSchema))
      .meta({ description: 'The list of workflow conditions.' }),
    nodeType: z.string(),
    operator: z.enum(['AND', 'OR']).meta({ description: 'The compound condition operator.' }),
  })
  .meta({
    description:
      'A compound workflow transition rule condition. This object returns `nodeType` as `compound`.',
  })
  .meta({ ref: 'WorkflowCompoundCondition' })

export type WorkflowCompoundCondition = z.infer<typeof WorkflowCompoundConditionSchema>

export const WorkflowTransitionRuleSchema = z
  .strictObject({
    configuration: z
      .any()
      .meta({ description: 'EXPERIMENTAL. The configuration of the transition rule.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the transition rule.' }),
  })
  .meta({ description: 'A workflow transition rule.' })
  .meta({ ref: 'WorkflowTransitionRule' })

export type WorkflowTransitionRule = z.infer<typeof WorkflowTransitionRuleSchema>

export const WorkflowRulesSchema = z
  .strictObject({
    conditionsTree: WorkflowConditionSchema.exactOptional(),
    postFunctions: z
      .array(WorkflowTransitionRuleSchema)
      .meta({ description: 'The workflow post functions.' })
      .exactOptional(),
    validators: z
      .array(WorkflowTransitionRuleSchema)
      .meta({ description: 'The workflow validators.' })
      .exactOptional(),
  })
  .meta({ description: 'A collection of transition rules.' })
  .meta({ ref: 'WorkflowRules' })

export type WorkflowRules = z.infer<typeof WorkflowRulesSchema>

export const TransitionScreenDetailsSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the screen.' }),
    name: z.string().meta({ description: 'The name of the screen.' }).exactOptional(),
  })
  .meta({ description: 'The details of a transition screen.' })
  .meta({ ref: 'TransitionScreenDetails' })

export type TransitionScreenDetails = z.infer<typeof TransitionScreenDetailsSchema>

export const TransitionSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the transition.' }),
    from: z
      .array(z.string().meta({ description: 'The statuses the transition can start from.' }))
      .meta({ description: 'The statuses the transition can start from.' }),
    id: z.string().meta({ description: 'The ID of the transition.' }),
    name: z.string().meta({ description: 'The name of the transition.' }),
    properties: z
      .record(z.string(), z.any().meta({ description: 'The properties of the transition.' }))
      .meta({ description: 'The properties of the transition.' })
      .exactOptional(),
    rules: WorkflowRulesSchema.exactOptional(),
    screen: TransitionScreenDetailsSchema.exactOptional(),
    to: z.string().meta({ description: 'The status the transition goes to.' }),
    type: z
      .enum(['global', 'initial', 'directed'])
      .meta({ description: 'The type of the transition.' }),
  })
  .meta({ description: 'Details of a workflow transition.' })
  .meta({ ref: 'Transition' })

export type Transition = z.infer<typeof TransitionSchema>

export const WorkflowSchema = z
  .strictObject({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of the workflow.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the workflow.' }),
    hasDraftWorkflow: z
      .boolean()
      .meta({ description: 'Whether the workflow has a draft version.' })
      .exactOptional(),
    id: PublishedWorkflowIdSchema,
    isDefault: z
      .boolean()
      .meta({ description: 'Whether this is the default workflow.' })
      .exactOptional(),
    operations: WorkflowOperationsSchema.exactOptional(),
    projects: z
      .array(ProjectDetailsSchema)
      .meta({ description: 'The projects the workflow is assigned to, through workflow schemes.' })
      .exactOptional(),
    schemes: z
      .array(WorkflowSchemeIdNameSchema)
      .meta({ description: 'The workflow schemes the workflow is assigned to.' })
      .exactOptional(),
    statuses: z
      .array(WorkflowStatusSchema)
      .meta({ description: 'The statuses of the workflow.' })
      .exactOptional(),
    transitions: z
      .array(TransitionSchema)
      .meta({ description: 'The transitions of the workflow.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last edited date of the workflow.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a workflow.' })
  .meta({ ref: 'Workflow' })

export type Workflow = z.infer<typeof WorkflowSchema>

export const PageBeanWorkflowSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(WorkflowSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanWorkflow' })

export type PageBeanWorkflow = z.infer<typeof PageBeanWorkflowSchema>

export const PageBeanWorkflowSchemeSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(WorkflowSchemeSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanWorkflowScheme' })

export type PageBeanWorkflowScheme = z.infer<typeof PageBeanWorkflowSchemeSchema>

export const WorkflowIdSchema = z
  .strictObject({
    draft: z
      .boolean()
      .meta({
        description:
          "**Deprecated:** Whether the workflow is in the draft state. The 'draft' parameter will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }),
  })
  .meta({ description: 'Properties that identify a workflow.' })
  .meta({ ref: 'WorkflowId' })

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const WorkflowTransitionRulesSchema = z
  .strictObject({
    conditions: z
      .array(AppWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of conditions within the workflow.' })
      .exactOptional(),
    postFunctions: z
      .array(AppWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of post functions within the workflow.' })
      .exactOptional(),
    validators: z
      .array(AppWorkflowTransitionRuleSchema)
      .meta({ description: 'The list of validators within the workflow.' })
      .exactOptional(),
    workflowId: WorkflowIdSchema,
  })
  .meta({ description: 'A workflow with transition rules.' })
  .meta({ ref: 'WorkflowTransitionRules' })

export type WorkflowTransitionRules = z.infer<typeof WorkflowTransitionRulesSchema>

export const PageBeanWorkflowTransitionRulesSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({ description: 'Whether this is the last page.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    nextPage: z
      .url()
      .meta({
        description: 'If there is another page of results, the URL of the next page.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the page.', readOnly: true }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
    values: z
      .array(WorkflowTransitionRulesSchema)
      .meta({ description: 'The list of items.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of items.' })
  .meta({ ref: 'PageBeanWorkflowTransitionRules' })

export type PageBeanWorkflowTransitionRules = z.infer<typeof PageBeanWorkflowTransitionRulesSchema>

export const PageOfCommentsSchema = z
  .looseObject({
    comments: z
      .array(CommentSchema)
      .meta({ description: 'The list of comments.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.', readOnly: true })
      .exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of comments.' })
  .meta({ ref: 'PageOfComments' })

export type PageOfComments = z.infer<typeof PageOfCommentsSchema>

export const PageOfCreateMetaIssueTypeWithFieldSchema = z
  .looseObject({
    fields: z
      .array(FieldCreateMetadataSchema)
      .meta({ description: 'The collection of FieldCreateMetaBeans.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items to return per page.', readOnly: true })
      .exactOptional(),
    results: z.array(FieldCreateMetadataSchema).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of items in all pages.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of CreateMetaIssueType with Field.' })
  .meta({ ref: 'PageOfCreateMetaIssueTypeWithField' })

export type PageOfCreateMetaIssueTypeWithField = z.infer<
  typeof PageOfCreateMetaIssueTypeWithFieldSchema
>

export const PageOfCreateMetaIssueTypesSchema = z
  .looseObject({
    createMetaIssueType: z
      .array(IssueTypeIssueCreateMetadataSchema)
      .meta({ writeOnly: true })
      .exactOptional(),
    issueTypes: z
      .array(IssueTypeIssueCreateMetadataSchema)
      .meta({ description: 'The list of CreateMetaIssueType.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items to return per page.', readOnly: true })
      .exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.', readOnly: true })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of items in all pages.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of CreateMetaIssueTypes.' })
  .meta({ ref: 'PageOfCreateMetaIssueTypes' })

export type PageOfCreateMetaIssueTypes = z.infer<typeof PageOfCreateMetaIssueTypesSchema>

export const PageOfDashboardsSchema = z
  .strictObject({
    dashboards: z
      .array(DashboardSchema)
      .meta({ description: 'List of dashboards.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'The URL of the next page of results, if any.', readOnly: true })
      .exactOptional(),
    prev: z
      .string()
      .meta({ description: 'The URL of the previous page of results, if any.', readOnly: true })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The number of results on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page containing dashboard details.' })
  .meta({ ref: 'PageOfDashboards' })

export type PageOfDashboards = z.infer<typeof PageOfDashboardsSchema>

export const PageOfStatusesSchema = z
  .strictObject({
    isLast: z.boolean().meta({ description: 'Whether this is the last page.' }).exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.' })
      .exactOptional(),
    nextPage: z
      .string()
      .meta({ description: 'The URL of the next page of results, if any.' })
      .exactOptional(),
    self: z.string().meta({ description: 'The URL of this page.' }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned on the page.' })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of items that satisfy the search.' })
      .exactOptional(),
    values: z.array(JiraStatusSchema).meta({ description: 'The list of items.' }).exactOptional(),
  })
  .meta({ ref: 'PageOfStatuses' })

export type PageOfStatuses = z.infer<typeof PageOfStatusesSchema>

export const PageOfWorklogsSchema = z
  .looseObject({
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The number of results on the page.', readOnly: true })
      .exactOptional(),
    worklogs: z
      .array(WorklogSchema)
      .meta({ description: 'List of worklogs.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Paginated list of worklog details' })
  .meta({ ref: 'PageOfWorklogs' })

export type PageOfWorklogs = z.infer<typeof PageOfWorklogsSchema>

export const PageWithCursorGetPlanResponseForPageSchema = z
  .strictObject({
    cursor: z.string().exactOptional(),
    last: z.boolean().exactOptional(),
    nextPageCursor: z.string().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    values: z.array(GetPlanResponseForPageSchema).exactOptional(),
  })
  .meta({ ref: 'PageWithCursorGetPlanResponseForPage' })

export type PageWithCursorGetPlanResponseForPage = z.infer<
  typeof PageWithCursorGetPlanResponseForPageSchema
>

export const PageWithCursorGetTeamResponseForPageSchema = z
  .strictObject({
    cursor: z.string().exactOptional(),
    last: z.boolean().exactOptional(),
    nextPageCursor: z.string().exactOptional(),
    size: z.int32().exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    values: z.array(GetTeamResponseForPageSchema).exactOptional(),
  })
  .meta({ ref: 'PageWithCursorGetTeamResponseForPage' })

export type PageWithCursorGetTeamResponseForPage = z.infer<
  typeof PageWithCursorGetTeamResponseForPageSchema
>

export const PaginatedResponseCommentSchema = z
  .strictObject({
    maxResults: z.int32().exactOptional(),
    results: z.array(CommentSchema).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PaginatedResponseComment' })

export type PaginatedResponseComment = z.infer<typeof PaginatedResponseCommentSchema>

export const PaginatedResponseFieldCreateMetadataSchema = z
  .strictObject({
    maxResults: z.int32().exactOptional(),
    results: z.array(FieldCreateMetadataSchema).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PaginatedResponseFieldCreateMetadata' })

export type PaginatedResponseFieldCreateMetadata = z.infer<
  typeof PaginatedResponseFieldCreateMetadataSchema
>

export const PaginatedResponseIssueTypeIssueCreateMetadataSchema = z
  .strictObject({
    maxResults: z.int32().exactOptional(),
    results: z.array(IssueTypeIssueCreateMetadataSchema).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PaginatedResponseIssueTypeIssueCreateMetadata' })

export type PaginatedResponseIssueTypeIssueCreateMetadata = z.infer<
  typeof PaginatedResponseIssueTypeIssueCreateMetadataSchema
>

export const ParameterRemovalDetailsSchema = z
  .strictObject({
    parameters: z
      .array(z.string().meta({ description: 'Set of parameter names to remove' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Set of parameter names to remove' })
      .exactOptional(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the field scheme' })
      .exactOptional(),
    workTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Set of work type (issue type) IDs' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Set of work type (issue type) IDs' })
      .exactOptional(),
  })
  .meta({ ref: 'ParameterRemovalDetails' })

export type ParameterRemovalDetails = z.infer<typeof ParameterRemovalDetailsSchema>

export const ParsedJqlQuerySchema = z
  .strictObject({
    errors: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of syntax or validation errors.' })
      .exactOptional(),
    query: z.string().meta({ description: 'The JQL query that was parsed and validated.' }),
    structure: JqlQuerySchema.meta({
      description: 'The syntax tree of the query. Empty if the query was invalid.',
    }).exactOptional(),
    warnings: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of warning messages' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a parsed JQL query.' })
  .meta({ ref: 'ParsedJqlQuery' })

export type ParsedJqlQuery = z.infer<typeof ParsedJqlQuerySchema>

export const ParsedJqlQueriesSchema = z
  .strictObject({
    queries: z.array(ParsedJqlQuerySchema).meta({ description: 'A list of parsed JQL queries.' }),
  })
  .meta({ description: 'A list of parsed JQL queries.' })
  .meta({ ref: 'ParsedJqlQueries' })

export type ParsedJqlQueries = z.infer<typeof ParsedJqlQueriesSchema>

export const PermissionGrantSchema = z
  .looseObject({
    holder: PermissionHolderSchema.meta({
      description:
        'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
    }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the permission granted details.', readOnly: true })
      .exactOptional(),
    permission: z
      .string()
      .meta({
        description:
          'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the permission granted details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a permission granted to a user or group.' })
  .meta({ ref: 'PermissionGrant' })

export type PermissionGrant = z.infer<typeof PermissionGrantSchema>

export const PermissionGrantsSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional permission grant details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    permissions: z
      .array(PermissionGrantSchema)
      .meta({ description: 'Permission grants list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of permission grants.' })
  .meta({ ref: 'PermissionGrants' })

export type PermissionGrants = z.infer<typeof PermissionGrantsSchema>

export const PermissionSchemeSchema = z
  .looseObject({
    description: z
      .string()
      .meta({ description: 'A description for the permission scheme.' })
      .exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'The expand options available for the permission scheme.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the permission scheme.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the permission scheme. Must be unique.' }),
    permissions: z
      .array(PermissionGrantSchema)
      .meta({
        description:
          'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
      })
      .exactOptional(),
    scope: ScopeSchema.meta({ description: 'The scope of the permission scheme.' }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the permission scheme.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of a permission scheme.' })
  .meta({ ref: 'PermissionScheme' })

export type PermissionScheme = z.infer<typeof PermissionSchemeSchema>

export const PermissionSchemesSchema = z
  .strictObject({
    permissionSchemes: z
      .array(PermissionSchemeSchema)
      .meta({ description: 'Permission schemes list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of all permission schemes.' })
  .meta({ ref: 'PermissionSchemes' })

export type PermissionSchemes = z.infer<typeof PermissionSchemesSchema>

export const UserPermissionSchema = z
  .looseObject({
    deprecatedKey: z
      .boolean()
      .meta({
        description:
          'Indicate whether the permission key is deprecated. Note that deprecated keys cannot be used in the `permissions parameter of Get my permissions. Deprecated keys are not returned by Get all permissions.`',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the permission.' })
      .exactOptional(),
    havePermission: z
      .boolean()
      .meta({
        description: 'Whether the permission is available to the user in the queried context.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key of the permission. Either `id` or `key` must be specified. Use [Get all permissions](#api-rest-api-3-permissions-get) to get the list of permissions.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
    type: z
      .enum(['GLOBAL', 'PROJECT'])
      .meta({ description: 'The type of the permission.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a permission and its availability to a user.' })
  .meta({ ref: 'UserPermission' })

export type UserPermission = z.infer<typeof UserPermissionSchema>

export const PermissionsSchema = z
  .strictObject({
    permissions: z
      .record(z.string(), UserPermissionSchema)
      .meta({ description: 'List of permissions.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about permissions.' })
  .meta({ ref: 'Permissions' })

export type Permissions = z.infer<typeof PermissionsSchema>

export const PermissionsKeysBeanSchema = z
  .strictObject({
    permissions: z.array(z.string()).meta({ description: 'A list of permission keys.' }),
  })
  .meta({ ref: 'PermissionsKeysBean' })

export type PermissionsKeysBean = z.infer<typeof PermissionsKeysBeanSchema>

export const ProjectIdentifierBeanSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The identifiers for a project.' })
  .meta({ ref: 'ProjectIdentifierBean' })

export type ProjectIdentifierBean = z.infer<typeof ProjectIdentifierBeanSchema>

export const PermittedProjectsSchema = z
  .strictObject({
    projects: z
      .array(ProjectIdentifierBeanSchema)
      .meta({ description: 'A list of projects.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A list of projects in which a user is granted permissions.' })
  .meta({ ref: 'PermittedProjects' })

export type PermittedProjects = z.infer<typeof PermittedProjectsSchema>

export const PolicySummarySchema = z
  .strictObject({
    appliedProjectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    isDefault: z.boolean().exactOptional(),
    policyDescription: z.string().exactOptional(),
    policyName: z.string().exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PolicySummary' })

export type PolicySummary = z.infer<typeof PolicySummarySchema>

export const PolicySummaryResponseSchema = z
  .strictObject({
    isLast: z.boolean().exactOptional(),
    maxResults: z.int32().exactOptional(),
    nextPageCursor: z.string().exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    values: z.array(PolicySummarySchema).exactOptional(),
  })
  .meta({ ref: 'PolicySummaryResponse' })

export type PolicySummaryResponse = z.infer<typeof PolicySummaryResponseSchema>

export const PreviewRuleConfigurationSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'A transient identifier for this element, unique within this response but not guaranteed to stable across requests.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string().meta({ description: 'The parameters of the rule.' }))
      .meta({ description: 'The parameters of the rule.' })
      .exactOptional(),
    ruleKey: z.string().meta({ description: 'The rule key of the rule.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Rule configuration for workflow transitions.' })
  .meta({ ref: 'PreviewRuleConfiguration' })

export type PreviewRuleConfiguration = z.infer<typeof PreviewRuleConfigurationSchema>

type PreviewConditionGroupConfigurationType = {
  conditionGroups?: PreviewConditionGroupConfigurationType[]
  conditions?: z.infer<typeof PreviewRuleConfigurationSchema>[]
  operation?: 'ANY' | 'ALL'
} | null

export const PreviewConditionGroupConfigurationSchema: z.ZodType<PreviewConditionGroupConfigurationType> =
  z
    .strictObject({
      conditionGroups: z
        .array(z.lazy(() => PreviewConditionGroupConfigurationSchema))
        .meta({ description: 'The nested conditions of the condition group.' })
        .exactOptional(),
      conditions: z
        .array(PreviewRuleConfigurationSchema)
        .meta({ description: 'The rules for this condition.' })
        .exactOptional(),
      operation: z
        .enum(['ANY', 'ALL'])
        .meta({
          description:
            'Determines how the conditions in the group are evaluated. Accepts either `ANY` or `ALL`. If `ANY` is used, at least one condition in the group must be true for the group to evaluate to true. If `ALL` is used, all conditions in the group must be true for the group to evaluate to true.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Condition group configuration for workflow transitions.' })
    .meta({ ref: 'PreviewConditionGroupConfiguration' })

export type PreviewConditionGroupConfiguration = z.infer<
  typeof PreviewConditionGroupConfigurationSchema
>

export const PreviewTriggerSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the trigger.' }).exactOptional(),
    ruleKey: z.string().meta({ description: 'The key of the trigger rule.' }).exactOptional(),
  })
  .meta({ description: 'Trigger configuration for workflow transitions.' })
  .meta({ ref: 'PreviewTrigger' })

export type PreviewTrigger = z.infer<typeof PreviewTriggerSchema>

export const PriorityIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of the issue priority.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue priority.' })
  .meta({ ref: 'PriorityId' })

export type PriorityId = z.infer<typeof PriorityIdSchema>

export const PrioritySchemeChangesWithoutMappingsSchema = z
  .strictObject({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({ description: 'Affected entity ids.', writeOnly: true }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'PrioritySchemeChangesWithoutMappings' })

export type PrioritySchemeChangesWithoutMappings = z.infer<
  typeof PrioritySchemeChangesWithoutMappingsSchema
>

export const TaskProgressBeanJsonNodeSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the task.' }).exactOptional(),
    elapsedRuntime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The execution time of the task, in milliseconds.' }),
    finished: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was finished.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the task.' }),
    lastUpdate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: z
      .string()
      .meta({ description: 'Information about the progress of the task.' })
      .exactOptional(),
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The progress of the task, as a percentage complete.' }),
    result: JsonNodeSchema.meta({
      description: 'The result of the task execution.',
    }).exactOptional(),
    self: z.url().meta({ description: 'The URL of the task.' }),
    started: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was started.' })
      .exactOptional(),
    status: z
      .enum(['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'])
      .meta({ description: 'The status of the task.' }),
    submitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the user who submitted the task.' }),
  })
  .meta({ description: 'Details about a task.' })
  .meta({ ref: 'TaskProgressBeanJsonNode' })

export type TaskProgressBeanJsonNode = z.infer<typeof TaskProgressBeanJsonNodeSchema>

export const PrioritySchemeIdSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the priority scheme.', readOnly: true })
      .exactOptional(),
    task: TaskProgressBeanJsonNodeSchema.meta({
      description: 'The in-progress issue migration task.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The ID of a priority scheme.' })
  .meta({ ref: 'PrioritySchemeId' })

export type PrioritySchemeId = z.infer<typeof PrioritySchemeIdSchema>

export const ProjectAndIssueTypePairSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    projectId: z.string().meta({ description: 'The ID of the project.' }),
  })
  .meta({ description: 'A project and issueType ID pair that identifies a status mapping.' })
  .meta({ ref: 'ProjectAndIssueTypePair' })

export type ProjectAndIssueTypePair = z.infer<typeof ProjectAndIssueTypePairSchema>

export const ProjectArchetypeSchema = z
  .strictObject({
    realType: z
      .enum([
        'BUSINESS',
        'SOFTWARE',
        'PRODUCT_DISCOVERY',
        'SERVICE_DESK',
        'CUSTOMER_SERVICE',
        'OPS',
      ])
      .exactOptional(),
    style: z.enum(['classic', 'next-gen']).exactOptional(),
    type: z
      .enum([
        'BUSINESS',
        'SOFTWARE',
        'PRODUCT_DISCOVERY',
        'SERVICE_DESK',
        'CUSTOMER_SERVICE',
        'OPS',
      ])
      .exactOptional(),
  })
  .meta({ ref: 'ProjectArchetype' })

export type ProjectArchetype = z.infer<typeof ProjectArchetypeSchema>

export const ProjectAvatarsSchema = z
  .strictObject({
    custom: z
      .array(AvatarSchema)
      .meta({
        description: 'List of avatars added to Jira. These avatars may be deleted.',
        readOnly: true,
      })
      .exactOptional(),
    system: z
      .array(AvatarSchema)
      .meta({
        description: 'List of avatars included with Jira. These avatars cannot be deleted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'List of project avatars.' })
  .meta({ ref: 'ProjectAvatars' })

export type ProjectAvatars = z.infer<typeof ProjectAvatarsSchema>

export const ProjectCustomTemplateCreateRequestDTOSchema = z
  .strictObject({
    details: CustomTemplatesProjectDetailsSchema.exactOptional(),
    template: CustomTemplateRequestDTOSchema.exactOptional(),
  })
  .meta({ description: 'Request to create a project using a custom template' })
  .meta({ ref: 'ProjectCustomTemplateCreateRequestDTO' })

export type ProjectCustomTemplateCreateRequestDTO = z.infer<
  typeof ProjectCustomTemplateCreateRequestDTOSchema
>

export const ProjectDataPolicySchema = z
  .strictObject({
    anyContentBlocked: z
      .boolean()
      .meta({
        description:
          'Whether the project contains any content inaccessible to the requesting application.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about data policy.' })
  .meta({ ref: 'ProjectDataPolicy' })

export type ProjectDataPolicy = z.infer<typeof ProjectDataPolicySchema>

export const ProjectWithDataPolicySchema = z
  .strictObject({
    dataPolicy: ProjectDataPolicySchema.meta({
      description: 'Data policy.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The project ID.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about data policies for a project.' })
  .meta({ ref: 'ProjectWithDataPolicy' })

export type ProjectWithDataPolicy = z.infer<typeof ProjectWithDataPolicySchema>

export const ProjectDataPoliciesSchema = z
  .strictObject({
    projectDataPolicies: z
      .array(ProjectWithDataPolicySchema)
      .meta({ description: 'List of projects with data policies.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about data policies for a list of projects.' })
  .meta({ ref: 'ProjectDataPolicies' })

export type ProjectDataPolicies = z.infer<typeof ProjectDataPoliciesSchema>

export const ProjectEmailAddressSchema = z
  .strictObject({
    emailAddress: z.string().meta({ description: 'The email address.' }).exactOptional(),
    emailAddressStatus: z
      .array(z.string())
      .meta({ description: 'When using a custom domain, the status of the email address.' })
      .exactOptional(),
  })
  .meta({ description: "A project's sender email address." })
  .meta({ ref: 'ProjectEmailAddress' })

export type ProjectEmailAddress = z.infer<typeof ProjectEmailAddressSchema>

export const ProjectFeatureStateSchema = z
  .strictObject({
    state: z
      .enum(['ENABLED', 'DISABLED', 'COMING_SOON'])
      .meta({ description: 'The feature state.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the feature state.' })
  .meta({ ref: 'ProjectFeatureState' })

export type ProjectFeatureState = z.infer<typeof ProjectFeatureStateSchema>

export const ProjectIdAssociationContextSchema = z
  .intersection(
    AssociationContextObjectSchema,
    z.object({
      identifier: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProjectIdAssociationContext' })

export type ProjectIdAssociationContext = z.infer<typeof ProjectIdAssociationContextSchema>

export const ProjectIdentifiersSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the created project.', readOnly: true }),
    key: z.string().meta({ description: 'The key of the created project.', readOnly: true }),
    self: z.url().meta({ description: 'The URL of the created project.', readOnly: true }),
  })
  .meta({ description: 'Identifiers for a project.' })
  .meta({ ref: 'ProjectIdentifiers' })

export type ProjectIdentifiers = z.infer<typeof ProjectIdentifiersSchema>

export const ProjectIdsSchema = z
  .strictObject({
    projectIds: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({ description: 'The IDs of projects.', writeOnly: true }),
  })
  .meta({ description: 'A list of project IDs.' })
  .meta({ ref: 'ProjectIds' })

export type ProjectIds = z.infer<typeof ProjectIdsSchema>

export const ProjectIssueSecurityLevelsSchema = z
  .strictObject({
    levels: z
      .array(SecurityLevelSchema)
      .meta({ description: 'Issue level security items list.', readOnly: true }),
  })
  .meta({ description: 'List of issue level security items in a project.' })
  .meta({ ref: 'ProjectIssueSecurityLevels' })

export type ProjectIssueSecurityLevels = z.infer<typeof ProjectIssueSecurityLevelsSchema>

export const ProjectIssueTypesHierarchyLevelSchema = z
  .strictObject({
    entityId: z
      .uuid()
      .meta({
        description:
          'The ID of the issue type hierarchy level. This property is deprecated, see [Change notice: Removing hierarchy level IDs from next-gen APIs](https://developer.atlassian.com/cloud/jira/platform/change-notice-removing-hierarchy-level-ids-from-next-gen-apis/).',
        readOnly: true,
      })
      .exactOptional(),
    issueTypes: z
      .array(IssueTypeInfoSchema)
      .meta({ description: 'The list of issue types in the hierarchy level.', readOnly: true })
      .exactOptional(),
    level: z
      .int32()
      .meta({ description: 'The level of the issue type hierarchy level.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue type hierarchy level.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue type hierarchy level.' })
  .meta({ ref: 'ProjectIssueTypesHierarchyLevel' })

export type ProjectIssueTypesHierarchyLevel = z.infer<typeof ProjectIssueTypesHierarchyLevelSchema>

export const ProjectIssueTypeHierarchySchema = z
  .strictObject({
    hierarchy: z
      .array(ProjectIssueTypesHierarchyLevelSchema)
      .meta({ description: 'Details of an issue type hierarchy level.', readOnly: true })
      .exactOptional(),
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the project.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The hierarchy of issue types within a project.' })
  .meta({ ref: 'ProjectIssueTypeHierarchy' })

export type ProjectIssueTypeHierarchy = z.infer<typeof ProjectIssueTypeHierarchySchema>

export const ProjectIssueTypeMappingSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.', writeOnly: true }),
    projectId: z.string().meta({ description: 'The ID of the project.', writeOnly: true }),
  })
  .meta({ description: 'The project and issue type mapping.', writeOnly: true })
  .meta({ ref: 'ProjectIssueTypeMapping' })

export type ProjectIssueTypeMapping = z.infer<typeof ProjectIssueTypeMappingSchema>

export const ProjectIssueTypeMappingsSchema = z
  .strictObject({
    mappings: z
      .array(ProjectIssueTypeMappingSchema)
      .meta({ description: 'The project and issue type mappings.', writeOnly: true }),
  })
  .meta({ description: 'The project and issue type mappings.' })
  .meta({ ref: 'ProjectIssueTypeMappings' })

export type ProjectIssueTypeMappings = z.infer<typeof ProjectIssueTypeMappingsSchema>

export const ProjectIssueTypeQueryContextSchema = z
  .strictObject({
    issueTypes: z
      .array(z.string().meta({ description: 'The set of issue type IDs.' }))
      .meta({ description: 'The set of issue type IDs.' })
      .exactOptional(),
    project: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
  })
  .meta({
    description: 'Project and issue type context for workflow queries made using issue types.',
  })
  .meta({ ref: 'ProjectIssueTypeQueryContext' })

export type ProjectIssueTypeQueryContext = z.infer<typeof ProjectIssueTypeQueryContextSchema>

export const ProjectRoleActorsUpdateBeanSchema = z
  .strictObject({
    categorisedActors: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProjectRoleActorsUpdateBean' })

export type ProjectRoleActorsUpdateBean = z.infer<typeof ProjectRoleActorsUpdateBeanSchema>

export const ProjectTemplateKeySchema = z
  .strictObject({ key: z.string().exactOptional(), uuid: z.uuid().exactOptional() })
  .meta({ ref: 'ProjectTemplateKey' })

export type ProjectTemplateKey = z.infer<typeof ProjectTemplateKeySchema>

export const ProjectTemplateModelSchema = z
  .strictObject({
    archetype: ProjectArchetypeSchema.exactOptional(),
    defaultBoardView: z.string().exactOptional(),
    description: z.string().exactOptional(),
    liveTemplateProjectIdReference: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    projectTemplateKey: ProjectTemplateKeySchema.exactOptional(),
    snapshotTemplate: z.record(z.string(), z.any()).exactOptional(),
    templateGenerationOptions: CustomTemplateOptionsSchema.exactOptional(),
    type: z.enum(['LIVE', 'SNAPSHOT']).exactOptional(),
  })
  .meta({ ref: 'ProjectTemplateModel' })

export type ProjectTemplateModel = z.infer<typeof ProjectTemplateModelSchema>

export const ProjectUsageSchema = z
  .strictObject({ id: z.string().meta({ description: 'The project ID.' }).exactOptional() })
  .meta({ description: 'The project.' })
  .meta({ ref: 'ProjectUsage' })

export type ProjectUsage = z.infer<typeof ProjectUsageSchema>

export const ProjectUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Page token for the next page of project usages.' })
      .exactOptional(),
    values: z
      .array(ProjectUsageSchema)
      .meta({ description: 'The list of projects.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of projects.' })
  .meta({ ref: 'ProjectUsagePage' })

export type ProjectUsagePage = z.infer<typeof ProjectUsagePageSchema>

export const PropertyKeySchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key of the property.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the property.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Property key details.' })
  .meta({ ref: 'PropertyKey' })

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const PropertyKeysSchema = z
  .strictObject({
    keys: z
      .array(PropertyKeySchema)
      .meta({ description: 'Property key details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of property keys.' })
  .meta({ ref: 'PropertyKeys' })

export type PropertyKeys = z.infer<typeof PropertyKeysSchema>

export const StatusMappingSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }),
    newStatusId: z.string().meta({ description: 'The ID of the new status.' }),
    statusId: z.string().meta({ description: 'The ID of the status.' }),
  })
  .meta({
    description: 'Details about the mapping from a status to a new status for an issue type.',
  })
  .meta({ ref: 'StatusMapping' })

export type StatusMapping = z.infer<typeof StatusMappingSchema>

export const PublishDraftWorkflowSchemeSchema = z
  .strictObject({
    statusMappings: z
      .array(StatusMappingSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Mappings of statuses to new statuses for issue types.' })
      .exactOptional(),
  })
  .meta({
    description: 'Details about the status mappings for publishing a draft workflow scheme.',
  })
  .meta({ ref: 'PublishDraftWorkflowScheme' })

export type PublishDraftWorkflowScheme = z.infer<typeof PublishDraftWorkflowSchemeSchema>

export const RedactionJobStatusResponseSchema = z
  .strictObject({
    bulkRedactionResponse: BulkRedactionResponseSchema.exactOptional(),
    jobStatus: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).exactOptional(),
  })
  .meta({ ref: 'RedactionJobStatusResponse' })

export type RedactionJobStatusResponse = z.infer<typeof RedactionJobStatusResponseSchema>

export const StatusSchema = z
  .looseObject({
    icon: IconSchema.meta({
      description:
        'Details of the icon representing the status. If not provided, no status icon displays in Jira.',
    }).exactOptional(),
    resolved: z
      .boolean()
      .meta({
        description:
          'Whether the item is resolved. If set to "true", the link to the issue is displayed in a strikethrough font, otherwise the link displays in normal font.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The status of the item.' })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const RemoteObjectSchema = z
  .looseObject({
    icon: IconSchema.meta({
      description:
        'Details of the icon for the item. If no icon is defined, the default link icon is used in Jira.',
    }).exactOptional(),
    status: StatusSchema.meta({ description: 'The status of the item.' }).exactOptional(),
    summary: z.string().meta({ description: 'The summary details of the item.' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the item.' }),
    url: z.string().meta({ description: 'The URL of the item.' }),
  })
  .meta({ description: 'The linked item.' })
  .meta({ ref: 'RemoteObject' })

export type RemoteObject = z.infer<typeof RemoteObjectSchema>

export const RemoteIssueLinkSchema = z
  .strictObject({
    application: ApplicationSchema.meta({
      description: 'Details of the remote application the linked item is in.',
    }).exactOptional(),
    globalId: z
      .string()
      .meta({
        description: 'The global ID of the link, such as the ID of the item on the remote system.',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the link.' })
      .exactOptional(),
    object: RemoteObjectSchema.meta({
      description: 'Details of the item linked to.',
    }).exactOptional(),
    relationship: z
      .string()
      .meta({
        description: 'Description of the relationship between the issue and the linked item.',
      })
      .exactOptional(),
    self: z.url().meta({ description: 'The URL of the link.' }).exactOptional(),
  })
  .meta({ description: 'Details of an issue remote link.' })
  .meta({ ref: 'RemoteIssueLink' })

export type RemoteIssueLink = z.infer<typeof RemoteIssueLinkSchema>

export const RemoteIssueLinkIdentifiesSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the remote issue link, such as the ID of the item on the remote system.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the remote issue link.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of the identifiers for a created or updated remote issue link.' })
  .meta({ ref: 'RemoteIssueLinkIdentifies' })

export type RemoteIssueLinkIdentifies = z.infer<typeof RemoteIssueLinkIdentifiesSchema>

export const RemoteIssueLinkRequestSchema = z
  .looseObject({
    application: ApplicationSchema.meta({
      description: 'Details of the remote application the linked item is in. For example, trello.',
    }).exactOptional(),
    globalId: z
      .string()
      .meta({
        description:
          "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
      })
      .exactOptional(),
    object: RemoteObjectSchema.meta({ description: 'Details of the item linked to.' }),
    relationship: z
      .string()
      .meta({
        description:
          'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a remote issue link.' })
  .meta({ ref: 'RemoteIssueLinkRequest' })

export type RemoteIssueLinkRequest = z.infer<typeof RemoteIssueLinkRequestSchema>

export const RemoveFieldAssociationsRequestItemSchema = z
  .strictObject({
    schemeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Set of scheme IDs from which to remove field associations' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Set of scheme IDs from which to remove field associations' }),
  })
  .meta({ description: 'Request item for removing field associations.', writeOnly: true })
  .meta({ ref: 'RemoveFieldAssociationsRequestItem' })

export type RemoveFieldAssociationsRequestItem = z.infer<
  typeof RemoveFieldAssociationsRequestItemSchema
>

export const RemoveFieldParametersResultErrorSchema = z
  .strictObject({ code: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ description: 'Error during remove field parameters operation.' })
  .meta({ ref: 'RemoveFieldParametersResultError' })

export type RemoveFieldParametersResultError = z.infer<
  typeof RemoveFieldParametersResultErrorSchema
>

export const SuccessOrErrorResultsSchema = z
  .strictObject({
    error: RemoveFieldParametersResultErrorSchema.exactOptional(),
    fieldId: z.string().exactOptional(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    success: z.boolean().exactOptional(),
    workTypeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ ref: 'SuccessOrErrorResults' })

export type SuccessOrErrorResults = z.infer<typeof SuccessOrErrorResultsSchema>

export const RemoveFieldParametersResultSchema = z
  .strictObject({ results: z.array(SuccessOrErrorResultsSchema).exactOptional() })
  .meta({ description: 'Result of remove field parameters operation.' })
  .meta({ ref: 'RemoveFieldParametersResult' })

export type RemoveFieldParametersResult = z.infer<typeof RemoveFieldParametersResultSchema>

export const SimpleErrorCollectionSchema = z
  .strictObject({
    errorMessages: z
      .array(z.string())
      .meta({
        description:
          'The list of error messages produced by this operation. For example, "input parameter \'key\' must be provided"',
      })
      .exactOptional(),
    errors: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The list of errors by parameter returned by the operation. For example,"projectKey": "Project keys must start with an uppercase letter, followed by one or more uppercase alphanumeric characters."',
      })
      .exactOptional(),
    httpStatusCode: z.int32().exactOptional(),
  })
  .meta({ ref: 'SimpleErrorCollection' })

export type SimpleErrorCollection = z.infer<typeof SimpleErrorCollectionSchema>

export const RemoveOptionFromIssuesResultSchema = z
  .strictObject({
    errors: SimpleErrorCollectionSchema.meta({
      description:
        'A collection of errors related to unchanged issues. The collection size is limited, which means not all errors may be returned.',
    }).exactOptional(),
    modifiedIssues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The IDs of the modified issues.' })
      .exactOptional(),
    unmodifiedIssues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The IDs of the unchanged issues, those issues where errors prevent modification.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RemoveOptionFromIssuesResult' })

export type RemoveOptionFromIssuesResult = z.infer<typeof RemoveOptionFromIssuesResultSchema>

export const ReorderIssuePrioritiesSchema = z
  .strictObject({
    after: z
      .string()
      .meta({
        description: "The ID of the priority. Required if `position` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
    ids: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.',
        writeOnly: true,
      }),
    position: z
      .string()
      .meta({
        description:
          "The position for issue priorities to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Change the order of issue priorities.' })
  .meta({ ref: 'ReorderIssuePriorities' })

export type ReorderIssuePriorities = z.infer<typeof ReorderIssuePrioritiesSchema>

export const ReorderIssueResolutionsRequestSchema = z
  .strictObject({
    after: z
      .string()
      .meta({
        description: "The ID of the resolution. Required if `position` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
    ids: z
      .array(z.string().meta({ writeOnly: true }))
      .meta({
        description:
          'The list of resolution IDs to be reordered. Cannot contain duplicates nor after ID.',
        writeOnly: true,
      }),
    position: z
      .string()
      .meta({
        description:
          "The position for issue resolutions to be moved to. Required if `after` isn't provided.",
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Change the order of issue resolutions.' })
  .meta({ ref: 'ReorderIssueResolutionsRequest' })

export type ReorderIssueResolutionsRequest = z.infer<typeof ReorderIssueResolutionsRequestSchema>

export const RequiredMappingByIssueTypeSchema = z
  .strictObject({
    issueTypeId: z.string().meta({ description: 'The ID of the issue type.' }).exactOptional(),
    statusIds: z
      .array(z.string().meta({ description: 'The status IDs requiring mapping.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The status IDs requiring mapping.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of required status mappings by issue type.' })
  .meta({ ref: 'RequiredMappingByIssueType' })

export type RequiredMappingByIssueType = z.infer<typeof RequiredMappingByIssueTypeSchema>

export const RequiredMappingByWorkflowsSchema = z
  .strictObject({
    sourceWorkflowId: z
      .string()
      .meta({ description: 'The ID of the source workflow.' })
      .exactOptional(),
    statusIds: z
      .array(z.string().meta({ description: 'The status IDs requiring mapping.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The status IDs requiring mapping.' })
      .exactOptional(),
    targetWorkflowId: z
      .string()
      .meta({ description: 'The ID of the target workflow.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of required status mappings by workflow.' })
  .meta({ ref: 'RequiredMappingByWorkflows' })

export type RequiredMappingByWorkflows = z.infer<typeof RequiredMappingByWorkflowsSchema>

export const ResolutionSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the issue resolution.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue resolution.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the issue resolution.' }).exactOptional(),
    self: z.url().meta({ description: 'The URL of the issue resolution.' }).exactOptional(),
  })
  .meta({ description: 'Details of an issue resolution.' })
  .meta({ ref: 'Resolution' })

export type Resolution = z.infer<typeof ResolutionSchema>

export const ResolutionIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of the issue resolution.', readOnly: true }),
  })
  .meta({ description: 'The ID of an issue resolution.' })
  .meta({ ref: 'ResolutionId' })

export type ResolutionId = z.infer<typeof ResolutionIdSchema>

export const RichTextSchema = z
  .object({
    empty: z.boolean().exactOptional(),
    emptyAdf: z.boolean().exactOptional(),
    finalised: z.boolean().exactOptional(),
    valueSet: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RichText' })

export type RichText = z.infer<typeof RichTextSchema>

export const SanitizedJqlQuerySchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .nullable()
      .meta({ description: 'The account ID of the user for whom sanitization was performed.' })
      .exactOptional(),
    errors: ErrorCollectionSchema.meta({ description: 'The list of errors.' }).exactOptional(),
    initialQuery: z.string().meta({ description: 'The initial query.' }).exactOptional(),
    sanitizedQuery: z
      .string()
      .nullable()
      .meta({ description: 'The sanitized query, if there were no errors.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the sanitized JQL query.' })
  .meta({ ref: 'SanitizedJqlQuery' })

export type SanitizedJqlQuery = z.infer<typeof SanitizedJqlQuerySchema>

export const SanitizedJqlQueriesSchema = z
  .strictObject({
    queries: z
      .array(SanitizedJqlQuerySchema)
      .meta({ description: 'The list of sanitized JQL queries.' })
      .exactOptional(),
  })
  .meta({ description: 'The sanitized JQL queries for the given account IDs.' })
  .meta({ ref: 'SanitizedJqlQueries' })

export type SanitizedJqlQueries = z.infer<typeof SanitizedJqlQueriesSchema>

export const SaveProjectTemplateRequestSchema = z
  .strictObject({
    projectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the target project' })
      .exactOptional(),
    templateGenerationOptions: CustomTemplateOptionsSchema.exactOptional(),
    templateType: z
      .enum(['LIVE', 'SNAPSHOT'])
      .meta({ description: 'The type of the template: LIVE | SNAPSHOT' })
      .exactOptional(),
  })
  .meta({ description: 'The request details to generate template from a project' })
  .meta({ ref: 'SaveProjectTemplateRequest' })

export type SaveProjectTemplateRequest = z.infer<typeof SaveProjectTemplateRequestSchema>

export const SaveTemplateRequestSchema = z
  .strictObject({
    templateDescription: z
      .string()
      .max(150)
      .meta({ description: 'The description of the template' })
      .exactOptional(),
    templateFromProjectRequest: SaveProjectTemplateRequestSchema.exactOptional(),
    templateName: z
      .string()
      .max(50)
      .meta({ description: 'The name of the template' })
      .exactOptional(),
  })
  .meta({ description: 'Request to save a custom template' })
  .meta({ ref: 'SaveTemplateRequest' })

export type SaveTemplateRequest = z.infer<typeof SaveTemplateRequestSchema>

export const SaveTemplateResponseSchema = z
  .strictObject({ projectTemplateKey: ProjectTemplateKeySchema.exactOptional() })
  .meta({ ref: 'SaveTemplateResponse' })

export type SaveTemplateResponse = z.infer<typeof SaveTemplateResponseSchema>

export const ScreenDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of a screen.' })
  .meta({ ref: 'ScreenDetails' })

export type ScreenDetails = z.infer<typeof ScreenDetailsSchema>

export const ScreenSchemeDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      }),
    screens: ScreenTypesSchema.meta({
      description:
        'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
    }),
  })
  .meta({ description: 'Details of a screen scheme.' })
  .meta({ ref: 'ScreenSchemeDetails' })

export type ScreenSchemeDetails = z.infer<typeof ScreenSchemeDetailsSchema>

export const ScreenSchemeIdSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the screen scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of a screen scheme.' })
  .meta({ ref: 'ScreenSchemeId' })

export type ScreenSchemeId = z.infer<typeof ScreenSchemeIdSchema>

export const ScreenableFieldSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The ID of the screen tab field.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the screen tab field. Required on create and update. The maximum length is 255 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A screen tab field.' })
  .meta({ ref: 'ScreenableField' })

export type ScreenableField = z.infer<typeof ScreenableFieldSchema>

export const SearchAndReconcileRequestBeanSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description:
          'Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a comma-delimited string of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field\'s value, with the highest numbered item representing the most recent version.\n\nExamples: `"names,changelog"` Returns the display name of each field as well as a list of recent updates to an issue.',
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'A list of fields to return for each issue. Use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  `id` Returns only issue IDs.\n *  Any issue field, prefixed with a dash to exclude.\n\nThe default is `id`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: By default, this resource returns IDs only. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      })
      .exactOptional(),
    fieldsByKeys: z
      .boolean()
      .meta({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      })
      .exactOptional(),
    includeArchivedProjects: z
      .boolean()
      .meta({
        description:
          'Whether to also return issues that belong to archived projects. Archived projects are excluded by default. Requires *Browse projects* permission on the archived project. The default is `false`.',
      })
      .exactOptional(),
    jql: z
      .string()
      .meta({
        description:
          'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression. For performance reasons, this parameter requires a bounded query. A bounded query is a query with a search restriction.\n\n *  Example of an unbounded query: `order by key desc`.\n *  Example of a bounded query: `assignee = currentUser() order by key`.\n\nAdditionally, `orderBy` clause can contain a maximum of 7 fields.',
      })
      .exactOptional(),
    maxResults: z
      .int32()
      .default(50)
      .meta({
        description:
          'The maximum number of items to return per page. To manage page size, API may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only. It returns max 5000 issues.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token for a page to fetch that is not the first page. The first page has a `nextPageToken` of `null`. Use the `nextPageToken` to fetch the next page of issues.',
      })
      .exactOptional(),
    properties: z
      .array(z.string())
      .meta({
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      })
      .exactOptional(),
    reconcileIssues: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Strong consistency issue ids to be reconciled with search results. Accepts max 50 ids. This list of ids should be consistent with each paginated request across different pages.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SearchAndReconcileRequestBean' })

export type SearchAndReconcileRequestBean = z.infer<typeof SearchAndReconcileRequestBeanSchema>

export const SearchWarningLimitDetailsSchema = z
  .strictObject({
    actual: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The actual number of arguments supplied that exceeded the limit.',
        readOnly: true,
      })
      .exactOptional(),
    arguments: z
      .string()
      .meta({ description: 'The arguments passed to the JQL clause.', readOnly: true })
      .exactOptional(),
    clause: z
      .string()
      .meta({
        description: 'The JQL clause that triggered the limit, e.g. issueHistory().',
        readOnly: true,
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of arguments allowed for the clause.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Experimental. Structured details about a JQL clause exceeding its argument limit.',
  })
  .meta({ ref: 'SearchWarningLimitDetails' })

export type SearchWarningLimitDetails = z.infer<typeof SearchWarningLimitDetailsSchema>

export const SearchWarningSchema = z
  .strictObject({
    details: SearchWarningLimitDetailsSchema.meta({
      description: 'Structured details about the warning, if available.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable explanation of the warning suitable for surfacing to end users.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of warning, e.g. CLAUSE\\_LIMIT\\_EXCEEDED.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Experimental. A warning returned alongside successful search results.' })
  .meta({ ref: 'SearchWarning' })

export type SearchWarning = z.infer<typeof SearchWarningSchema>

export const SearchAndReconcileResultsSchema = z
  .strictObject({
    isLast: z
      .boolean()
      .meta({
        description: 'Indicates whether this is the last page of the paginated response.',
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(IssueBeanSchema)
      .meta({
        description: 'The list of issues found by the search or reconsiliation.',
        readOnly: true,
      })
      .exactOptional(),
    names: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ description: 'The ID and name of each field in the search results.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token to fetch the next page. If this result represents the last or the only page this token will be null. This token will expire in 7 days.',
        readOnly: true,
      })
      .exactOptional(),
    schema: z
      .record(z.string(), JsonTypeBeanSchema)
      .meta({
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      })
      .exactOptional(),
    warnings: z
      .array(SearchWarningSchema)
      .meta({
        description:
          'Experimental. Warnings generated during the search, e.g. when a JQL clause exceeded its argument limit or when the result set was truncated due to an ingestion limit. This field is currently rolling out behind a feature flag and may be absent, empty, or change shape without notice until generally available.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a JQL search with issues reconsilation.' })
  .meta({ ref: 'SearchAndReconcileResults' })

export type SearchAndReconcileResults = z.infer<typeof SearchAndReconcileResultsSchema>

export const SearchAutoCompleteFilterSchema = z
  .strictObject({
    includeCollapsedFields: z
      .boolean()
      .default(false)
      .meta({ description: 'Include collapsed fields for fields that have non-unique names.' })
      .exactOptional(),
    projectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description: 'List of project IDs used to filter the visible field details returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of how to filter and list search auto complete information.' })
  .meta({ ref: 'SearchAutoCompleteFilter' })

export type SearchAutoCompleteFilter = z.infer<typeof SearchAutoCompleteFilterSchema>

export const SearchRequestBeanSchema = z
  .strictObject({
    expand: z
      .array(z.string())
      .meta({
        description:
          "Use [expand](#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.',
      })
      .exactOptional(),
    fieldsByKeys: z
      .boolean()
      .meta({
        description: 'Reference fields by their key (rather than ID). The default is `false`.',
      })
      .exactOptional(),
    jql: z
      .string()
      .meta({ description: 'A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.' })
      .exactOptional(),
    maxResults: z
      .int32()
      .default(50)
      .meta({ description: 'The maximum number of items to return per page.' })
      .exactOptional(),
    properties: z
      .array(z.string())
      .meta({
        description:
          'A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.',
      })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({
        description:
          'The index of the first item to return in the page of results (page offset). The base index is `0`.',
      })
      .exactOptional(),
    validateQuery: z
      .enum(['strict', 'warn', 'none', 'true', 'false'])
      .meta({
        description:
          'Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SearchRequestBean' })

export type SearchRequestBean = z.infer<typeof SearchRequestBeanSchema>

export const SearchResultsSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description:
          'Expand options that include additional search result details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(IssueBeanSchema)
      .meta({ description: 'The list of issues found by the search.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    names: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ description: 'The ID and name of each field in the search results.', readOnly: true })
      .exactOptional(),
    schema: z
      .record(z.string(), JsonTypeBeanSchema)
      .meta({
        description: 'The schema describing the field types in the search results.',
        readOnly: true,
      })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The number of results on the page.', readOnly: true })
      .exactOptional(),
    warningMessages: z
      .array(z.string().meta({ readOnly: true }))
      .meta({ description: 'Any warnings related to the JQL query.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The result of a JQL search.' })
  .meta({ ref: 'SearchResults' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SecuritySchemeSchema = z
  .strictObject({
    defaultSecurityLevelId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the default security level.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the issue security scheme.', readOnly: true })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the issue security scheme.', readOnly: true })
      .exactOptional(),
    levels: z.array(SecurityLevelSchema).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue security scheme.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the issue security scheme.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a security scheme.' })
  .meta({ ref: 'SecurityScheme' })

export type SecurityScheme = z.infer<typeof SecuritySchemeSchema>

export const SecuritySchemeIdSchema = z
  .looseObject({
    id: z.string().meta({ description: 'The ID of the issue security scheme.', readOnly: true }),
  })
  .meta({ description: 'The ID of the issue security scheme.' })
  .meta({ ref: 'SecuritySchemeId' })

export type SecuritySchemeId = z.infer<typeof SecuritySchemeIdSchema>

export const SecuritySchemeMembersRequestSchema = z
  .strictObject({
    members: z
      .array(SecuritySchemeLevelMemberBeanSchema)
      .meta({
        description:
          'The list of level members which should be added to the issue security scheme level.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .refine((val) => ['securitySchemeLevelMembers'].every((key) => key in val))
  .meta({ description: 'Details of issue security scheme level new members.' })
  .meta({ ref: 'SecuritySchemeMembersRequest' })

export type SecuritySchemeMembersRequest = z.infer<typeof SecuritySchemeMembersRequestSchema>

export const SecuritySchemesSchema = z
  .strictObject({
    issueSecuritySchemes: z
      .array(SecuritySchemeSchema)
      .meta({ description: 'List of security schemes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of security schemes.' })
  .meta({ ref: 'SecuritySchemes' })

export type SecuritySchemes = z.infer<typeof SecuritySchemesSchema>

export const ServerInformationSchema = z
  .strictObject({
    baseUrl: z.string().meta({ description: 'The base URL of the Jira instance.' }).exactOptional(),
    buildDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the Jira version was built.' })
      .exactOptional(),
    buildNumber: z
      .int32()
      .meta({ description: 'The build number of the Jira version.' })
      .exactOptional(),
    deploymentType: z
      .string()
      .meta({ description: 'The type of server deployment. This is always returned as *Cloud*.' })
      .exactOptional(),
    displayUrl: z
      .string()
      .meta({ description: 'The display URL of the Jira instance.' })
      .exactOptional(),
    displayUrlConfluence: z
      .string()
      .meta({ description: 'The display URL of Confluence.' })
      .exactOptional(),
    displayUrlServicedeskHelpCenter: z
      .string()
      .meta({ description: 'The display URL of the Servicedesk Help Center.' })
      .exactOptional(),
    healthChecks: z
      .array(HealthCheckResultSchema)
      .meta({
        description: 'Jira instance health check results. Deprecated and no longer returned.',
      })
      .exactOptional(),
    scmInfo: z
      .string()
      .meta({ description: 'The unique identifier of the Jira version.' })
      .exactOptional(),
    serverTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time in Jira when this request was responded to.' })
      .exactOptional(),
    serverTimeZone: z
      .string()
      .meta({
        description:
          'The default timezone of the Jira server. In a format known as Olson Time Zones, IANA Time Zones or TZ Database Time Zones.',
      })
      .exactOptional(),
    serverTitle: z.string().meta({ description: 'The name of the Jira instance.' }).exactOptional(),
    version: z.string().meta({ description: 'The version of Jira.' }).exactOptional(),
    versionNumbers: z
      .array(z.int32())
      .meta({ description: 'The major, minor, and revision version numbers of the Jira version.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the Jira instance.' })
  .meta({ ref: 'ServerInformation' })

export type ServerInformation = z.infer<typeof ServerInformationSchema>

export const ServiceManagementNavigationInfoSchema = z
  .object({
    queueCategory: z.string().exactOptional(),
    queueId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    queueName: z.string().exactOptional(),
  })
  .meta({ ref: 'ServiceManagementNavigationInfo' })

export type ServiceManagementNavigationInfo = z.infer<typeof ServiceManagementNavigationInfoSchema>

export const ServiceRegistryTierSchema = z
  .object({
    description: z.string().nullable().meta({ description: 'tier description' }).exactOptional(),
    id: z.uuid().meta({ description: 'tier ID' }).exactOptional(),
    level: z.int().meta({ description: 'tier level' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'tier name' }).exactOptional(),
    nameKey: z
      .string()
      .meta({ description: 'name key of the tier', examples: ['service-registry.tier1.name'] })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceRegistryTier' })

export type ServiceRegistryTier = z.infer<typeof ServiceRegistryTierSchema>

export const ServiceRegistrySchema = z
  .object({
    description: z.string().nullable().meta({ description: 'service description' }).exactOptional(),
    id: z.uuid().meta({ description: 'service ID' }).exactOptional(),
    name: z.string().meta({ description: 'service name' }).exactOptional(),
    organizationId: z.string().meta({ description: 'organization ID' }).exactOptional(),
    revision: z.string().meta({ description: 'service revision' }).exactOptional(),
    serviceTier: ServiceRegistryTierSchema.exactOptional(),
  })
  .meta({ ref: 'ServiceRegistry' })

export type ServiceRegistry = z.infer<typeof ServiceRegistrySchema>

export const SetDefaultLevelsRequestSchema = z
  .looseObject({
    defaultValues: z
      .array(DefaultLevelValueSchema)
      .meta({
        description: 'List of objects with issue security scheme ID and new default level ID.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'Details of new default levels.' })
  .meta({ ref: 'SetDefaultLevelsRequest' })

export type SetDefaultLevelsRequest = z.infer<typeof SetDefaultLevelsRequestSchema>

export const SetDefaultPriorityRequestSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The new default issue priority.' })
  .meta({ ref: 'SetDefaultPriorityRequest' })

export type SetDefaultPriorityRequest = z.infer<typeof SetDefaultPriorityRequestSchema>

export const SetDefaultResolutionRequestSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'The ID of the new default issue resolution. Must be an existing ID or null. Setting this to null erases the default resolution setting.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The new default issue resolution.' })
  .meta({ ref: 'SetDefaultResolutionRequest' })

export type SetDefaultResolutionRequest = z.infer<typeof SetDefaultResolutionRequestSchema>

export const SetProjectPoliciesRequestSchema = z
  .strictObject({ policyIds: z.array(z.string()).exactOptional() })
  .meta({ ref: 'SetProjectPoliciesRequest' })

export type SetProjectPoliciesRequest = z.infer<typeof SetProjectPoliciesRequestSchema>

export const SharePermissionInputBeanSchema = z
  .strictObject({
    accountId: z
      .string()
      .meta({
        description:
          'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description:
          'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
      })
      .exactOptional(),
    groupname: z
      .string()
      .meta({
        description:
          'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project to share the filter with. Set `type` to `project`.',
      })
      .exactOptional(),
    projectRoleId: z
      .string()
      .meta({
        description:
          'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
      })
      .exactOptional(),
    rights: z.int32().meta({ description: 'The rights for the share permission.' }).exactOptional(),
    type: z
      .enum(['user', 'project', 'group', 'projectRole', 'global', 'authenticated'])
      .meta({
        description:
          'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
      }),
  })
  .meta({ ref: 'SharePermissionInputBean' })

export type SharePermissionInputBean = z.infer<typeof SharePermissionInputBeanSchema>

export const SimpleApplicationPropertyBeanSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the application property.' }).exactOptional(),
    value: z.string().meta({ description: 'The new value.' }).exactOptional(),
  })
  .meta({ ref: 'SimpleApplicationPropertyBean' })

export type SimpleApplicationPropertyBean = z.infer<typeof SimpleApplicationPropertyBeanSchema>

export const SoftwareNavigationInfoSchema = z
  .object({
    boardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    boardName: z.string().exactOptional(),
    simpleBoard: z.boolean().exactOptional(),
    totalBoardsInProject: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'SoftwareNavigationInfo' })

export type SoftwareNavigationInfo = z.infer<typeof SoftwareNavigationInfoSchema>

export const StatePolicyRuleSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    domain: z.string().exactOptional(),
    properties: z.record(z.string(), z.any()).exactOptional(),
    ruleId: z.string().exactOptional(),
    ruleTypeId: z.string().exactOptional(),
  })
  .meta({ ref: 'StatePolicyRule' })

export type StatePolicyRule = z.infer<typeof StatePolicyRuleSchema>

export const StatePolicyDocumentSchema = z
  .strictObject({
    id: z.string().exactOptional(),
    isDefault: z.boolean().exactOptional(),
    policyDescription: z.string().exactOptional(),
    policyName: z.string().exactOptional(),
    rulesByDomain: z.record(z.string(), z.array(StatePolicyRuleSchema)).exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'StatePolicyDocument' })

export type StatePolicyDocument = z.infer<typeof StatePolicyDocumentSchema>

export const StatusCreateSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    name: z.string().max(255).meta({ description: 'The name of the status.' }),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' }),
  })
  .meta({ description: 'Details of the status being created.' })
  .meta({ ref: 'StatusCreate' })

export type StatusCreate = z.infer<typeof StatusCreateSchema>

export const StatusCreateRequestSchema = z
  .strictObject({
    scope: StatusScopeSchema,
    statuses: z
      .array(StatusCreateSchema)
      .meta({ description: 'Details of the statuses being created.' }),
  })
  .meta({ description: 'Details of the statuses being created and their scope.' })
  .meta({ ref: 'StatusCreateRequest' })

export type StatusCreateRequest = z.infer<typeof StatusCreateRequestSchema>

export const StatusLayoutUpdateSchema = z
  .looseObject({
    approvalConfiguration: ApprovalConfigurationSchema.exactOptional(),
    layout: WorkflowLayoutSchema.exactOptional(),
    properties: z
      .record(
        z.string(),
        z.string().meta({ description: 'The properties for this status layout.' }),
      )
      .meta({ description: 'The properties for this status layout.' }),
    statusReference: z
      .string()
      .meta({
        description: 'A unique ID which the status will use to refer to this layout configuration.',
      }),
  })
  .meta({ description: 'The statuses associated with this workflow.' })
  .meta({ ref: 'StatusLayoutUpdate' })

export type StatusLayoutUpdate = z.infer<typeof StatusLayoutUpdateSchema>

export const StatusMigrationSchema = z
  .looseObject({
    newStatusReference: z.string().meta({ description: 'The new status ID.' }),
    oldStatusReference: z.string().meta({ description: 'The old status ID.' }),
  })
  .meta({ description: 'The mapping of old to new status ID.' })
  .meta({ ref: 'StatusMigration' })

export type StatusMigration = z.infer<typeof StatusMigrationSchema>

export const StatusMappingDTOSchema = z
  .looseObject({
    issueTypeId: z.string().meta({ description: 'The issue type for the status mapping.' }),
    projectId: z.string().meta({ description: 'The project for the status mapping.' }),
    statusMigrations: z
      .array(StatusMigrationSchema)
      .meta({
        description:
          'The list of old and new status ID mappings for the specified project and issue type.',
      }),
  })
  .meta({
    description: 'The mapping of old to new status ID for a specific project and issue type.',
  })
  .meta({ ref: 'StatusMappingDTO' })

export type StatusMappingDTO = z.infer<typeof StatusMappingDTOSchema>

export const StatusMetadataSchema = z
  .strictObject({
    category: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the status.' }).exactOptional(),
  })
  .meta({ description: 'The details of the statuses in the associated workflows.' })
  .meta({ ref: 'StatusMetadata' })

export type StatusMetadata = z.infer<typeof StatusMetadataSchema>

export const StatusProjectIssueTypeUsageSchema = z
  .strictObject({ id: z.string().meta({ description: 'The issue type ID.' }).exactOptional() })
  .meta({ description: 'The list of issue types.' })
  .meta({ ref: 'StatusProjectIssueTypeUsage' })

export type StatusProjectIssueTypeUsage = z.infer<typeof StatusProjectIssueTypeUsageSchema>

export const StatusProjectIssueTypeUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Page token for the next page of issue type usages.' })
      .exactOptional(),
    values: z
      .array(StatusProjectIssueTypeUsageSchema)
      .meta({ description: 'The list of issue types.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of issue types.' })
  .meta({ ref: 'StatusProjectIssueTypeUsagePage' })

export type StatusProjectIssueTypeUsagePage = z.infer<typeof StatusProjectIssueTypeUsagePageSchema>

export const StatusProjectIssueTypeUsageDTOSchema = z
  .strictObject({
    issueTypes: StatusProjectIssueTypeUsagePageSchema.exactOptional(),
    projectId: z.string().meta({ description: 'The project ID.' }).exactOptional(),
    statusId: z.string().meta({ description: 'The status ID.' }).exactOptional(),
  })
  .meta({ description: 'The issue types using this status in a project.' })
  .meta({ ref: 'StatusProjectIssueTypeUsageDTO' })

export type StatusProjectIssueTypeUsageDTO = z.infer<typeof StatusProjectIssueTypeUsageDTOSchema>

export const StatusProjectUsageSchema = z
  .strictObject({ id: z.string().meta({ description: 'The project ID.' }).exactOptional() })
  .meta({ description: 'The project.' })
  .meta({ ref: 'StatusProjectUsage' })

export type StatusProjectUsage = z.infer<typeof StatusProjectUsageSchema>

export const StatusProjectUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Page token for the next page of issue type usages.' })
      .exactOptional(),
    values: z
      .array(StatusProjectUsageSchema)
      .meta({ description: 'The list of projects.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of projects.' })
  .meta({ ref: 'StatusProjectUsagePage' })

export type StatusProjectUsagePage = z.infer<typeof StatusProjectUsagePageSchema>

export const StatusProjectUsageDTOSchema = z
  .strictObject({
    projects: StatusProjectUsagePageSchema.exactOptional(),
    statusId: z.string().meta({ description: 'The status ID.' }).exactOptional(),
  })
  .meta({ description: 'The projects using this status.' })
  .meta({ ref: 'StatusProjectUsageDTO' })

export type StatusProjectUsageDTO = z.infer<typeof StatusProjectUsageDTOSchema>

export const StatusUpdateSchema = z
  .looseObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.' }),
    name: z.string().meta({ description: 'The name of the status.' }),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' }),
  })
  .meta({ description: 'Details of the status being updated.' })
  .meta({ ref: 'StatusUpdate' })

export type StatusUpdate = z.infer<typeof StatusUpdateSchema>

export const StatusUpdateRequestSchema = z
  .strictObject({
    statuses: z
      .array(StatusUpdateSchema)
      .meta({ description: 'The list of statuses that will be updated.' }),
  })
  .meta({ description: 'The list of statuses that will be updated.' })
  .meta({ ref: 'StatusUpdateRequest' })

export type StatusUpdateRequest = z.infer<typeof StatusUpdateRequestSchema>

export const StatusWorkflowUsageWorkflowSchema = z
  .strictObject({ id: z.string().meta({ description: 'The workflow ID.' }).exactOptional() })
  .meta({ description: 'The worflow.' })
  .meta({ ref: 'StatusWorkflowUsageWorkflow' })

export type StatusWorkflowUsageWorkflow = z.infer<typeof StatusWorkflowUsageWorkflowSchema>

export const StatusWorkflowUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Page token for the next page of issue type usages.' })
      .exactOptional(),
    values: z
      .array(StatusWorkflowUsageWorkflowSchema)
      .meta({ description: 'The list of statuses.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of workflows.' })
  .meta({ ref: 'StatusWorkflowUsagePage' })

export type StatusWorkflowUsagePage = z.infer<typeof StatusWorkflowUsagePageSchema>

export const StatusWorkflowUsageDTOSchema = z
  .strictObject({
    statusId: z.string().meta({ description: 'The status ID.' }).exactOptional(),
    workflows: StatusWorkflowUsagePageSchema.exactOptional(),
  })
  .meta({ description: 'Workflows using the status.' })
  .meta({ ref: 'StatusWorkflowUsageDTO' })

export type StatusWorkflowUsageDTO = z.infer<typeof StatusWorkflowUsageDTOSchema>

export const StatusesPerWorkflowSchema = z
  .strictObject({
    initialStatusId: z
      .string()
      .meta({ description: 'The ID of the initial status for the workflow.' })
      .exactOptional(),
    statuses: z
      .array(z.string().meta({ description: 'The status IDs associated with the workflow.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The status IDs associated with the workflow.' })
      .exactOptional(),
    workflowId: z.string().meta({ description: 'The ID of the workflow.' }).exactOptional(),
  })
  .meta({ description: 'The statuses associated with each workflow.' })
  .meta({ ref: 'StatusesPerWorkflow' })

export type StatusesPerWorkflow = z.infer<typeof StatusesPerWorkflowSchema>

export const StreamingResponseBodySchema = z.strictObject({}).meta({ ref: 'StreamingResponseBody' })

export type StreamingResponseBody = z.infer<typeof StreamingResponseBodySchema>

export const StringListSchema = z.strictObject({}).meta({ ref: 'StringList' })

export type StringList = z.infer<typeof StringListSchema>

export const SubmittedBulkOperationSchema = z
  .strictObject({ taskId: z.string().exactOptional() })
  .meta({ ref: 'SubmittedBulkOperation' })

export type SubmittedBulkOperation = z.infer<typeof SubmittedBulkOperationSchema>

export const SuggestedMappingsForPrioritiesRequestBeanSchema = z
  .strictObject({
    add: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      })
      .exactOptional(),
    remove: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({
        description: 'The ids of priorities being removed from the scheme.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Details of changes to a priority scheme's priorities that require suggested priority mappings.",
    writeOnly: true,
  })
  .meta({ ref: 'SuggestedMappingsForPrioritiesRequestBean' })

export type SuggestedMappingsForPrioritiesRequestBean = z.infer<
  typeof SuggestedMappingsForPrioritiesRequestBeanSchema
>

export const SuggestedMappingsForProjectsRequestBeanSchema = z
  .strictObject({
    add: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ writeOnly: true }),
      )
      .meta({ description: 'The ids of projects being added to the scheme.', writeOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      "Details of changes to a priority scheme's projects that require suggested priority mappings.",
    writeOnly: true,
  })
  .meta({ ref: 'SuggestedMappingsForProjectsRequestBean' })

export type SuggestedMappingsForProjectsRequestBean = z.infer<
  typeof SuggestedMappingsForProjectsRequestBeanSchema
>

export const SuggestedMappingsRequestBeanSchema = z
  .strictObject({
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        writeOnly: true,
      })
      .exactOptional(),
    priorities: SuggestedMappingsForPrioritiesRequestBeanSchema.meta({
      description: 'The priority changes in the scheme.',
    }).exactOptional(),
    projects: SuggestedMappingsForProjectsRequestBeanSchema.meta({
      description: 'The project changes in the scheme.',
    }).exactOptional(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The id of the priority scheme.', writeOnly: true })
      .exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned on the page.', writeOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of changes to a priority scheme that require suggested priority mappings.',
  })
  .meta({ ref: 'SuggestedMappingsRequestBean' })

export type SuggestedMappingsRequestBean = z.infer<typeof SuggestedMappingsRequestBeanSchema>

export const SystemAvatarsSchema = z
  .strictObject({
    system: z
      .array(AvatarSchema)
      .meta({ description: 'A list of avatar details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of system avatars.' })
  .meta({ ref: 'SystemAvatars' })

export type SystemAvatars = z.infer<typeof SystemAvatarsSchema>

export const TaskProgressSchema = z
  .object({
    description: z.string().meta({ description: 'The description of the task.' }).exactOptional(),
    elapsedRuntime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The execution time of the task, in milliseconds.' }),
    finished: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp recording when the task was finished.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the task.' }),
    lastUpdate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: z
      .string()
      .meta({ description: 'Information about the progress of the task.' })
      .exactOptional(),
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The progress of the task, as a percentage complete.' }),
    result: z.any().meta({ description: 'The result of the task execution.' }).exactOptional(),
    self: z.url().meta({ description: 'The URL of the task.' }),
    started: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp recording when the task was started.' })
      .exactOptional(),
    status: z
      .enum(['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'])
      .meta({ description: 'The status of the task.' }),
    submitted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp recording when the task was submitted.' })
      .exactOptional(),
    submittedBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the user who submitted the task.' }),
  })
  .meta({ description: 'Details about a task.' })
  .meta({ ref: 'TaskProgress' })

export type TaskProgress = z.infer<typeof TaskProgressSchema>

export const TaskProgressBeanObjectSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the task.' }).exactOptional(),
    elapsedRuntime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The execution time of the task, in milliseconds.' }),
    finished: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was finished.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the task.' }),
    lastUpdate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: z
      .string()
      .meta({ description: 'Information about the progress of the task.' })
      .exactOptional(),
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The progress of the task, as a percentage complete.' }),
    result: z.any().meta({ description: 'The result of the task execution.' }).exactOptional(),
    self: z.url().meta({ description: 'The URL of the task.' }),
    started: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was started.' })
      .exactOptional(),
    status: z
      .enum(['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'])
      .meta({ description: 'The status of the task.' }),
    submitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the user who submitted the task.' }),
  })
  .meta({ description: 'Details about a task.' })
  .meta({ ref: 'TaskProgressBeanObject' })

export type TaskProgressBeanObject = z.infer<typeof TaskProgressBeanObjectSchema>

export const TaskProgressBeanRemoveOptionFromIssuesResultSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the task.' }).exactOptional(),
    elapsedRuntime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The execution time of the task, in milliseconds.' }),
    finished: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was finished.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the task.' }),
    lastUpdate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task progress was last updated.' }),
    message: z
      .string()
      .meta({ description: 'Information about the progress of the task.' })
      .exactOptional(),
    progress: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The progress of the task, as a percentage complete.' }),
    result: RemoveOptionFromIssuesResultSchema.meta({
      description: 'The result of the task execution.',
    }).exactOptional(),
    self: z.url().meta({ description: 'The URL of the task.' }),
    started: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was started.' })
      .exactOptional(),
    status: z
      .enum(['ENQUEUED', 'RUNNING', 'COMPLETE', 'FAILED', 'CANCEL_REQUESTED', 'CANCELLED', 'DEAD'])
      .meta({ description: 'The status of the task.' }),
    submitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'A timestamp recording when the task was submitted.' }),
    submittedBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the user who submitted the task.' }),
  })
  .meta({ description: 'Details about a task.' })
  .meta({ ref: 'TaskProgressBeanRemoveOptionFromIssuesResult' })

export type TaskProgressBeanRemoveOptionFromIssuesResult = z.infer<
  typeof TaskProgressBeanRemoveOptionFromIssuesResultSchema
>

export const TimeTrackingProviderSchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key for the time tracking provider. For example, *JIRA*.' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the time tracking provider. For example, *JIRA provided time tracking*.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the time tracking provider.' })
  .meta({ ref: 'TimeTrackingProvider' })

export type TimeTrackingProvider = z.infer<typeof TimeTrackingProviderSchema>

export const TransitionLinkSchema = z
  .strictObject({
    fromPort: z.int32().meta({ description: 'The from port number.' }).exactOptional(),
    fromStatusReference: z
      .string()
      .meta({ description: 'The from status reference.' })
      .exactOptional(),
    toPort: z.int32().meta({ description: 'The to port number.' }).exactOptional(),
  })
  .meta({ description: 'Link information for workflow transitions.' })
  .meta({ ref: 'TransitionLink' })

export type TransitionLink = z.infer<typeof TransitionLinkSchema>

export const TransitionPreviewSchema = z
  .strictObject({
    actions: z
      .array(PreviewRuleConfigurationSchema)
      .meta({ description: 'The post-functions of the transition.' })
      .exactOptional(),
    conditions: PreviewConditionGroupConfigurationSchema.exactOptional(),
    customIssueEventId: z
      .string()
      .meta({ description: 'The custom issue event ID for the transition.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the transition.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the transition.' }).exactOptional(),
    links: z
      .array(TransitionLinkSchema)
      .meta({
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the transition.' }).exactOptional(),
    toStatusReference: z
      .string()
      .meta({ description: 'The status the transition goes to.' })
      .exactOptional(),
    transitionScreen: PreviewRuleConfigurationSchema.exactOptional(),
    triggers: z
      .array(PreviewTriggerSchema)
      .meta({ description: 'The triggers of the transition.' })
      .exactOptional(),
    type: z
      .enum(['INITIAL', 'GLOBAL', 'DIRECTED'])
      .meta({ description: 'The transition type.' })
      .exactOptional(),
    validators: z
      .array(PreviewRuleConfigurationSchema)
      .meta({ description: 'The validators of the transition.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a workflow transition in preview context.' })
  .meta({ ref: 'TransitionPreview' })

export type TransitionPreview = z.infer<typeof TransitionPreviewSchema>

export const TransitionUpdateDTOSchema = z
  .looseObject({
    actions: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The post-functions of the transition.' })
      .exactOptional(),
    conditions: ConditionGroupUpdateSchema.exactOptional(),
    customIssueEventId: z
      .string()
      .meta({ description: 'The custom event ID of the transition.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the transition.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the transition.' }).exactOptional(),
    links: z
      .array(WorkflowTransitionLinksSchema)
      .meta({
        description:
          'The statuses the transition can start from, and the mapping of ports between the statuses.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the transition.' }).exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ description: 'The properties of the transition.' }))
      .meta({ description: 'The properties of the transition.' })
      .exactOptional(),
    toStatusReference: z
      .string()
      .meta({ description: 'The status the transition goes to.' })
      .exactOptional(),
    transitionScreen: WorkflowRuleConfigurationSchema.exactOptional(),
    triggers: z
      .array(WorkflowTriggerSchema)
      .meta({ description: 'The triggers of the transition.' })
      .exactOptional(),
    type: z
      .enum(['INITIAL', 'GLOBAL', 'DIRECTED'])
      .meta({ description: 'The transition type.' })
      .exactOptional(),
    validators: z
      .array(WorkflowRuleConfigurationSchema)
      .meta({ description: 'The validators of the transition.' })
      .exactOptional(),
  })
  .meta({ description: 'The transition update data.' })
  .meta({ ref: 'TransitionUpdateDTO' })

export type TransitionUpdateDTO = z.infer<typeof TransitionUpdateDTOSchema>

export const TransitionsSchema = z
  .strictObject({
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional transitions details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    transitions: z
      .array(IssueTransitionSchema)
      .meta({ description: 'List of issue transitions.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of issue transitions.' })
  .meta({ ref: 'Transitions' })

export type Transitions = z.infer<typeof TransitionsSchema>

export const UiModificationIdentifiersSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the UI modification.', readOnly: true }),
    self: z.string().meta({ description: 'The URL of the UI modification.', readOnly: true }),
  })
  .meta({ description: 'Identifiers for a UI modification.' })
  .meta({ ref: 'UiModificationIdentifiers' })

export type UiModificationIdentifiers = z.infer<typeof UiModificationIdentifiersSchema>

export const UnrestrictedUserEmailSchema = z
  .looseObject({
    accountId: z.string().meta({ description: 'The accountId of the user' }).exactOptional(),
    email: z.string().meta({ description: 'The email of the user' }).exactOptional(),
  })
  .meta({ ref: 'UnrestrictedUserEmail' })

export type UnrestrictedUserEmail = z.infer<typeof UnrestrictedUserEmailSchema>

export const UpdateCustomFieldDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the custom field. The maximum length is 40000 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
      })
      .exactOptional(),
    searcherKey: z
      .enum([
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
      ])
      .meta({
        description:
          'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a custom field.', writeOnly: true })
  .meta({ ref: 'UpdateCustomFieldDetails' })

export type UpdateCustomFieldDetails = z.infer<typeof UpdateCustomFieldDetailsSchema>

export const UpdateDefaultProjectClassificationBeanSchema = z
  .strictObject({ id: z.string().meta({ description: 'The ID of the project classification.' }) })
  .meta({ description: 'The request for updating the default project classification level.' })
  .meta({ ref: 'UpdateDefaultProjectClassificationBean' })

export type UpdateDefaultProjectClassificationBean = z.infer<
  typeof UpdateDefaultProjectClassificationBeanSchema
>

export const UpdateDefaultScreenSchemeSchema = z
  .strictObject({
    screenSchemeId: z
      .string()
      .meta({ description: 'The ID of the screen scheme.', writeOnly: true }),
  })
  .meta({ description: 'The ID of a screen scheme.' })
  .meta({ ref: 'UpdateDefaultScreenScheme' })

export type UpdateDefaultScreenScheme = z.infer<typeof UpdateDefaultScreenSchemeSchema>

export const UpdateFieldAssociationSchemeLinksBeanSchema = z
  .strictObject({ associations: z.string().exactOptional(), projects: z.string().exactOptional() })
  .meta({ ref: 'UpdateFieldAssociationSchemeLinksBean' })

export type UpdateFieldAssociationSchemeLinksBean = z.infer<
  typeof UpdateFieldAssociationSchemeLinksBeanSchema
>

export const UpdateFieldAssociationSchemeRequestSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description value to update' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name value to update' }).exactOptional(),
  })
  .meta({
    description: 'Request object for updating an existing field association scheme.',
    writeOnly: true,
  })
  .meta({ ref: 'UpdateFieldAssociationSchemeRequest' })

export type UpdateFieldAssociationSchemeRequest = z.infer<
  typeof UpdateFieldAssociationSchemeRequestSchema
>

export const UpdateFieldAssociationSchemeResponseSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    links: UpdateFieldAssociationSchemeLinksBeanSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Response object after successfully updating an existing field association scheme.',
  })
  .meta({ ref: 'UpdateFieldAssociationSchemeResponse' })

export type UpdateFieldAssociationSchemeResponse = z.infer<
  typeof UpdateFieldAssociationSchemeResponseSchema
>

export const UpdateFieldAssociationsRequestItemSchema = z
  .strictObject({
    restrictedToWorkTypes: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
          }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          '(optional) Work types to restrict field to. Replaces any existing work type associations for the field. If not provided, the field is associated to any work types.',
      })
      .exactOptional(),
    schemeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Scheme IDs to associate field with' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Scheme IDs to associate field with' }),
  })
  .meta({
    description: 'Represents an association between a field and its operations.',
    writeOnly: true,
  })
  .meta({ ref: 'UpdateFieldAssociationsRequestItem' })

export type UpdateFieldAssociationsRequestItem = z.infer<
  typeof UpdateFieldAssociationsRequestItemSchema
>

export const UpdateFieldConfigurationSchemeDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .max(1024)
      .meta({ description: 'The description of the field configuration scheme.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the field configuration scheme. The name must be unique.',
        writeOnly: true,
      }),
  })
  .meta({ description: 'The details of the field configuration scheme.' })
  .meta({ ref: 'UpdateFieldConfigurationSchemeDetails' })

export type UpdateFieldConfigurationSchemeDetails = z.infer<
  typeof UpdateFieldConfigurationSchemeDetailsSchema
>

export const UpdateFieldSchemeParametersPartialFailureSchema = z
  .strictObject({
    error: z.string().exactOptional(),
    fieldId: z.string(),
    schemeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    success: z.boolean(),
    workTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'Result of updating field scheme parameters for a specific field, scheme, and optional work type.',
  })
  .meta({ ref: 'UpdateFieldSchemeParametersPartialFailure' })

export type UpdateFieldSchemeParametersPartialFailure = z.infer<
  typeof UpdateFieldSchemeParametersPartialFailureSchema
>

export const UpdateFieldSchemeParametersRequestSchema = z
  .strictObject({
    parameters: FieldsSchemeItemParameterSchema.exactOptional(),
    schemeIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The list of field scheme IDs to update' }),
      )
      .meta({ description: 'The list of field scheme IDs to update' })
      .exactOptional(),
    workTypeParameters: z
      .array(FieldsSchemeItemWorkTypeParameterSchema)
      .meta({
        description:
          'The list of work type-specific parameter overrides, may be empty if only default parameters are being updated',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request bean for updating field scheme parameters across multiple schemes and work types.',
    writeOnly: true,
  })
  .meta({ ref: 'UpdateFieldSchemeParametersRequest' })

export type UpdateFieldSchemeParametersRequest = z.infer<
  typeof UpdateFieldSchemeParametersRequestSchema
>

export const UpdateFieldSchemeParametersResponseSchema = z
  .strictObject({
    results: z
      .array(UpdateFieldSchemeParametersPartialFailureSchema)
      .refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'Response bean for field scheme parameter update operations.' })
  .meta({ ref: 'UpdateFieldSchemeParametersResponse' })

export type UpdateFieldSchemeParametersResponse = z.infer<
  typeof UpdateFieldSchemeParametersResponseSchema
>

export const UpdateIssueSecurityLevelDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the issue security scheme level.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({
        description: 'The name of the issue security scheme level. Must be unique.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of issue security scheme level.' })
  .meta({ ref: 'UpdateIssueSecurityLevelDetails' })

export type UpdateIssueSecurityLevelDetails = z.infer<typeof UpdateIssueSecurityLevelDetailsSchema>

export const UpdateIssueSecuritySchemeRequestBeanSchema = z
  .strictObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the security scheme scheme.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({
        description: 'The name of the security scheme scheme. Must be unique.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateIssueSecuritySchemeRequestBean' })

export type UpdateIssueSecuritySchemeRequestBean = z.infer<
  typeof UpdateIssueSecuritySchemeRequestBeanSchema
>

export const UpdateNotificationSchemeDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(4000)
      .meta({ description: 'The description of the notification scheme.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'The name of the notification scheme. Must be unique.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a notification scheme.' })
  .meta({ ref: 'UpdateNotificationSchemeDetails' })

export type UpdateNotificationSchemeDetails = z.infer<typeof UpdateNotificationSchemeDetailsSchema>

export const UpdatePrioritiesInSchemeRequestBeanSchema = z
  .looseObject({
    add: PrioritySchemeChangesWithoutMappingsSchema.meta({
      description: 'Priorities to add to a scheme',
    }).exactOptional(),
    remove: PrioritySchemeChangesWithoutMappingsSchema.meta({
      description: 'Priorities to remove from a scheme',
    }).exactOptional(),
  })
  .meta({ description: 'Update priorities in a scheme', writeOnly: true })
  .meta({ ref: 'UpdatePrioritiesInSchemeRequestBean' })

export type UpdatePrioritiesInSchemeRequestBean = z.infer<
  typeof UpdatePrioritiesInSchemeRequestBeanSchema
>

export const UpdatePriorityDetailsSchema = z
  .looseObject({
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The description of the priority.', writeOnly: true })
      .exactOptional(),
    iconUrl: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .nullable()
      .meta({ description: 'The name of the priority. Must be unique.', writeOnly: true })
      .exactOptional(),
    statusColor: z
      .string()
      .nullable()
      .meta({
        description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an issue priority.' })
  .meta({ ref: 'UpdatePriorityDetails' })

export type UpdatePriorityDetails = z.infer<typeof UpdatePriorityDetailsSchema>

export const UpdateProjectsInSchemeRequestBeanSchema = z
  .looseObject({
    add: PrioritySchemeChangesWithoutMappingsSchema.meta({
      description: 'Projects to add to a scheme',
    }).exactOptional(),
    remove: PrioritySchemeChangesWithoutMappingsSchema.meta({
      description: 'Projects to remove from a scheme',
    }).exactOptional(),
  })
  .meta({ description: 'Update projects in a scheme', writeOnly: true })
  .meta({ ref: 'UpdateProjectsInSchemeRequestBean' })

export type UpdateProjectsInSchemeRequestBean = z.infer<
  typeof UpdateProjectsInSchemeRequestBeanSchema
>

export const UpdatePrioritySchemeRequestBeanSchema = z
  .strictObject({
    defaultPriorityId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The default priority of the scheme.', writeOnly: true })
      .exactOptional(),
    description: z
      .string()
      .max(4000)
      .meta({ description: 'The description of the priority scheme.', writeOnly: true })
      .exactOptional(),
    mappings: PriorityMappingSchema.meta({
      description:
        "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
    }).exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({ description: 'The name of the priority scheme. Must be unique.', writeOnly: true })
      .exactOptional(),
    priorities: UpdatePrioritiesInSchemeRequestBeanSchema.meta({
      description: 'The priorities in the scheme.',
    }).exactOptional(),
    projects: UpdateProjectsInSchemeRequestBeanSchema.meta({
      description: 'The projects in the scheme.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a priority scheme.' })
  .meta({ ref: 'UpdatePrioritySchemeRequestBean' })

export type UpdatePrioritySchemeRequestBean = z.infer<typeof UpdatePrioritySchemeRequestBeanSchema>

export const UpdatePrioritySchemeResponseBeanSchema = z
  .looseObject({
    priorityScheme: PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema.exactOptional(),
    task: TaskProgressBeanJsonNodeSchema.meta({
      description: 'The in-progress issue migration task.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details of the updated priority scheme.' })
  .meta({ ref: 'UpdatePrioritySchemeResponseBean' })

export type UpdatePrioritySchemeResponseBean = z.infer<
  typeof UpdatePrioritySchemeResponseBeanSchema
>

export const UpdateProjectDetailsSchema = z
  .strictObject({
    assigneeType: z
      .enum(['PROJECT_LEAD', 'UNASSIGNED'])
      .meta({ description: 'The default assignee when creating issues for this project.' })
      .exactOptional(),
    avatarId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "An integer value for the project's avatar." })
      .exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A brief description of the project.' })
      .exactOptional(),
    issueSecurityScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
      })
      .exactOptional(),
    lead: z
      .string()
      .meta({
        description:
          'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
      })
      .exactOptional(),
    leadAccountId: z
      .string()
      .max(128)
      .meta({ description: 'The account ID of the project lead. Cannot be provided with `lead`.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the project.' }).exactOptional(),
    notificationScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
      })
      .exactOptional(),
    permissionScheme: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
      })
      .exactOptional(),
    releasedProjectKeys: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'A link to information about this project, such as project documentation',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the project.' })
  .meta({ ref: 'UpdateProjectDetails' })

export type UpdateProjectDetails = z.infer<typeof UpdateProjectDetailsSchema>

export const UpdateResolutionDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .max(255)
      .meta({ description: 'The description of the resolution.', writeOnly: true })
      .exactOptional(),
    name: z
      .string()
      .max(60)
      .meta({ description: 'The name of the resolution. Must be unique.', writeOnly: true }),
  })
  .meta({ description: 'Details of an issue resolution.' })
  .meta({ ref: 'UpdateResolutionDetails' })

export type UpdateResolutionDetails = z.infer<typeof UpdateResolutionDetailsSchema>

export const UpdateScreenDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the screen. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the screen. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a screen.' })
  .meta({ ref: 'UpdateScreenDetails' })

export type UpdateScreenDetails = z.infer<typeof UpdateScreenDetailsSchema>

export const UpdateScreenTypesSchema = z
  .strictObject({
    create: z
      .string()
      .meta({
        description: 'The ID of the create screen. To remove the screen association, pass a null.',
        writeOnly: true,
      })
      .exactOptional(),
    default: z
      .string()
      .meta({
        description:
          'The ID of the default screen. When specified, must include a screen ID as a default screen is required.',
        writeOnly: true,
      })
      .exactOptional(),
    edit: z
      .string()
      .meta({
        description: 'The ID of the edit screen. To remove the screen association, pass a null.',
        writeOnly: true,
      })
      .exactOptional(),
    view: z
      .string()
      .meta({
        description: 'The ID of the view screen. To remove the screen association, pass a null.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'The IDs of the screens for the screen types of the screen scheme.',
    writeOnly: true,
  })
  .meta({ ref: 'UpdateScreenTypes' })

export type UpdateScreenTypes = z.infer<typeof UpdateScreenTypesSchema>

export const UpdateScreenSchemeDetailsSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The description of the screen scheme. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    screens: UpdateScreenTypesSchema.meta({
      description:
        'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a screen scheme.' })
  .meta({ ref: 'UpdateScreenSchemeDetails' })

export type UpdateScreenSchemeDetails = z.infer<typeof UpdateScreenSchemeDetailsSchema>

export const UpdateUiModificationDetailsSchema = z
  .strictObject({
    contexts: z
      .array(UiModificationContextDetailsSchema)
      .meta({
        description:
          'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
        writeOnly: true,
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The data of the UI modification. The maximum size of the data is 50000 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the UI modification. The maximum length is 255 characters.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of a UI modification.' })
  .meta({ ref: 'UpdateUiModificationDetails' })

export type UpdateUiModificationDetails = z.infer<typeof UpdateUiModificationDetailsSchema>

export const UpdateUserToGroupBeanSchema = z
  .looseObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateUserToGroupBean' })

export type UpdateUserToGroupBean = z.infer<typeof UpdateUserToGroupBeanSchema>

export const UserColumnRequestBodySchema = z
  .strictObject({ columns: z.array(z.string()).exactOptional() })
  .meta({ ref: 'UserColumnRequestBody' })

export type UserColumnRequestBody = z.infer<typeof UserColumnRequestBodySchema>

export const ValidatePolicyRequestSchema = z
  .strictObject({ policyIds: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ValidatePolicyRequest' })

export type ValidatePolicyRequest = z.infer<typeof ValidatePolicyRequestSchema>

export const ValidationOptionsForCreateSchema = z
  .strictObject({
    levels: z
      .array(z.enum(['WARNING', 'ERROR']))
      .max(2)
      .exactOptional(),
  })
  .meta({
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  })
  .meta({ ref: 'ValidationOptionsForCreate' })

export type ValidationOptionsForCreate = z.infer<typeof ValidationOptionsForCreateSchema>

export const ValidationOptionsForUpdateSchema = z
  .strictObject({
    levels: z
      .array(z.enum(['WARNING', 'ERROR']))
      .max(2)
      .exactOptional(),
  })
  .meta({
    description:
      'The level of validation to return from the API. If no values are provided, the default would return `WARNING` and `ERROR` level validation results.',
  })
  .meta({ ref: 'ValidationOptionsForUpdate' })

export type ValidationOptionsForUpdate = z.infer<typeof ValidationOptionsForUpdateSchema>

export const VersionUsageInCustomFieldSchema = z
  .strictObject({
    customFieldId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the custom field.', readOnly: true })
      .exactOptional(),
    fieldName: z
      .string()
      .meta({ description: 'The name of the custom field.', readOnly: true })
      .exactOptional(),
    issueCountWithVersionInCustomField: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Count of the issues where the custom field contains the version.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'List of custom fields using the version.' })
  .meta({ ref: 'VersionUsageInCustomField' })

export type VersionUsageInCustomField = z.infer<typeof VersionUsageInCustomFieldSchema>

export const VersionIssueCountsSchema = z
  .strictObject({
    customFieldUsage: z
      .array(VersionUsageInCustomFieldSchema)
      .meta({ description: 'List of custom fields using the version.', readOnly: true })
      .exactOptional(),
    issueCountWithCustomFieldsShowingVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Count of issues where a version custom field is set to the version.',
        readOnly: true,
      })
      .exactOptional(),
    issuesAffectedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Count of issues where the `affectedVersion` is set to the version.',
        readOnly: true,
      })
      .exactOptional(),
    issuesFixedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Count of issues where the `fixVersion` is set to the version.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of these count details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Various counts of issues within a version.' })
  .meta({ ref: 'VersionIssueCounts' })

export type VersionIssueCounts = z.infer<typeof VersionIssueCountsSchema>

export const VersionMoveBeanSchema = z
  .strictObject({
    after: z
      .url()
      .meta({
        description:
          'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
      })
      .exactOptional(),
    position: z
      .enum(['Earlier', 'Later', 'First', 'Last'])
      .meta({
        description:
          'An absolute position in which to place the moved version. Cannot be used with `after`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VersionMoveBean' })

export type VersionMoveBean = z.infer<typeof VersionMoveBeanSchema>

export const VersionRelatedWorkSchema = z
  .strictObject({
    category: z.string().meta({ description: 'The category of the related work' }),
    issueId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
        readOnly: true,
      })
      .exactOptional(),
    relatedWorkId: z
      .string()
      .meta({
        description:
          'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
        readOnly: true,
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the related work' }).exactOptional(),
    url: z
      .url()
      .meta({
        description:
          'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associated related work to a version' })
  .meta({ ref: 'VersionRelatedWork' })

export type VersionRelatedWork = z.infer<typeof VersionRelatedWorkSchema>

export const VersionUnresolvedIssuesCountSchema = z
  .strictObject({
    issuesCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of issues.', readOnly: true })
      .exactOptional(),
    issuesUnresolvedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of unresolved issues.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of these count details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Count of a version's unresolved issues." })
  .meta({ ref: 'VersionUnresolvedIssuesCount' })

export type VersionUnresolvedIssuesCount = z.infer<typeof VersionUnresolvedIssuesCountSchema>

export const VotesSchema = z
  .strictObject({
    hasVoted: z
      .boolean()
      .meta({
        description: 'Whether the user making this request has voted on the issue.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of these issue vote details.', readOnly: true })
      .exactOptional(),
    voters: z
      .array(UserSchema)
      .meta({
        description:
          "List of the users who have voted on this issue. An empty list is returned when the calling user doesn't have the *View voters and watchers* project permission.",
        readOnly: true,
      })
      .exactOptional(),
    votes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of votes on the issue.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of votes on an issue.' })
  .meta({ ref: 'Votes' })

export type Votes = z.infer<typeof VotesSchema>

export const WatchersSchema = z
  .strictObject({
    isWatching: z
      .boolean()
      .meta({ description: 'Whether the calling user is watching this issue.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of these issue watcher details.', readOnly: true })
      .exactOptional(),
    watchCount: z
      .int32()
      .meta({ description: 'The number of users watching this issue.', readOnly: true })
      .exactOptional(),
    watchers: z
      .array(UserDetailsSchema)
      .meta({ description: 'Details of the users watching this issue.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of watchers on an issue.' })
  .meta({ ref: 'Watchers' })

export type Watchers = z.infer<typeof WatchersSchema>

export const WebhookDetailsSchema = z
  .strictObject({
    events: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({ description: 'The Jira events that trigger the webhook.' }),
    fieldIdsFilter: z
      .array(
        z
          .string()
          .meta({
            description:
              'A list of field IDs. When the issue changelog contains any of the fields, the webhook <code>jira:issue_updated</code> is sent. If this parameter is not present, the app is notified about all field updates.',
          }),
      )
      .meta({
        description:
          'A list of field IDs. When the issue changelog contains any of the fields, the webhook `jira:issue_updated` is sent. If this parameter is not present, the app is notified about all field updates.',
      })
      .exactOptional(),
    issuePropertyKeysFilter: z
      .array(
        z
          .string()
          .meta({
            description:
              'A list of issue property keys. A change of those issue properties triggers the <code>issue_property_set</code> or <code>issue_property_deleted</code> webhooks. If this parameter is not present, the app is notified about all issue property updates.',
          }),
      )
      .meta({
        description:
          'A list of issue property keys. A change of those issue properties triggers the `issue_property_set` or `issue_property_deleted` webhooks. If this parameter is not present, the app is notified about all issue property updates.',
      })
      .exactOptional(),
    jqlFilter: z
      .string()
      .meta({
        description:
          'The JQL filter that specifies which issues the webhook is sent for. Only a subset of JQL can be used. The supported elements are:\n\n *  Fields: `issueKey`, `project`, `issuetype`, `status`, `assignee`, `reporter`, `issue.property`, and `cf[id]`. For custom fields (`cf[id]`), only the epic label custom field is supported.".\n *  Operators: `=`, `!=`, `IN`, and `NOT IN`.',
      }),
  })
  .meta({ description: 'A list of webhooks.' })
  .meta({ ref: 'WebhookDetails' })

export type WebhookDetails = z.infer<typeof WebhookDetailsSchema>

export const WebhookRegistrationDetailsSchema = z
  .strictObject({
    url: z
      .string()
      .meta({
        description:
          'The URL that specifies where to send the webhooks. This URL must use the same base URL as the Connect app. Only a single URL per app is allowed to be registered.',
      }),
    webhooks: z.array(WebhookDetailsSchema).meta({ description: 'A list of webhooks.' }),
  })
  .meta({ description: 'Details of webhooks to register.' })
  .meta({ ref: 'WebhookRegistrationDetails' })

export type WebhookRegistrationDetails = z.infer<typeof WebhookRegistrationDetailsSchema>

export const WebhooksExpirationDateSchema = z
  .strictObject({
    expirationDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The expiration date of all the refreshed webhooks.', readOnly: true }),
  })
  .meta({ description: 'The date the refreshed webhooks expire.' })
  .meta({ ref: 'WebhooksExpirationDate' })

export type WebhooksExpirationDate = z.infer<typeof WebhooksExpirationDateSchema>

export const WorkManagementNavigationInfoSchema = z
  .object({ boardName: z.string().exactOptional() })
  .meta({ ref: 'WorkManagementNavigationInfo' })

export type WorkManagementNavigationInfo = z.infer<typeof WorkManagementNavigationInfoSchema>

export const WorkflowCapabilitiesSchema = z
  .strictObject({
    connectRules: z
      .array(AvailableWorkflowConnectRuleSchema)
      .meta({ description: 'The Connect provided ecosystem rules available.' })
      .exactOptional(),
    editorScope: z
      .enum(['PROJECT', 'GLOBAL'])
      .meta({
        description:
          'The scope of the workflow capabilities. `GLOBAL` for company-managed projects and `PROJECT` for team-managed projects.',
      })
      .exactOptional(),
    forgeRules: z
      .array(AvailableWorkflowForgeRuleSchema)
      .meta({ description: 'The Forge provided ecosystem rules available.' })
      .exactOptional(),
    projectTypes: z
      .array(z.enum(['software', 'service_desk', 'product_discovery', 'business', 'unknown']))
      .meta({ description: 'The types of projects that this capability set is available for.' })
      .exactOptional(),
    systemRules: z
      .array(AvailableWorkflowSystemRuleSchema)
      .meta({ description: 'The Atlassian provided system rules available.' })
      .exactOptional(),
    triggerRules: z
      .array(AvailableWorkflowTriggersSchema)
      .meta({ description: 'The trigger rules available.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowCapabilities' })

export type WorkflowCapabilities = z.infer<typeof WorkflowCapabilitiesSchema>

export const WorkflowCopyRequestSchema = z
  .strictObject({
    description: z
      .string()
      .min(0)
      .max(2048)
      .meta({
        description:
          'The description of the new workflow to create. Defaults to an empty description.',
      })
      .exactOptional(),
    workflowId: z.string().min(1).max(255).meta({ description: 'The ID of the workflow to copy.' }),
    workflowName: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name of the new workflow to create.' }),
  })
  .meta({ description: 'The copy workflow payload.' })
  .meta({ ref: 'WorkflowCopyRequest' })

export type WorkflowCopyRequest = z.infer<typeof WorkflowCopyRequestSchema>

export const WorkflowCreateSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the workflow to create.' })
      .exactOptional(),
    loopedTransitionContainerLayout: WorkflowLayoutSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow to create.' }),
    startPointLayout: WorkflowLayoutSchema.exactOptional(),
    statuses: z
      .array(StatusLayoutUpdateSchema)
      .meta({ description: 'The statuses associated with this workflow.' }),
    transitions: z
      .array(TransitionUpdateDTOSchema)
      .meta({ description: 'The transitions of this workflow.' }),
  })
  .meta({ description: 'The details of the workflows to create.' })
  .meta({ ref: 'WorkflowCreate' })

export type WorkflowCreate = z.infer<typeof WorkflowCreateSchema>

export const WorkflowStatusUpdateSchema = z
  .looseObject({
    description: z.string().meta({ description: 'The description of the status.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the status. When reusing an existing status, this field should be provided.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the status.' }),
    statusCategory: z
      .enum(['TODO', 'IN_PROGRESS', 'DONE'])
      .meta({ description: 'The category of the status.' }),
    statusReference: z
      .string()
      .meta({
        description:
          'The reference of the status. If adding a new status to a team-managed workflow, this must be a UUID (for company-managed a UUID is not needed).',
      }),
  })
  .meta({ description: 'Details of the status being updated.' })
  .meta({ ref: 'WorkflowStatusUpdate' })

export type WorkflowStatusUpdate = z.infer<typeof WorkflowStatusUpdateSchema>

export const WorkflowCreateRequestSchema = z
  .strictObject({
    scope: WorkflowScopeSchema.exactOptional(),
    statuses: z
      .array(WorkflowStatusUpdateSchema)
      .meta({ description: 'The statuses to associate with the workflows.' })
      .exactOptional(),
    workflows: z
      .array(WorkflowCreateSchema)
      .meta({ description: 'The details of the workflows to create.' })
      .exactOptional(),
  })
  .meta({ description: 'The create workflows payload.' })
  .meta({ ref: 'WorkflowCreateRequest' })

export type WorkflowCreateRequest = z.infer<typeof WorkflowCreateRequestSchema>

export const WorkflowCreateResponseSchema = z
  .strictObject({
    statuses: z
      .array(JiraWorkflowStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of created statuses.' })
      .exactOptional(),
    workflows: z
      .array(JiraWorkflowSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of created workflows.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the created workflows and statuses.' })
  .meta({ ref: 'WorkflowCreateResponse' })

export type WorkflowCreateResponse = z.infer<typeof WorkflowCreateResponseSchema>

export const WorkflowCreateValidateRequestSchema = z
  .strictObject({
    payload: WorkflowCreateRequestSchema,
    validationOptions: ValidationOptionsForCreateSchema.exactOptional(),
  })
  .meta({ ref: 'WorkflowCreateValidateRequest' })

export type WorkflowCreateValidateRequest = z.infer<typeof WorkflowCreateValidateRequestSchema>

export const WorkflowDocumentDTOSchema = z
  .strictObject({
    created: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastUpdateAuthorAAID: z.string().exactOptional(),
    loopedTransitionContainerLayout: WorkflowLayoutSchema.exactOptional(),
    name: z.string().exactOptional(),
    scope: WorkflowScopeSchema.exactOptional(),
    startPointLayout: WorkflowLayoutSchema.exactOptional(),
    statuses: z
      .array(WorkflowReferenceStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    transitions: z
      .array(WorkflowTransitionsSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    updated: z.string().exactOptional(),
    version: DocumentVersionSchema.exactOptional(),
  })
  .meta({ description: 'The workflow stored for the specified version.' })
  .meta({ ref: 'WorkflowDocumentDTO' })

export type WorkflowDocumentDTO = z.infer<typeof WorkflowDocumentDTOSchema>

export const WorkflowDocumentStatusDTOSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    scope: WorkflowScopeSchema.exactOptional(),
    statusCategory: z.string().exactOptional(),
    statusReference: z.string().exactOptional(),
  })
  .meta({ description: 'The statuses stored for the specified version.' })
  .meta({ ref: 'WorkflowDocumentStatusDTO' })

export type WorkflowDocumentStatusDTO = z.infer<typeof WorkflowDocumentStatusDTOSchema>

export const WorkflowDocumentVersionBeanSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The version UUID.' }).exactOptional(),
    versionNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version number.' })
      .exactOptional(),
  })
  .meta({ description: 'The version details of the workflow.' })
  .meta({ ref: 'WorkflowDocumentVersionBean' })

export type WorkflowDocumentVersionBean = z.infer<typeof WorkflowDocumentVersionBeanSchema>

export const WorkflowElementReferenceSchema = z
  .strictObject({
    propertyKey: z.string().meta({ description: 'A property key.' }).exactOptional(),
    ruleId: z.string().meta({ description: 'A rule ID.' }).exactOptional(),
    statusMappingReference: ProjectAndIssueTypePairSchema.exactOptional(),
    statusReference: z.string().meta({ description: 'A status reference.' }).exactOptional(),
    transitionId: z.string().meta({ description: 'A transition ID.' }).exactOptional(),
  })
  .meta({
    description:
      'A reference to the location of the error. This will be null if the error does not refer to a specific element.',
  })
  .meta({ ref: 'WorkflowElementReference' })

export type WorkflowElementReference = z.infer<typeof WorkflowElementReferenceSchema>

export const WorkflowHistoryItemDTOSchema = z
  .strictObject({
    isIntermediate: z
      .boolean()
      .meta({
        description:
          'Whether the version is an intermediate workflow state, sometimes created during workflow updates.',
      })
      .exactOptional(),
    workflowId: z.string().exactOptional(),
    workflowVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    writtenAt: z
      .string()
      .meta({ description: 'The timestamp when this workflow version was created.' })
      .exactOptional(),
  })
  .meta({ description: 'A single entry in the WorkflowHistoryPage.' })
  .meta({ ref: 'WorkflowHistoryItemDTO' })

export type WorkflowHistoryItemDTO = z.infer<typeof WorkflowHistoryItemDTOSchema>

export const WorkflowHistoryListRequestSchema = z
  .strictObject({
    workflowId: z
      .string()
      .meta({ description: 'The id of the workflow to read the history for.' })
      .exactOptional(),
  })
  .meta({
    description: 'A request to read all the workflow history entries for a specific workflow.',
  })
  .meta({ ref: 'WorkflowHistoryListRequest' })

export type WorkflowHistoryListRequest = z.infer<typeof WorkflowHistoryListRequestSchema>

export const WorkflowHistoryListResponseDTOSchema = z
  .strictObject({ entries: z.array(WorkflowHistoryItemDTOSchema).exactOptional() })
  .meta({ description: 'A list of workflow history entries.' })
  .meta({ ref: 'WorkflowHistoryListResponseDTO' })

export type WorkflowHistoryListResponseDTO = z.infer<typeof WorkflowHistoryListResponseDTOSchema>

export const WorkflowHistoryReadRequestSchema = z
  .strictObject({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    workflowId: z.string().exactOptional(),
  })
  .meta({ description: 'A request to read a specific workflow version from history.' })
  .meta({ ref: 'WorkflowHistoryReadRequest' })

export type WorkflowHistoryReadRequest = z.infer<typeof WorkflowHistoryReadRequestSchema>

export const WorkflowHistoryReadResponseDTOSchema = z
  .strictObject({
    statuses: z
      .array(WorkflowDocumentStatusDTOSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    workflows: z
      .array(WorkflowDocumentDTOSchema)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'The specified workflow version read from history.' })
  .meta({ ref: 'WorkflowHistoryReadResponseDTO' })

export type WorkflowHistoryReadResponseDTO = z.infer<typeof WorkflowHistoryReadResponseDTOSchema>

export const WorkflowMetadataRestModelSchema = z
  .strictObject({
    description: z.string().meta({ description: 'The description of the workflow.' }),
    id: z.string().meta({ description: 'The ID of the workflow.' }),
    name: z.string().meta({ description: 'The name of the workflow.' }),
    version: DocumentVersionSchema,
  })
  .meta({ description: 'Workflow metadata and usage detail.' })
  .meta({ ref: 'WorkflowMetadataRestModel' })

export type WorkflowMetadataRestModel = z.infer<typeof WorkflowMetadataRestModelSchema>

export const WorkflowMetadataAndIssueTypeRestModelSchema = z
  .strictObject({
    issueTypeIds: z
      .array(z.string().meta({ description: 'The list of issue type IDs for the mapping.' }))
      .meta({ description: 'The list of issue type IDs for the mapping.' }),
    workflow: WorkflowMetadataRestModelSchema,
  })
  .meta({ description: 'The workflow metadata and issue type IDs which use this workflow.' })
  .meta({ ref: 'WorkflowMetadataAndIssueTypeRestModel' })

export type WorkflowMetadataAndIssueTypeRestModel = z.infer<
  typeof WorkflowMetadataAndIssueTypeRestModelSchema
>

export const WorkflowPreviewLayoutSchema = z
  .strictObject({
    x: z.number().meta({ description: 'The X coordinate.' }).exactOptional(),
    y: z.number().meta({ description: 'The Y coordinate.' }).exactOptional(),
  })
  .meta({ description: 'Layout coordinates for workflow elements.' })
  .meta({ ref: 'WorkflowPreviewLayout' })

export type WorkflowPreviewLayout = z.infer<typeof WorkflowPreviewLayoutSchema>

export const WorkflowPreviewStatusSchema = z
  .strictObject({
    approvalConfiguration: ApprovalConfigurationPreviewSchema.exactOptional(),
    deprecated: z
      .boolean()
      .meta({ description: 'Whether the status is deprecated.' })
      .exactOptional(),
    layout: WorkflowPreviewLayoutSchema.exactOptional(),
    statusReference: z
      .string()
      .meta({ description: 'The reference of the status.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a workflow status in preview context.' })
  .meta({ ref: 'WorkflowPreviewStatus' })

export type WorkflowPreviewStatus = z.infer<typeof WorkflowPreviewStatusSchema>

export const WorkflowPreviewSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The description of the workflow.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the workflow.' }).exactOptional(),
    loopedTransitionContainerLayout: WorkflowPreviewLayoutSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
    queryContext: z
      .array(ProjectIssueTypeQueryContextSchema)
      .meta({ description: 'The project and issue type context for this workflow query.' })
      .exactOptional(),
    scope: WorkflowPreviewScopeSchema.exactOptional(),
    startPointLayout: WorkflowPreviewLayoutSchema.exactOptional(),
    statuses: z
      .array(WorkflowPreviewStatusSchema)
      .meta({ description: 'The statuses referenced in this workflow.' })
      .exactOptional(),
    transitions: z
      .array(TransitionPreviewSchema)
      .meta({ description: 'The transitions of the workflow.' })
      .exactOptional(),
    version: WorkflowDocumentVersionBeanSchema.exactOptional(),
  })
  .meta({ description: 'Details of a workflow.' })
  .meta({ ref: 'WorkflowPreview' })

export type WorkflowPreview = z.infer<typeof WorkflowPreviewSchema>

export const WorkflowPreviewRequestSchema = z
  .strictObject({
    issueTypeIds: z
      .array(
        z
          .string()
          .meta({
            description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
          }),
      )
      .min(0)
      .max(25)
      .meta({
        description: 'The list of issue type IDs. At most 25 issue type IDs can be specified.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'The projectId parameter is required and will be used for permission checks. In addition, you must supply at least one of the following lookup terms: *workflowNames*, *workflowIds*, or *issueTypeIds*. The specified workflows must be associated with the given project.',
      }),
    workflowIds: z
      .array(
        z
          .string()
          .meta({
            description:
              'The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.',
          }),
      )
      .min(0)
      .max(25)
      .meta({
        description:
          'The list of workflow IDs to be returned. At most 25 workflow IDs can be specified.',
      })
      .exactOptional(),
    workflowNames: z
      .array(
        z
          .string()
          .meta({
            description:
              'The list of workflow names to be returned. At most 25 workflow names can be specified.',
          }),
      )
      .min(0)
      .max(25)
      .meta({
        description:
          'The list of workflow names to be returned. At most 25 workflow names can be specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The details of the preview workflow request.' })
  .meta({ ref: 'WorkflowPreviewRequest' })

export type WorkflowPreviewRequest = z.infer<typeof WorkflowPreviewRequestSchema>

export const WorkflowPreviewResponseSchema = z
  .strictObject({
    statuses: z
      .array(JiraWorkflowPreviewStatusSchema)
      .meta({ description: 'The list of statuses referenced by the workflows.' })
      .exactOptional(),
    workflows: z
      .array(WorkflowPreviewSchema)
      .meta({
        description:
          'The list of workflows. The workflows are returned in the same order as specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The preview workflow response containing workflows and statuses.' })
  .meta({ ref: 'WorkflowPreviewResponse' })

export type WorkflowPreviewResponse = z.infer<typeof WorkflowPreviewResponseSchema>

export const WorkflowProjectIssueTypeUsageSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the issue type.' }).exactOptional(),
  })
  .meta({ description: 'The issue type.' })
  .meta({ ref: 'WorkflowProjectIssueTypeUsage' })

export type WorkflowProjectIssueTypeUsage = z.infer<typeof WorkflowProjectIssueTypeUsageSchema>

export const WorkflowProjectIssueTypeUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Token for the next page of issue type usages.' })
      .exactOptional(),
    values: z
      .array(WorkflowProjectIssueTypeUsageSchema)
      .meta({ description: 'The list of issue types.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of issue types.' })
  .meta({ ref: 'WorkflowProjectIssueTypeUsagePage' })

export type WorkflowProjectIssueTypeUsagePage = z.infer<
  typeof WorkflowProjectIssueTypeUsagePageSchema
>

export const WorkflowProjectIssueTypeUsageDTOSchema = z
  .strictObject({
    issueTypes: WorkflowProjectIssueTypeUsagePageSchema.exactOptional(),
    projectId: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    workflowId: z.string().meta({ description: 'The ID of the workflow.' }).exactOptional(),
  })
  .meta({ description: 'Issue types associated with the workflow for a project.' })
  .meta({ ref: 'WorkflowProjectIssueTypeUsageDTO' })

export type WorkflowProjectIssueTypeUsageDTO = z.infer<
  typeof WorkflowProjectIssueTypeUsageDTOSchema
>

export const WorkflowProjectUsageDTOSchema = z
  .strictObject({
    projects: ProjectUsagePageSchema.exactOptional(),
    workflowId: z.string().meta({ description: 'The workflow ID.' }).exactOptional(),
  })
  .meta({ description: 'Projects using the workflow.' })
  .meta({ ref: 'WorkflowProjectUsageDTO' })

export type WorkflowProjectUsageDTO = z.infer<typeof WorkflowProjectUsageDTOSchema>

export const WorkflowReadRequestSchema = z
  .strictObject({
    projectAndIssueTypes: z
      .array(ProjectAndIssueTypePairSchema)
      .meta({ description: 'The list of projects and issue types to query.' })
      .exactOptional(),
    workflowIds: z
      .array(z.string().meta({ description: 'The list of workflow IDs to query.' }))
      .meta({ description: 'The list of workflow IDs to query.' })
      .exactOptional(),
    workflowNames: z
      .array(z.string().meta({ description: 'The list of workflow names to query.' }))
      .meta({ description: 'The list of workflow names to query.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowReadRequest' })

export type WorkflowReadRequest = z.infer<typeof WorkflowReadRequestSchema>

export const WorkflowReadResponseSchema = z
  .strictObject({
    statuses: z
      .array(JiraWorkflowStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of statuses.' })
      .exactOptional(),
    workflows: z
      .array(JiraWorkflowSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of workflows.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of workflows and related statuses.' })
  .meta({ ref: 'WorkflowReadResponse' })

export type WorkflowReadResponse = z.infer<typeof WorkflowReadResponseSchema>

export const WorkflowRulesSearchSchema = z
  .object({
    expand: z
      .string()
      .meta({
        description:
          'Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.',
        examples: ['transition'],
      })
      .exactOptional(),
    ruleIds: z
      .array(
        z
          .uuid()
          .meta({
            description: 'Workflow rule ID.',
            examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
          }),
      )
      .min(1)
      .max(10)
      .meta({ description: 'The list of workflow rule IDs.' }),
    workflowEntityId: z
      .uuid()
      .meta({
        description: 'The workflow ID.',
        examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'],
      }),
  })
  .meta({ description: 'Details of the workflow and its transition rules.' })
  .meta({ ref: 'WorkflowRulesSearch' })

export type WorkflowRulesSearch = z.infer<typeof WorkflowRulesSearchSchema>

export const WorkflowRulesSearchDetailsSchema = z
  .object({
    invalidRules: z
      .array(
        z
          .uuid()
          .meta({
            description: 'Workflow rule ID.',
            examples: ['55d44f1d-c859-42e5-9c27-2c5ec3f340b1'],
          }),
      )
      .meta({
        description:
          'List of workflow rule IDs that do not belong to the workflow or can not be found.',
      })
      .exactOptional(),
    validRules: z
      .array(WorkflowTransitionRulesSchema)
      .meta({ description: 'List of valid workflow transition rules.' })
      .exactOptional(),
    workflowEntityId: z
      .uuid()
      .meta({ description: 'The workflow ID.', examples: ['a498d711-685d-428d-8c3e-bc03bb450ea7'] })
      .exactOptional(),
  })
  .meta({ description: 'Details of workflow transition rules.' })
  .meta({ ref: 'WorkflowRulesSearchDetails' })

export type WorkflowRulesSearchDetails = z.infer<typeof WorkflowRulesSearchDetailsSchema>

export const WorkflowSchemeAssociationSchema = z
  .strictObject({
    issueTypeIds: z
      .array(z.string().meta({ description: 'The issue types assigned to the workflow.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The issue types assigned to the workflow.' }),
    workflowId: z.string().meta({ description: 'The ID of the workflow.' }),
  })
  .meta({
    description:
      'The explicit association between issue types and a workflow in a workflow scheme.',
  })
  .meta({ ref: 'WorkflowSchemeAssociation' })

export type WorkflowSchemeAssociation = z.infer<typeof WorkflowSchemeAssociationSchema>

export const WorkflowSchemeProjectAssociationSchema = z
  .strictObject({
    projectId: z.string().meta({ description: 'The ID of the project.' }),
    workflowSchemeId: z
      .string()
      .meta({
        description:
          'The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An associated workflow scheme and project.' })
  .meta({ ref: 'WorkflowSchemeProjectAssociation' })

export type WorkflowSchemeProjectAssociation = z.infer<
  typeof WorkflowSchemeProjectAssociationSchema
>

export const WorkflowSchemeProjectSwitchBeanSchema = z
  .looseObject({
    mappingsByIssueTypeOverride: z
      .array(MappingsByIssueTypeOverrideSchema)
      .meta({
        description:
          "The mappings for migrating issues from old statuses to new statuses when switching from one workflow scheme to another. This field is required if any statuses in the current project's workflows would no longer exist in the target workflow scheme. Each mapping defines how to update issues from an old status to the corresponding new status in the issue’s new workflow.",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project to switch the workflow scheme for',
        examples: ['10001'],
      })
      .exactOptional(),
    targetSchemeId: z
      .string()
      .meta({
        description: 'The ID of the target workflow scheme to switch to',
        examples: ['10002'],
      })
      .exactOptional(),
  })
  .meta({ description: "Request to switch a project's workflow scheme" })
  .meta({ ref: 'WorkflowSchemeProjectSwitchBean' })

export type WorkflowSchemeProjectSwitchBean = z.infer<typeof WorkflowSchemeProjectSwitchBeanSchema>

export const WorkflowSchemeProjectUsageDTOSchema = z
  .strictObject({
    projects: ProjectUsagePageSchema.exactOptional(),
    workflowSchemeId: z.string().meta({ description: 'The workflow scheme ID.' }).exactOptional(),
  })
  .meta({ description: 'Projects using the workflow scheme.' })
  .meta({ ref: 'WorkflowSchemeProjectUsageDTO' })

export type WorkflowSchemeProjectUsageDTO = z.infer<typeof WorkflowSchemeProjectUsageDTOSchema>

export const WorkflowSchemeReadRequestSchema = z
  .strictObject({
    projectIds: z
      .array(z.string().nullable().meta({ description: 'The list of project IDs to query.' }))
      .nullable()
      .meta({ description: 'The list of project IDs to query.' })
      .exactOptional(),
    workflowSchemeIds: z
      .array(
        z.string().nullable().meta({ description: 'The list of workflow scheme IDs to query.' }),
      )
      .nullable()
      .meta({ description: 'The list of workflow scheme IDs to query.' })
      .exactOptional(),
  })
  .meta({ description: 'The workflow scheme read request body.' })
  .meta({ ref: 'WorkflowSchemeReadRequest' })

export type WorkflowSchemeReadRequest = z.infer<typeof WorkflowSchemeReadRequestSchema>

export const WorkflowSchemeReadResponseSchema = z
  .strictObject({
    defaultWorkflow: WorkflowMetadataRestModelSchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the workflow scheme.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the workflow scheme.' }),
    name: z.string().meta({ description: 'The name of the workflow scheme.' }),
    scope: WorkflowScopeSchema,
    taskId: z
      .string()
      .nullable()
      .meta({
        description:
          "Indicates if there's an [asynchronous task](#async-operations) for this workflow scheme.",
      })
      .exactOptional(),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: z
      .array(WorkflowMetadataAndIssueTypeRestModelSchema)
      .meta({ description: 'Mappings from workflows to issue types.' }),
  })
  .meta({ ref: 'WorkflowSchemeReadResponse' })

export type WorkflowSchemeReadResponse = z.infer<typeof WorkflowSchemeReadResponseSchema>

export const WorkflowSchemeUpdateRequestSchema = z
  .looseObject({
    defaultWorkflowId: z
      .string()
      .meta({
        description:
          "The ID of the workflow for issue types without having a mapping defined in this workflow scheme. Only used in global-scoped workflow schemes. If the `defaultWorkflowId` isn't specified, this is set to *Jira Workflow (jira)*.",
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The new description for this workflow scheme.' }),
    id: z.string().meta({ description: 'The ID of this workflow scheme.' }),
    name: z.string().meta({ description: 'The new name for this workflow scheme.' }),
    statusMappingsByIssueTypeOverride: z
      .array(MappingsByIssueTypeOverrideSchema)
      .meta({
        description:
          "Overrides, for the selected issue types, any status mappings provided in `statusMappingsByWorkflows`. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      })
      .exactOptional(),
    statusMappingsByWorkflows: z
      .array(MappingsByWorkflowSchema)
      .meta({
        description:
          "The status mappings by workflows. Status mappings are required when the new workflow for an issue type doesn't contain all statuses that the old workflow has. Status mappings can be provided by a combination of `statusMappingsByWorkflows` and `statusMappingsByIssueTypeOverride`.",
      })
      .exactOptional(),
    version: DocumentVersionSchema,
    workflowsForIssueTypes: z
      .array(WorkflowSchemeAssociationSchema)
      .meta({ description: 'Mappings from workflows to issue types.' })
      .exactOptional(),
  })
  .meta({ description: 'The update workflow scheme payload.' })
  .meta({ ref: 'WorkflowSchemeUpdateRequest' })

export type WorkflowSchemeUpdateRequest = z.infer<typeof WorkflowSchemeUpdateRequestSchema>

export const WorkflowSchemeUpdateRequiredMappingsRequestSchema = z
  .strictObject({
    defaultWorkflowId: z
      .string()
      .nullable()
      .meta({
        description:
          "The ID of the new default workflow for this workflow scheme. Only used in global-scoped workflow schemes. If it isn't specified, is set to *Jira Workflow (jira)*.",
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the workflow scheme.' }),
    workflowsForIssueTypes: z
      .array(WorkflowSchemeAssociationSchema)
      .meta({ description: 'The new workflow to issue type mappings for this workflow scheme.' }),
  })
  .meta({
    description: 'The request payload to get the required mappings for updating a workflow scheme.',
  })
  .meta({ ref: 'WorkflowSchemeUpdateRequiredMappingsRequest' })

export type WorkflowSchemeUpdateRequiredMappingsRequest = z.infer<
  typeof WorkflowSchemeUpdateRequiredMappingsRequestSchema
>

export const WorkflowSchemeUpdateRequiredMappingsResponseSchema = z
  .strictObject({
    statusMappingsByIssueTypes: z
      .array(RequiredMappingByIssueTypeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of required status mappings by issue type.' })
      .exactOptional(),
    statusMappingsByWorkflows: z
      .array(RequiredMappingByWorkflowsSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of required status mappings by workflow.' })
      .exactOptional(),
    statuses: z
      .array(StatusMetadataSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The details of the statuses in the associated workflows.' })
      .exactOptional(),
    statusesPerWorkflow: z
      .array(StatusesPerWorkflowSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The statuses associated with each workflow.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowSchemeUpdateRequiredMappingsResponse' })

export type WorkflowSchemeUpdateRequiredMappingsResponse = z.infer<
  typeof WorkflowSchemeUpdateRequiredMappingsResponseSchema
>

export const WorkflowSchemeUsageSchema = z
  .strictObject({ id: z.string().meta({ description: 'The workflow scheme ID.' }).exactOptional() })
  .meta({ description: 'The worflow scheme.' })
  .meta({ ref: 'WorkflowSchemeUsage' })

export type WorkflowSchemeUsage = z.infer<typeof WorkflowSchemeUsageSchema>

export const WorkflowSchemeUsagePageSchema = z
  .strictObject({
    nextPageToken: z
      .string()
      .meta({ description: 'Token for the next page of issue type usages.' })
      .exactOptional(),
    values: z
      .array(WorkflowSchemeUsageSchema)
      .meta({ description: 'The list of workflow schemes.' })
      .exactOptional(),
  })
  .meta({ description: 'A page of workflow schemes.' })
  .meta({ ref: 'WorkflowSchemeUsagePage' })

export type WorkflowSchemeUsagePage = z.infer<typeof WorkflowSchemeUsagePageSchema>

export const WorkflowSchemeUsageDTOSchema = z
  .strictObject({
    workflowId: z.string().meta({ description: 'The workflow ID.' }).exactOptional(),
    workflowSchemes: WorkflowSchemeUsagePageSchema.exactOptional(),
  })
  .meta({ description: 'Workflow schemes using the workflow.' })
  .meta({ ref: 'WorkflowSchemeUsageDTO' })

export type WorkflowSchemeUsageDTO = z.infer<typeof WorkflowSchemeUsageDTOSchema>

export const WorkflowSearchResponseSchema = z
  .strictObject({
    isLast: z.boolean().meta({ description: 'Whether this is the last page.' }).exactOptional(),
    maxResults: z
      .int32()
      .meta({ description: 'The maximum number of items that could be returned.' })
      .exactOptional(),
    nextPage: z
      .string()
      .meta({ description: 'If there is another page of results, the URL of the next page.' })
      .exactOptional(),
    self: z.string().meta({ description: 'The URL of the page.' }).exactOptional(),
    startAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The index of the first item returned.' })
      .exactOptional(),
    statuses: z
      .array(JiraWorkflowStatusSchema)
      .meta({ description: 'List of statuses.' })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items returned.' })
      .exactOptional(),
    values: z.array(JiraWorkflowSchema).meta({ description: 'List of workflows.' }).exactOptional(),
  })
  .meta({ description: 'Page of items, including workflows and related statuses.' })
  .meta({ ref: 'WorkflowSearchResponse' })

export type WorkflowSearchResponse = z.infer<typeof WorkflowSearchResponseSchema>

export const WorkflowTransitionRulesDetailsSchema = z
  .strictObject({
    workflowId: WorkflowIdSchema,
    workflowRuleIds: z
      .array(z.string().meta({ description: 'The list of connect workflow rule IDs.' }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The list of connect workflow rule IDs.' }),
  })
  .meta({ description: 'Details about a workflow configuration update request.' })
  .meta({ ref: 'WorkflowTransitionRulesDetails' })

export type WorkflowTransitionRulesDetails = z.infer<typeof WorkflowTransitionRulesDetailsSchema>

export const WorkflowTransitionRulesUpdateSchema = z
  .strictObject({
    workflows: z
      .array(WorkflowTransitionRulesSchema)
      .meta({ description: 'The list of workflows with transition rules to update.' }),
  })
  .meta({ description: 'Details about a workflow configuration update request.' })
  .meta({ ref: 'WorkflowTransitionRulesUpdate' })

export type WorkflowTransitionRulesUpdate = z.infer<typeof WorkflowTransitionRulesUpdateSchema>

export const WorkflowTransitionRulesUpdateErrorDetailsSchema = z
  .strictObject({
    ruleUpdateErrors: z
      .record(
        z.string(),
        z
          .array(
            z
              .string()
              .meta({
                description:
                  "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
              }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
          }),
      )
      .meta({
        description:
          "A list of transition rule update errors, indexed by the transition rule ID. Any transition rule that appears here wasn't updated.",
      }),
    updateErrors: z
      .array(
        z.string().meta({ description: 'An error specifying why the workflow update failed.' }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The list of errors that specify why the workflow update failed. The workflow was not updated if the list contains any entries.',
      }),
    workflowId: WorkflowIdSchema,
  })
  .meta({
    description:
      'Details of any errors encountered while updating workflow transition rules for a workflow.',
  })
  .meta({ ref: 'WorkflowTransitionRulesUpdateErrorDetails' })

export type WorkflowTransitionRulesUpdateErrorDetails = z.infer<
  typeof WorkflowTransitionRulesUpdateErrorDetailsSchema
>

export const WorkflowTransitionRulesUpdateErrorsSchema = z
  .strictObject({
    updateResults: z
      .array(WorkflowTransitionRulesUpdateErrorDetailsSchema)
      .meta({ description: 'A list of workflows.' }),
  })
  .meta({
    description: 'Details of any errors encountered while updating workflow transition rules.',
  })
  .meta({ ref: 'WorkflowTransitionRulesUpdateErrors' })

export type WorkflowTransitionRulesUpdateErrors = z.infer<
  typeof WorkflowTransitionRulesUpdateErrorsSchema
>

export const WorkflowUpdateSchema = z
  .looseObject({
    defaultStatusMappings: z
      .array(StatusMigrationSchema)
      .meta({ description: 'The mapping of old to new status ID.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The new description for this workflow.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of this workflow.' }),
    loopedTransitionContainerLayout: WorkflowLayoutSchema.exactOptional(),
    startPointLayout: WorkflowLayoutSchema.exactOptional(),
    statusMappings: z
      .array(StatusMappingDTOSchema)
      .meta({
        description: 'The mapping of old to new status ID for a specific project and issue type.',
      })
      .exactOptional(),
    statuses: z
      .array(StatusLayoutUpdateSchema)
      .meta({ description: 'The statuses associated with this workflow.' }),
    transitions: z
      .array(TransitionUpdateDTOSchema)
      .meta({ description: 'The transitions of this workflow.' }),
    version: DocumentVersionSchema,
  })
  .meta({ description: 'The details of the workflows to update.' })
  .meta({ ref: 'WorkflowUpdate' })

export type WorkflowUpdate = z.infer<typeof WorkflowUpdateSchema>

export const WorkflowUpdateRequestSchema = z
  .strictObject({
    statuses: z
      .array(WorkflowStatusUpdateSchema)
      .meta({ description: 'The statuses to associate with the workflows.' })
      .exactOptional(),
    workflows: z
      .array(WorkflowUpdateSchema)
      .meta({ description: 'The details of the workflows to update.' })
      .exactOptional(),
  })
  .meta({ description: 'The update workflows payload.' })
  .meta({ ref: 'WorkflowUpdateRequest' })

export type WorkflowUpdateRequest = z.infer<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = z
  .strictObject({
    statuses: z
      .array(JiraWorkflowStatusSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of updated statuses.' })
      .exactOptional(),
    taskId: z
      .string()
      .nullable()
      .meta({
        description:
          'If there is a [asynchronous task](#async-operations) operation, as a result of this update.',
      })
      .exactOptional(),
    workflows: z
      .array(JiraWorkflowSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of updated workflows.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowUpdateResponse' })

export type WorkflowUpdateResponse = z.infer<typeof WorkflowUpdateResponseSchema>

export const WorkflowUpdateValidateRequestBeanSchema = z
  .strictObject({
    payload: WorkflowUpdateRequestSchema,
    validationOptions: ValidationOptionsForUpdateSchema.exactOptional(),
  })
  .meta({ ref: 'WorkflowUpdateValidateRequestBean' })

export type WorkflowUpdateValidateRequestBean = z.infer<
  typeof WorkflowUpdateValidateRequestBeanSchema
>

export const WorkflowValidationErrorSchema = z
  .strictObject({
    additionalDetails: z
      .string()
      .meta({ description: 'Additional details about the validation error.' })
      .exactOptional(),
    code: z.string().meta({ description: 'An error code.' }).exactOptional(),
    elementReference: WorkflowElementReferenceSchema.exactOptional(),
    level: z
      .enum(['WARNING', 'ERROR'])
      .meta({ description: 'The validation error level.' })
      .exactOptional(),
    message: z.string().meta({ description: 'An error message.' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of element the error or warning references.' })
      .exactOptional(),
  })
  .meta({ description: 'The details about a workflow validation error.' })
  .meta({ ref: 'WorkflowValidationError' })

export type WorkflowValidationError = z.infer<typeof WorkflowValidationErrorSchema>

export const WorkflowValidationErrorListSchema = z
  .strictObject({
    errors: z
      .array(WorkflowValidationErrorSchema)
      .meta({ description: 'The list of validation errors.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowValidationErrorList' })

export type WorkflowValidationErrorList = z.infer<typeof WorkflowValidationErrorListSchema>

export const WorkflowsWithTransitionRulesDetailsSchema = z
  .strictObject({
    workflows: z
      .array(WorkflowTransitionRulesDetailsSchema)
      .meta({ description: 'The list of workflows with transition rules to delete.' }),
  })
  .meta({ description: 'Details of workflows and their transition rules to delete.' })
  .meta({ ref: 'WorkflowsWithTransitionRulesDetails' })

export type WorkflowsWithTransitionRulesDetails = z.infer<
  typeof WorkflowsWithTransitionRulesDetailsSchema
>

export const WorklogIdsRequestBeanSchema = z
  .strictObject({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of worklog IDs.' }),
  })
  .meta({ ref: 'WorklogIdsRequestBean' })

export type WorklogIdsRequestBean = z.infer<typeof WorklogIdsRequestBeanSchema>

export const WorklogsMoveRequestBeanSchema = z
  .strictObject({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'A list of worklog IDs.' })
      .exactOptional(),
    issueIdOrKey: z
      .string()
      .meta({ description: 'The issue id or key of the destination issue' })
      .exactOptional(),
  })
  .meta({ ref: 'WorklogsMoveRequestBean' })

export type WorklogsMoveRequestBean = z.infer<typeof WorklogsMoveRequestBeanSchema>

export const WorkspaceDataPolicySchema = z
  .strictObject({
    anyContentBlocked: z
      .boolean()
      .meta({
        description:
          'Whether the workspace contains any content inaccessible to the requesting application.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about data policy.' })
  .meta({ ref: 'WorkspaceDataPolicy' })

export type WorkspaceDataPolicy = z.infer<typeof WorkspaceDataPolicySchema>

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
