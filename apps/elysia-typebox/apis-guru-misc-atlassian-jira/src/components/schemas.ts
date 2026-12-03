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

export const AddFieldBeanSchema = t.Object(
  { fieldId: t.String({ description: 'The ID of the field to add.' }) },
  { additionalProperties: false },
)

export const AddGroupBeanSchema = t.Object({
  name: t.String({ description: 'The name of the group.' }),
})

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
      t.UnionEnum(['PUBLIC', 'PRIVATE'], {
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
          "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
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

export const CustomFieldOptionCreateSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'Whether the option is disabled.' })),
    optionId: t.Optional(
      t.String({
        description:
          'For cascading options, the ID of the custom field object containing the cascading option.',
      }),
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
  },
  { additionalProperties: false, description: 'A change item.' },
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
  { additionalProperties: false, description: 'A changelog.' },
)

export const ColumnItemSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The issue navigator column label.' })),
    value: t.Optional(t.String({ description: 'The issue navigator column value.' })),
  },
  { additionalProperties: false, description: 'Details of an issue navigator column item.' },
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
      extractions: [{ name: 'categoryName', path: 'category', type: 'text' }],
      key: 'team-field',
      name: { value: 'Team' },
      type: 'single_select',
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
          entityType: 'issue',
          key: 'dynamic-attachment-entity-property',
          keyConfigurations: [
            {
              extractions: [
                { alias: 'attachmentExtension', objectName: 'extension', type: 'text' },
              ],
              propertyKey: 'attachment',
            },
          ],
          name: { value: 'Attachment Index Document' },
        },
      ],
      jiraIssueFields: [
        {
          description: { value: 'A dynamically added single-select field' },
          extractions: [{ name: 'categoryName', path: 'category', type: 'text' }],
          key: 'dynamic-select-field',
          name: { value: 'Dynamic single select' },
          type: 'single_select',
        },
      ],
    },
  },
)

export const RuleConfigurationSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'EXPERIMENTAL: Whether the rule is disabled.', default: false }),
    ),
    tag: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'EXPERIMENTAL: A tag used to filter rules in [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).',
      }),
    ),
    value: t.String({
      description:
        'Configuration of the rule, as it is stored by the Connect app on the rule configuration page.',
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

export const ConnectWorkflowTransitionRuleSchema = t.Object(
  {
    configuration: RuleConfigurationSchema,
    id: t.String({ description: 'The ID of the transition rule.' }),
    key: t.Readonly(
      t.String({
        description: 'The key of the rule, as defined in the Connect app descriptor.',
        readOnly: true,
      }),
    ),
    transition: t.ReadonlyOptional(WorkflowTransitionSchema),
  },
  { additionalProperties: false, description: 'A workflow transition rule.' },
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
      t.UnionEnum(['software', 'service_desk', 'business'], {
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

export const CreatePriorityDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the priority.',
        writeOnly: true,
      }),
    ),
    iconUrl: t.Optional(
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
        ],
        {
          description:
            'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
          writeOnly: true,
          default: undefined,
        },
      ),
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
          'The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.',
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
          'com.atlassian.servicedesk:simplified-it-service-management',
          'com.atlassian.servicedesk:simplified-general-service-desk',
          'com.atlassian.servicedesk:simplified-general-service-desk-it',
          'com.atlassian.servicedesk:simplified-general-service-desk-business',
          'com.atlassian.servicedesk:simplified-internal-service-desk',
          'com.atlassian.servicedesk:simplified-external-service-desk',
          'com.atlassian.servicedesk:simplified-hr-service-desk',
          'com.atlassian.servicedesk:simplified-facilities-service-desk',
          'com.atlassian.servicedesk:simplified-legal-service-desk',
          'com.atlassian.servicedesk:simplified-marketing-service-desk',
          'com.atlassian.servicedesk:simplified-finance-service-desk',
          'com.atlassian.servicedesk:simplified-analytics-service-desk',
          'com.atlassian.servicedesk:simplified-halp-service-desk',
          'com.atlassian.servicedesk:simplified-custom-project-service-desk',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-content-management',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-process-control',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-procurement',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-project-management',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment',
          'com.atlassian.jira-core-project-templates:jira-core-simplified-task-',
        ],
        {
          description:
            'A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.',
          default: undefined,
        },
      ),
    ),
    projectTypeKey: t.Optional(
      t.UnionEnum(['software', 'service_desk', 'business'], {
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
    issueTypeId: t.String({ description: 'The issue type ID of the context.' }),
    projectId: t.String({ description: 'The project ID of the context.' }),
    viewType: t.String({
      description: 'The view type of the context. Only `GIC` (Global Issue Create) is supported.',
    }),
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

export const CreateWorkflowConditionSchema = t.Recursive((Self) =>
  t.Object(
    {
      conditions: t.Optional(t.Array(Self, { description: 'The list of workflow conditions.' })),
      configuration: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description: 'EXPERIMENTAL. The configuration of the transition rule.',
        }),
      ),
      operator: t.Optional(
        t.UnionEnum(['AND', 'OR'], {
          description: 'The compound condition operator.',
          default: undefined,
        }),
      ),
      type: t.Optional(t.String({ description: 'The type of the transition rule.' })),
    },
    { additionalProperties: false, description: 'A workflow transition condition.' },
  ),
)

export const CreateWorkflowStatusDetailsSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the status.' }),
    properties: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The properties of the status.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The details of a transition status.',
    writeOnly: true,
  },
)

export const CreateWorkflowTransitionRuleSchema = t.Object(
  {
    configuration: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'EXPERIMENTAL. The configuration of the transition rule.',
      }),
    ),
    type: t.String({ description: 'The type of the transition rule.' }),
  },
  { additionalProperties: false, description: 'A workflow transition rule.' },
)

export const CreateWorkflowTransitionRulesDetailsSchema = t.Object(
  {
    conditions: t.Optional(CreateWorkflowConditionSchema),
    postFunctions: t.Optional(
      t.Array(CreateWorkflowTransitionRuleSchema, {
        description:
          'The workflow post functions.\n\n**Note:** The default post functions are always added to the *initial* transition, as in:\n\n    "postFunctions": [\n        {\n            "type": "IssueCreateFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "1",\n                    "name": "issue_created"\n                }\n            }\n        }\n    ]\n\n**Note:** The default post functions are always added to the *global* and *directed* transitions, as in:\n\n    "postFunctions": [\n        {\n            "type": "UpdateIssueStatusFunction"\n        },\n        {\n            "type": "CreateCommentFunction"\n        },\n        {\n            "type": "GenerateChangeHistoryFunction"\n        },\n        {\n            "type": "IssueReindexFunction"\n        },\n        {\n            "type": "FireIssueEventFunction",\n            "configuration": {\n                "event": {\n                    "id": "13",\n                    "name": "issue_generic"\n                }\n            }\n        }\n    ]',
      }),
    ),
    validators: t.Optional(
      t.Array(CreateWorkflowTransitionRuleSchema, {
        description:
          'The workflow validators.\n\n**Note:** The default permission validator is always added to the *initial* transition, as in:\n\n    "validators": [\n        {\n            "type": "PermissionValidator",\n            "configuration": {\n                "permissionKey": "CREATE_ISSUES"\n            }\n        }\n    ]',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'The details of a workflow transition rules.',
    writeOnly: true,
  },
)

export const CreateWorkflowTransitionScreenDetailsSchema = t.Object(
  { id: t.String({ description: 'The ID of the screen.' }) },
  {
    additionalProperties: false,
    description: 'The details of a transition screen.',
    writeOnly: true,
  },
)

export const CreateWorkflowTransitionDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the transition. The maximum length is 1000 characters.',
      }),
    ),
    from: t.Optional(
      t.Array(t.String(), { description: 'The statuses the transition can start from.' }),
    ),
    name: t.String({
      description: 'The name of the transition. The maximum length is 60 characters.',
    }),
    properties: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The properties of the transition.' }),
    ),
    rules: t.Optional(CreateWorkflowTransitionRulesDetailsSchema),
    screen: t.Optional(CreateWorkflowTransitionScreenDetailsSchema),
    to: t.String({ description: 'The status the transition goes to.' }),
    type: t.UnionEnum(['global', 'initial', 'directed'], {
      description: 'The type of the transition.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description: 'The details of a workflow transition.',
    writeOnly: true,
  },
)

export const CreateWorkflowDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'The description of the workflow. The maximum length is 1000 characters.',
      }),
    ),
    name: t.String({
      description:
        'The name of the workflow. The name must be unique. The maximum length is 255 characters. Characters can be separated by a whitespace but the name cannot start or end with a whitespace.',
    }),
    statuses: t.Array(CreateWorkflowStatusDetailsSchema, {
      uniqueItems: true,
      description:
        'The statuses of the workflow. Any status that does not include a transition is added to the workflow without a transition.',
    }),
    transitions: t.Array(CreateWorkflowTransitionDetailsSchema, {
      description:
        "The transitions of the workflow. For the request to be valid, these transitions must:\n\n *  include one *initial* transition.\n *  not use the same name for a *global* and *directed* transition.\n *  have a unique name for each *global* transition.\n *  have a unique 'to' status for each *global* transition.\n *  have unique names for each transition from a status.\n *  not have a 'from' status on *initial* and *global* transitions.\n *  have a 'from' status on *directed* transitions.\n\nAll the transition statuses must be included in `statuses`.",
    }),
  },
  { additionalProperties: false, description: 'The details of a workflow.', writeOnly: true },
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
    number: t.Number({ format: 'double', description: 'The default floating-point number.' }),
    type: t.String(),
  },
  { description: 'Default value for a float (number) custom field.' },
)

export const CustomFieldContextDefaultValueLabelsSchema = t.Object(
  {
    labels: t.Array(t.String({ description: 'The default labels value.' }), {
      description: 'The default labels value.',
    }),
    type: t.String(),
  },
  { description: 'Default value for a labels custom field.' },
)

export const CustomFieldContextDefaultValueTextFieldSchema = t.Object(
  {
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 254 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a text custom field.' },
)

export const CustomFieldContextDefaultValueTextAreaSchema = t.Object(
  {
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 32767 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a text area custom field.' },
)

export const CustomFieldContextDefaultValueReadOnlySchema = t.Object(
  {
    text: t.Optional(
      t.String({ description: 'The default text. The maximum length is 255 characters.' }),
    ),
    type: t.String(),
  },
  { description: 'The default text for a read only custom field.' },
)

export const CustomFieldContextDefaultValueSingleVersionPickerSchema = t.Object(
  {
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

export const CustomFieldContextDefaultValueUpdateSchema = t.Object(
  { defaultValues: t.Optional(t.Array(CustomFieldContextDefaultValueSchema)) },
  { additionalProperties: false, description: 'Default values to update.' },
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

export const ProjectComponentSchema = t.Object(
  {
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
    archived: t.Optional(
      t.Boolean({
        description:
          'Indicates that the version is archived. Optional when creating or updating a version.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the version. Optional when creating or updating a version.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.',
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
      t.Boolean({ description: 'Whether the project is private.', readOnly: true }),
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
      t.UnionEnum(['software', 'service_desk', 'business'], {
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Map of project properties',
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

export const DeprecatedWorkflowSchema = t.Object(
  {
    default: t.Optional(t.Boolean()),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the workflow.', readOnly: true }),
    ),
    lastModifiedDate: t.ReadonlyOptional(
      t.String({ description: 'The datetime the workflow was last modified.', readOnly: true }),
    ),
    lastModifiedUser: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    lastModifiedUserAccountId: t.ReadonlyOptional(
      t.String({
        description: 'The account ID of the user that last modified the workflow.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the workflow.', readOnly: true }),
    ),
    scope: t.ReadonlyOptional(ScopeSchema),
    steps: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of steps included in the workflow.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about a workflow.' },
)

export const EntityPropertyDetailsSchema = t.Object({
  entityId: t.Number({ example: 123, description: 'The entity property ID.' }),
  key: t.String({ example: 'mykey', description: 'The entity property key.' }),
  value: t.String({ example: 'newValue', description: 'The new value of the entity property.' }),
})

export const ErrorMessageSchema = t.Object(
  { message: t.String({ description: 'The error message.' }) },
  { additionalProperties: false, example: { message: 'The request is not from a Connect app.' } },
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
  },
  { additionalProperties: false, description: 'Details of a field.' },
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
    description: t.Optional(t.String({ description: 'The description of the issue priority.' })),
    iconUrl: t.Optional(t.String({ description: 'The URL of the icon for the issue priority.' })),
    id: t.Optional(t.String({ description: 'The ID of the issue priority.' })),
    isDefault: t.Optional(t.Boolean({ description: 'Whether this priority is the default.' })),
    name: t.Optional(t.String({ description: 'The name of the issue priority.' })),
    self: t.Optional(t.String({ description: 'The URL of the issue priority.' })),
    statusColor: t.Optional(
      t.String({ description: 'The color used to indicate the issue priority.' }),
    ),
  },
  { description: 'An issue priority.' },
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
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the status.', readOnly: true })),
    statusCategory: t.ReadonlyOptional(StatusCategorySchema),
  },
  { description: 'A status.' },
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
    name: t.Optional(
      t.String({
        description:
          'The name of the group. The name of a group is mutable, to reliably identify a group use ``groupId`.`',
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

export const IncludedFieldsSchema = t.Object(
  {
    actuallyIncluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    excluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    included: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  },
  { additionalProperties: false },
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

export const IssueUpdateMetadataSchema = t.Object(
  { fields: t.ReadonlyOptional(t.Record(t.String(), FieldMetadataSchema, { readOnly: true })) },
  { description: 'A list of editable field details.' },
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
        description: 'The ID of an issue type avatar.',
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
        description: 'A list of issue IDs.',
      }),
      { uniqueItems: true, description: 'A list of issue IDs.' },
    ),
    jqls: t.Array(t.String({ description: 'A list of JQL queries.' }), {
      description: 'A list of JQL queries.',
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

export const ProjectIdSchema = t.Object(
  { id: t.String({ description: 'The ID of the project.' }) },
  { additionalProperties: false, description: 'Project ID details.' },
)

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

export const ProjectIssueTypesSchema = t.Object(
  {
    issueTypes: t.Optional(
      t.Array(t.String({ description: 'IDs of the issue types' }), {
        uniqueItems: true,
        description: 'IDs of the issue types',
      }),
    ),
    project: t.Optional(ProjectIdSchema),
  },
  {
    additionalProperties: false,
    description:
      'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
  },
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
    usages: t.Optional(
      t.Array(ProjectIssueTypesSchema, {
        uniqueItems: true,
        description:
          'Projects and issue types where the status is used. Only available if the `usages` expand is requested.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of a status.' },
)

export const JqlFunctionPrecomputationBeanSchema = t.Object(
  {
    arguments: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
    created: t.ReadonlyOptional(t.Date({ readOnly: true })),
    field: t.ReadonlyOptional(t.String({ readOnly: true })),
    functionKey: t.ReadonlyOptional(t.String({ readOnly: true })),
    functionName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    operator: t.ReadonlyOptional(t.String({ readOnly: true })),
    updated: t.ReadonlyOptional(t.Date({ readOnly: true })),
    used: t.ReadonlyOptional(t.Date({ readOnly: true })),
    value: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { additionalProperties: false, description: 'Jql function precomputation.' },
)

export const JqlFunctionPrecomputationUpdateBeanSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, writeOnly: true }),
    value: t.String({ writeOnly: true }),
  },
  {
    additionalProperties: false,
    description: 'Precomputation id and its new value.',
    writeOnly: true,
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
    key: t.Optional(t.String({ description: 'The key of the license metric.' })),
    value: t.Optional(t.String({ description: 'The value for the license metric.' })),
  },
  { additionalProperties: false, description: 'A license metric' },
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

export const PageBeanJqlFunctionPrecomputationBeanSchema = t.Object(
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
    default: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the default screen. Required when creating a screen scheme.',
      }),
    ),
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
    draft: t.Boolean({ description: 'Whether the workflow is in the draft state.' }),
    name: t.String({ description: 'The name of the workflow.' }),
  },
  { additionalProperties: false, description: 'Properties that identify a workflow.' },
)

export const WorkflowTransitionRulesSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(ConnectWorkflowTransitionRuleSchema, {
        description: 'The list of conditions within the workflow.',
      }),
    ),
    postFunctions: t.Optional(
      t.Array(ConnectWorkflowTransitionRuleSchema, {
        description: 'The list of post functions within the workflow.',
      }),
    ),
    validators: t.Optional(
      t.Array(ConnectWorkflowTransitionRuleSchema, {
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
  {
    additionalProperties: false,
    description: 'Details about a permission granted to a user or group.',
  },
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

export const PriorityIdSchema = t.Object(
  { id: t.Readonly(t.String({ description: 'The ID of the issue priority.', readOnly: true })) },
  { description: 'The ID of an issue priority.' },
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
  },
  { additionalProperties: false, description: 'Details about a project role.' },
)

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
          "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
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
    healthChecks: t.Optional(
      t.Array(HealthCheckResultSchema, {
        description: 'Jira instance health check results. Deprecated and no longer returned.',
      }),
    ),
    scmInfo: t.Optional(t.String({ description: 'The unique identifier of the Jira version.' })),
    serverTime: t.Optional(
      t.Date({ description: 'The time in Jira when this request was responded to.' }),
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
  { additionalProperties: false, description: 'Details of the status being updated.' },
)

export const StatusUpdateRequestSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(StatusUpdateSchema, { description: 'The list of statuses that will be updated.' }),
    ),
  },
  { additionalProperties: false, description: 'The list of statuses that will be updated.' },
)

export const StringListSchema = t.Object({}, { additionalProperties: false })

export const SystemAvatarsSchema = t.Object(
  {
    system: t.ReadonlyOptional(
      t.Array(AvatarSchema, { description: 'A list of avatar details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of system avatars.' },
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

export const UpdateDefaultScreenSchemeSchema = t.Object(
  { screenSchemeId: t.String({ description: 'The ID of the screen scheme.', writeOnly: true }) },
  { additionalProperties: false, description: 'The ID of a screen scheme.' },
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

export const UpdatePriorityDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The description of the priority.',
        writeOnly: true,
      }),
    ),
    iconUrl: t.Optional(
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
        ],
        {
          description:
            'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.',
          writeOnly: true,
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        maxLength: 60,
        description: 'The name of the priority. Must be unique.',
        writeOnly: true,
      }),
    ),
    statusColor: t.Optional(
      t.String({
        description: 'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Details of an issue priority.' },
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

export const UserMigrationBeanSchema = t.Object(
  {
    accountId: t.Optional(t.String()),
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { additionalProperties: false },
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

export const WorkflowIDsSchema = t.Object(
  {
    entityId: t.Optional(t.String({ description: 'The entity ID of the workflow.' })),
    name: t.String({ description: 'The name of the workflow.' }),
  },
  { additionalProperties: false, description: 'The classic workflow identifiers.' },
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

export const WorkflowTransitionPropertySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the transition property.', readOnly: true }),
    ),
    key: t.ReadonlyOptional(
      t.String({
        description:
          'The key of the transition property. Also known as the name of the transition property.',
        readOnly: true,
      }),
    ),
    value: t.String({ description: 'The value of the transition property.' }),
  },
  { description: 'Details about the server Jira is running on.' },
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
